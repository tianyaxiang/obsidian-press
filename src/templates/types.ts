import type { Template, WeChatStyleSettings } from '../types';

export interface WeChatTemplateDefinition {
  id: string;
  name: string;
  description: string;
  css: string;
  category?: string;
  variables?: Array<{
    name: string;
    type: 'color' | 'number' | 'text';
    defaultValue: any;
    description: string;
  }>;
  defaultStyleSettings?: Partial<WeChatStyleSettings>;
}

export function createWeChatTemplate(definition: WeChatTemplateDefinition): Template {
  return {
    id: definition.id,
    name: definition.name,
    description: definition.description,
    type: 'wechat',
    css: definition.css,
    htmlStructure: `<div class="wechat-article">{{content}}</div>`,
    variables: definition.variables || [],
    category: definition.category || 'wechat',
    author: 'System',
    createdAt: new Date(),
    updatedAt: new Date(),
    isBuiltIn: true,
    defaultStyleSettings: definition.defaultStyleSettings
  };
}