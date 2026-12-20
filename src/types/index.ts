/**
 * NotionPress — Shared Types
 *
 * Self-contained type definitions for the extension.
 * Derived from markdown-editor/src/types to avoid cross-project imports.
 */

// ============================================================================
// Template Types
// ============================================================================

export interface TemplateVariable {
  name: string;
  type: 'text' | 'color' | 'number' | 'boolean';
  defaultValue: any;
  description: string;
  required?: boolean;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  type: 'html' | 'wechat';
  css: string;
  htmlStructure: string;
  variables: TemplateVariable[];
  preview?: string;
  category?: string;
  author?: string;
  createdAt: Date;
  updatedAt: Date;
  isBuiltIn?: boolean;
  defaultStyleSettings?: Partial<WeChatStyleSettings>;
}

export interface WeChatStyleSettings {
  themeColor: string;
  fontSize: number;
  textAlign: 'left' | 'center' | 'justify';
  lineHeight: number;
}
// ============================================================================
// Export Types
// ============================================================================

export interface PdfSettings {
  pageSize: 'A4' | 'A3' | 'B5' | 'Letter' | 'Legal' | 'custom';
  customWidth: number;
  customHeight: number;
  header: string;
  footer: string;
  lineColor: string;
  margins: { top: number; right: number; bottom: number; left: number };
}
