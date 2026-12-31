'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { apiEndpoint } from '@/lib/apiBase';

interface SubCategoryItem {
  id: string;
  filterKey: string;
  label_en: string;
  label_ar: string;
  anchorId: string;
  parentCategoryId?: string | null;
  isActive?: boolean;
}

interface ParentCategoryItem {
  id: string;
  slug: string;
  name_en: string;
  name_ar: string;
  description_en?: string | null;
  description_ar?: string | null;
  icon?: string;
  order?: number;
  isActive?: boolean;
  subCategories?: SubCategoryItem[];
}

interface ServiceItem {
  id: string;
  category: string;
  title_en?: string;
  title_ar?: string;
  title?: string;
  detailSlug: string;
  cardIcon?: string;
  icon?: string;
  order?: number;
}

const THEME_TEMPLATES = [
  {
    cardClass: 'border-cyan-500/20 bg-cyan-950/10 hover:border-cyan-400/50 hover:bg-cyan-950/20 text-cyan-400 hover:text-cyan-300 shadow-[0_2px_10px_rgba(6,182,212,0.02)]',
    iconBg: 'bg-cyan-950/30 border-cyan-800/20 text-cyan-400',
  },
  {
    cardClass: 'border-emerald-500/20 bg-emerald-950/10 hover:border-emerald-400/50 hover:bg-emerald-950/20 text-emerald-400 hover:text-emerald-300 shadow-[0_2px_10px_rgba(16,185,129,0.02)]',
    iconBg: 'bg-emerald-950/30 border-emerald-800/20 text-emerald-400',
  },
  {
    cardClass: 'border-sky-500/20 bg-sky-950/10 hover:border-sky-400/50 hover:bg-sky-950/20 text-sky-400 hover:text-sky-300 shadow-[0_2px_10px_rgba(14,165,233,0.02)]',
    iconBg: 'bg-sky-950/30 border-sky-800/20 text-sky-400',
  },
  {
    cardClass: 'border-amber-500/20 bg-amber-950/10 hover:border-amber-400/50 hover:bg-amber-950/20 text-amber-400 hover:text-amber-300 shadow-[0_2px_10px_rgba(245,158,11,0.02)]',
    iconBg: 'bg-amber-950/30 border-amber-800/20 text-amber-400',
  },
  {
    cardClass: 'border-purple-500/20 bg-purple-950/10 hover:border-purple-400/50 hover:bg-purple-950/20 text-purple-400 hover:text-purple-300 shadow-[0_2px_10px_rgba(168,85,247,0.02)]',
    iconBg: 'bg-purple-950/30 border-purple-800/20 text-purple-400',
  },
  {
    cardClass: 'border-rose-500/20 bg-rose-950/10 hover:border-rose-400/50 hover:bg-rose-950/20 text-rose-400 hover:text-rose-300 shadow-[0_2px_10px_rgba(244,63,94,0.02)]',
    iconBg: 'bg-rose-950/30 border-rose-800/20 text-rose-400',
  },
  {
    cardClass: 'border-teal-500/20 bg-teal-950/10 hover:border-teal-400/50 hover:bg-teal-950/20 text-teal-400 hover:text-teal-300 shadow-[0_2px_10px_rgba(20,184,166,0.02)]',
    iconBg: 'bg-teal-950/30 border-teal-800/20 text-teal-400',
  },
];

const renderIcon = (iconClass?: string, className = 'text-sm') => {
  if (!iconClass) return <i className={`fas fa-layer-group ${className}`} />;
  const trimmed = iconClass.trim();
  if (
    trimmed.startsWith('fa-') ||
    trimmed.startsWith('fas ') ||
    trimmed.startsWith('fab ') ||
    trimmed.startsWith('far ') ||
    trimmed.startsWith('fal ') ||
    trimmed.startsWith('fad ')
  ) {
    return <i className={`${trimmed} ${className}`} />;
  }
  return <span className="text-base leading-none">{trimmed}</span>;
};

function useServiceHierarchyData() {
  const [parentCategories, setParentCategories] = useState<ParentCategoryItem[]>([]);
  const [subCategories, setSubCategories] = useState<SubCategoryItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const apiBase = apiEndpoint('/api');
        const [pRes, cRes, sRes] = await Promise.all([
          fetch(`${apiBase}/service-parent-categories`, { cache: 'no-store' }).catch(() => null),
          fetch(`${apiBase}/service-categories`, { cache: 'no-store' }).catch(() => null),
          fetch(`${apiBase}/services`, { cache: 'no-store' }).catch(() => null),
        ]);

        if (!active) return;

        const parseList = async (res: Response | null) => {
          if (!res || !res.ok) return [];
          const json = await res.json().catch(() => []);
          return Array.isArray(json)
            ? json
            : Array.isArray(json?.data)
              ? json.data
              : Array.isArray(json?.result)
                ? json.result
                : [];
        };

        const [parents, subs, svcs] = await Promise.all([
          parseList(pRes),
          parseList(cRes),
          parseList(sRes),
        ]);

        setParentCategories(parents.filter((p: ParentCategoryItem) => p.isActive !== false));
        setSubCategories(subs.filter((c: SubCategoryItem) => c.isActive !== false));
        setServices(svcs);
      } catch (err) {
        console.error('Error fetching service hierarchy:', err);
      } finally {
        if (active) setLoaded(true);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  // Build reliable lookup from parentId -> subCategories & sub.filterKey -> services
  const subsByParent = useMemo(() => {
    const map = new Map<string, SubCategoryItem[]>();
    subCategories.forEach((sub) => {
      const pid = sub.parentCategoryId || 'unassigned';
      const list = map.get(pid) || [];
      list.push(sub);
      map.set(pid, list);
    });
    return map;
  }, [subCategories]);

  const servicesBySub = useMemo(() => {
    const map = new Map<string, ServiceItem[]>();
    services
      .slice()
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .forEach((svc) => {
        const key = svc.category || 'other';
        const list = map.get(key) || [];
        list.push(svc);
        map.set(key, list);
      });
    return map;
  }, [services]);

  return { parentCategories, subCategories, services, subsByParent, servicesBySub, loaded };
}

export function ServicesNavItemDesktop() {
  const pathname = usePathname() || '/';
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const { parentCategories, subsByParent, servicesBySub, services } = useServiceHierarchyData();

  const [selectedParentId, setSelectedParentId] = useState<string>('');
  const [selectedSubKey, setSelectedSubKey] = useState<string>('');

  // Auto-select first parent category on data load
  useEffect(() => {
    if (parentCategories.length > 0 && !selectedParentId) {
      setSelectedParentId(parentCategories[0].id);
    }
  }, [parentCategories, selectedParentId]);

  const activeParent = useMemo(
    () => parentCategories.find((p) => p.id === selectedParentId) || parentCategories[0] || null,
    [parentCategories, selectedParentId]
  );

  const activeParentSubs = useMemo(() => {
    if (!activeParent) return [];
    const fromMap = subsByParent.get(activeParent.id);
    if (fromMap && fromMap.length > 0) return fromMap;
    return (activeParent.subCategories || []).filter((s) => s.isActive !== false);
  }, [activeParent, subsByParent]);

  // Auto-select first sub-category with services (or first sub-category) whenever parent changes
  useEffect(() => {
    if (activeParentSubs.length === 0) {
      setSelectedSubKey('');
      return;
    }
    const stillValid = activeParentSubs.some((s) => s.filterKey === selectedSubKey);
    if (!stillValid) {
      const firstWithServices = activeParentSubs.find((s) => (servicesBySub.get(s.filterKey) || []).length > 0);
      setSelectedSubKey((firstWithServices || activeParentSubs[0]).filterKey);
    }
  }, [activeParentSubs, selectedSubKey, servicesBySub]);

  const activeSub = useMemo(
    () => activeParentSubs.find((s) => s.filterKey === selectedSubKey) || activeParentSubs[0] || null,
    [activeParentSubs, selectedSubKey]
  );

  const activeServices = useMemo(() => {
    if (!activeSub) return [];
    return servicesBySub.get(activeSub.filterKey) || [];
  }, [activeSub, servicesBySub]);

  const servicesActive = pathname === '/services' || pathname.startsWith('/services/');
  const handleClose = () => setIsOpen(false);

  return (
    <div
      className="group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        aria-haspopup="menu"
        onClick={() => setIsOpen((prev) => !prev)}
        className={
          `inline-flex items-center gap-1 px-3 py-2 text-sm font-medium uppercase tracking-wider transition-all ` +
          (servicesActive ? 'text-[#149253]' : 'text-white/80 hover:text-[#149253]')
        }
      >
        {t('SERVICE', 'الخدمات')}
        <svg
          className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        role="menu"
        aria-label={t('Services', 'الخدمات')}
        className={`absolute left-0 right-0 top-[50px] z-50 w-full pt-[30px] transition-all duration-200 ${
          isOpen
            ? 'visible opacity-100 translate-y-0'
            : 'invisible opacity-0 -translate-y-1 pointer-events-none'
        }`}
      >
        <div className="border-y border-white/10 bg-gradient-to-b from-[#02140f]/98 via-[#02140f]/98 to-[#010b08]/98 shadow-[0_24px_60px_rgba(0,0,0,0.75)] backdrop-blur-xl py-9 text-left rtl:text-right">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* 3-Column Hierarchical Mega Menu */}
            <div className="grid grid-cols-12 gap-6 min-h-[420px]">
              {/* COLUMN 1: Parent Categories */}
              <div className="col-span-3 flex flex-col justify-between border-r border-white/10 pr-5 rtl:border-r-0 rtl:border-l rtl:pr-0 rtl:pl-5">
                <div>
                  <p className="font-display text-[0.68rem] font-bold uppercase tracking-widest text-[#149253] mb-3">
                    {t('1. Core Divisions', '١. القطاعات الرئيسية')}
                  </p>
                  <div className="space-y-1.5 max-h-[360px] overflow-y-auto pr-1 custom-scrollbar">
                    {parentCategories.map((parent) => {
                      const isActive = activeParent?.id === parent.id;
                      const subCount = (subsByParent.get(parent.id) || parent.subCategories || []).length;
                      return (
                        <button
                          key={parent.id}
                          type="button"
                          onMouseEnter={() => setSelectedParentId(parent.id)}
                          onClick={() => setSelectedParentId(parent.id)}
                          className={`w-full flex items-center justify-between gap-2.5 rounded-xl border px-3.5 py-3 text-left rtl:text-right transition-all cursor-pointer ${
                            isActive
                              ? 'border-emerald-400/50 bg-emerald-950/40 text-white shadow-[0_0_20px_rgba(16,185,129,0.12)]'
                              : 'border-white/5 bg-white/[0.02] text-white/75 hover:border-white/15 hover:bg-white/[0.05] hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs ${
                                isActive
                                  ? 'border-emerald-400/40 bg-emerald-900/50 text-emerald-300'
                                  : 'border-white/10 bg-white/[0.03] text-white/50'
                              }`}
                            >
                              {renderIcon(parent.icon, 'text-xs')}
                            </span>
                            <div className="min-w-0">
                              <div className="text-xs font-bold leading-snug truncate">
                                {language === 'ar' ? parent.name_ar : parent.name_en}
                              </div>
                              <div className="text-[10px] text-white/40 mt-0.5">
                                {subCount} {subCount === 1 ? t('category', 'فئة') : t('categories', 'فئات')}
                              </div>
                            </div>
                          </div>
                          <span
                            className={`text-xs transition-transform ${
                              isActive ? 'text-emerald-400 translate-x-0.5 rtl:-translate-x-0.5' : 'text-white/25'
                            }`}
                            aria-hidden
                          >
                            {language === 'ar' ? '‹' : '›'}
                          </span>
                        </button>
                      );
                    })}
                    {parentCategories.length === 0 && (
                      <p className="text-xs text-white/40 py-4">{t('Loading categories...', 'جاري التحميل...')}</p>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
                  <Link
                    href="/services"
                    onClick={handleClose}
                    className="font-bold text-[#149253] hover:text-emerald-300 transition-colors"
                  >
                    {t('View All Services', 'كل الخدمات')} ({services.length}) →
                  </Link>
                </div>
              </div>

              {/* COLUMN 2: Sub-Categories for selected Parent */}
              <div className="col-span-4 flex flex-col border-r border-white/10 pr-5 rtl:border-r-0 rtl:border-l rtl:pr-0 rtl:pl-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <p className="font-display text-[0.68rem] font-bold uppercase tracking-widest text-white/50 truncate">
                    {t('2. Sub-Categories', '٢. الفئات الفرعية')}
                    {activeParent ? (
                      <span className="text-emerald-400"> · {language === 'ar' ? activeParent.name_ar : activeParent.name_en}</span>
                    ) : null}
                  </p>
                </div>

                {activeParentSubs.length > 0 ? (
                  <div className="space-y-1 max-h-[380px] overflow-y-auto pr-1 custom-scrollbar">
                    {activeParentSubs.map((sub) => {
                      const isActive = activeSub?.filterKey === sub.filterKey;
                      const svcCount = (servicesBySub.get(sub.filterKey) || []).length;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onMouseEnter={() => setSelectedSubKey(sub.filterKey)}
                          onClick={() => setSelectedSubKey(sub.filterKey)}
                          className={`w-full flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left rtl:text-right transition-all cursor-pointer ${
                            isActive
                              ? 'bg-emerald-500/15 border border-emerald-400/35 text-emerald-300'
                              : 'border border-transparent text-white/75 hover:bg-white/[0.04] hover:text-white'
                          }`}
                        >
                          <span className="text-xs font-semibold truncate">
                            {language === 'ar' ? sub.label_ar : sub.label_en}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span
                              className={`rounded-full px-1.5 py-0.5 text-[10px] font-mono ${
                                isActive ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-white/40'
                              }`}
                            >
                              {svcCount}
                            </span>
                            <span className={`text-[11px] ${isActive ? 'text-emerald-400' : 'text-white/25'}`} aria-hidden>
                              {language === 'ar' ? '‹' : '›'}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-6 text-center">
                    <i className={`${activeParent?.icon || 'fas fa-folder-open'} text-2xl text-emerald-400/50 mb-2`} />
                    <p className="text-xs font-semibold text-white/80">
                      {t('Sub-categories coming soon', 'الفئات الفرعية قريباً')}
                    </p>
                    <p className="text-[11px] text-white/45 mt-1 leading-relaxed">
                      {activeParent
                        ? language === 'ar'
                          ? activeParent.description_ar || 'تواصل معنا لمتطلبات هذا القطاع.'
                          : activeParent.description_en || 'Contact us for custom requirements in this division.'
                        : ''}
                    </p>
                  </div>
                )}
              </div>

              {/* COLUMN 3: Services for selected Sub-Category */}
              <div className="col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <p className="font-display text-[0.68rem] font-bold uppercase tracking-widest text-white/50 truncate">
                      {t('3. Services', '٣. الخدمات')}
                      {activeSub ? (
                        <span className="text-emerald-400"> · {language === 'ar' ? activeSub.label_ar : activeSub.label_en}</span>
                      ) : null}
                    </p>
                  </div>

                  {activeServices.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[345px] overflow-y-auto pr-1 custom-scrollbar">
                      {activeServices.map((s, idx) => {
                        const theme = THEME_TEMPLATES[idx % THEME_TEMPLATES.length];
                        return (
                          <Link
                            key={s.id || s.detailSlug}
                            role="menuitem"
                            href={`/services/${s.detailSlug}`}
                            onClick={handleClose}
                            className={`flex items-center gap-2.5 rounded-xl border p-2.5 text-xs font-bold transition-all duration-200 ${theme.cardClass}`}
                          >
                            <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg border text-xs ${theme.iconBg}`}>
                              {renderIcon(s.cardIcon || s.icon, 'text-xs')}
                            </span>
                            <span className="leading-snug line-clamp-2">
                              {language === 'ar' ? (s.title_ar || s.title_en || s.title) : (s.title_en || s.title)}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-6 py-10 text-center">
                      <p className="text-xs font-semibold text-white/80">
                        {t('No services published in this category yet', 'لا توجد خدمات منشورة في هذه الفئة بعد')}
                      </p>
                      <p className="text-[11px] text-white/45 mt-1">
                        {t('Reach out to our team for tailored solutions.', 'تواصل مع فريقنا للحصول على حلول مخصصة.')}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Action Bar */}
                <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 text-[11px]">
                    <Link
                      role="menuitem"
                      href="/services/adobe-licensing"
                      onClick={handleClose}
                      className="font-semibold text-white/75 hover:text-emerald-400 transition-colors"
                    >
                      {t('Adobe Licensing', 'ترخيص أدوبي')}
                    </Link>
                  </div>
                  <Link
                    href="/contact"
                    onClick={handleClose}
                    className="inline-flex items-center justify-center rounded-lg bg-[#149253] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#149253]/90 shadow-lg hover:shadow-[#149253]/25"
                  >
                    {t('Get in Touch →', 'تواصل معنا ←')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ServicesNavItemMobile({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname() || '/';
  const { t, language } = useLanguage();
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);
  const [openParentId, setOpenParentId] = useState<string>('');
  const [openSubKey, setOpenSubKey] = useState<string>('');
  const { parentCategories, subsByParent, servicesBySub } = useServiceHierarchyData();

  return (
    <li className="rounded-xl border border-white/8 bg-white/[0.02] overflow-hidden list-none">
      <button
        type="button"
        onClick={() => setIsMobileExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between px-4 py-3 text-xs font-bold uppercase tracking-wider text-white/60 focus:outline-none"
      >
        <span>{t('SERVICE', 'الخدمات')}</span>
        <svg
          className={`h-4 w-4 text-white/40 transition-transform duration-200 ${isMobileExpanded ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        className={`transition-all duration-300 ease-in-out ${
          isMobileExpanded ? 'max-h-[1200px] border-t border-white/5 py-3' : 'max-h-0 overflow-hidden pointer-events-none'
        }`}
      >
        <div className="px-3 space-y-2">
          {parentCategories.map((parent) => {
            const pOpen = openParentId === parent.id;
            const subs = (subsByParent.get(parent.id) || parent.subCategories || []).filter((s) => s.isActive !== false);
            return (
              <div key={parent.id} className="rounded-lg border border-white/10 bg-white/[0.02] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenParentId(pOpen ? '' : parent.id)}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-xs font-bold text-white/90"
                >
                  <span className="flex items-center gap-2">
                    {renderIcon(parent.icon, 'text-xs text-emerald-400')}
                    {language === 'ar' ? parent.name_ar : parent.name_en}
                  </span>
                  <span className="text-[11px] text-white/40">{pOpen ? '−' : '+'}</span>
                </button>
                {pOpen && (
                  <div className="border-t border-white/5 px-2.5 py-2 space-y-1.5">
                    {subs.length > 0 ? (
                      subs.map((sub) => {
                        const sOpen = openSubKey === sub.filterKey;
                        const svcs = servicesBySub.get(sub.filterKey) || [];
                        return (
                          <div key={sub.id} className="rounded-md bg-white/[0.02]">
                            <button
                              type="button"
                              onClick={() => setOpenSubKey(sOpen ? '' : sub.filterKey)}
                              className="w-full flex items-center justify-between px-2.5 py-2 text-[11px] font-semibold text-emerald-300"
                            >
                              <span>{language === 'ar' ? sub.label_ar : sub.label_en}</span>
                              <span className="text-[10px] text-white/40">{svcs.length}</span>
                            </button>
                            {sOpen && svcs.length > 0 && (
                              <div className="px-2 pb-2 space-y-1.5">
                                {svcs.map((svc) => (
                                  <Link
                                    key={svc.id || svc.detailSlug}
                                    href={`/services/${svc.detailSlug}`}
                                    onClick={onNavigate}
                                    className="block rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-2 text-[11px] text-white/80 hover:text-emerald-300"
                                  >
                                    {language === 'ar' ? (svc.title_ar || svc.title_en) : svc.title_en}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })
                    ) : (
                      <p className="px-2 py-2 text-[11px] text-white/40">
                        {t('Coming soon', 'قريباً')}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-3 border-t border-white/5 pt-3 px-4 flex flex-col gap-2">
          <Link
            href="/services"
            onClick={onNavigate}
            className={`text-xs font-bold ${pathname === '/services' ? 'text-[#149253]' : 'text-white/80 hover:text-[#149253]'}`}
          >
            {t('All Services', 'كل الخدمات')}
          </Link>
          <Link
            href="/contact"
            onClick={onNavigate}
            className="mt-1 flex w-full items-center justify-center rounded-lg bg-[#149253] py-2 text-xs font-bold text-white"
          >
            {t('Get in Touch →', 'تواصل معنا ←')}
          </Link>
        </div>
      </div>
    </li>
  );
}
