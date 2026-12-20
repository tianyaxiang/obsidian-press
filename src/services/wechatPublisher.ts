/**
 * WeChat Publisher
 *
 * Creates a draft in the WeChat Official Account backend through the official API:
 * access_token → upload body images (media/uploadimg) → cover (material/add_material) → draft/add.
 *
 * HTTP is injected so Obsidian can pass requestUrl (which bypasses CORS) and tests can pass a fake.
 */

const API_BASE = 'https://api.weixin.qq.com/cgi-bin';
/** Refresh a little early so a token never expires between the check and the request. */
const TOKEN_MARGIN_MS = 5 * 60 * 1000;
const MAX_BODY_IMAGE_BYTES = 1024 * 1024;

export interface HttpRequest {
  url: string;
  method: 'GET' | 'POST';
  body?: string | ArrayBuffer;
  contentType?: string;
}

export interface HttpResponse {
  status: number;
  arrayBuffer: ArrayBuffer;
  headers: Record<string, string>;
}

export type HttpClient = (request: HttpRequest) => Promise<HttpResponse>;

export interface WeChatCredentials {
  appId: string;
  appSecret: string;
}

export interface WeChatDraft {
  title: string;
  author?: string;
  digest?: string;
  /** Article HTML with inline styles; images may be data:, http(s): or already on mmbiz. */
  html: string;
}

export interface PublishResult {
  mediaId: string;
  uploadedImages: number;
}

interface ImageData {
  bytes: Uint8Array;
  mimeType: string;
}

const ERROR_HINTS: Record<number, string> = {
  40001: 'AppSecret 错误或 access_token 已失效',
  40013: 'AppID 无效',
  40125: 'AppSecret 无效',
  40164: '当前 IP 不在公众号后台的 IP 白名单中（设置与开发 → 基本配置 → IP白名单）',
  45009: '接口调用次数已达今日上限',
  48001: '公众号未获得该接口权限（需认证的订阅号或服务号）',
  40007: '封面素材 media_id 无效',
  45002: '正文内容超出长度限制',
};

export class WeChatApiError extends Error {
  constructor(readonly errcode: number, errmsg: string) {
    super(`${ERROR_HINTS[errcode] ?? errmsg}（errcode ${errcode}）`);
    this.name = 'WeChatApiError';
  }
}

const tokenCache = new Map<string, { token: string; expiresAt: number }>();

export class WeChatPublisher {
  constructor(
    private readonly http: HttpClient,
    private readonly credentials: WeChatCredentials,
    private readonly now: () => number = Date.now,
  ) {}

  async publishDraft(draft: WeChatDraft): Promise<PublishResult> {
    if (!draft.title.trim()) throw new Error('文章标题不能为空');
    const doc = new DOMParser().parseFromString(`<body>${draft.html}</body>`, 'text/html');
    const images = Array.from(doc.querySelectorAll('img'));
    let cover: ImageData | null = null;
    let uploadedImages = 0;
    const uploaded = new Map<string, string>();

    for (const img of images) {
      const src = img.getAttribute('src') || '';
      if (!src) continue;
      if (isWeChatImage(src)) {
        // Already hosted by WeChat: only download it if it has to become the cover.
        cover ??= await this.loadImage(src);
        continue;
      }
      const data = await this.loadImage(src);
      cover ??= data;
      let url = uploaded.get(src);
      if (!url) {
        url = await this.uploadBodyImage(data);
        uploaded.set(src, url);
        uploadedImages++;
      }
      img.setAttribute('src', url);
    }

    if (!cover) throw new Error('公众号草稿需要封面：请在文章中至少插入一张图片，第一张图片将作为封面');
    const thumbMediaId = await this.uploadCover(cover);
    const result = await this.callJson('draft/add', {
      articles: [{
        title: truncate(draft.title.trim(), 64),
        author: truncate(draft.author?.trim() || '', 16),
        digest: truncate(draft.digest?.trim() || '', 120),
        content: doc.body.innerHTML,
        thumb_media_id: thumbMediaId,
        need_open_comment: 0,
        only_fans_can_comment: 0,
      }],
    });
    return { mediaId: String(result.media_id), uploadedImages };
  }

  private async accessToken(): Promise<string> {
    const { appId, appSecret } = this.credentials;
    if (!appId.trim() || !appSecret.trim()) throw new Error('请先在 ObsidianPress 设置中填写公众号 AppID 和 AppSecret');
    const key = `${appId}\n${appSecret}`;
    const cached = tokenCache.get(key);
    if (cached && cached.expiresAt > this.now()) return cached.token;

    const response = await this.http({
      url: `${API_BASE}/stable_token`,
      method: 'POST',
      contentType: 'application/json',
      body: JSON.stringify({ grant_type: 'client_credential', appid: appId.trim(), secret: appSecret.trim() }),
    });
    const json = parseJson(response);
    const token = String(json.access_token || '');
    const expiresIn = Number(json.expires_in) || 7200;
    tokenCache.set(key, { token, expiresAt: this.now() + expiresIn * 1000 - TOKEN_MARGIN_MS });
    return token;
  }

  private async callJson(path: string, payload: unknown): Promise<Record<string, unknown>> {
    const token = await this.accessToken();
    return parseJson(await this.http({
      url: apiUrl(path, token),
      method: 'POST',
      contentType: 'application/json',
      body: JSON.stringify(payload),
    }));
  }

  private async callMultipart(path: string, image: ImageData): Promise<Record<string, unknown>> {
    const token = await this.accessToken();
    const { body, contentType } = buildMultipart(image);
    return parseJson(await this.http({
      url: apiUrl(path, token),
      method: 'POST',
      contentType,
      body,
    }));
  }

  private async uploadBodyImage(image: ImageData): Promise<string> {
    if (image.bytes.byteLength > MAX_BODY_IMAGE_BYTES) {
      throw new Error(`正文图片超过 1MB（${(image.bytes.byteLength / 1024 / 1024).toFixed(1)}MB），请压缩后再发布`);
    }
    if (!/^image\/(?:jpeg|png)$/.test(image.mimeType)) {
      throw new Error(`公众号正文图片仅支持 JPG/PNG，当前为 ${image.mimeType}`);
    }
    const json = await this.callMultipart('media/uploadimg', image);
    return String(json.url);
  }

  private async uploadCover(image: ImageData): Promise<string> {
    const json = await this.callMultipart('material/add_material?type=image', image);
    return String(json.media_id);
  }

  private async loadImage(src: string): Promise<ImageData> {
    if (src.startsWith('data:')) return decodeDataUrl(src);
    if (!/^https?:\/\//i.test(src)) throw new Error(`无法读取图片：${src}`);
    const response = await this.http({ url: src, method: 'GET' });
    if (response.status >= 400) throw new Error(`下载图片失败（HTTP ${response.status}）：${src}`);
    const header = Object.entries(response.headers).find(([name]) => name.toLowerCase() === 'content-type')?.[1];
    const bytes = new Uint8Array(response.arrayBuffer);
    return { bytes, mimeType: sniffMimeType(bytes) || header?.split(';')[0].trim().toLowerCase() || 'image/jpeg' };
  }
}

function apiUrl(path: string, token: string): string {
  return `${API_BASE}/${path}${path.includes('?') ? '&' : '?'}access_token=${encodeURIComponent(token)}`;
}

function isWeChatImage(src: string): boolean {
  return /^https?:\/\/mmbiz\.(?:qpic|qlogo)\.cn\//i.test(src);
}

function parseJson(response: HttpResponse): Record<string, unknown> {
  const text = new TextDecoder().decode(response.arrayBuffer);
  let json: Record<string, unknown>;
  try {
    json = JSON.parse(text);
  } catch {
    throw new Error(`公众号接口返回了无法解析的内容（HTTP ${response.status}）`);
  }
  const errcode = Number(json.errcode || 0);
  if (errcode) throw new WeChatApiError(errcode, String(json.errmsg || ''));
  return json;
}

function decodeDataUrl(src: string): ImageData {
  const match = src.match(/^data:([^;,]+)?((?:;[^;,]*)*?),(.*)$/s);
  if (!match) throw new Error('图片数据格式无效');
  const payload = match[3];
  const binary = /;base64/i.test(match[2]) ? atob(payload) : decodeURIComponent(payload);
  const bytes = Uint8Array.from(binary, char => char.charCodeAt(0));
  return { bytes, mimeType: sniffMimeType(bytes) || (match[1] || 'image/png').toLowerCase() };
}

/** Prefer magic bytes: vault extensions and server headers are not always accurate. */
function sniffMimeType(bytes: Uint8Array): string | null {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'image/jpeg';
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return 'image/png';
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return 'image/gif';
  if (bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return 'image/webp';
  return null;
}

const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg', 'image/png': 'png', 'image/gif': 'gif', 'image/webp': 'webp', 'image/bmp': 'bmp',
};

function buildMultipart(image: ImageData): { body: ArrayBuffer; contentType: string } {
  const boundary = `----ObsidianPress${Math.random().toString(16).slice(2)}`;
  const filename = `image.${EXTENSIONS[image.mimeType] ?? 'jpg'}`;
  const encoder = new TextEncoder();
  const head = encoder.encode(
    `--${boundary}\r\nContent-Disposition: form-data; name="media"; filename="${filename}"\r\n`
    + `Content-Type: ${image.mimeType}\r\n\r\n`,
  );
  const tail = encoder.encode(`\r\n--${boundary}--\r\n`);
  const body = new Uint8Array(head.byteLength + image.bytes.byteLength + tail.byteLength);
  body.set(head, 0);
  body.set(image.bytes, head.byteLength);
  body.set(tail, head.byteLength + image.bytes.byteLength);
  return { body: body.buffer, contentType: `multipart/form-data; boundary=${boundary}` };
}

function truncate(text: string, length: number): string {
  return Array.from(text).slice(0, length).join('');
}
