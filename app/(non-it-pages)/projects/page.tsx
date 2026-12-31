'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { NonItHero } from '@/components/non-it/NonItHero';
import { ProjectsPremiumSections } from '@/components/non-it/ProjectsPremiumSections';
import { UnderlinedHeading, CtaCurvedArrow } from '@/components/non-it/EditorialAccents';
import { useLanguage } from '@/context/LanguageContext';
import { NON_IT_PROJECTS, type NonItProject } from '@/data/nonItData';

type FilterKey = 'all' | 'civil' | 'mechanical' | 'electrical' | 'telecom';
type StatusFilter = 'all' | 'Completed' | 'In Progress';

export default function NonItProjectsPage() {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<NonItProject | null>(null);

  const filters: { key: FilterKey; icon: string; en: string; ar: string }[] = [
    { key: 'all', icon: 'fas fa-th-large', en: 'All Projects', ar: 'جميع المشاريع' },
    { key: 'civil', icon: 'fas fa-hard-hat', en: 'Civil & Structural', ar: 'المدنية والإنشائية' },
    { key: 'mechanical', icon: 'fas fa-cog', en: 'Mechanical & Piping', ar: 'الميكانيك والأنابيب' },
    { key: 'electrical', icon: 'fas fa-bolt', en: 'Electrical & MEP', ar: 'الكهرباء و MEP' },
    { key: 'telecom', icon: 'fas fa-broadcast-tower', en: 'Telecom & Manpower', ar: 'الاتصالات والقوى العاملة' },
  ];

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterKey, number> = {
      all: NON_IT_PROJECTS.length,
      civil: 0,
      mechanical: 0,
      electrical: 0,
      telecom: 0,
    };
    for (const p of NON_IT_PROJECTS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NON_IT_PROJECTS.filter((p) => {
      if (activeFilter !== 'all' && p.category !== activeFilter) return false;
      if (statusFilter !== 'all' && p.status.en !== statusFilter) return false;
      if (q) {
        const hay = `${p.title.en} ${p.title.ar} ${p.location.en} ${p.location.ar} ${p.scope.en} ${p.scope.ar} ${p.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [activeFilter, statusFilter, searchQuery]);

  const completedCount = NON_IT_PROJECTS.filter((p) => p.status.en === 'Completed').length;
  const activeCount = NON_IT_PROJECTS.filter((p) => p.status.en === 'In Progress').length;

  return (
    <div className="bg-[#f4f8f5] text-[#07291c]">
      <NonItHero
        eyebrowEn="04 / OUR WORK"
        eyebrowAr="04 / أعمالنا"
        titleLine1En="Projects &"
        titleLine1Ar="المشاريع و"
        titleLine2En="Track Record"
        titleLine2Ar="سجل الإنجازات"
        descriptionEn="Selected industrial, commercial, MEP, civil, and telecom packages delivered safely and on schedule across Saudi Arabia."
        descriptionAr="مجموعة مختارة من المشاريع الصناعية والتجارية والمدنية والكهروميكانيكية والاتصالات المنفذة بأعلى معايير السلامة والجودة في المملكة."
        imageSrc="/images/non-it/hero-engineering-hq.jpg"
        imageAltEn="Corematrix engineering projects in Saudi Arabia"
        imageAltAr="مشاريع كورماتريكس الهندسية في المملكة"
        imagePosition="object-[center_62%]"
        ctaLabelEn="Request a Quote"
        ctaLabelAr="اطلب عرض سعر"
        primaryBtnEn="Start a Project"
        primaryBtnAr="ابدأ مشروعك"
        primaryHref="/more-works/contact"
        secondaryBtnEn="Explore Services"
        secondaryBtnAr="استكشف الخدمات"
        secondaryHref="/engineering-infrastructure"
      />

      {/* Premium Projects Section */}
      <section
        className="relative py-14 lg:py-18"
        style={{
          backgroundImage: 'radial-gradient(#d5e2db 0.55px, transparent 0.55px)',
          backgroundSize: '20px 20px',
        }}
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          {/* Header Row with Mini KPI Summary */}
          <div className="ni-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#0b8a4e]">
                <span className="h-[2.5px] w-10 bg-[#0fb565]" aria-hidden />
                {t('DELIVERED & ACTIVE PORTFOLIOS', 'المشاريع المنجزة والقائمة')}
              </div>
              <h2 className="mt-2.5 font-display text-3xl sm:text-[2.15rem] font-extrabold tracking-tight text-[#052a1e]">
                <UnderlinedHeading text={t('Explore our execution portfolio', 'استكشف سجل مشاريعنا المنفذة')} variant="emerald" />
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {[
                { val: NON_IT_PROJECTS.length, en: 'Total', ar: 'الإجمالي', color: 'text-[#07291c]' },
                { val: completedCount, en: 'Completed', ar: 'مكتملة', color: 'text-[#0b8a4e]' },
                { val: activeCount, en: 'In Progress', ar: 'قيد التنفيذ', color: 'text-amber-600' },
              ].map((stat) => (
                <div
                  key={stat.en}
                  className="flex items-center gap-2.5 rounded-2xl border border-[#d6e7dd] bg-white px-4 py-2.5 shadow-sm"
                >
                  <span className={`font-display text-2xl font-black leading-none ${stat.color}`}>
                    {stat.val}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#557062]">
                    {t(stat.en, stat.ar)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Premium Elevated Filter Dock */}
          <div className="ni-reveal rounded-3xl border border-[#d2e5da] bg-white/95 p-3.5 sm:p-4 shadow-[0_14px_38px_rgba(4,40,27,0.07)] backdrop-blur-md mb-10">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
              {/* Category Segmented Pills with Icons & Live Count Badges */}
              <div className="flex flex-wrap items-center gap-2">
                {filters.map((f) => {
                  const isActive = activeFilter === f.key;
                  const count = categoryCounts[f.key] ?? 0;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setActiveFilter(f.key)}
                      className={`group inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-[13px] font-bold transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-[#0fb565] to-[#088248] text-white shadow-[0_8px_20px_rgba(15,181,101,0.28)]'
                          : 'border border-[#dde9e2] bg-[#f6fbf8] text-[#1c3f2f] hover:border-[#0fb565]/60 hover:bg-[#edf8f2] hover:text-[#075833]'
                      }`}
                    >
                      <i
                        className={`${f.icon} text-[12px] ${
                          isActive ? 'text-white' : 'text-[#0fb565]'
                        }`}
                        aria-hidden
                      />
                      <span>{t(f.en, f.ar)}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10.5px] font-mono font-bold leading-none ${
                          isActive
                            ? 'bg-white/25 text-white'
                            : 'bg-white text-[#0b8a4e] border border-[#d6e8de]'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Controls: Search + Status Filter */}
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {/* Status Switch */}
                <div className="inline-flex items-center rounded-2xl border border-[#dce8e1] bg-[#f4faf6] p-1">
                  {([
                    { key: 'all', en: 'All', ar: 'الكل' },
                    { key: 'Completed', en: 'Done', ar: 'مكتمل' },
                    { key: 'In Progress', en: 'Active', ar: 'نشط' },
                  ] as const).map((st) => (
                    <button
                      key={st.key}
                      type="button"
                      onClick={() => setStatusFilter(st.key)}
                      className={`rounded-xl px-3 py-1.5 text-[11.5px] font-bold transition cursor-pointer ${
                        statusFilter === st.key
                          ? 'bg-[#042d1f] text-white shadow-sm'
                          : 'text-[#476455] hover:text-[#07291c]'
                      }`}
                    >
                      {t(st.en, st.ar)}
                    </button>
                  ))}
                </div>

                {/* Search Input */}
                <div className="relative flex-1 sm:flex-none sm:w-52">
                  <i
                    className={`fas fa-search absolute top-1/2 -translate-y-1/2 ${
                      isRtl ? 'right-3.5' : 'left-3.5'
                    } text-xs text-[#698778]`}
                    aria-hidden
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t('Search city or scope...', 'ابحث بالمدينة أو النطاق...')}
                    className={`w-full rounded-2xl border border-[#dce8e1] bg-[#f6fbf8] ${
                      isRtl ? 'pr-9 pl-3.5' : 'pl-9 pr-3.5'
                    } py-2 text-[12.5px] font-medium text-[#07291c] placeholder-[#759283] focus:border-[#0fb565] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0fb565]/15 transition`}
                  />
                </div>
              </div>
            </div>

            {/* Active Result Summary Strip */}
            <div className="mt-3 pt-3 border-t border-[#ebf3ee] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4f6c5d]">
              <span>
                {t('Showing', 'عرض')}{' '}
                <strong className="text-[#07291c]">{filtered.length}</strong>{' '}
                {t('of', 'من أصل')}{' '}
                <strong className="text-[#07291c]">{NON_IT_PROJECTS.length}</strong>{' '}
                {t('projects across Saudi Arabia', 'مشروع في المملكة العربية السعودية')}
              </span>
              {(activeFilter !== 'all' || statusFilter !== 'all' || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilter('all');
                    setStatusFilter('all');
                    setSearchQuery('');
                  }}
                  className="font-bold text-[#0b8a4e] hover:text-[#065f38] transition cursor-pointer"
                >
                  {t('Reset all filters ×', 'إعادة ضبط الفلاتر ×')}
                </button>
              )}
            </div>
          </div>

          {/* Project Cards Grid */}
          {filtered.length === 0 ? (
            <div className="ni-reveal rounded-3xl border border-dashed border-[#c7ddd0] bg-white px-6 py-16 text-center">
              <i className="fas fa-folder-open text-3xl text-[#0fb565]/60 mb-3" />
              <p className="font-display text-lg font-extrabold text-[#07291c]">
                {t('No matching projects found', 'لم يتم العثور على مشاريع مطابقة')}
              </p>
              <p className="mt-1.5 text-sm text-[#4f6b5c]">
                {t('Try adjusting your category, status, or search keyword.', 'جرّب تعديل الفئة أو الحالة أو كلمة البحث.')}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project, idx) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`ni-reveal ni-delay-${(idx % 3) + 1} group relative cursor-pointer overflow-hidden rounded-2xl border border-[#dce8e1] bg-white shadow-[0_4px_16px_rgba(4,40,27,0.04)] hover:shadow-[0_18px_38px_rgba(4,40,27,0.12)] hover:border-[#0fb565]/55 hover:-translate-y-1 transition-all duration-300 flex flex-col`}
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0fb565] to-emerald-300 z-10 opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative h-52 overflow-hidden bg-[#e7f0eb]">
                    <img
                      src={project.image}
                      alt={t(project.title.en, project.title.ar)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042419]/65 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#04281b]/85 px-3 py-1 text-[11px] font-bold text-emerald-300 backdrop-blur-sm border border-white/10">
                      {t(project.categoryLabel.en, project.categoryLabel.ar)}
                    </span>
                    <span
                      className={`absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold shadow ${
                        project.status.en === 'Completed'
                          ? 'bg-[#0fb565] text-white'
                          : 'bg-amber-500 text-white'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full bg-white ${
                          project.status.en === 'In Progress' ? 'animate-pulse' : ''
                        }`}
                      />
                      {t(project.status.en, project.status.ar)}
                    </span>
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-semibold text-white/95">
                      <span>
                        <i className="fas fa-map-marker-alt text-emerald-300 mr-1.5" aria-hidden />
                        {t(project.location.en, project.location.ar)}
                      </span>
                      <span className="rounded-md bg-black/40 px-2 py-0.5 font-mono text-[11px] backdrop-blur-sm">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display text-lg font-extrabold text-[#07291c] group-hover:text-[#0b8a4e] transition-colors">
                      {t(project.title.en, project.title.ar)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4f695b] flex-1">
                      {t(project.scope.en, project.scope.ar)}
                    </p>
                    <div className="mt-5 pt-4 border-t border-[#ebf3ee] flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0b8a4e] group-hover:text-[#065f38]">
                        {t('View scope details', 'عرض تفاصيل النطاق')}
                        <span aria-hidden>{isRtl ? '←' : '→'}</span>
                      </span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#0fb565]/50 text-[#0fb565] text-xs group-hover:bg-[#0fb565] group-hover:text-white transition">
                        {isRtl ? '←' : '→'}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5 Premium Sections: Marquee, Flagship Spotlight, KSA Footprint, Our Proven Process & Trust Metrics */}
      <ProjectsPremiumSections />

      {/* Bottom Cinematic Riyadh Skyline Banner */}
      <section className="relative overflow-hidden bg-[#042e20] text-white min-h-[132px] flex items-center">
        <img
          src="/images/non-it/riyadh-skyline-hq.jpg"
          alt={t('Riyadh skyline panorama with Kingdom Centre Tower', 'بانوراما أفق الرياض وبرج المملكة')}
          className={`absolute inset-y-0 w-full md:w-[68%] h-full object-cover object-[center_74%] ${
            isRtl ? 'left-0 -scale-x-100' : 'right-0'
          }`}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isRtl
              ? 'linear-gradient(to left, #043223 0%, #053827 32%, rgba(5,56,39,0.88) 46%, rgba(8,66,46,0.32) 60%, rgba(12,58,42,0.06) 100%)'
              : 'linear-gradient(to right, #043223 0%, #053827 32%, rgba(5,56,39,0.88) 46%, rgba(8,66,46,0.32) 60%, rgba(12,58,42,0.06) 100%)',
          }}
          aria-hidden
        />
        <div
          className={`pointer-events-none absolute top-0 bottom-0 w-16 sm:w-20 ${
            isRtl ? 'right-0' : 'left-0'
          }`}
          style={{
            background: 'linear-gradient(180deg, rgba(16,178,100,0.42) 0%, rgba(9,138,78,0.28) 100%)',
            clipPath: isRtl
              ? 'polygon(30% 0, 100% 0, 100% 100%, 45% 100%, 0% 50%)'
              : 'polygon(0 0, 70% 0, 100% 50%, 55% 100%, 0 100%)',
          }}
          aria-hidden
        />
        <div
          className={`pointer-events-none absolute top-0 bottom-0 w-10 sm:w-12 ${
            isRtl ? 'right-0' : 'left-0'
          }`}
          style={{
            background: 'linear-gradient(180deg, #169f61 0%, #0c7444 100%)',
            clipPath: isRtl
              ? 'polygon(100% 0, 100% 100%, 28% 100%, 62% 50%, 28% 0)'
              : 'polygon(0 0, 72% 0, 38% 50%, 72% 100%, 0 100%)',
          }}
          aria-hidden
        />
        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-10 sm:px-16 lg:px-20 py-9 ni-reveal flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="block h-[3px] w-14 bg-[#1cd077] mb-3" aria-hidden />
            <h2 className="font-display text-2xl sm:text-[1.95rem] font-extrabold tracking-tight text-white">
              <UnderlinedHeading text={t('Delivering landmark projects across the Kingdom', 'تنفيذ مشاريع متميزة في جميع أنحاء المملكة')} variant="light" />
            </h2>
            <p className="mt-2 text-[14px] text-white/85 max-w-2xl">
              {t(
                'Partner with Corematrix for safe, disciplined, on-schedule contracting execution.',
                'تعاون مع كورماتريكس لتنفيذ مشاريعكم بأعلى معايير السلامة والدقة والالتزام بالجدول الزمني.'
              )}
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <CtaCurvedArrow variant="light" className="w-28 h-12" />
            <Link
              href="/more-works/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-[#0fb565]/30 hover:bg-[#14ca72] transition"
            >
              {t('Start a Project', 'ابدأ مشروعك')}
              <span aria-hidden>{isRtl ? '‹' : '›'}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Project Quick-View Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl border border-[#d4e7dc]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 w-full bg-[#04281b]">
              <img
                src={selectedProject.image}
                alt={t(selectedProject.title.en, selectedProject.title.ar)}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#042418]/85 via-transparent to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={t('Close modal', 'إغلاق')}
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/70 transition cursor-pointer"
              >
                <i className="fas fa-times" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="rounded-full bg-[#0fb565] px-3 py-0.5 text-[11px] font-bold">
                    {t(selectedProject.categoryLabel.en, selectedProject.categoryLabel.ar)}
                  </span>
                  <span className="rounded-full bg-white/20 px-3 py-0.5 text-[11px] font-bold backdrop-blur-sm">
                    {t(selectedProject.location.en, selectedProject.location.ar)} · {selectedProject.year}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-extrabold">
                  {t(selectedProject.title.en, selectedProject.title.ar)}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0b8a4e] mb-2">
                {t('Execution Scope', 'نطاق التنفيذ')}
              </p>
              <p className="text-[15px] leading-relaxed text-[#2d4c3e]">
                {t(selectedProject.scope.en, selectedProject.scope.ar)}
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-[#cddfd5] px-5 py-2.5 text-sm font-semibold text-[#2d4c3e] hover:bg-[#f2f7f4] cursor-pointer"
                >
                  {t('Close', 'إغلاق')}
                </button>
                <Link
                  href="/more-works/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0b9c56] transition"
                >
                  {t('Request Similar Scope', 'اطلب مشروعاً مماثلاً')}
                  <span aria-hidden>{isRtl ? '←' : '→'}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
