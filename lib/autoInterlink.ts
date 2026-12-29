export interface InterlinkResource {
  type: 'blog' | 'service' | 'product' | 'page' | 'custom';
  label_en: string;
  label_ar?: string;
  url: string;
  slug?: string;
}

interface InterlinkRule {
  phrase: string;
  resource: InterlinkResource;
  isArabic: boolean;
}

export interface AutoInterlinkResult {
  html: string;
  matchedResources: InterlinkResource[];
  linksInserted: number;
}

const SKIP_TAGS = new Set(['a', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'code', 'pre', 'script', 'style', 'button']);
const GENERIC_SKIP_WORDS = new Set([
  'home',
  'blog',
  'blogs',
  'services',
  'service',
  'products',
  'product',
  'about',
  'about us',
  'contact',
  'contact us',
  'careers',
  'portfolio',
  'all services',
  'all products',
  'blog hub',
  'الرئيسية',
  'من نحن',
  'تواصل معنا',
  'جميع الخدمات',
  'جميع المنتجات',
  'المدونة',
  'أعمالنا',
  'الوظائف',
]);

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function generatePhrasesForResource(resource: InterlinkResource): string[] {
  const candidates = new Set<string>();
  const addClean = (raw?: string) => {
    if (!raw) return;
    const trimmed = raw.replace(/\s+/g, ' ').trim();
    if (trimmed.length < 6) return;
    if (GENERIC_SKIP_WORDS.has(trimmed.toLowerCase())) return;
    candidates.add(trimmed);
  };

  addClean(resource.label_en);
  addClean(resource.label_ar);

  // Strip common trailing filler words on services/products so phrases match naturally in articles
  // e.g. "AI Chatbot Development Services" -> "AI Chatbot Development" & "AI Chatbot"
  if (resource.label_en && (resource.type === 'service' || resource.type === 'product')) {
    const base = resource.label_en
      .replace(/\s+(services?|solutions?|company|companies|consulting|agency|platform)$/i, '')
      .trim();
    addClean(base);

    const shorter = base
      .replace(/\s+(development|developement|integration|automation|management|strategy|implementation)$/i, '')
      .trim();
    if (shorter.length >= 10 && shorter.includes(' ')) {
      addClean(shorter);
    }
  }

  return Array.from(candidates);
}

function buildRules(resources: InterlinkResource[], dir: 'ltr' | 'rtl' = 'ltr'): InterlinkRule[] {
  const rules: InterlinkRule[] = [];
  const seenPhrases = new Set<string>();
  const priority: Record<string, number> = { service: 3, product: 2, blog: 1, page: 0, custom: 0 };

  const ordered = [...resources].sort(
    (a, b) => (priority[b.type] || 0) - (priority[a.type] || 0)
  );

  for (const res of ordered) {
    if (!res.url || res.type === 'page') continue;
    const phrases = generatePhrasesForResource(res);
    for (const phrase of phrases) {
      const isArabic = /[\u0600-\u06FF]/.test(phrase);
      if (dir === 'ltr' && isArabic) continue;
      if (dir === 'rtl' && !isArabic && phrase.length < 8) continue;

      const key = phrase.toLowerCase();
      if (seenPhrases.has(key)) continue;
      seenPhrases.add(key);
      rules.push({ phrase, resource: res, isArabic });
    }
  }

  // Always match longest, most specific phrases first
  return rules.sort((a, b) => b.phrase.length - a.phrase.length);
}

/**
 * Safely scans plain text nodes inside HTML and automatically inserts internal links
 * pointing to matching Corematrix services, products, and blogs.
 * - Never touches headings, existing <a> links, <code>, <pre>, or HTML attributes
 * - Links each target URL at most once per article
 */
export function applyAutoInterlinks(
  rawHtml: string,
  resources: InterlinkResource[],
  options: { maxLinks?: number; dir?: 'ltr' | 'rtl' } = {}
): AutoInterlinkResult {
  if (!rawHtml || !resources || resources.length === 0) {
    return { html: rawHtml || '', matchedResources: [], linksInserted: 0 };
  }

  const maxLinks = options.maxLinks ?? 6;
  const rules = buildRules(resources, options.dir ?? 'ltr');
  if (rules.length === 0) {
    return { html: rawHtml, matchedResources: [], linksInserted: 0 };
  }

  // Track URLs already linked inside the existing HTML so we never duplicate an internal link
  const linkedUrls = new Set<string>();
  const existingHrefRe = /href\s*=\s*["']([^"']+)["']/gi;
  let hrefMatch: RegExpExecArray | null;
  while ((hrefMatch = existingHrefRe.exec(rawHtml)) !== null) {
    linkedUrls.add(hrefMatch[1].trim());
  }

  const matchedResources: InterlinkResource[] = [];
  let linksInserted = 0;

  // Tokenize into HTML tags and plain text segments
  const tokens = rawHtml.split(/(<[^>]+>)/g);
  const skipDepth: Record<string, number> = {};

  const getIsSkipping = () => Object.values(skipDepth).some((count) => count > 0);

  const outTokens = tokens.map((token) => {
    if (!token) return '';

    // HTML tag token
    if (token.startsWith('<')) {
      const m = token.match(/^<\s*(\/?)\s*([a-zA-Z0-9]+)/);
      if (m && !token.endsWith('/>')) {
        const isClosing = m[1] === '/';
        const tag = m[2].toLowerCase();
        if (SKIP_TAGS.has(tag)) {
          if (isClosing) {
            skipDepth[tag] = Math.max(0, (skipDepth[tag] || 0) - 1);
          } else {
            skipDepth[tag] = (skipDepth[tag] || 0) + 1;
          }
        }
      }
      return token;
    }

    // Plain text node
    if (getIsSkipping() || linksInserted >= maxLinks || token.trim().length < 6) {
      return token;
    }

    // Use placeholder tokens so newly inserted <a> tags aren't matched again by later rules
    let working = token;
    const placeholders: string[] = [];

    for (const rule of rules) {
      if (linksInserted >= maxLinks) break;
      if (linkedUrls.has(rule.resource.url)) continue;

      const escaped = escapeRegExp(rule.phrase);
      const pattern = rule.isArabic
        ? new RegExp(`(^|[\\s،.؛:!?()"'«»])${escaped}(?=$|[\\s،.؛:!?()"'«»])`)
        : new RegExp(`(^|[^a-zA-Z0-9])(${escaped})(?=$|[^a-zA-Z0-9])`, 'i');

      const found = pattern.exec(working);
      if (!found) continue;

      const prefix = found[1] || '';
      const matchedText = rule.isArabic ? rule.phrase : found[2];
      const anchor = `<a href="${rule.resource.url}" class="text-corematrix-green400 underline underline-offset-2 hover:text-corematrix-green300">${matchedText}</a>`;
      const placeholder = `__AUTOLINK_${placeholders.length}__`;
      placeholders.push(anchor);

      working =
        working.slice(0, found.index) +
        prefix +
        placeholder +
        working.slice(found.index + found[0].length);

      linkedUrls.add(rule.resource.url);
      matchedResources.push(rule.resource);
      linksInserted += 1;
    }

    if (placeholders.length > 0) {
      placeholders.forEach((anchor, idx) => {
        working = working.replace(`__AUTOLINK_${idx}__`, anchor);
      });
    }

    return working;
  });

  return {
    html: outTokens.join(''),
    matchedResources,
    linksInserted,
  };
}
