'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { useFilterListener } from '@/hooks/usePortalFilter';
import type { FilterId } from './ServiceFilterNav';
import { useLanguage } from '@/context/LanguageContext';

const CATEGORY_THEMES = [
  {
    labelColor: 'text-cyan-400',
    cardBg: 'bg-cyan-950/15',
    cardBorder: 'border-cyan-500/10',
    cardHover: 'hover:bg-cyan-950/25 hover:border-cyan-500/40',
    titleText: 'text-cyan-200 group-hover:text-cyan-100',
    descText: 'text-cyan-200/50 group-hover:text-cyan-200/70',
    topHighlight: 'from-transparent via-cyan-500 to-transparent',
    iconBorderBgText: 'border-cyan-500/20 bg-cyan-950/40 text-cyan-400',
    tagBorderBgText: 'border-cyan-500/20 bg-cyan-950/20 text-cyan-400',
    linkHover: 'hover:text-cyan-400',
    linkText: 'text-cyan-400',
    btnFilled: 'bg-cyan-700 hover:bg-cyan-600 text-white',
    btnBordered: 'border-cyan-500/20 hover:border-cyan-500/50 text-cyan-400',
  },
  {
    labelColor: 'text-sky-400',
    cardBg: 'bg-sky-950/15',
    cardBorder: 'border-sky-500/10',
    cardHover: 'hover:bg-sky-950/25 hover:border-sky-500/40',
    titleText: 'text-sky-200 group-hover:text-sky-100',
    descText: 'text-sky-200/50 group-hover:text-sky-200/70',
    topHighlight: 'from-transparent via-sky-500 to-transparent',
    iconBorderBgText: 'border-sky-500/20 bg-sky-950/40 text-sky-400',
    tagBorderBgText: 'border-sky-500/20 bg-sky-950/20 text-sky-400',
    linkHover: 'hover:text-sky-400',
    linkText: 'text-sky-400',
    btnFilled: 'bg-sky-700 hover:bg-sky-600 text-white',
    btnBordered: 'border-sky-500/20 hover:border-sky-500/50 text-sky-400',
  },
  {
    labelColor: 'text-emerald-400',
    cardBg: 'bg-emerald-950/15',
    cardBorder: 'border-emerald-500/10',
    cardHover: 'hover:bg-emerald-950/25 hover:border-emerald-500/40',
    titleText: 'text-emerald-200 group-hover:text-emerald-100',
    descText: 'text-emerald-200/50 group-hover:text-emerald-200/70',
    topHighlight: 'from-transparent via-emerald-500 to-transparent',
    iconBorderBgText: 'border-emerald-500/20 bg-emerald-950/40 text-emerald-400',
    tagBorderBgText: 'border-emerald-500/20 bg-emerald-950/20 text-emerald-400',
    linkHover: 'hover:text-emerald-400',
    linkText: 'text-emerald-400',
    btnFilled: 'bg-emerald-700 hover:bg-emerald-600 text-white',
    btnBordered: 'border-emerald-500/20 hover:border-emerald-500/50 text-emerald-400',
  },
  {
    labelColor: 'text-amber-400',
    cardBg: 'bg-amber-950/15',
    cardBorder: 'border-amber-500/10',
    cardHover: 'hover:bg-amber-950/25 hover:border-amber-500/40',
    titleText: 'text-amber-200 group-hover:text-amber-100',
    descText: 'text-amber-200/50 group-hover:text-amber-200/70',
    topHighlight: 'from-transparent via-amber-500 to-transparent',
    iconBorderBgText: 'border-amber-500/20 bg-amber-950/40 text-amber-400',
    tagBorderBgText: 'border-amber-500/20 bg-amber-950/20 text-amber-400',
    linkHover: 'hover:text-amber-400',
    linkText: 'text-amber-400',
    btnFilled: 'bg-amber-700 hover:bg-amber-600 text-white',
    btnBordered: 'border-amber-500/20 hover:border-amber-500/50 text-amber-400',
  },
  {
    labelColor: 'text-purple-400',
    cardBg: 'bg-purple-950/15',
    cardBorder: 'border-purple-500/10',
    cardHover: 'hover:bg-purple-950/25 hover:border-purple-500/40',
    titleText: 'text-purple-200 group-hover:text-purple-100',
    descText: 'text-purple-200/50 group-hover:text-purple-200/70',
    topHighlight: 'from-transparent via-purple-500 to-transparent',
    iconBorderBgText: 'border-purple-500/20 bg-purple-950/40 text-purple-400',
    tagBorderBgText: 'border-purple-500/20 bg-purple-950/20 text-purple-400',
    linkHover: 'hover:text-purple-400',
    linkText: 'text-purple-400',
    btnFilled: 'bg-purple-700 hover:bg-purple-600 text-white',
    btnBordered: 'border-purple-500/20 hover:border-purple-500/50 text-purple-400',
  },
  {
    labelColor: 'text-rose-400',
    cardBg: 'bg-rose-950/15',
    cardBorder: 'border-rose-500/10',
    cardHover: 'hover:bg-rose-950/25 hover:border-rose-500/40',
    titleText: 'text-rose-200 group-hover:text-rose-100',
    descText: 'text-rose-200/50 group-hover:text-rose-200/70',
    topHighlight: 'from-transparent via-rose-500 to-transparent',
    iconBorderBgText: 'border-rose-500/20 bg-rose-950/40 text-rose-400',
    tagBorderBgText: 'border-rose-500/20 bg-rose-950/20 text-rose-400',
    linkHover: 'hover:text-rose-400',
    linkText: 'text-rose-400',
    btnFilled: 'bg-rose-700 hover:bg-rose-600 text-white',
    btnBordered: 'border-rose-500/20 hover:border-rose-500/50 text-rose-400',
  },
  {
    labelColor: 'text-orange-400',
    cardBg: 'bg-orange-950/15',
    cardBorder: 'border-orange-500/10',
    cardHover: 'hover:bg-orange-950/25 hover:border-orange-500/40',
    titleText: 'text-orange-200 group-hover:text-orange-100',
    descText: 'text-orange-200/50 group-hover:text-orange-200/70',
    topHighlight: 'from-transparent via-orange-500 to-transparent',
    iconBorderBgText: 'border-orange-500/20 bg-orange-950/40 text-orange-400',
    tagBorderBgText: 'border-orange-500/20 bg-orange-950/20 text-orange-400',
    linkHover: 'hover:text-orange-400',
    linkText: 'text-orange-400',
    btnFilled: 'bg-orange-700 hover:bg-orange-600 text-white',
    btnBordered: 'border-orange-500/20 hover:border-orange-500/50 text-orange-400',
  },
  {
    labelColor: 'text-teal-400',
    cardBg: 'bg-teal-950/15',
    cardBorder: 'border-teal-500/10',
    cardHover: 'hover:bg-teal-950/25 hover:border-teal-500/40',
    titleText: 'text-teal-200 group-hover:text-teal-100',
    descText: 'text-teal-200/50 group-hover:text-teal-200/70',
    topHighlight: 'from-transparent via-teal-500 to-transparent',
    iconBorderBgText: 'border-teal-500/20 bg-teal-950/40 text-teal-400',
    tagBorderBgText: 'border-teal-500/20 bg-teal-950/20 text-teal-400',
    linkHover: 'hover:text-teal-400',
    linkText: 'text-teal-400',
    btnFilled: 'bg-teal-700 hover:bg-teal-600 text-white',
    btnBordered: 'border-teal-500/20 hover:border-teal-500/50 text-teal-400',
  },
];

const renderCardIcon = (iconClass: string) => {
  if (!iconClass) return null;
  const trimmed = iconClass.trim();
  if (
    trimmed.startsWith('fa-') ||
    trimmed.startsWith('fas ') ||
    trimmed.startsWith('fab ') ||
    trimmed.startsWith('far ') ||
    trimmed.startsWith('fal ') ||
    trimmed.startsWith('fad ')
  ) {
    return <i className={trimmed} />;
  }
  return <span className="text-xl leading-none">{trimmed}</span>;
};

const getThemeIndex = (filterKey: string): number => {
  const mapping: Record<string, number> = {
    'ai-automation-services': 0,          // Cyan
    'cyber-security-services': 4,        // Purple
    'web-developement-services': 2,      // Emerald
    'mobile-app-developement-services': 3, // Amber
    'cloud-devops-services': 7,          // Teal
    'data-analytics-services': 5,        // Rose
    'ui-ux-product-design': 6,           // Orange
    'quality-assurance-testing': 4,      // Purple
    'it-consulting-strategy': 1,         // Sky
  };
  return mapping[filterKey] !== undefined ? mapping[filterKey] : 0;
};

export type ServiceCard = {
  icon: string;
  title: string;
  description: string;
  tags: string[];
  linkLabel: string;
  category: string;
  /** When set, links to `/services/[seoSlug]` inner landing */
  detailSlug?: string;
};

export type FeaturedService = {
  badge: string;
  title: string;
  description: string;
  features: string[];
};

export type ServiceCategory = {
  id: string;
  label: string;
  anchorId: string;
  filterKey: string;
  parentCategoryId?: string | null;
  featured?: FeaturedService;
  cards: ServiceCard[];
};

type ParentCategoryNode = {
  id: string;
  slug: string;
  name_en: string;
  name_ar: string;
  icon?: string;
  isActive?: boolean;
};

export function MainServicesSection() {
  const externalFilter = useFilterListener('serviceFilter') as FilterId;
  const { language, t } = useLanguage();
  const [parentCategories, setParentCategories] = useState<ParentCategoryNode[]>([]);
  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [expandedParents, setExpandedParents] = useState<Record<string, boolean>>({});
  const [selectedParentId, setSelectedParentId] = useState<string | null>(null);
  const [selectedSubKey, setSelectedSubKey] = useState<string>('all');

  const lastExternalFilterRef = useRef<string | null>(null);

  useEffect(() => {
    if (!externalFilter || externalFilter === 'all') return;
    const isNewFilter = lastExternalFilterRef.current !== externalFilter;
    const matched = categories.find((c) => c.filterKey === externalFilter);
    if (isNewFilter) {
      lastExternalFilterRef.current = externalFilter;
      setSelectedSubKey(externalFilter);
      setSelectedParentId(matched?.parentCategoryId || null);
      if (matched?.parentCategoryId) {
        setExpandedParents((prev) => ({ ...prev, [matched.parentCategoryId!]: true }));
      }
    } else if (matched?.parentCategoryId && selectedSubKey === externalFilter) {
      setExpandedParents((prev) =>
        prev[matched.parentCategoryId!] ? prev : { ...prev, [matched.parentCategoryId!]: true }
      );
    }
  }, [externalFilter, categories, selectedSubKey]);

  useEffect(() => {
    async function fetchDbServicesAndCategories() {
      try {
        const [parentsRes, catsRes, servicesRes] = await Promise.all([
          fetch('/api/service-parent-categories').catch(() => null),
          fetch('/api/service-categories'),
          fetch('/api/services'),
        ]);
        if (!catsRes.ok || !servicesRes.ok) throw new Error('API offline');

        const parentsData = parentsRes && parentsRes.ok ? await parentsRes.json().catch(() => []) : [];
        const catsData = await catsRes.json();
        const servicesData = await servicesRes.json();

        const visibleParents: ParentCategoryNode[] = (Array.isArray(parentsData) ? parentsData : []).filter(
          (p: any) => p.isActive !== false
        );
        setParentCategories(visibleParents);
        setExpandedParents((prev) => {
          if (Object.keys(prev).length > 0) return prev;
          return visibleParents.length > 0 ? { [visibleParents[0].id]: true } : {};
        });

        const visibleCats = (Array.isArray(catsData) ? catsData : []).filter(
          (cat: any) => cat.isActive !== false && (!cat.parentCategory || cat.parentCategory.isActive !== false)
        );
        const grouped = visibleCats.map((cat: any) => {
          const dbFeatured = servicesData.find((s: any) => s.category === cat.filterKey && s.badge_en);
          const dbCards = servicesData
            .filter((s: any) => s.category === cat.filterKey)
            .map((s: any) => ({
              icon: s.icon,
              title: language === 'ar' ? s.title_ar : s.title_en,
              description: language === 'ar' ? s.description_ar : s.description_en,
              tags: language === 'ar' ? s.tags_ar : s.tags_en,
              linkLabel: language === 'ar' ? s.linkLabel_ar : s.linkLabel_en,
              category: s.category,
              detailSlug: s.detailSlug,
            }));

          return {
            id: cat.id,
            label: language === 'ar' ? cat.label_ar : cat.label_en,
            anchorId: cat.anchorId,
            filterKey: cat.filterKey,
            parentCategoryId: cat.parentCategoryId || null,
            featured: dbFeatured
              ? {
                  badge: language === 'ar' ? dbFeatured.badge_ar || dbFeatured.badge_en : dbFeatured.badge_en,
                  title: language === 'ar' ? dbFeatured.title_ar || dbFeatured.title_en : dbFeatured.title_en,
                  description: language === 'ar' ? dbFeatured.description_ar || dbFeatured.description_en : dbFeatured.description_en,
                  features: language === 'ar' ? dbFeatured.features_ar || dbFeatured.features_en : dbFeatured.features_en,
                }
              : undefined,
            cards: dbCards,
          };
        });
        const filteredGrouped = grouped.filter((cat: any) => cat.cards.length > 0 || cat.featured !== undefined);
        setCategories(filteredGrouped);
      } catch (e) {
        console.warn('API error retrieving services and categories:', e);
      }
    }
    fetchDbServicesAndCategories();
  }, [language]);

  const scrollToGridTop = () => {
    const section = document.getElementById('services');
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const toggleParentExpand = (parentId: string) => {
    setExpandedParents((prev) => ({ ...prev, [parentId]: !prev[parentId] }));
  };

  const handleSelectAll = () => {
    setSelectedParentId(null);
    setSelectedSubKey('all');
    scrollToGridTop();
  };

  const handleSelectParent = (parentId: string) => {
    setExpandedParents((prev) => ({ ...prev, [parentId]: true }));
    setSelectedParentId(parentId);
    setSelectedSubKey('all');
    scrollToGridTop();
  };

  const handleSelectSub = (parentId: string | null | undefined, filterKey: string) => {
    if (parentId) {
      setExpandedParents((prev) => ({ ...prev, [parentId]: true }));
    }
    setSelectedParentId(parentId || null);
    setSelectedSubKey(filterKey);
    scrollToGridTop();
  };

  const visibleCategorySections = categories.filter((cat) => {
    if (selectedSubKey !== 'all') return cat.filterKey === selectedSubKey;
    if (selectedParentId) return cat.parentCategoryId === selectedParentId;
    return true;
  });

  const totalServicesCount = categories.reduce((sum, c) => sum + c.cards.length, 0);
  const shownServicesCount = visibleCategorySections.reduce((sum, c) => sum + c.cards.length, 0);

  const activeSubObj = selectedSubKey !== 'all' ? categories.find((c) => c.filterKey === selectedSubKey) || null : null;
  const activeParentObj =
    parentCategories.find((p) => p.id === (selectedParentId || activeSubObj?.parentCategoryId)) || null;

  return (
    <section
      id="services"
      aria-labelledby="main-services-heading"
      className="border-t border-corematrix-border bg-corematrix-bg0 pt-14 pb-24"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[295px_minmax(0,1fr)] items-start">
          {/* Sticky Hierarchy Sidebar: Parent Categories -> Expandable Sub-Categories */}
          <aside className="lg:sticky lg:top-24 rounded-2xl border border-corematrix-border bg-corematrix-card/80 p-4 shadow-xl backdrop-blur-sm">
            <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-corematrix-border">
              <h2
                id="main-services-heading"
                className="font-display text-xs font-extrabold uppercase tracking-[0.14em] text-corematrix-green400"
              >
                {t('Browse Services', 'تصفح الخدمات')}
              </h2>
              <span className="rounded-full border border-corematrix-border bg-corematrix-card2 px-2 py-0.5 text-[10px] font-mono text-corematrix-textMuted">
                {totalServicesCount}
              </span>
            </div>

            {/* All Services Button */}
            <button
              type="button"
              onClick={handleSelectAll}
              className={`w-full mb-2.5 flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition cursor-pointer ${
                selectedSubKey === 'all' && !selectedParentId
                  ? 'border-corematrix-green500/60 bg-corematrix-green900/40 text-corematrix-green300 shadow-[0_0_15px_rgba(34,197,94,0.12)]'
                  : 'border-corematrix-border bg-corematrix-card2/50 text-corematrix-textSecondary hover:border-corematrix-green700/40 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2">
                <i className="fas fa-th-large text-[11px]" aria-hidden />
                {t('All Services', 'جميع الخدمات')}
              </span>
              <span className="text-[10px] font-mono opacity-80">{totalServicesCount}</span>
            </button>

            {/* Collapsible Parent Categories Tree */}
            <div className="space-y-2 max-h-[68vh] overflow-y-auto pr-0.5 custom-scrollbar">
              {parentCategories.map((parent) => {
                const isExpanded = Boolean(expandedParents[parent.id]);
                const childSubs = categories.filter((c) => c.parentCategoryId === parent.id);
                const isParentActive = selectedParentId === parent.id && selectedSubKey === 'all';

                return (
                  <div
                    key={parent.id}
                    className={`rounded-xl border transition ${
                      isParentActive || childSubs.some((c) => c.filterKey === selectedSubKey)
                        ? 'border-corematrix-green700/40 bg-corematrix-card2/60'
                        : 'border-corematrix-border/80 bg-corematrix-card2/25'
                    }`}
                  >
                    <div className="flex items-center gap-1 p-1.5">
                      <button
                        type="button"
                        onClick={() => handleSelectParent(parent.id)}
                        className={`flex-1 min-w-0 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-start text-xs font-bold transition cursor-pointer ${
                          isParentActive
                            ? 'text-corematrix-green300 bg-corematrix-green900/35'
                            : 'text-corematrix-textPrimary hover:text-corematrix-green400'
                        }`}
                      >
                        <i className={`${parent.icon || 'fas fa-layer-group'} text-xs text-corematrix-green400 shrink-0`} aria-hidden />
                        <span className="truncate">{language === 'ar' ? parent.name_ar : parent.name_en}</span>
                      </button>

                      {/* Expand / Collapse Sub-Categories Toggle Button */}
                      <button
                        type="button"
                        onClick={() => toggleParentExpand(parent.id)}
                        aria-expanded={isExpanded}
                        aria-label={isExpanded ? `Collapse ${parent.name_en}` : `Expand ${parent.name_en}`}
                        title={isExpanded ? t('Collapse sub-categories', 'طي الفئات الفرعية') : t('Expand sub-categories', 'توسيع الفئات الفرعية')}
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-corematrix-border bg-corematrix-card text-corematrix-textMuted hover:border-corematrix-green500/40 hover:text-corematrix-green400 transition cursor-pointer"
                      >
                        <svg
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.2}
                          aria-hidden
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    </div>

                    {/* Nested Sub-Categories */}
                    {isExpanded && (
                      <div className="border-t border-corematrix-border/60 px-2 py-2 space-y-1">
                        {childSubs.length > 0 ? (
                          childSubs.map((sub) => {
                            const isSubActive = selectedSubKey === sub.filterKey;
                            const theme = CATEGORY_THEMES[getThemeIndex(sub.filterKey)];
                            return (
                              <button
                                key={sub.id}
                                type="button"
                                onClick={() => handleSelectSub(parent.id, sub.filterKey)}
                                className={`w-full flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-start text-[12px] font-medium transition cursor-pointer ${
                                  isSubActive
                                    ? `${theme.tagBorderBgText} font-semibold shadow-sm`
                                    : 'border-transparent text-corematrix-textMuted hover:bg-corematrix-card hover:text-corematrix-textPrimary'
                                }`}
                              >
                                <span className="truncate">{sub.label}</span>
                                <span className="shrink-0 rounded-full bg-black/25 px-1.5 py-0.5 text-[10px] font-mono opacity-80">
                                  {sub.cards.length}
                                </span>
                              </button>
                            );
                          })
                        ) : (
                          <div className="px-3 py-2.5 text-[11px] text-corematrix-textDim">
                            {t('No services published here yet.', 'لا توجد خدمات منشورة هنا بعد.')}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Fallback if any sub-categories are unassigned */}
              {categories.some((c) => !c.parentCategoryId) && (
                <div className="pt-2 border-t border-corematrix-border/60 space-y-1">
                  <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-corematrix-textDim">
                    {t('Other Services', 'خدمات أخرى')}
                  </p>
                  {categories
                    .filter((c) => !c.parentCategoryId)
                    .map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => handleSelectSub(null, sub.filterKey)}
                        className={`w-full flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-start text-xs transition cursor-pointer ${
                          selectedSubKey === sub.filterKey
                            ? 'border-corematrix-green500/40 bg-corematrix-green900/30 text-corematrix-green300 font-semibold'
                            : 'border-transparent text-corematrix-textMuted hover:bg-corematrix-card hover:text-white'
                        }`}
                      >
                        <span className="truncate">{sub.label}</span>
                        <span className="text-[10px] font-mono opacity-75">{sub.cards.length}</span>
                      </button>
                    ))}
                </div>
              )}
            </div>
          </aside>

          {/* Right Main Area: Active Breadcrumb + Filtered Service Cards */}
          <div className="min-w-0">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-corematrix-border bg-corematrix-card/40 px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                <span className="text-corematrix-textMuted font-medium">{t('Showing:', 'عرض:')}</span>
                <span className="font-bold text-white">
                  {activeSubObj
                    ? `${activeParentObj ? `${language === 'ar' ? activeParentObj.name_ar : activeParentObj.name_en} › ` : ''}${activeSubObj.label}`
                    : activeParentObj
                      ? language === 'ar'
                        ? activeParentObj.name_ar
                        : activeParentObj.name_en
                      : t('All Services', 'جميع الخدمات')}
                </span>
                <span className="rounded-full border border-corematrix-green700/30 bg-corematrix-green900/30 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-corematrix-green400">
                  {shownServicesCount} {shownServicesCount === 1 ? t('service', 'خدمة') : t('services', 'خدمات')}
                </span>
              </div>
              {(selectedParentId || selectedSubKey !== 'all') && (
                <button
                  type="button"
                  onClick={handleSelectAll}
                  className="text-xs font-semibold text-corematrix-green400 hover:text-corematrix-green300 transition cursor-pointer"
                >
                  {t('Reset filter ×', 'إعادة الضبط ×')}
                </button>
              )}
            </div>

            {visibleCategorySections.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-corematrix-border bg-corematrix-card/30 px-6 py-16 text-center">
                <i className="fas fa-folder-open text-3xl text-corematrix-green400/50 mb-3" />
                <p className="text-base font-bold text-corematrix-textPrimary">
                  {t('No services published in this category yet', 'لا توجد خدمات منشورة في هذه الفئة بعد')}
                </p>
                <p className="mt-1.5 text-sm text-corematrix-textMuted">
                  {t('Contact our team for custom solutions in this division.', 'تواصل مع فريقنا للحصول على حلول مخصصة في هذا القطاع.')}
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center justify-center rounded-lg bg-corematrix-green700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-corematrix-green500 transition"
                >
                  {t('Get in Touch →', 'تواصل معنا ←')}
                </Link>
              </div>
            ) : (
              visibleCategorySections.map((category) => {
                const themeIndex = getThemeIndex(category.filterKey);
                const theme = CATEGORY_THEMES[themeIndex];

                return (
                  <div key={category.id} id={category.anchorId} data-category={category.filterKey} className="mb-14 last:mb-0 scroll-mt-28">
                    <div className="mb-6 flex items-center gap-4">
                      <span className={`font-display text-[0.7rem] font-bold uppercase tracking-[0.15em] ${theme.labelColor}`}>
                        {category.label}
                      </span>
                      <div className="h-px flex-1 bg-corematrix-border" />
                    </div>

                    {category.featured && (
                      <div className="reveal relative mb-8 overflow-hidden rounded-3xl border border-corematrix-border2 bg-corematrix-card2 lg:grid lg:grid-cols-2">
                        <div className={`absolute left-0 right-0 top-0 z-10 h-[3px] bg-gradient-to-r ${theme.topHighlight}`} />
                        <div className="relative p-8 lg:p-10">
                          <span className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${theme.tagBorderBgText}`}>
                            {category.featured.badge}
                          </span>
                          <h2 className="mt-4 font-display text-2xl font-bold text-corematrix-textPrimary">
                            {category.featured.title}
                          </h2>
                          <p className="mt-3 text-sm leading-relaxed text-corematrix-textSecondary">
                            {category.featured.description}
                          </p>
                          <ul className="mt-6 space-y-3">
                            {category.featured.features.map((f, i) => (
                              <li key={i} className="flex items-start gap-3">
                                <span className={`mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${theme.linkText}`} />
                                <span className="text-sm text-corematrix-textSecondary">{f}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                              href="/contact"
                              className={`inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition ${theme.btnFilled}`}
                            >
                              {t('Get a consultation →', 'احصل على استشارة ←')}
                            </Link>
                            <Link
                              href="/services/ai-product-development"
                              className={`inline-flex items-center justify-center rounded-lg border px-5 py-2.5 text-sm font-semibold transition ${theme.btnBordered}`}
                            >
                              {t('Service overview', 'نظرة عامة على الخدمة')}
                            </Link>
                            <Link
                              href="#case-studies"
                              className={`inline-flex items-center justify-center rounded-lg border px-5 py-2.5 text-sm font-semibold transition ${theme.btnBordered}`}
                            >
                              {t('See case studies', 'شاهد دراسات الحالة')}
                            </Link>
                          </div>
                        </div>
                        <div className="flex min-h-[280px] min-w-0 items-center justify-center overflow-hidden border-t border-corematrix-border bg-corematrix-bg2 p-6 sm:p-10 lg:min-h-[360px] lg:border-l lg:border-t-0">
                          <Image
                            src="/images/services-featured-ai.png"
                            alt="Illustration of a smartphone with an AI robot, people working on laptops, and icons connected by data paths"
                            width={1024}
                            height={682}
                            className="h-auto w-full max-w-xl rounded-lg border border-corematrix-border bg-black object-contain"
                            sizes="(max-width: 1024px) 100vw, 42vw"
                          />
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                      {category.cards.map((card) => (
                        <article
                          key={card.title}
                          className={`group relative flex flex-col gap-0 overflow-hidden rounded-2xl border p-7 transition-all duration-300 card-glow hover:-translate-y-1 reveal ${theme.cardBg} ${theme.cardBorder} ${theme.cardHover}`}
                        >
                          <div className={`absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r ${theme.topHighlight} opacity-0 transition-opacity group-hover:opacity-100`} />
                          <div className={`mb-5 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border text-xl ${theme.iconBorderBgText}`}>
                            {renderCardIcon(card.icon)}
                          </div>
                          <h3 className={`font-display text-base font-bold transition-colors duration-200 ${theme.titleText}`}>
                            {card.title}
                          </h3>
                          <p className={`mt-2 flex-1 font-light leading-relaxed transition-colors duration-200 ${theme.descText}`}>
                            {card.description}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {card.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`rounded border px-2 py-1 font-mono text-xs ${theme.tagBorderBgText}`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                            {card.detailSlug && (
                              <Link
                                href={`/services/${card.detailSlug}`}
                                className={`text-sm font-semibold ${theme.linkText} hover:opacity-85 transition-opacity`}
                              >
                                {t('Service overview →', 'نظرة عامة على الخدمة ←')}
                              </Link>
                            )}
                            <Link
                              href="/contact"
                              className={`flex items-center gap-2 text-sm font-semibold ${theme.linkText} hover:opacity-85 transition-opacity`}
                            >
                              {card.linkLabel} →
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
