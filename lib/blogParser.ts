export interface BlogTocItem {
  id: string;
  text: string;
  level: number;
}

export interface BlogFaqItem {
  question: string;
  answerHtml: string;
}

export interface ParsedBlogContent {
  bodyHtml: string;
  toc: BlogTocItem[];
  faqs: BlogFaqItem[];
  faqTitle: string;
  conclusionHtml: string;
  conclusionTitle: string;
}

interface HtmlBlock {
  tag: string;
  openTag: string;
  innerHtml: string;
  raw: string;
  text: string;
}

const VOID_TAGS = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'area', 'base', 'col', 'embed', 'source', 'track', 'wbr']);
const FAQ_HEADING_RE = /^(?:\d+[\.\)\-:]?\s*)?(?:frequently\s+asked\s+questions?|faqs?|common\s+questions?|q\s*&\s*a|الأسئلة\s*الشائعة|أسئلة\s*شائعة|الاسئلة\s*الشائعة)\b/i;
const CONCLUSION_HEADING_RE = /^(?:\d+[\.\)\-:]?\s*)?(?:conclusion|final\s+thoughts?|wrapping\s+up|in\s+conclusion|summary|final\s+words?|الختام|الخاتمة|الخلاصة|خلاصة)\b/i;
const NUMBERED_QUESTION_RE = /^(?:Q\d*[\.\):\-]\s*|\d+[\.\)\-]\s+)/i;

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)));
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

function slugifyHeading(text: string, index: number): string {
  const clean = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 64);
  return clean ? `heading-${index}-${clean}` : `heading-${index}`;
}

/**
 * Splits top-level HTML blocks accurately while keeping nested tags (tables, lists, divs) intact.
 */
function parseTopLevelBlocks(html: string): HtmlBlock[] {
  const blocks: HtmlBlock[] = [];
  const src = html || '';
  let pos = 0;

  while (pos < src.length) {
    // Skip leading whitespace
    const nextLt = src.indexOf('<', pos);
    if (nextLt === -1) {
      const trailing = src.slice(pos).trim();
      if (trailing) {
        blocks.push({
          tag: 'p',
          openTag: '<p>',
          innerHtml: trailing,
          raw: `<p>${trailing}</p>`,
          text: stripTags(trailing),
        });
      }
      break;
    }

    if (nextLt > pos) {
      const plain = src.slice(pos, nextLt).trim();
      if (plain) {
        blocks.push({
          tag: 'p',
          openTag: '<p>',
          innerHtml: plain,
          raw: `<p>${plain}</p>`,
          text: stripTags(plain),
        });
      }
      pos = nextLt;
    }

    // Handle comments
    if (src.startsWith('<!--', pos)) {
      const endComment = src.indexOf('-->', pos + 4);
      pos = endComment === -1 ? src.length : endComment + 3;
      continue;
    }

    // Read opening tag
    const openEnd = src.indexOf('>', pos);
    if (openEnd === -1) break;
    const openTag = src.slice(pos, openEnd + 1);
    const tagMatch = openTag.match(/^<\s*(\/?)\s*([a-zA-Z0-9]+)/);
    if (!tagMatch) {
      pos = openEnd + 1;
      continue;
    }
    const isClosing = tagMatch[1] === '/';
    const tag = tagMatch[2].toLowerCase();
    const isSelfClosing = openTag.endsWith('/>') || VOID_TAGS.has(tag);

    if (isClosing) {
      pos = openEnd + 1;
      continue;
    }

    if (isSelfClosing) {
      blocks.push({
        tag,
        openTag,
        innerHtml: '',
        raw: openTag,
        text: '',
      });
      pos = openEnd + 1;
      continue;
    }

    // Find matching closing tag using nesting depth
    let depth = 1;
    let searchPos = openEnd + 1;
    const tagTokenRe = new RegExp(`<\\s*(\\/?)\\s*${tag}(?:\\s[^>]*)?>`, 'gi');
    tagTokenRe.lastIndex = searchPos;

    let closeStart = -1;
    let closeEnd = -1;
    let match: RegExpExecArray | null;
    while ((match = tagTokenRe.exec(src)) !== null) {
      const token = match[0];
      if (token.endsWith('/>')) continue;
      if (match[1] === '/') {
        depth -= 1;
        if (depth === 0) {
          closeStart = match.index;
          closeEnd = tagTokenRe.lastIndex;
          break;
        }
      } else {
        depth += 1;
      }
    }

    if (closeStart === -1) {
      const innerHtml = src.slice(openEnd + 1);
      const raw = src.slice(pos);
      blocks.push({ tag, openTag, innerHtml, raw, text: stripTags(innerHtml) });
      break;
    }

    const innerHtml = src.slice(openEnd + 1, closeStart);
    const raw = src.slice(pos, closeEnd);
    blocks.push({ tag, openTag, innerHtml, raw, text: stripTags(innerHtml) });
    pos = closeEnd;
  }

  return blocks;
}

function isStandaloneBoldParagraph(block: HtmlBlock): boolean {
  if (block.tag !== 'p') return false;
  const trimmed = block.innerHtml.trim();
  const match = trimmed.match(/^<(strong|b)[^>]*>([\s\S]+?)<\/\1>\s*$/i);
  if (!match) return false;
  const text = stripTags(match[2]);
  return text.length >= 2 && text.length <= 160;
}

function isHeadingBlock(block: HtmlBlock): { isHeading: boolean; level: number; text: string } {
  if (/^h[1-6]$/.test(block.tag)) {
    const level = Number(block.tag[1]);
    return { isHeading: Boolean(block.text), level, text: block.text };
  }
  if (isStandaloneBoldParagraph(block)) {
    const t = block.text;
    if (
      FAQ_HEADING_RE.test(t) ||
      CONCLUSION_HEADING_RE.test(t) ||
      /^\d+[\.\)]\s+\S/.test(t)
    ) {
      return { isHeading: true, level: 2, text: t };
    }
  }
  return { isHeading: false, level: 0, text: '' };
}

function isFaqQuestionBlock(block: HtmlBlock): string | null {
  const t = block.text.trim();
  if (!t || t.length < 4 || t.length > 260) return null;

  // Explicit heading (h3/h4/h5/h6) or bold paragraph inside FAQ section
  if (/^h[3-6]$/.test(block.tag)) {
    return t;
  }
  if (isStandaloneBoldParagraph(block)) {
    return t;
  }
  // Paragraph starting with Q:/Q1:/1. and ending with ? or ؟
  if (
    block.tag === 'p' &&
    (t.endsWith('?') || t.endsWith('؟')) &&
    (NUMBERED_QUESTION_RE.test(t) || t.length <= 160)
  ) {
    return t;
  }
  // Paragraph containing bold question followed by normal text on same block
  if (block.tag === 'p') {
    const inlineMatch = block.innerHtml.trim().match(/^<(strong|b)[^>]*>([\s\S]*?[?؟])<\/\1>/i);
    if (inlineMatch) {
      return stripTags(inlineMatch[2]);
    }
  }
  return null;
}

function addIdToHeadingRaw(block: HtmlBlock, id: string, level: number): string {
  const tag = /^h[1-6]$/.test(block.tag) ? block.tag : `h${Math.min(Math.max(level, 2), 3)}`;
  if (/^h[1-6]$/.test(block.tag)) {
    const withoutId = block.openTag.replace(/\s+id\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i, '');
    const withId = withoutId.replace(/>$/, ` id="${id}" class="scroll-mt-28">`);
    return `${withId}${block.innerHtml}</${block.tag}>`;
  }
  return `<${tag} id="${id}" class="scroll-mt-28">${block.innerHtml}</${tag}>`;
}

/**
 * Dynamically extracts Table of Contents headings, FAQ accordion items,
 * and Conclusion section from any pasted blog HTML.
 */
export function parseBlogContent(rawHtml: string, fallbackFaqTitle = 'Frequently Asked Questions', fallbackConclusionTitle = 'Conclusion'): ParsedBlogContent {
  const blocks = parseTopLevelBlocks(rawHtml || '');
  const bodyParts: string[] = [];
  const toc: BlogTocItem[] = [];
  const faqs: BlogFaqItem[] = [];
  const conclusionParts: string[] = [];

  let mode: 'body' | 'faq' | 'conclusion' = 'body';
  let faqTitle = fallbackFaqTitle;
  let conclusionTitle = fallbackConclusionTitle;
  let headingCounter = 0;
  let currentFaq: { question: string; parts: string[] } | null = null;

  const flushFaq = () => {
    if (currentFaq) {
      const answerHtml = currentFaq.parts.join('\n').trim();
      if (answerHtml) {
        faqs.push({ question: currentFaq.question, answerHtml });
      }
      currentFaq = null;
    }
  };

  for (const block of blocks) {
    const hInfo = isHeadingBlock(block);

    // Check for FAQ section start
    if (hInfo.isHeading && FAQ_HEADING_RE.test(hInfo.text)) {
      flushFaq();
      mode = 'faq';
      faqTitle = hInfo.text;
      continue;
    }

    // Check for Conclusion section start
    if (hInfo.isHeading && CONCLUSION_HEADING_RE.test(hInfo.text)) {
      flushFaq();
      mode = 'conclusion';
      conclusionTitle = hInfo.text;
      continue;
    }

    // If inside FAQ section
    if (mode === 'faq') {
      // Handle a top-level FAQ <h2> that is clearly a new major non-question section
      if (/^h[12]$/.test(block.tag) && block.text && !block.text.endsWith('?') && !block.text.endsWith('؟')) {
        flushFaq();
        mode = 'body';
        // Fall through to body processing below
      } else {
        const question = isFaqQuestionBlock(block);
        if (question) {
          flushFaq();
          // Check if the same <p> block holds both bold question and answer text
          const inlineMatch =
            block.tag === 'p'
              ? block.innerHtml.trim().match(/^<(strong|b)[^>]*>[\s\S]*?[?؟]<\/\1>\s*(?:<br\s*\/?>\s*)?([\s\S]+)$/i)
              : null;
          currentFaq = {
            question,
            parts: inlineMatch && stripTags(inlineMatch[2]) ? [`<p>${inlineMatch[2].trim()}</p>`] : [],
          };
          continue;
        }
        if (currentFaq) {
          if (block.text || block.tag === 'ul' || block.tag === 'ol' || block.tag === 'table') {
            currentFaq.parts.push(block.raw);
          }
          continue;
        }
        // Intro sentence inside FAQ before first question — ignore empty, keep if meaningful
        if (block.text) {
          bodyParts.push(block.raw);
        }
        continue;
      }
    }

    // If inside Conclusion section
    if (mode === 'conclusion') {
      if (block.text || block.tag === 'ul' || block.tag === 'ol' || block.tag === 'table' || block.tag === 'img') {
        conclusionParts.push(block.raw);
      }
      continue;
    }

    // Normal Body processing — capture H1/H2/numbered bold headings into Table of Contents
    if (hInfo.isHeading && (hInfo.level <= 2 || /^\d+[\.\)]\s+\S/.test(hInfo.text))) {
      headingCounter += 1;
      const id = slugifyHeading(hInfo.text, headingCounter);
      toc.push({ id, text: hInfo.text, level: hInfo.level });
      bodyParts.push(addIdToHeadingRaw(block, id, hInfo.level));
      continue;
    }

    bodyParts.push(block.raw);
  }

  flushFaq();

  // Append FAQ and Conclusion anchors at the end of TOC (exactly matching the reference layout)
  if (faqs.length > 0) {
    toc.push({ id: 'blog-faq', text: faqTitle, level: 2 });
  }
  const conclusionHtml = conclusionParts.join('\n').trim();
  if (conclusionHtml) {
    toc.push({ id: 'blog-conclusion', text: conclusionTitle, level: 2 });
  }

  return {
    bodyHtml: bodyParts.join('\n'),
    toc,
    faqs,
    faqTitle,
    conclusionHtml,
    conclusionTitle,
  };
}

/**
 * Helper for Admin Dashboard: converts bold standalone section headers
 * (e.g. "1. Title", "Frequently Asked Questions", "Conclusion") into real <h2> tags
 * and bold question lines inside FAQ into <h3> tags.
 */
export function autoFormatBlogHtml(rawHtml: string): string {
  const blocks = parseTopLevelBlocks(rawHtml || '');
  let inFaq = false;

  return blocks
    .map((block) => {
      const hInfo = isHeadingBlock(block);
      if (hInfo.isHeading && FAQ_HEADING_RE.test(hInfo.text)) {
        inFaq = true;
        return `<h2>${block.text}</h2>`;
      }
      if (hInfo.isHeading && CONCLUSION_HEADING_RE.test(hInfo.text)) {
        inFaq = false;
        return `<h2>${block.text}</h2>`;
      }
      if (inFaq) {
        if (isStandaloneBoldParagraph(block)) {
          return `<h3>${block.text}</h3>`;
        }
        if (block.tag === 'p' && (block.text.endsWith('?') || block.text.endsWith('؟')) && NUMBERED_QUESTION_RE.test(block.text)) {
          return `<h3>${block.text}</h3>`;
        }
      } else if (isStandaloneBoldParagraph(block) && /^\d+[\.\)]\s+\S/.test(block.text)) {
        return `<h2>${block.text}</h2>`;
      }
      return block.raw;
    })
    .join('\n');
}
