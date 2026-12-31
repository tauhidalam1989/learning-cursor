'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ProvenProcessSection, type ProcessStepItem } from './ProvenProcessSection';
import { UnderlinedHeading } from './EditorialAccents';

const PROJECT_MARQUEE: { icon: string; en: string; ar: string }[] = [
  { icon: 'fas fa-map-marker-alt', en: 'Riyadh Central Projects', ar: 'مشاريع منطقة الرياض' },
  { icon: 'fas fa-industry', en: 'Jubail Industrial Support', ar: 'دعم الجبيل الصناعية' },
  { icon: 'fas fa-bolt', en: 'Dammam Power & Utilities', ar: 'طاقة ومرافق الدمام' },
  { icon: 'fas fa-road', en: 'Jeddah Infrastructure', ar: 'بنية تحتية جدة' },
  { icon: 'fas fa-shield-alt', en: 'Zero-Incident Delivery', ar: 'تنفيذ بلا حوادث' },
  { icon: 'fas fa-clock', en: 'On-Schedule Milestones', ar: 'التزام دقيق بالجدول الزمني' },
  { icon: 'fas fa-award', en: 'Full QA/QC Traceability', ar: 'توثيق كامل للجودة' },
  { icon: 'fas fa-landmark', en: 'Vision 2030 Ready', ar: 'متوافق مع رؤية 2030' },
];

const REGIONAL_HUBS = [
  {
    icon: 'fas fa-city',
    region: { en: 'Riyadh & Central', ar: 'الرياض والمنطقة الوسطى' },
    role: { en: 'Headquarters & Flagship Hub', ar: 'المقر الرئيسي ومركز العمليات' },
    desc: {
      en: 'Commercial towers, warehouses, steel structures, MEP fit-outs, and telecom corridors.',
      ar: 'الأبراج التجارية والمستودعات والهياكل الفولاذية وأعمال الكهروميكانيك وشبكات الاتصالات.',
    },
    tag: { en: 'HQ Active', ar: 'المقر الرئيسي' },
  },
  {
    icon: 'fas fa-industry',
    region: { en: 'Jubail & Eastern', ar: 'الجبيل والمنطقة الشرقية' },
    role: { en: 'Industrial & Power Corridor', ar: 'المحور الصناعي والطاقة' },
    desc: {
      en: 'Process piping, rotating/static equipment, MV/LV substations, and shutdown teams.',
      ar: 'أنابيب العمليات وتركيب المعدات والمحطات الفرعية وفرق التوقفات الصناعية.',
    },
    tag: { en: 'Industrial', ar: 'صناعي' },
  },
  {
    icon: 'fas fa-water',
    region: { en: 'Jeddah & Western', ar: 'جدة والمنطقة الغربية' },
    role: { en: 'Infrastructure & Civil Works', ar: 'البنية التحتية والأعمال المدنية' },
    desc: {
      en: 'Site earthworks, drainage, asphalt paving, commercial maintenance, and manpower.',
      ar: 'أعمال الحفر والردم وتصريف المياه ورصف الطرق وصيانة المباني وتوفير الكوادر.',
    },
    tag: { en: 'Civil & FM', ar: 'مدني ومرافق' },
  },
  {
    icon: 'fas fa-truck-moving',
    region: { en: 'Kingdom-Wide', ar: 'جميع مناطق المملكة' },
    role: { en: 'Rapid Mobilization Coverage', ar: 'تغطية وانتشار سريع' },
    desc: {
      en: 'Cross-regional deployment of certified engineers, QA/QC leads, and trade crews on demand.',
      ar: 'نشر سريع للمهندسين المعتمدين ومفتشي الجودة والحرفيين حسب متطلبات كل مشروع.',
    },
    tag: { en: '24/7 Ready', ar: 'جاهزية 24/7' },
  },
];

const PROJECT_PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: 1,
    title: { en: 'Brief', ar: 'الدراسة' },
    desc: {
      en: 'Review BOQ, drawings, site constraints, and target schedule.',
      ar: 'مراجعة جداول الكميات والمخططات وظروف الموقع والجدول الزمني.',
    },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M6 10a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4H15l-6 5v-5a4 4 0 0 1-3-4V10z" />
        <circle cx="13" cy="15.5" r="1" fill="currentColor" />
        <circle cx="18" cy="15.5" r="1" fill="currentColor" />
        <circle cx="23" cy="15.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    number: 2,
    title: { en: 'Survey', ar: 'المعاينة' },
    desc: {
      en: 'Conduct site walk-through, risk checks, and technical planning.',
      ar: 'إجراء المسح الميداني وتقييم المخاطر والتخطيط الفني الدقيق.',
    },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M10 6h11l6 6v18a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        <path d="M21 6v6h6" />
        <path d="M12.5 18h11M12.5 22.5h11M12.5 27h7" />
      </svg>
    ),
  },
  {
    number: 3,
    title: { en: 'Execute', ar: 'التنفيذ' },
    desc: {
      en: 'Multi-discipline delivery led by certified engineers and HSE leads.',
      ar: 'تنفيذ متعدد التخصصات بقيادة مهندسين ومشرفي سلامة معتمدين.',
    },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M7 30h22" />
        <path d="M11 30V10l4-4 4 4v20" />
        <path d="M8 12h20" />
        <path d="M11 18h4M11 24h4" />
        <path d="M26 12v8" />
        <path d="M24 20h4v4h-4z" />
      </svg>
    ),
  },
  {
    number: 4,
    title: { en: 'Inspect', ar: 'الاختبار' },
    desc: {
      en: 'QA/QC testing, hydro/loop checks, and snag list closure.',
      ar: 'فحوصات الجودة واختبارات الضغط والتحكم وإغلاق الملاحظات.',
    },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="16" cy="16" r="8" />
        <path d="M22 22l7 7" />
        <circle cx="16" cy="16" r="3.2" />
      </svg>
    ),
  },
  {
    number: 5,
    title: { en: 'Handover', ar: 'التسليم' },
    desc: {
      en: 'As-built dossiers, O&M manuals, and reliable warranty support.',
      ar: 'مخططات التنفيذ النهائية وأدلة التشغيل وخدمات الضمان.',
    },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="22" cy="13" r="6" />
        <circle cx="22" cy="13" r="2" />
        <path d="M17.5 17.5L8 27l3 3 2.5-2.5 2 2 2.5-2.5-2-2 5.5-5.5" />
      </svg>
    ),
  },
];

const DELIVERY_METRICS = [
  { value: '70+', label: { en: 'Field Engineers & Specialists', ar: 'مهندس ومتخصص ميداني' } },
  { value: '100%', label: { en: 'HSE Permit Compliance Target', ar: 'التزام كامل بتصاريح السلامة' } },
  { value: '4+', label: { en: 'Major KSA Regions Covered', ar: 'مناطق رئيسية مغطاة بالمملكة' } },
  { value: '24/7', label: { en: 'Project & Site Support', ar: 'دعم متواصل للمشاريع والمواقع' } },
];

const CLIENT_FEEDBACK = [
  {
    quote: {
      en: 'Corematrix mobilized a complete structural, piping, and safety crew ahead of schedule. Their documentation and site discipline stood out from day one.',
      ar: 'قامت كورماتريكس بتوفير فريق متكامل للإنشائي والأنابيب والسلامة قبل الموعد المحدد، وتميزت بانضباطها وتوثيقها منذ اليوم الأول.',
    },
    role: { en: 'Industrial Project Director', ar: 'مدير مشروع صناعي' },
    sector: { en: 'Eastern Province, KSA', ar: 'المنطقة الشرقية، السعودية' },
  },
  {
    quote: {
      en: 'Having civil, MEP, and technical manpower coordinated under one responsive partner saved our commercial tower team weeks of vendor handoffs.',
      ar: 'وجود الأعمال المدنية و MEP والكوادر الفنية تحت شريك واحد مرن وفّر على فريقنا أسابيع من التنسيق بين المقاولين.',
    },
    role: { en: 'Senior Operations Manager', ar: 'مدير عمليات أول' },
    sector: { en: 'Riyadh, KSA', ar: 'الرياض، السعودية' },
  },
];

export function ProjectsPremiumSections() {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';

  return (
    <>
      <style>{`
        @keyframes cmProjMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .cm-proj-marquee-track {
          display: flex;
          width: max-content;
          animation: cmProjMarquee 34s linear infinite;
        }
        .cm-proj-marquee-wrap:hover .cm-proj-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      {/* SECTION 1: Smooth Infinite KSA Regions & Standards Marquee */}
      <section
        aria-label={t('Regional project highlights', 'أبرز مناطق التنفيذ')}
        className="ni-reveal cm-proj-marquee-wrap relative overflow-hidden bg-[#042d1f] py-4 border-y border-emerald-500/20"
        dir="ltr"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#042d1f] to-transparent" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#042d1f] to-transparent" aria-hidden />
        <div className="cm-proj-marquee-track items-center gap-6">
          {[...PROJECT_MARQUEE, ...PROJECT_MARQUEE].map((item, idx) => (
            <div
              key={`${item.en}-${idx}`}
              className="flex items-center gap-3 rounded-full border border-emerald-400/25 bg-white/[0.06] px-5 py-2 text-[13px] font-semibold text-emerald-50 whitespace-nowrap"
            >
              <i className={`${item.icon} text-[#1ad47a] text-sm`} aria-hidden />
              <span>{t(item.en, item.ar)}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#1ad47a]/60 ml-2" aria-hidden />
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: Featured Flagship Case-Study Spotlight */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#e3eee8]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="ni-reveal overflow-hidden rounded-3xl border border-[#cfe3d7] bg-[#f4faf6] shadow-xl grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[420px] overflow-hidden bg-[#04281b]">
              <img
                src="/images/non-it/hero-engineering-hq.jpg"
                alt={t('Flagship multi-discipline project site', 'مشروع رئيسي متعدد التخصصات')}
                className="h-full w-full object-cover object-[center_58%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#032418]/80 via-transparent to-transparent" />
              <span className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-4 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow">
                <i className="fas fa-star text-[10px]" aria-hidden />
                {t('Featured Spotlight', 'مشروع مميز')}
              </span>
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap gap-2">
                {[
                  { en: 'Civil & Steel', ar: 'مدني وهياكل' },
                  { en: 'MEP & HVAC', ar: 'كهروميكانيك وتكييف' },
                  { en: 'HSE Certified', ar: 'سلامة معتمدة' },
                ].map((tag) => (
                  <span
                    key={tag.en}
                    className="rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm"
                  >
                    {t(tag.en, tag.ar)}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#0b8a4e]">
                <span className="h-[2.5px] w-10 bg-[#0fb565]" aria-hidden />
                {t('MULTI-DISCIPLINE CASE STUDY', 'دراسة حالة متعددة التخصصات')}
              </div>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold leading-[1.2] text-[#052a1e]">
                <UnderlinedHeading text={t('End-to-end delivery under one coordinated team', 'تنفيذ متكامل عبر فريق واحد متناغم')} variant="emerald" />
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#3d5c4c]">
                {t(
                  'By uniting civil foundations, structural steel erection, mechanical/piping installation, electrical distribution, and site manpower under unified QA/QC supervision, we accelerate schedules while keeping zero-harm safety front and center.',
                  'من خلال دمج الأساسات المدنية والهياكل الفولاذية والأعمال الميكانيكية والأنابيب والكهرباء والقوى العاملة تحت إشراف جودة موحد، نسرّع الجدول الزمني مع الحفاظ على أعلى معايير السلامة.'
                )}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {[
                  { val: '0', label: { en: 'Safety Incidents', ar: 'حوادث سلامة' } },
                  { val: '100%', label: { en: 'QA/QC Passed', ar: 'اجتياز الجودة' } },
                  { val: 'On-Time', label: { en: 'Milestone Handover', ar: 'تسليم في الموعد' } },
                ].map((kpi) => (
                  <div
                    key={kpi.label.en}
                    className="rounded-2xl border border-[#d4e7dc] bg-white px-3 py-3.5 text-center"
                  >
                    <div className="font-display text-lg sm:text-xl font-black text-[#0b8a4e]">
                      {kpi.val}
                    </div>
                    <div className="mt-0.5 text-[10.5px] font-bold text-[#4e6b5c]">
                      {t(kpi.label.en, kpi.label.ar)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/more-works/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#0fb565]/25 hover:bg-[#0c9c56] transition"
                >
                  {t('Discuss Your Scope', 'ناقش نطاق مشروعك')}
                  <span aria-hidden>{isRtl ? '‹' : '›'}</span>
                </Link>
                <Link
                  href="/engineering-infrastructure"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0b8a4e]/35 bg-white px-5 py-2.5 text-sm font-bold text-[#0b8a4e] hover:bg-[#ebf7f0] transition"
                >
                  {t('View All Disciplines', 'عرض جميع التخصصات')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Regional Delivery Footprint across Saudi Arabia */}
      <section
        className="py-16 lg:py-20 bg-[#f6faf7]"
        style={{
          backgroundImage: 'radial-gradient(#d5e2db 0.55px, transparent 0.55px)',
          backgroundSize: '20px 20px',
        }}
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl ni-reveal">
            <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#0b8a4e]">
              <span className="h-[2.5px] w-10 bg-[#0fb565]" aria-hidden />
              {t('REGIONAL FOOTPRINT', 'الانتشار الجغرافي في المملكة')}
            </div>
            <h2 className="mt-2.5 font-display text-3xl sm:text-[2.15rem] font-extrabold text-[#052a1e]">
              <UnderlinedHeading text={t('Delivering across Saudi Arabia', 'تغطية تنفيذية في جميع مناطق المملكة')} variant="emerald" />
            </h2>
            <p className="mt-2 text-[14.5px] text-[#496557]">
              {t(
                'Coordinated from our Riyadh headquarters with rapid engineering and workforce mobilization across major industrial hubs.',
                'تنسيق مركزي من مقرنا في الرياض مع انتشار سريع للفرق الهندسية والكوادر الفنية في أهم المراكز الصناعية.'
              )}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {REGIONAL_HUBS.map((hub, idx) => (
              <article
                key={hub.region.en}
                className={`ni-reveal ni-delay-${idx + 1} group rounded-2xl border border-[#dce8e1] bg-white p-6 shadow-sm hover:shadow-[0_14px_30px_rgba(4,40,27,0.09)] hover:border-[#0fb565]/55 hover:-translate-y-1 transition-all`}
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eaf8f0] text-[#0fb565] group-hover:bg-[#0fb565] group-hover:text-white transition-colors">
                    <i className={`${hub.icon} text-lg`} aria-hidden />
                  </span>
                  <span className="rounded-full border border-[#cce7d7] bg-[#f1fbf5] px-2.5 py-0.5 text-[10.5px] font-bold text-[#0b7e47]">
                    {t(hub.tag.en, hub.tag.ar)}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[17px] font-extrabold text-[#07291c]">
                  {t(hub.region.en, hub.region.ar)}
                </h3>
                <p className="mt-0.5 text-xs font-bold text-[#0b8a4e]">
                  {t(hub.role.en, hub.role.ar)}
                </p>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[#4f6a5c]">
                  {t(hub.desc.en, hub.desc.ar)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Our Proven Process (reuses exact screenshot layout) */}
      <ProvenProcessSection
        headingEn="Our Proven Process"
        headingAr="خطوات تنفيذ المشاريع لدينا"
        steps={PROJECT_PROCESS_STEPS}
      />

      {/* SECTION 5: Dark Emerald Metrics + Stakeholder Feedback */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#03261a] via-[#053626] to-[#022016] text-white py-16 lg:py-20">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#0fb565]/15 blur-3xl"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
              {DELIVERY_METRICS.map((m, idx) => (
                <div
                  key={m.value}
                  className={`ni-reveal ni-delay-${idx + 1} rounded-2xl border border-emerald-400/20 bg-white/[0.06] p-6 sm:p-7 backdrop-blur-sm hover:border-[#22d780]/55 transition`}
                >
                  <div className="font-display text-4xl sm:text-5xl font-black text-[#25e085]">
                    {m.value}
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-emerald-50/85">
                    {t(m.label.en, m.label.ar)}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="ni-reveal">
                <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#22d780]">
                  <span className="h-[2.5px] w-10 bg-[#22d780]" aria-hidden />
                  {t('STAKEHOLDER CONFIDENCE', 'ثقة شركائنا وعملائنا')}
                </div>
                <h2 className="mt-2.5 font-display text-3xl font-extrabold leading-[1.2]">
                  <UnderlinedHeading text={t('Built on safety, clarity & execution trust', 'ثقة مبنية على السلامة والوضوح ودقة التنفيذ')} variant="light" />
                </h2>
              </div>

              {CLIENT_FEEDBACK.map((fb, idx) => (
                <blockquote
                  key={fb.role.en}
                  className={`ni-reveal ni-delay-${idx + 1} rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm`}
                >
                  <i className="fas fa-quote-left text-[#22d780] text-lg mb-2" aria-hidden />
                  <p className="text-sm sm:text-[14.5px] leading-relaxed text-emerald-50/90">
                    “{t(fb.quote.en, fb.quote.ar)}”
                  </p>
                  <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs">
                    <span className="font-bold text-white">{t(fb.role.en, fb.role.ar)}</span>
                    <span className="text-emerald-300 font-semibold">{t(fb.sector.en, fb.sector.ar)}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
