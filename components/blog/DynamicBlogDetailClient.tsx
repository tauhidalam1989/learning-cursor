'use client';

import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import Link from 'next/link';
import type { BlogDetail } from '@/lib/blog';
import { getAllDbPosts } from '@/lib/blog';
import { parseBlogContent } from '@/lib/blogParser';
import type { BlogPost } from '@/types/blog';

interface DynamicBlogDetailProps {
  post: BlogDetail;
}

export function DynamicBlogDetailClient({ post }: DynamicBlogDetailProps) {
  const { language, t } = useLanguage();
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [activeHeadingId, setActiveHeadingId] = useState<string>('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const title = language === 'ar' ? (post.title_ar || post.title_en) : post.title_en;
  const excerpt = language === 'ar' ? (post.excerpt_ar || post.excerpt_en) : post.excerpt_en;
  const content = language === 'ar' ? (post.content_ar || post.content_en) : post.content_en;
  const authorName = language === 'ar' ? (post.authorName_ar || post.authorName_en) : post.authorName_en;
  const authorRole = language === 'ar' ? (post.authorRole_ar || post.authorRole_en) : post.authorRole_en;

  const parsed = useMemo(
    () =>
      parseBlogContent(
        content,
        t('Frequently Asked Questions', 'الأسئلة الشائعة'),
        t('Conclusion', 'الخاتمة')
      ),
    [content, language]
  );

  const imageUrl = post.coverImage
    ? (post.coverImage.startsWith('http') ? post.coverImage : `${post.coverImage}`)
    : null;

  // Scroll-spy for Table of Contents active highlight
  useEffect(() => {
    if (parsed.toc.length === 0) return;
    setActiveHeadingId(parsed.toc[0].id);

    const elements = parsed.toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveHeadingId(visible[0].target.id);
        }
      },
      { rootMargin: '-110px 0px -65% 0px', threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [parsed.toc]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    setActiveHeadingId(id);
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleShare = (network: 'facebook' | 'whatsapp' | 'twitter' | 'linkedin' | 'copy') => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    if (network === 'copy') {
      navigator.clipboard?.writeText(url).then(() => {
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      });
      return;
    }
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    };
    window.open(shareUrls[network], '_blank', 'noopener,noreferrer');
  };

  useEffect(() => {
    async function loadRelated() {
      const all = await getAllDbPosts(language);
      const manualBlogSlugs = (post.internalLinks || [])
        .filter((l) => l.type === 'blog' && l.slug)
        .map((l) => l.slug as string);

      const manualMatches = manualBlogSlugs
        .map((slug) => all.find((p) => p.slug === slug))
        .filter((p): p is BlogPost => Boolean(p && p.slug !== post.slug));

      const sameCategory = all
        .filter((p) => p.slug !== post.slug && !manualBlogSlugs.includes(p.slug))
        .filter((p) => p.category === post.category);

      const combined = [...manualMatches, ...sameCategory].slice(0, 3);
      setRelatedPosts(combined);
    }
    loadRelated();
  }, [language, post.slug, post.category, post.internalLinks]);

  const relatedResourceLinks = (post.internalLinks || []).filter((l) => l.type !== 'blog' && l.url);

  return (
    <article
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-corematrix-bg0 text-corematrix-textPrimary font-sans"
    >
      {/* Full-area Hero */}
      <section className="relative min-h-[78vh] flex flex-col justify-center overflow-hidden bg-corematrix-bg1 pt-12 pb-16">
        <div className="noise-overlay absolute inset-0 z-0" aria-hidden />
        <div
          className="pointer-events-none absolute -right-24 -top-44 h-[700px] w-[700px] rounded-full bg-corematrix-green700 opacity-[0.10] blur-[130px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-[500px] w-[500px] rounded-full bg-corematrix-green700 opacity-[0.05] blur-[120px]"
          aria-hidden
        />

        <Container className="relative z-10">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-corematrix-textDim"
          >
            <Link href="/" className="transition-colors hover:text-corematrix-textMuted">
              {t('Home', 'الرئيسية')}
            </Link>
            <span aria-hidden>{language === 'ar' ? '‹' : '›'}</span>
            <Link href="/blog" className="transition-colors hover:text-corematrix-textMuted">
              {t('Blog', 'المقالات')}
            </Link>
            <span aria-hidden>{language === 'ar' ? '‹' : '›'}</span>
            <span className="text-corematrix-green400 line-clamp-1 max-w-[200px] sm:max-w-xs md:max-w-md lg:max-w-lg">
              {title}
            </span>
          </nav>

          {/* Back Link */}
          {/* <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-corematrix-green400 hover:text-corematrix-green300 mb-4 sm:mb-6 transition"
          >
            {language === 'ar' ? '→' : '←'} {t('Back to all blogs', 'العودة لجميع المقالات')}
          </Link> */}

          <div className="w-full">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-corematrix-green700 bg-corematrix-green900/30 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-corematrix-green400">
                <span className="h-1.5 w-1.5 rounded-full bg-corematrix-green400 dot-pulse" aria-hidden />
                {post.category}
              </span>
            </div>

            <h1
              style={{ fontFamily: 'var(--font-display)' }}
              className="w-full max-w-6xl text-[clamp(2.3rem,4.6vw,4.25rem)] font-extrabold leading-[1.06] tracking-tight text-corematrix-textPrimary"
            >
              {(() => {
                if (!title) return '';
                const words = title.trim().split(/\s+/);
                if (words.length <= 2) {
                  return <span className="text-corematrix-green400">{title}</span>;
                }
                const mainBody = words.slice(0, -2).join(' ');
                const highlighted = words.slice(-2).join(' ');
                return (
                  <>
                    {mainBody}{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-corematrix-green400 to-corematrix-green300">
                      {highlighted}
                    </span>
                  </>
                );
              })()}
            </h1>

            {excerpt && (
              <p className="mt-6 w-full max-w-4xl text-base sm:text-lg font-light leading-relaxed text-corematrix-textSecondary">
                {excerpt}
              </p>
            )}

            {/* Compact Editorial Author & Meta Bar */}
            <div className="mt-8 inline-flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-corematrix-border/70 pt-6">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-corematrix-green700 to-corematrix-green400 text-sm font-extrabold text-corematrix-bg0 ring-2 ring-corematrix-green700/30 shadow-lg shadow-corematrix-green900/40">
                  {post.authorInitials || 'AD'}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-corematrix-textPrimary leading-tight">{authorName}</p>
                    {authorRole && (
                      <span className="rounded-full border border-corematrix-green700/30 bg-corematrix-green900/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-corematrix-green400">
                        {authorRole}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] uppercase tracking-wider text-corematrix-textDim">
                    {t('Written by', 'بقلم')}
                  </p>
                </div>
              </div>

              <span className="hidden sm:block h-8 w-px bg-corematrix-border" aria-hidden />

              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-corematrix-textMuted">
                <span className="inline-flex items-center gap-2">
                  <i className="fas fa-calendar-alt text-corematrix-green400" aria-hidden />
                  {new Date(post.publishedAt).toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
                <span className="text-corematrix-textDim" aria-hidden>·</span>
                <span className="inline-flex items-center gap-2">
                  <i className="fas fa-clock text-corematrix-green400" aria-hidden />
                  {Math.max(3, Math.ceil((content || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length / 200))}{' '}
                  {t('min read', 'دقائق قراءة')}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Main Content + Right Table of Contents Sidebar */}
      <Container className="pb-16">
        <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_300px] items-start">
          {/* Left Column: Cover Image + Article Body + FAQ Accordion + Conclusion */}
          <div className="min-w-0 space-y-8">
            <div className="rounded-3xl bg-corematrix-bg1/40 border border-corematrix-border/50 px-5 sm:px-8 py-8 sm:py-10 shadow-lg">
              {imageUrl && (
                <div className="mb-8 rounded-2xl overflow-hidden border border-corematrix-border bg-corematrix-bg2 shadow-xl aspect-[16/9]">
                  <img src={imageUrl} alt={title} className="h-full w-full object-cover" />
                </div>
              )}

              <div
                className="max-w-none text-corematrix-textSecondary leading-relaxed text-base sm:text-[17px] font-light space-y-5 [&_h1]:text-white [&_h1]:font-display [&_h1]:font-extrabold [&_h1]:text-2xl sm:[&_h1]:text-3xl [&_h1]:mt-10 [&_h1]:mb-4 [&_h1]:leading-snug [&_h2]:text-white [&_h2]:font-display [&_h2]:font-bold [&_h2]:text-2xl sm:[&_h2]:text-[26px] [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:leading-snug [&_h3]:text-white [&_h3]:font-display [&_h3]:font-bold [&_h3]:text-lg sm:[&_h3]:text-xl [&_h3]:mt-7 [&_h3]:mb-2.5 [&_h4]:text-white [&_h4]:font-bold [&_h4]:text-base [&_h4]:mt-5 [&_h4]:mb-2 [&_h5]:text-white [&_h6]:text-white [&_strong]:text-white [&_strong]:font-semibold [&_b]:text-white [&_p]:leading-relaxed [&_a]:text-corematrix-green400 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-corematrix-green300 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:my-1.5 [&_blockquote]:border-l-4 [&_blockquote]:border-corematrix-green500 [&_blockquote]:bg-corematrix-card2/50 [&_blockquote]:px-5 [&_blockquote]:py-3 [&_blockquote]:rounded-r-xl [&_table]:w-full [&_table]:border-collapse [&_table]:my-6 [&_th]:border-b [&_th]:border-corematrix-border2 [&_th]:py-3 [&_th]:px-4 [&_th]:text-left [&_th]:text-sm [&_th]:font-bold [&_th]:text-white [&_td]:border-b [&_td]:border-corematrix-border/60 [&_td]:py-3 [&_td]:px-4 [&_td]:text-sm [&_td]:text-corematrix-textSecondary [&_img]:rounded-xl [&_img]:my-6"
                dangerouslySetInnerHTML={{ __html: parsed.bodyHtml }}
              />

              {/* Auto-Extracted Frequently Asked Questions Accordion */}
              {parsed.faqs.length > 0 && (
                <div id="blog-faq" className="mt-12 pt-8 border-t border-corematrix-border/60 scroll-mt-28">
                  <h2
                    style={{ fontFamily: 'var(--font-display)' }}
                    className="text-2xl sm:text-3xl font-extrabold text-white mb-6"
                  >
                    {parsed.faqTitle}
                  </h2>
                  <div className="rounded-2xl border border-corematrix-border bg-corematrix-card/60 divide-y divide-corematrix-border overflow-hidden">
                    {parsed.faqs.map((faq, idx) => {
                      const isOpen = openFaqIndex === idx;
                      return (
                        <div key={`${faq.question}-${idx}`} className="transition-colors">
                          <button
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-corematrix-card2/50 transition cursor-pointer"
                          >
                            <span className="text-sm sm:text-base font-bold text-white leading-snug">
                              {faq.question}
                            </span>
                            <span
                              aria-hidden
                              className={`shrink-0 text-xl font-light text-corematrix-green400 transition-transform duration-200 ${
                                isOpen ? 'rotate-45' : ''
                              }`}
                            >
                              +
                            </span>
                          </button>
                          {isOpen && (
                            <div
                              className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-[15px] font-light leading-relaxed text-corematrix-textSecondary space-y-3 max-w-none [&_a]:text-corematrix-green400 [&_a]:underline [&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5"
                              dangerouslySetInnerHTML={{ __html: faq.answerHtml }}
                            />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Auto-Extracted Conclusion Callout Card */}
              {parsed.conclusionHtml && (
                <div
                  id="blog-conclusion"
                  className="relative mt-10 overflow-hidden rounded-2xl border border-cyan-500/35 bg-gradient-to-br from-[#0c2430] via-[#0e1f2d] to-[#0b1724] p-6 sm:p-8 scroll-mt-28 shadow-[0_12px_40px_rgba(6,182,212,0.12)]"
                >
                  <div
                    className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400"
                    aria-hidden
                  />
                  <h2
                    style={{ fontFamily: 'var(--font-display)' }}
                    className="text-xl sm:text-2xl font-extrabold text-white mb-4"
                  >
                    {parsed.conclusionTitle}
                  </h2>
                  <div
                    className="max-w-none text-slate-200 text-sm sm:text-base font-light leading-relaxed space-y-4 [&_h1]:text-white [&_h2]:text-white [&_h3]:text-white [&_h4]:text-white [&_strong]:text-white [&_b]:text-white [&_a]:text-cyan-300 [&_a]:underline"
                    dangerouslySetInnerHTML={{ __html: parsed.conclusionHtml }}
                  />
                </div>
              )}

              {/* Admin-selected Internal Links (Services / Products / Pages) */}
              {relatedResourceLinks.length > 0 && (
                <div className="mt-10 rounded-2xl border border-corematrix-green700/25 bg-corematrix-card2/60 p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-corematrix-green400 mb-3">
                    {t('Explore Related Solutions', 'استكشف الحلول ذات الصلة')}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {relatedResourceLinks.map((link) => {
                      const label = language === 'ar' ? (link.label_ar || link.label_en) : link.label_en;
                      const isExternal = /^https?:\/\//i.test(link.url);
                      return isExternal ? (
                        <a
                          key={`${link.type}-${link.url}`}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-corematrix-border bg-corematrix-bg2 px-3.5 py-2 text-xs sm:text-sm font-medium text-corematrix-textPrimary hover:border-corematrix-green500/60 hover:text-corematrix-green400 transition"
                        >
                          <span className="text-[10px] font-bold uppercase tracking-wider text-corematrix-green400/80">{link.type}</span>
                          <span>{label}</span>
                          <span aria-hidden>↗</span>
                        </a>
                      ) : (
                        <Link
                          key={`${link.type}-${link.url}`}
                          href={link.url}
                          className="inline-flex items-center gap-2 rounded-xl border border-corematrix-border bg-corematrix-bg2 px-3.5 py-2 text-xs sm:text-sm font-medium text-corematrix-textPrimary hover:border-corematrix-green500/60 hover:text-corematrix-green400 transition"
                        >
                          <span className="text-[10px] font-bold uppercase tracking-wider text-corematrix-green400/80">{link.type}</span>
                          <span>{label}</span>
                          <span aria-hidden>{language === 'ar' ? '←' : '→'}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Tags */}
              {(() => {
                const normalizedTags = Array.from(
                  new Set(
                    (post.tags || [])
                      .flatMap((raw) =>
                        String(raw)
                          .split(/[,،]+|\s+(?=#)/)
                          .map((t) => t.trim())
                          .filter(Boolean)
                      )
                  )
                );
                if (normalizedTags.length === 0) return null;
                return (
                  <div className="relative mt-10 overflow-hidden rounded-2xl border border-cyan-500/35 bg-gradient-to-br from-[#0c2430] via-[#0e1f2d] to-[#0b1724] p-6 sm:p-7 shadow-[0_12px_40px_rgba(6,182,212,0.12)]">
                    <div
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400"
                      aria-hidden
                    />
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-white mb-4">
                      {t('Related Tags', 'الوسوم المرتبطة')}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {normalizedTags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-2 text-xs sm:text-[13px] font-medium text-cyan-100 leading-snug break-words max-w-full hover:border-cyan-300/60 hover:bg-cyan-500/20 transition"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Right Sticky Sidebar: Table of Contents + Share */}
          <aside className="space-y-5 lg:sticky lg:top-28">
            {parsed.toc.length > 0 && (
              <div className="rounded-2xl border border-corematrix-border bg-corematrix-card p-5 sm:p-6 shadow-xl">
                <h3
                  style={{ fontFamily: 'var(--font-display)' }}
                  className="text-sm font-extrabold text-corematrix-textPrimary tracking-wide mb-4"
                >
                  {t('Table of Contents', 'جدول المحتويات')}
                </h3>
                <nav aria-label="Table of Contents" className="max-h-[60vh] overflow-y-auto pr-1 space-y-1">
                  {parsed.toc.map((item) => {
                    const isActive = activeHeadingId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className={`w-full text-start block rounded-lg px-2.5 py-1.5 text-xs sm:text-[13px] leading-snug transition cursor-pointer ${
                          isActive
                            ? 'bg-corematrix-green900/35 text-corematrix-green400 font-semibold border-l-2 border-corematrix-green400'
                            : 'text-corematrix-textMuted hover:text-corematrix-textPrimary hover:bg-corematrix-card2/60'
                        }`}
                      >
                        {item.text}
                      </button>
                    );
                  })}
                </nav>
              </div>
            )}

            {/* Share Card */}
            <div className="rounded-2xl border border-corematrix-border bg-corematrix-card p-5 sm:p-6 shadow-xl">
              <h3
                style={{ fontFamily: 'var(--font-display)' }}
                className="text-sm font-extrabold text-white tracking-wide mb-3.5"
              >
                {t('Share', 'مشاركة')}
              </h3>
              <div className="flex flex-col gap-2 text-xs sm:text-[13px]">
                <button
                  type="button"
                  onClick={() => handleShare('facebook')}
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-start text-corematrix-textSecondary hover:bg-[#1877F2]/15 hover:text-[#60a5fa] font-medium transition cursor-pointer"
                >
                  <svg className="h-4 w-4 shrink-0 fill-[#1877F2]" viewBox="0 0 24 24" aria-hidden>
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                  <span>Facebook</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleShare('whatsapp')}
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-start text-corematrix-textSecondary hover:bg-[#25D366]/15 hover:text-[#4ade80] font-medium transition cursor-pointer"
                >
                  <svg className="h-4 w-4 shrink-0 fill-[#25D366]" viewBox="0 0 24 24" aria-hidden>
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.9 11.9 0 0 0 5.81 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.41zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.71.97.99-3.62-.23-.37a9.86 9.86 0 0 1-1.51-5.24c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.84-9.94 9.84zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51-.17-.01-.37-.01-.57-.01s-.52.07-.79.37c-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                  </svg>
                  <span>WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleShare('twitter')}
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-start text-corematrix-textSecondary hover:bg-white/10 hover:text-white font-medium transition cursor-pointer"
                >
                  <svg className="h-3.5 w-3.5 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden>
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span>X / Twitter</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleShare('linkedin')}
                  className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-start text-corematrix-textSecondary hover:bg-[#0A66C2]/15 hover:text-[#38bdf8] font-medium transition cursor-pointer"
                >
                  <svg className="h-4 w-4 shrink-0 fill-[#0A66C2]" viewBox="0 0 24 24" aria-hidden>
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM6.814 20.452H3.861V9h2.953v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>LinkedIn</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleShare('copy')}
                  className="mt-1 pt-2.5 border-t border-corematrix-border/60 flex items-center gap-2.5 rounded-b-lg px-2.5 pb-1 text-start text-corematrix-textSecondary hover:text-corematrix-green400 font-medium transition cursor-pointer"
                >
                  {copiedLink ? (
                    <svg className="h-4 w-4 shrink-0 text-corematrix-green400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  ) : (
                    <svg className="h-4 w-4 shrink-0 text-corematrix-textMuted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  )}
                  <span>{copiedLink ? t('Link Copied!', 'تم نسخ الرابط!') : t('Copy Article Link', 'نسخ رابط المقال')}</span>
                </button>
              </div>
            </div>
          </aside>
        </section>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-12 sm:mt-16">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-corematrix-textDim">
                  {t('Keep Reading', 'استمر في القراءة')}
                </p>
                <h2 className="mt-1 text-lg sm:text-xl font-bold text-corematrix-textPrimary">
                  {t('You Might Also Like', 'قد يعجبك أيضاً')}
                </h2>
              </div>
              <Link
                href="/blog"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-semibold text-corematrix-green500 hover:text-corematrix-green400"
              >
                {t('Explore all', 'استعرض الكل')} →
              </Link>
            </div>

            <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/blog/${rp.slug}`}
                  className="group rounded-3xl bg-corematrix-bg1/70 border border-corematrix-border hover:border-corematrix-green500/60 shadow-sm hover:shadow-xl transition flex flex-col overflow-hidden"
                >
                  <div className="h-44 relative overflow-hidden bg-corematrix-bg2">
                    {rp.coverImage ? (
                      <img
                        src={rp.coverImage.startsWith('http') ? rp.coverImage : `${rp.coverImage}`}
                        alt={rp.title}
                        className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-corematrix-green900 via-corematrix-card2 to-corematrix-bg2">
                        <div className="absolute -right-6 -bottom-8 h-24 w-24 rounded-full bg-corematrix-green700/40 blur-2xl" />
                      </div>
                    )}
                    <div className="absolute left-3 top-3 inline-flex items-center rounded-full bg-corematrix-bg0/80 px-2 py-0.5 text-[0.65rem] font-semibold text-corematrix-green500 backdrop-blur-sm">
                      {rp.categoryLabel}
                    </div>
                  </div>
                  <div className="flex-1 px-4 sm:px-5 py-4 sm:py-5 flex flex-col">
                    <p className="text-[0.65rem] font-medium uppercase tracking-[0.14em] text-corematrix-textDim mb-1">
                      {rp.publishedAt} &nbsp;·&nbsp; {rp.author.name}
                    </p>
                    <h3 className="text-sm sm:text-[0.95rem] font-bold text-corematrix-textPrimary line-clamp-2 mb-2 leading-snug">
                      {rp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-corematrix-textMuted line-clamp-2 mb-4 leading-relaxed">
                      {rp.excerpt}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-corematrix-green500 group-hover:gap-2.5 transition-all">
                      {t('READ MORE', 'اقرأ المزيد')} →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </Container>
    </article>
  );
}

export default DynamicBlogDetailClient;
