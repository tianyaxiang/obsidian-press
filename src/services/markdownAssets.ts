import type { App, TFile } from 'obsidian';

export interface MarkdownAssetWarning {
  source: string;
  reason: 'not-found' | 'unsupported' | 'read-failed';
  error?: unknown;
}

export interface MarkdownRenderContext {
  app: App;
  sourcePath: string;
  onAssetWarning?: (warning: MarkdownAssetWarning) => void;
}

// The fields used by this transformer, shared by rehype's root, element and text nodes.
export interface HtmlNode {
  type: string;
  value?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HtmlNode[];
}

const IMAGE_MIME_TYPES: Record<string, string> = {
  avif: 'image/avif',
  bmp: 'image/bmp',
  gif: 'image/gif',
  ico: 'image/x-icon',
  jpeg: 'image/jpeg',
  jpg: 'image/jpeg',
  png: 'image/png',
  svg: 'image/svg+xml',
  webp: 'image/webp',
};

interface CachedImage {
  mtime: number;
  size: number;
  dataUrl: Promise<string>;
}

// Keep caches separate for each vault, and bound the base64 copies kept for recently previewed images.
const imageCaches = new WeakMap<App, Map<string, CachedImage>>();
const MAX_CACHED_IMAGES = 64;
const MAX_CACHED_BYTES = 32 * 1024 * 1024;
const SKIPPED_ELEMENTS = new Set(['code', 'pre', 'script', 'style', 'textarea']);

function isExternalSource(source: string): boolean {
  return /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(source);
}

function decodePath(path: string): string {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}

function findImageFile(source: string, context: MarkdownRenderContext): TFile | null {
  // Try the full name first: a vault filename can contain a literal # or ?.
  const paths = [decodePath(source), decodePath(source.replace(/[?#].*$/, ''))];
  for (const path of new Set(paths)) {
    const file = context.app.metadataCache.getFirstLinkpathDest(path, context.sourcePath);
    if (file) return file;
  }
  return null;
}

function mimeTypeForPath(path: string): string | undefined {
  return mimeTypeForExtension(path.replace(/[?#].*$/, '').split('.').pop() || '');
}

function mimeTypeForExtension(extension: string): string | undefined {
  const normalized = extension.toLowerCase();
  return Object.prototype.hasOwnProperty.call(IMAGE_MIME_TYPES, normalized)
    ? IMAGE_MIME_TYPES[normalized]
    : undefined;
}

/** Whether a vault file is an image that rendered notes may embed. */
export function isImageFile(file: Pick<TFile, 'extension'>): boolean {
  return mimeTypeForExtension(file.extension) !== undefined;
}

function encodeDataUrl(buffer: ArrayBuffer, mimeType: string): string {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return `data:${mimeType};base64,${btoa(binary)}`;
}

function readImage(file: TFile, context: MarkdownRenderContext, mimeType: string): Promise<string> {
  let cache = imageCaches.get(context.app);
  if (!cache) {
    cache = new Map();
    imageCaches.set(context.app, cache);
  }
  const existing = cache.get(file.path);
  if (existing && existing.mtime === file.stat.mtime && existing.size === file.stat.size) {
    // Move the entry to the end so images in the current note are evicted last.
    cache.delete(file.path);
    cache.set(file.path, existing);
    return existing.dataUrl;
  }

  const dataUrl = context.app.vault.readBinary(file).then(buffer => encodeDataUrl(buffer, mimeType));
  const entry = { mtime: file.stat.mtime, size: file.stat.size, dataUrl };
  cache.delete(file.path);
  cache.set(file.path, entry);
  let cachedBytes = 0;
  cache.forEach((cached) => { cachedBytes += cached.size; });
  for (const [path, cached] of cache) {
    if (cache.size <= 1 || (cache.size <= MAX_CACHED_IMAGES && cachedBytes <= MAX_CACHED_BYTES)) break;
    cache.delete(path);
    cachedBytes -= cached.size;
  }
  // Do not keep a rejected promise: a later render can retry a temporarily unavailable file.
  dataUrl.catch(() => {
    if (cache?.get(file.path) === entry) cache.delete(file.path);
  });
  return dataUrl;
}

async function embedImage(
  node: HtmlNode,
  context?: MarkdownRenderContext,
  resolvedFile?: TFile | null,
): Promise<void> {
  const properties = node.properties || (node.properties = {});
  if (typeof properties.src !== 'string') return;
  const source = properties.src.trim();
  if (!source || isExternalSource(source) || !context) return;

  // A broken image should still identify the attachment instead of silently disappearing.
  if (!properties.alt) properties.alt = decodePath(source);
  try {
    const file = resolvedFile === undefined ? findImageFile(source, context) : resolvedFile;
    if (!file) {
      context.onAssetWarning?.({ source, reason: 'not-found' });
      return;
    }
    const mimeType = mimeTypeForExtension(file.extension);
    if (!mimeType) {
      context.onAssetWarning?.({ source, reason: 'unsupported' });
      return;
    }
    properties.src = await readImage(file, context, mimeType);
  } catch (error) {
    context.onAssetWarning?.({ source, reason: 'read-failed', error });
  }
}

async function wikiImage(
  value: string,
  context?: MarkdownRenderContext,
): Promise<HtmlNode | null> {
  const [link, ...aliases] = value.split('|');
  const source = link.trim();
  if (!source || isExternalSource(source)) return null;
  let file: TFile | null | undefined;
  try {
    file = context ? findImageFile(source, context) : undefined;
  } catch (error) {
    context?.onAssetWarning?.({ source, reason: 'read-failed', error });
  }
  // Leave note transclusions and ordinary wiki links as text; this is an image transformer.
  if (!mimeTypeForPath(source) && !(file && mimeTypeForExtension(file.extension))) return null;

  const alias = aliases.join('|').trim();
  const dimensions = alias.match(/^([1-9]\d*)(?:x([1-9]\d*))?$/i);
  const properties: Record<string, unknown> = {
    src: source,
    alt: alias && !dimensions ? alias : source,
  };
  if (dimensions) {
    properties.width = Number(dimensions[1]);
    if (dimensions[2]) properties.height = Number(dimensions[2]);
  }
  const image: HtmlNode = { type: 'element', tagName: 'img', properties, children: [] };
  await embedImage(image, context, file);
  return image;
}

async function replaceWikiImages(node: HtmlNode, context?: MarkdownRenderContext): Promise<HtmlNode[]> {
  const value = node.value || '';
  const pattern = /!\[\[([^\]\n]+)\]\]/g;
  const children: HtmlNode[] = [];
  let offset = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(value)) !== null) {
    const image = await wikiImage(match[1], context);
    if (!image) continue;
    if (match.index > offset) children.push({ type: 'text', value: value.slice(offset, match.index) });
    children.push(image);
    offset = pattern.lastIndex;
  }
  if (offset === 0) return [node];
  if (offset < value.length) children.push({ type: 'text', value: value.slice(offset) });
  return children;
}

/** Embed vault images so preview, clipboard and external-browser printing use the same bytes. */
export async function resolveMarkdownAssets(node: HtmlNode, context?: MarkdownRenderContext): Promise<void> {
  if (node.tagName && SKIPPED_ELEMENTS.has(node.tagName)) return;
  if (node.tagName === 'img') await embedImage(node, context);
  if (!node.children) return;

  const children: HtmlNode[] = [];
  for (const child of node.children) {
    if (child.type === 'text') {
      children.push(...await replaceWikiImages(child, context));
    } else {
      await resolveMarkdownAssets(child, context);
      children.push(child);
    }
  }
  node.children = children;
}
