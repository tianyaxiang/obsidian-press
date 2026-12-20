/**
 * WeChat Exporter
 *
 * Copies template-styled HTML to the clipboard so users can paste
 * it directly into the WeChat Official Account editor.
 *
 * Key: WeChat strips <style> tags, so all styles must be inlined.
 */

interface StyleRule {
  selector: string;
  styles: string;
}

interface Declaration {
  property: string;
  value: string;
}

interface CounterRule {
  selector: string;
  reset: boolean;
  values: Map<string, number>;
}

type PseudoPosition = 'before' | 'after';

const PSEUDO_ELEMENT = /::?(before|after)\b/i;

/**
 * Inline all CSS rules into element style attributes.
 * This is necessary because WeChat's editor strips <style> blocks.
 */
function inlineStyles(html: string, css: string): string {
  const doc = new DOMParser().parseFromString(cleanHTMLForWeChat(html), 'text/html');
  const rules = extractCSSRules(css);

  // Wrap h1-h6 content in spans to support template styles like "h1 span"
  const headings = doc.querySelectorAll('h1, h2, h3, h4, h5, h6');
  headings.forEach((heading) => {
    if (heading.children.length === 1 && heading.children[0].tagName.toLowerCase() === 'span') return;
    const span = doc.createElement('span');
    while (heading.firstChild) span.appendChild(heading.firstChild);
    heading.appendChild(span);
  });

  for (const rule of rules) {
    if (PSEUDO_ELEMENT.test(rule.selector)) continue;
    for (const element of querySelectorAllSafe(doc, rule.selector)) {
      const existingStyle = element.getAttribute('style') || '';
      element.setAttribute('style', existingStyle ? `${existingStyle}; ${rule.styles}` : rule.styles);
    }
  }

  insertPseudoElements(doc, rules);

  // WeChat's editor collapses code line breaks and indentation unless white-space is inline.
  doc.querySelectorAll('pre, pre code').forEach((element) => {
    const style = element.getAttribute('style') || '';
    if (!/(?:^|;)\s*white-space\s*:/i.test(style)) {
      element.setAttribute('style', style ? `${style}; white-space: pre` : 'white-space: pre');
    }
  });

  return doc.body.innerHTML;
}

function querySelectorAllSafe(doc: Document, selector: string): Element[] {
  try {
    return Array.from(doc.querySelectorAll(selector));
  } catch {
    // Pseudo-elements such as ::marker cannot be matched by querySelectorAll.
    return [];
  }
}

/** Split a declaration block on semicolons outside strings and parentheses. */
function parseDeclarations(styles: string): Declaration[] {
  const declarations: Declaration[] = [];
  let current = '';
  let quote = '';
  let depth = 0;
  const push = () => {
    const colon = current.indexOf(':');
    if (colon > 0) {
      declarations.push({
        property: current.slice(0, colon).trim().toLowerCase(),
        value: current.slice(colon + 1).trim(),
      });
    }
    current = '';
  };

  for (let index = 0; index < styles.length; index++) {
    const char = styles[index];
    if (char === '\\') {
      current += char + (styles[++index] ?? '');
      continue;
    }
    if (quote) {
      if (char === quote) quote = '';
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === '(') {
      depth++;
    } else if (char === ')') {
      depth = Math.max(0, depth - 1);
    } else if (char === ';' && depth === 0) {
      push();
      continue;
    }
    current += char;
  }
  push();
  return declarations;
}

/** Turn ::before/::after rules into real nodes, since WeChat cannot render generated content. */
function insertPseudoElements(doc: Document, rules: StyleRule[]) {
  const counterRules = collectCounterRules(rules);
  const counterValues = new Map<string, Map<Element, number>>();
  const counterValue = (element: Element, name: string) => {
    const parent = element.parentElement;
    if (element.tagName === 'LI' && parent && (parent.tagName === 'OL' || parent.tagName === 'UL')) {
      // List counters restart in every list, including nested ones.
      const items = Array.from(parent.children).filter(child => child.tagName === 'LI');
      const start = parent.tagName === 'OL' ? parseInt(parent.getAttribute('start') || '1', 10) : 1;
      return items.indexOf(element) + (Number.isFinite(start) ? start : 1);
    }
    let values = counterValues.get(name);
    if (!values) {
      values = evaluateCounter(doc, name, counterRules);
      counterValues.set(name, values);
    }
    return values.get(element) ?? 0;
  };

  // Collect every match before inserting nodes, so new children cannot change :first-child or counters.
  const pseudoDeclarations = new Map<Element, Record<PseudoPosition, Declaration[]>>();
  for (const rule of rules) {
    const match = rule.selector.match(PSEUDO_ELEMENT);
    if (!match) continue;
    const position = match[1].toLowerCase() as PseudoPosition;
    const declarations = parseDeclarations(rule.styles);
    for (const element of querySelectorAllSafe(doc, rule.selector.replace(PSEUDO_ELEMENT, '').trim() || '*')) {
      let entry = pseudoDeclarations.get(element);
      if (!entry) {
        entry = { before: [], after: [] };
        pseudoDeclarations.set(element, entry);
      }
      entry[position].push(...declarations);
    }
  }

  const insertions: Array<{ element: Element; position: PseudoPosition; node: HTMLElement }> = [];
  pseudoDeclarations.forEach((entry, element) => {
    (['before', 'after'] as PseudoPosition[]).forEach((position) => {
      const declarations = entry[position];
      const contentDeclaration = declarations.filter(declaration => declaration.property === 'content').pop();
      const content = contentDeclaration && evaluateContent(contentDeclaration.value, element, counterValue);
      if (content === null || content === undefined) return;

      const styles = declarations
        .filter(declaration => !['content', 'counter-increment', 'counter-reset'].includes(declaration.property))
        .map(declaration => `${declaration.property}: ${declaration.value}`);
      const node = doc.createElement(element.tagName === 'LI' ? 'span' : 'section');
      node.setAttribute('style', ['display: inline-block', ...styles].join('; '));
      node.textContent = content;
      insertions.push({ element, position, node });
    });
  });
  insertions.forEach(({ element, position, node }) => {
    if (position === 'before') element.prepend(node);
    else element.append(node);
  });
}

function collectCounterRules(rules: StyleRule[]): CounterRule[] {
  const counterRules: CounterRule[] = [];
  for (const rule of rules) {
    const selector = rule.selector.replace(PSEUDO_ELEMENT, '').trim() || '*';
    for (const declaration of parseDeclarations(rule.styles)) {
      const reset = declaration.property === 'counter-reset';
      if (!reset && declaration.property !== 'counter-increment') continue;
      const values = new Map<string, number>();
      const parts = declaration.value.split(/\s+/).filter(Boolean);
      for (let index = 0; index < parts.length; index++) {
        const name = parts[index];
        if (/^none$/i.test(name)) continue;
        let amount = reset ? 0 : 1;
        if (/^[-+]?\d+$/.test(parts[index + 1] || '')) amount = parseInt(parts[++index], 10);
        values.set(name, amount);
      }
      counterRules.push({ selector, reset, values });
    }
  }
  return counterRules;
}

/** Follow counter-reset and counter-increment in document order, as a browser does for headings. */
function evaluateCounter(doc: Document, name: string, counterRules: CounterRule[]): Map<Element, number> {
  const relevant = counterRules
    .filter(rule => rule.values.has(name))
    .map(rule => ({ rule, elements: new Set(querySelectorAllSafe(doc, rule.selector)) }));
  const values = new Map<Element, number>();
  let value = 0;
  for (const element of Array.from(doc.body.querySelectorAll('*'))) {
    for (const reset of [true, false]) {
      for (const { rule, elements } of relevant) {
        if (rule.reset !== reset || !elements.has(element)) continue;
        const amount = rule.values.get(name) || 0;
        value = reset ? amount : value + amount;
      }
    }
    values.set(element, value);
  }
  return values;
}

const CONTENT_TOKEN = /"((?:\\[\s\S]|[^"\\])*)"|'((?:\\[\s\S]|[^'\\])*)'|(counters?)\(([^)]*)\)|attr\(\s*([^)\s]+)\s*\)|([a-z-]+)/gi;

/** Evaluate a CSS content value; null means the pseudo-element is not generated. */
function evaluateContent(
  value: string,
  element: Element,
  counterValue: (element: Element, name: string) => number,
): string | null {
  if (/^(?:none|normal)$/i.test(value.trim())) return null;
  let text = '';
  let match: RegExpExecArray | null;
  CONTENT_TOKEN.lastIndex = 0;
  while ((match = CONTENT_TOKEN.exec(value)) !== null) {
    const [, doubleQuoted, singleQuoted, counterFunction, counterArgs, attribute, keyword] = match;
    if (doubleQuoted !== undefined || singleQuoted !== undefined) {
      text += unescapeCss(doubleQuoted ?? singleQuoted);
    } else if (counterFunction) {
      const args = counterArgs.split(',').map(arg => arg.trim());
      // counters() lists every nesting level; a single level covers the bundled templates.
      const style = counterFunction.toLowerCase() === 'counters' ? args[2] : args[1];
      text += formatCounter(counterValue(element, args[0]), style);
    } else if (attribute) {
      text += element.getAttribute(attribute) || '';
    } else if (keyword?.toLowerCase() === 'open-quote') {
      text += '“';
    } else if (keyword?.toLowerCase() === 'close-quote') {
      text += '”';
    }
  }
  return text;
}

function unescapeCss(text: string): string {
  return text.replace(/\\(?:([\da-f]{1,6})\s?|([\s\S]))/gi, (_match, hex: string | undefined, char: string | undefined) => {
    if (hex) {
      const code = parseInt(hex, 16);
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : '\uFFFD';
    }
    return char === '\n' ? '' : char || '';
  });
}

function formatCounter(value: number, style = 'decimal'): string {
  switch (style.trim().toLowerCase()) {
    case 'decimal-leading-zero':
      return value >= 0 && value < 10 ? `0${value}` : String(value);
    case 'lower-alpha':
    case 'lower-latin':
      return alphabetic(value).toLowerCase();
    case 'upper-alpha':
    case 'upper-latin':
      return alphabetic(value);
    case 'lower-roman':
      return roman(value).toLowerCase();
    case 'upper-roman':
      return roman(value);
    case 'cjk-ideographic':
    case 'simp-chinese-informal':
    case 'trad-chinese-informal':
      return chineseNumber(value);
    default:
      return String(value);
  }
}

function alphabetic(value: number): string {
  if (value < 1) return String(value);
  let result = '';
  for (let remaining = value; remaining > 0; remaining = Math.floor((remaining - 1) / 26)) {
    result = String.fromCharCode(65 + ((remaining - 1) % 26)) + result;
  }
  return result;
}

function roman(value: number): string {
  if (value < 1 || value > 3999) return String(value);
  const numerals: Array<[number, string]> = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let remaining = value;
  return numerals.reduce((result, [amount, numeral]) => {
    while (remaining >= amount) {
      result += numeral;
      remaining -= amount;
    }
    return result;
  }, '');
}

function chineseNumber(value: number): string {
  if (!Number.isInteger(value) || value < 1 || value > 9999) return String(value);
  const digits = '零一二三四五六七八九';
  const units = ['', '十', '百', '千'];
  const places = String(value).split('').map(Number);
  let result = '';
  places.forEach((digit, index) => {
    if (digit) result += digits[digit] + units[places.length - 1 - index];
    else if (!result.endsWith('零')) result += '零';
  });
  result = result.replace(/零+$/, '');
  // 10-19 are written 十, 十一 … rather than 一十, 一十一.
  return result.startsWith('一十') ? result.slice(1) : result;
}

/**
 * Extract CSS rules from CSS string (Ported from markdown-editor)
 */
function extractCSSRules(css: string): StyleRule[] {
  const rules: StyleRule[] = [];
  const cleanCSS = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').trim();
  const ruleRegex = /([^{]+)\{([^{}]*(?:\{[^}]*\}[^{}]*)*)\}/g;
  let match;

  while ((match = ruleRegex.exec(cleanCSS)) !== null) {
    const selector = match[1].trim();
    let styles = match[2].trim();
    if (selector.startsWith('@')) continue;
    styles = styles.replace(/;\s*$/, '').replace(/\s*;\s*/g, '; ').trim();
    if (styles) {
      selector.split(',').forEach(s => rules.push({ selector: s.trim(), styles }));
    }
  }
  return rules;
}

/**
 * Clean HTML for WeChat compatibility (Ported from markdown-editor)
 */
function cleanHTMLForWeChat(html: string): string {
  let cleaned = html
    .replace(/<li([^>]*)>([\s\S]*?)<\/li>/gi, (match, attrs, content) => {
      // Prevent line breaks in list items
      const fixedContent = content
        .replace(/<section([^>]*)>/gi, '<span$1>')
        .replace(/<\/section>/gi, '</span>')
        .replace(/<div([^>]*)>/gi, '<span$1>')
        .replace(/<\/div>/gi, '</span>');
      return `<li${attrs}><span>${fixedContent}</span></li>`;
    })
    .replace(/<div([^>]*)>/gi, '<p$1>')
    .replace(/<\/div>/gi, '</p>')
    .replace(/<p[^>]*><\/p>/gi, '')
    .trim();

  return cleaned;
}
/** Inline template styles so the HTML survives WeChat's editor and draft API. */
export function prepareWeChatHtml(html: string, css: string): string {
  return inlineStyles(html, css);
}

/**
 * Copy styled HTML to clipboard for pasting into WeChat editor
 */
export async function copyForWeChat(html: string, css: string): Promise<boolean> {
  let inlinedHtml: string;
  try {
    inlinedHtml = inlineStyles(html, css);
  } catch (error) {
    console.error('[ObsidianPress] Could not prepare clipboard HTML:', error);
    return false;
  }

  try {
    // Use the Clipboard API with HTML mime type
    const blob = new Blob([inlinedHtml], { type: 'text/html' });
    const plainBlob = new Blob([stripHtml(inlinedHtml)], { type: 'text/plain' });

    await navigator.clipboard.write([
      new ClipboardItem({
        'text/html': blob,
        'text/plain': plainBlob,
      }),
    ]);

    return true;
  } catch (error) {
    console.warn('[ObsidianPress] Clipboard API failed, trying selection copy:', error);

    // Fallback: use execCommand
    try {
      return copyUsingSelection(inlinedHtml);
    } catch (e) {
      console.error('[ObsidianPress] Fallback copy failed:', e);
      return false;
    }
  }
}

function copyUsingSelection(html: string): boolean {
  const selection = window.getSelection();
  if (!selection) return false;

  const previousRanges = Array.from({ length: selection.rangeCount }, (_, index) => (
    selection.getRangeAt(index).cloneRange()
  ));
  const { anchorNode, anchorOffset, focusNode, focusOffset } = selection;
  const temp = createDiv('op-copy-staging');

  try {
    const parsed = new DOMParser().parseFromString(html, 'text/html');
    temp.append(...Array.from(parsed.body.childNodes));
    document.body.appendChild(temp);

    const range = document.createRange();
    range.selectNodeContents(temp);
    selection.removeAllRanges();
    selection.addRange(range);
    return document.execCommand('copy');
  } finally {
    temp.remove();
    try {
      selection.removeAllRanges();
      previousRanges.forEach((range) => selection.addRange(range));
      if (previousRanges.length === 1 && anchorNode && focusNode && typeof selection.setBaseAndExtent === 'function') {
        selection.setBaseAndExtent(anchorNode, anchorOffset, focusNode, focusOffset);
      }
    } catch (error) {
      console.warn('[ObsidianPress] Could not restore the previous selection:', error);
    }
  }
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}
