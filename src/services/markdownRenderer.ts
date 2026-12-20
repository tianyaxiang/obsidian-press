/**
 * Markdown → HTML Renderer
 *
 * Converts Markdown to HTML using the unified/remark/rehype pipeline.
 */

import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import rehypeKatex from 'rehype-katex';
import { resolveMarkdownAssets } from './markdownAssets';
import type { HtmlNode, MarkdownRenderContext } from './markdownAssets';

export type { MarkdownAssetWarning, MarkdownRenderContext } from './markdownAssets';

// The exported PDF page runs in a real browser, so keep raw HTML but drop what Obsidian would never execute.
const ACTIVE_ELEMENTS = new Set(['script', 'base', 'meta']);
const URL_PROPERTIES = new Set(['href', 'src', 'action', 'formAction', 'xLinkHref', 'data', 'poster']);

function stripActiveContent(node: HtmlNode) {
  if (!node.children) return;
  node.children = node.children.filter(child => !(child.tagName && ACTIVE_ELEMENTS.has(child.tagName)));
  for (const child of node.children) {
    const properties = child.properties || {};
    for (const [name, value] of Object.entries(properties)) {
      // Browsers ignore control characters and whitespace inside a scheme, e.g. "java\tscript:".
      const url = typeof value === 'string' ? value.replace(/[\u0000- ]/g, '') : '';
      if (/^on/i.test(name) || name === 'srcDoc' || (URL_PROPERTIES.has(name) && /^(?:javascript|vbscript):/i.test(url))) {
        delete properties[name];
      }
    }
    stripActiveContent(child);
  }
}

function rehypeStripActiveContent() {
  return (tree: HtmlNode) => stripActiveContent(tree);
}

function rehypeVaultAssets() {
  return (tree: HtmlNode, file: { data: Record<string, unknown> }) =>
    resolveMarkdownAssets(tree, file.data.markdownContext as MarkdownRenderContext | undefined);
}

function createProcessor() {
  return unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeStripActiveContent)
    .use(rehypeVaultAssets)
    .use(rehypeKatex)
    .use(rehypeStringify);
}

const processor = createProcessor();

function withoutFrontmatter(markdown: string): string {
  const opening = /^\uFEFF?---[ \t]*\r?\n/.exec(markdown);
  if (!opening) return markdown;
  const remaining = markdown.slice(opening[0].length);
  const closing = /^(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/m.exec(remaining);
  // An unclosed leading separator is ordinary Markdown, so preserve it.
  return closing ? remaining.slice(closing.index + closing[0].length) : markdown;
}

/**
 * Render Markdown string to HTML
 */
export async function renderMarkdownToHtml(markdown: string, context?: MarkdownRenderContext): Promise<string> {
  const result = await processor.process({ value: withoutFrontmatter(markdown), data: { markdownContext: context } });
  return String(result);
}
