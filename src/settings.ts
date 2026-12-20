import type { PdfSettings } from './types';
import { getWeChatTemplateDefinitionById } from './templates';

export interface ObsidianPressSettings {
  selectedTemplateId: string;
  exportTarget: 'pdf' | 'wechat';
  pdfSettings: PdfSettings;
  wechatApi: WeChatApiSettings;
}

export interface WeChatApiSettings {
  appId: string;
  appSecret: string;
  author: string;
}

export const DEFAULT_SETTINGS: ObsidianPressSettings = {
  selectedTemplateId: 'wechat-basic-simple',
  exportTarget: 'wechat',
  pdfSettings: {
    pageSize: 'A4',
    customWidth: 210,
    customHeight: 297,
    header: '',
    footer: '',
    lineColor: '#1e88e5',
    margins: { top: 10, right: 15, bottom: 10, left: 15 },
  },
  wechatApi: { appId: '', appSecret: '', author: '' },
};

const PAGE_SIZES: PdfSettings['pageSize'][] = ['A4', 'A3', 'B5', 'Letter', 'Legal', 'custom'];

function asRecord(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as Record<string, unknown>
    : {};
}

function normalizeNumber(value: unknown, fallback: number, min: number, max: number): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(max, Math.max(min, value))
    : fallback;
}

function normalizeColor(value: unknown): string {
  if (typeof value !== 'string') return DEFAULT_SETTINGS.pdfSettings.lineColor;
  const color = value.trim().toLowerCase();
  if (/^#[0-9a-f]{6}$/.test(color)) return color;
  if (/^#[0-9a-f]{3}$/.test(color)) {
    return '#' + color.slice(1).split('').map(char => char + char).join('');
  }
  return DEFAULT_SETTINGS.pdfSettings.lineColor;
}

/** Restore older or malformed saved settings without sharing mutable defaults. */
export function normalizeSettings(raw: unknown): ObsidianPressSettings {
  const saved = asRecord(raw);
  const pdf = asRecord(saved.pdfSettings);
  const margins = asRecord(pdf.margins);
  const wechatApi = asRecord(saved.wechatApi);
  const text = (value: unknown) => typeof value === 'string' ? value.trim() : '';
  const defaults = DEFAULT_SETTINGS.pdfSettings;
  const templateId = typeof saved.selectedTemplateId === 'string' ? saved.selectedTemplateId.trim() : '';
  const pageSize = PAGE_SIZES.find(size => size === pdf.pageSize) || defaults.pageSize;

  return {
    selectedTemplateId: getWeChatTemplateDefinitionById(templateId)
      ? templateId
      : DEFAULT_SETTINGS.selectedTemplateId,
    exportTarget: saved.exportTarget === 'pdf' || saved.exportTarget === 'wechat'
      ? saved.exportTarget
      : DEFAULT_SETTINGS.exportTarget,
    pdfSettings: {
      pageSize,
      customWidth: normalizeNumber(pdf.customWidth, defaults.customWidth, 50, 1000),
      customHeight: normalizeNumber(pdf.customHeight, defaults.customHeight, 50, 1500),
      header: typeof pdf.header === 'string' ? pdf.header : defaults.header,
      footer: typeof pdf.footer === 'string' ? pdf.footer : defaults.footer,
      lineColor: normalizeColor(pdf.lineColor),
      margins: {
        top: normalizeNumber(margins.top, defaults.margins.top, 0, 100),
        right: normalizeNumber(margins.right, defaults.margins.right, 0, 100),
        bottom: normalizeNumber(margins.bottom, defaults.margins.bottom, 0, 100),
        left: normalizeNumber(margins.left, defaults.margins.left, 0, 100),
      },
    },
    wechatApi: {
      appId: text(wechatApi.appId),
      appSecret: text(wechatApi.appSecret),
      author: text(wechatApi.author),
    },
  };
}
