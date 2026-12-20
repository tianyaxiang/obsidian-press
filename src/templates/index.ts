import { createWeChatTemplate } from './types';
import { literaryInkTemplate } from './literary-ink';
import { literaryMagazineTemplate } from './literary-magazine';
import { aliOrangeTemplate } from './ali-orange';
import { lakeblueTemplate } from './lakeblue';
import { classicBlueTemplate } from './classic-blue';
import { classicBluePdfTemplate } from './classic-blue-pdf';
import { basicSimpleTemplate } from './basic-simple';
import { businessProTemplate } from './business-pro';
import { literaryClassicTemplate } from './literary-classic';
import { lifestyleFreshTemplate } from './lifestyle-fresh';
import { educationAcademicTemplate } from './education-academic';
import { macaronPinkTemplate } from './macaron-pink';
import { macaronBlueTemplate } from './macaron-blue';
import { macaronGreenTemplate } from './macaron-green';
import { macaronYellowTemplate } from './macaron-yellow';
import { macaronPurpleTemplate } from './macaron-purple';
import { creativeMindTemplate } from './creative-mind';
import { orangeInsightTemplate } from './orange-insight';
import { techModernWhiteTemplate } from './tech-modern-white';
import { notebooklmTemplate } from './notebooklm';
import { notebooklmReadingTemplate } from './notebooklm-reading';
import { pressTimesTemplate } from './press-times';
import { pressFinancialTemplate } from './press-financial';
import { techBlueprintTemplate } from './tech-blueprint';
import { literaryGardenTemplate } from './literary-garden';
import { businessMinimalTemplate } from './business-minimal';
import { pressColumnTemplate } from './press-column';
import { lifestyleWarmthTemplate } from './lifestyle-warmth';
import { literaryPoeticTemplate } from './literary-poetic';
import { darkMinimalTemplate } from './dark-minimal';
import { darkNeonTemplate } from './dark-neon';
import { retroTypewriterTemplate } from './retro-typewriter';
import { literaryWabisabiTemplate } from './literary-wabisabi';
import { lifestyleUrbanTemplate } from './lifestyle-urban';
import { pressMorningTemplate } from './press-morning';
import { pressWeekendTemplate } from './press-weekend';
import { pressGlobalTemplate } from './press-global';
import { financeDataTemplate } from './finance-data';
import { financeWealthTemplate } from './finance-wealth';
import { financeMarketTemplate } from './finance-market';
import { orangeSunriseTemplate } from './orange-sunrise';
import { orangeEmberTemplate } from './orange-ember';
import { orangeTangerineTemplate } from './orange-tangerine';
import { headingRibbonTemplate } from './heading-ribbon';
import { headingBracketTemplate } from './heading-bracket';
import { headingCenterRedTemplate } from './heading-center-red';
import { headingCenterTealTemplate } from './heading-center-teal';
import { headingCenterRedTemplateV2 } from './heading-center-red-1';
import { headingCenterTealTemplateV2 } from './heading-center-teal-1';
import { headingCenterIndigoTemplate } from './heading-center-indigo';
import type { Template } from '../types';

// 导出所有模板定义
export { literaryInkTemplate } from './literary-ink';
export { literaryMagazineTemplate } from './literary-magazine';
export { aliOrangeTemplate } from './ali-orange';
export { lakeblueTemplate } from './lakeblue';
export { classicBlueTemplate } from './classic-blue';
export { classicBluePdfTemplate } from './classic-blue-pdf';
export { basicSimpleTemplate } from './basic-simple';
export { businessProTemplate } from './business-pro';
export { literaryClassicTemplate } from './literary-classic';
export { lifestyleFreshTemplate } from './lifestyle-fresh';
export { educationAcademicTemplate } from './education-academic';
export { macaronPinkTemplate } from './macaron-pink';
export { macaronBlueTemplate } from './macaron-blue';
export { macaronGreenTemplate } from './macaron-green';
export { macaronYellowTemplate } from './macaron-yellow';
export { macaronPurpleTemplate } from './macaron-purple';
export { creativeMindTemplate } from './creative-mind';
export { orangeInsightTemplate } from './orange-insight';
export { techModernWhiteTemplate } from './tech-modern-white';
export { notebooklmTemplate } from './notebooklm';
export { notebooklmReadingTemplate } from './notebooklm-reading';
export { pressTimesTemplate } from './press-times';
export { pressFinancialTemplate } from './press-financial';
export { techBlueprintTemplate } from './tech-blueprint';
export { literaryGardenTemplate } from './literary-garden';
export { businessMinimalTemplate } from './business-minimal';
export { pressColumnTemplate } from './press-column';
export { lifestyleWarmthTemplate } from './lifestyle-warmth';
export { literaryPoeticTemplate } from './literary-poetic';
export { darkMinimalTemplate } from './dark-minimal';
export { darkNeonTemplate } from './dark-neon';
export { retroTypewriterTemplate } from './retro-typewriter';
export { literaryWabisabiTemplate } from './literary-wabisabi';
export { lifestyleUrbanTemplate } from './lifestyle-urban';
export { pressMorningTemplate } from './press-morning';
export { pressWeekendTemplate } from './press-weekend';
export { pressGlobalTemplate } from './press-global';
export { financeDataTemplate } from './finance-data';
export { financeWealthTemplate } from './finance-wealth';
export { financeMarketTemplate } from './finance-market';
export { orangeSunriseTemplate } from './orange-sunrise';
export { orangeEmberTemplate } from './orange-ember';
export { orangeTangerineTemplate } from './orange-tangerine';
export { headingRibbonTemplate } from './heading-ribbon';
export { headingBracketTemplate } from './heading-bracket';
export { headingCenterRedTemplate } from './heading-center-red';
export { headingCenterTealTemplate } from './heading-center-teal';
export { headingCenterIndigoTemplate } from './heading-center-indigo';
export { WECHAT_BASE_CSS } from './base';
export type { WeChatTemplateDefinition } from './types';

// 所有内置微信模板（按分类组织）
const wechatTemplateDefinitions = [
  // 基础
  basicSimpleTemplate,
  headingRibbonTemplate,
  headingBracketTemplate,
  headingCenterRedTemplate,
  headingCenterRedTemplateV2,
  headingCenterTealTemplateV2,
  headingCenterTealTemplate,
  headingCenterIndigoTemplate,

  // 技术
  techBlueprintTemplate,
  techModernWhiteTemplate,

  // 商务
  businessMinimalTemplate,
  businessProTemplate,
  aliOrangeTemplate,
  orangeInsightTemplate,
  orangeSunriseTemplate,
  orangeEmberTemplate,
  orangeTangerineTemplate,

  // 文艺
  literaryPoeticTemplate,
  literaryWabisabiTemplate,
  literaryGardenTemplate,
  literaryInkTemplate,
  literaryMagazineTemplate,
  literaryClassicTemplate,

  // 报刊
  pressTimesTemplate,
  pressFinancialTemplate,
  pressColumnTemplate,
  pressMorningTemplate,
  pressWeekendTemplate,
  pressGlobalTemplate,

  // 生活
  lifestyleUrbanTemplate,
  lifestyleWarmthTemplate,
  lifestyleFreshTemplate,
  creativeMindTemplate,

  // 教育
  educationAcademicTemplate,
  notebooklmTemplate,
  notebooklmReadingTemplate,

  // 财经
  financeDataTemplate,
  financeWealthTemplate,
  financeMarketTemplate,

  // 暗色系
  darkMinimalTemplate,
  darkNeonTemplate,

  // 复古
  retroTypewriterTemplate,

  // 蓝色系
  classicBlueTemplate,
  classicBluePdfTemplate,
  lakeblueTemplate,

  // 马卡龙
  macaronPinkTemplate,
  macaronBlueTemplate,
  macaronGreenTemplate,
  macaronYellowTemplate,
  macaronPurpleTemplate,
];

// 生成完整的模板对象
export function getAllWeChatTemplates(): Template[] {
  return wechatTemplateDefinitions.map(createWeChatTemplate);
}

// 根据ID获取模板
export function getWeChatTemplateById(id: string): Template | undefined {
  const definition = wechatTemplateDefinitions.find(t => t.id === id);
  return definition ? createWeChatTemplate(definition) : undefined;
}

// 获取模板定义（不包含完整Template结构）
export function getWeChatTemplateDefinitionById(id: string) {
  return wechatTemplateDefinitions.find(t => t.id === id);
}
