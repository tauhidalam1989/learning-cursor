'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ProvenProcessSection, type ProcessStepItem } from './ProvenProcessSection';
import { UnderlinedHeading } from './EditorialAccents';

const ENGINEERING_PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: 1,
    title: { en: 'Consult', ar: 'الاستشارة' },
    desc: {
      en: 'We listen to your needs and understand your vision.',
      ar: 'نستمع لمتطلباتكم ونفهم نطاق ورؤية المشروع بدقة.',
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
    title: { en: 'Plan', ar: 'التخطيط' },
    desc: {
      en: 'We design, estimate, and plan every detail with precision.',
      ar: 'نعد التصاميم والتكاليف والخطط التنفيذية بكل دقة.',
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
    title: { en: 'Build', ar: 'التنفيذ' },
    desc: {
      en: 'Our skilled team builds with quality, safety, and efficiency.',
      ar: 'ينفذ فريقنا المتخصص بأعلى معايير الجودة والسلامة والكفاءة.',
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
    title: { en: 'Review', ar: 'الفحص' },
    desc: {
      en: 'We inspect, test, and ensure everything meets our standards.',
      ar: 'نفحص ونختبر جميع الأعمال لضمان مطابقتها لأعلى المعايير.',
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
    title: { en: 'Deliver', ar: 'التسليم' },
    desc: {
      en: 'We hand over your project on time and beyond expectations.',
      ar: 'نسلم مشروعكم في الموعد المحدد وبما يفوق التوقعات.',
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

const MARQUEE_ITEMS: { icon: string; en: string; ar: string }[] = [
  { icon: 'fas fa-certificate', en: 'Saudi Building Code (SBC)', ar: 'كود البناء السعودي' },
  { icon: 'fas fa-shield-alt', en: 'ISO 45001 HSE Standards', ar: 'معايير السلامة المهنية' },
  { icon: 'fas fa-award', en: 'ISO 9001 Quality Control', ar: 'ضبط الجودة ISO 9001' },
  { icon: 'fas fa-fire-extinguisher', en: 'NFPA Fire Protection', ar: 'معايير NFPA لمكافحة الحريق' },
  { icon: 'fas fa-bolt', en: 'SEC & MV/LV Ready', ar: 'جاهزية أنظمة الجهد المتوسط والمنخفض' },
  { icon: 'fas fa-industry', en: 'ASME & ASTM Piping', ar: 'معايير ASME و ASTM للأنابيب' },
  { icon: 'fas fa-drafting-compass', en: 'Turnkey EPC Delivery', ar: 'تسليم متكامل للمشاريع' },
  { icon: 'fas fa-hard-hat', en: 'Zero-Incident Culture', ar: 'ثقافة بيئة عمل بلا حوادث' },
];

const SECTORS = [
  {
    icon: 'fas fa-oil-can',
    title: { en: 'Oil, Gas & Petrochemical', ar: 'النفط والغاز والبتروكيماويات' },
    desc: {
      en: 'Process piping, static & rotating equipment installation, instrumentation, and turnaround support.',
      ar: 'أنابيب العمليات وتركيب المعدات الثابتة والدوارة والأجهزة الدقيقة ودعم أعمال التوقفات.',
    },
    tags: { en: ['Piping', 'I&C', 'Shutdown'], ar: ['أنابيب', 'تحكم', 'صيانة'] },
  },
  {
    icon: 'fas fa-warehouse',
    title: { en: 'Industrial & Logistics Facilities', ar: 'المنشآت الصناعية واللوجستية' },
    desc: {
      en: 'Steel warehouses, foundations, pipe racks, heavy flooring, utilities, and industrial MEP.',
      ar: 'المستودعات الفولاذية والأساسات وحوامل الأنابيب والأرضيات الصناعية والمرافق.',
    },
    tags: { en: ['Structural', 'Civil', 'MEP'], ar: ['إنشائي', 'مدني', 'كهروميكانيك'] },
  },
  {
    icon: 'fas fa-charging-station',
    title: { en: 'Power, Utilities & Substations', ar: 'الطاقة والمرافق والمحطات الفرعية' },
    desc: {
      en: 'Transformers, MV/LV switchgear, earthing networks, industrial cabling, and power distribution.',
      ar: 'المحولات ولوحات الجهد المتوسط والمنخفض وشبكات التأريض والكابلات وتوزيع الطاقة.',
    },
    tags: { en: ['MV/LV', 'Substations', 'Testing'], ar: ['جهد متوسط', 'محطات', 'اختبار'] },
  },
  {
    icon: 'fas fa-city',
    title: { en: 'Commercial & Mixed-Use Towers', ar: 'الأبراج التجارية والمشاريع متعددة الاستخدام' },
    desc: {
      en: 'Complete HVAC, chilled water, plumbing, firefighting, lighting, and architectural finishing.',
      ar: 'أنظمة التكييف المركزي والمياه المبردة والسباكة ومكافحة الحريق والإنارة والتشطيبات.',
    },
    tags: { en: ['HVAC', 'Fire Safety', 'Fit-Out'], ar: ['تكييف', 'حريق', 'تشطيب'] },
  },
  {
    icon: 'fas fa-broadcast-tower',
    title: { en: 'Telecom & Smart Infrastructure', ar: 'الاتصالات والبنية التحتية الذكية' },
    desc: {
      en: 'Tower foundations and masts, fiber trenching & splicing, CCTV, and connected smart sites.',
      ar: 'أساسات وأبراج الاتصالات وتمديد ولحام الألياف البصرية والمراقبة والمواقع الذكية.',
    },
    tags: { en: ['Fiber', '5G Sites', 'CCTV'], ar: ['ألياف', 'أبراج', 'مراقبة'] },
  },
  {
    icon: 'fas fa-landmark',
    title: { en: 'Public & Vision 2030 Projects', ar: 'المشاريع الحكومية ورؤية 2030' },
    desc: {
      en: 'Roads, drainage, public utilities, and multi-discipline packages aligned with KSA Vision 2030.',
      ar: 'الطرق وتصريف المياه والمرافق العامة وحزم الأعمال المتوافقة مع رؤية المملكة 2030.',
    },
    tags: { en: ['Infrastructure', 'Roads', 'Utilities'], ar: ['بنية تحتية', 'طرق', 'مرافق'] },
  },
];

const LIFECYCLE_STEPS = [
  {
    num: '01',
    icon: 'fas fa-ruler-combined',
    title: { en: 'Engineering & Planning', ar: 'الهندسة والتخطيط' },
    desc: {
      en: 'Site survey, shop drawings, BOQ verification, method statements, and baseline scheduling.',
      ar: 'رفع الموقع والمخططات التنفيذية ومراجعة جداول الكميات وخطط التنفيذ والجدول الزمني.',
    },
    points: [
      { en: 'Material Submittals', ar: 'اعتماد المواد والموردين' },
      { en: 'Risk & HSE Plan', ar: 'خطة المخاطر والسلامة' },
    ],
  },
  {
    num: '02',
    icon: 'fas fa-truck-loading',
    title: { en: 'Procurement & Mobilization', ar: 'المشتريات وتجهيز الموقع' },
    desc: {
      en: 'Certified supplier sourcing, heavy equipment deployment, and vetted technical manpower arrival.',
      ar: 'التوريد من موردين معتمدين ونشر المعدات الثقيلة واستقطاب الكوادر الفنية المفحوصة.',
    },
    points: [
      { en: 'Fast KSA Mobilization', ar: 'تجهيز وانتشار سريع' },
      { en: 'Pre-Delivery Inspection', ar: 'فحص المواد قبل التوريد' },
    ],
  },
  {
    num: '03',
    icon: 'fas fa-hard-hat',
    title: { en: 'Execution & QA/QC', ar: 'التنفيذ وضبط الجودة' },
    desc: {
      en: 'Multi-discipline construction governed by daily toolbox talks, ITP inspections, and progress tracking.',
      ar: 'تنفيذ متعدد التخصصات بإشراف يومي على السلامة وفحوصات الجودة ومتابعة نسب الإنجاز.',
    },
    points: [
      { en: 'NDT & Hydro-Testing', ar: 'الفحوصات غير الإتلافية واختبار الضغط' },
      { en: 'Weekly Progress Reports', ar: 'تقارير تقدم أسبوعية' },
    ],
  },
  {
    num: '04',
    icon: 'fas fa-clipboard-check',
    title: { en: 'Commissioning & Handover', ar: 'التشغيل التجريبي والتسليم' },
    desc: {
      en: 'System integration tests, snag closure, as-built drawings, O&M manuals, and warranty support.',
      ar: 'اختبارات التشغيل المتكاملة وإغلاق الملاحظات ومخططات التنفيذ النهائية وأدلة التشغيل والضمان.',
    },
    points: [
      { en: 'As-Built Dossiers', ar: 'ملفات ومخططات ما تم تنفيذه' },
      { en: 'O&M Maintenance Option', ar: 'خيار عقود التشغيل والصيانة' },
    ],
  },
];

const HSE_STATS = [
  { value: '100%', label: { en: 'HSE Permit & Induction Compliance', ar: 'الالتزام بتصاريح وإجراءات السلامة' } },
  { value: '8', label: { en: 'Engineering Disciplines Under One Roof', ar: 'تخصصات هندسية تحت سقف واحد' } },
  { value: '70+', label: { en: 'Engineers, Supervisors & Technicians', ar: 'مهندس ومشرف وفني متخصص' } },
  { value: '24/7', label: { en: 'Site Support & Rapid Response', ar: 'دعم ميداني واستجابة سريعة' } },
];

const ENGINEERING_FAQS = [
  {
    q: {
      en: 'Do you execute turnkey multi-discipline packages or single trades?',
      ar: 'هل تنفذون مشاريع متكاملة متعددة التخصصات أم تخصصات منفردة؟',
    },
    a: {
      en: 'Both. Clients engage Corematrix for full turnkey civil, structural, mechanical, piping, electrical, I&C, MEP, and telecom packages — or contract individual specialist scopes alongside existing main contractors.',
      ar: 'كلاهما. يمكن للعملاء التعاقد معنا لتنفيذ حزم متكاملة تشمل المدني والإنشائي والميكانيك والأنابيب والكهرباء والتحكم و MEP والاتصالات، أو تكليفنا بتخصص محدد بالتنسيق مع المقاول الرئيسي.',
    },
  },
  {
    q: {
      en: 'How quickly can you mobilize crews across Saudi Arabia?',
      ar: 'ما هي سرعة تجهيز وانتشار فرق العمل في مناطق المملكة؟',
    },
    a: {
      en: 'From our Riyadh headquarters we mobilize supervisors, engineers, and trade crews across Central, Eastern, and Western regions rapidly once PO/contract and site safety clearances are confirmed.',
      ar: 'انطلاقاً من مقرنا في الرياض نقوم بنشر المشرفين والمهندسين والفرق الفنية في المناطق الوسطى والشرقية والغربية بسرعة بمجرد اعتماد العقد وتصاريح دخول الموقع.',
    },
  },
  {
    q: {
      en: 'Which quality and safety standards do your teams follow?',
      ar: 'ما هي معايير الجودة والسلامة التي تلتزم بها فرقكم؟',
    },
    a: {
      en: 'All works follow Saudi Building Code (SBC), NFPA, ASME/ASTM, and client-specific ITP/HSE frameworks with dedicated QA/QC documentation, material approvals, and certified safety officers.',
      ar: 'تخضع جميع الأعمال لكود البناء السعودي ومعايير NFPA و ASME/ASTM وخطط الفحص والاختبار ومتطلبات السلامة المعتمدة مع توثيق كامل للجودة ومراقبي سلامة معتمدين.',
    },
  },
  {
    q: {
      en: 'Can we combine engineering execution with skilled manpower supply?',
      ar: 'هل يمكن دمج التنفيذ الهندسي مع توريد القوى العاملة الفنية؟',
    },
    a: {
      en: 'Yes — integrating our engineering supervision with our in-house manpower division eliminates coordination delays and provides flexible scaling during peak construction or plant shutdowns.',
      ar: 'نعم، يضمن دمج الإشراف الهندسي مع قسم القوى العاملة لدينا تقليل التأخير وتوفير مرونة عالية لزيادة الأعداد خلال ذروة المشاريع أو التوقفات الصناعية.',
    },
  },
  {
    q: {
      en: 'What should we send to request a quotation?',
      ar: 'ما البيانات المطلوبة لطلب عرض سعر؟',
    },
    a: {
      en: 'Share your BOQ, scope summary, site location, target schedule, and any drawings or specifications through our Contact page. Our estimation team responds within one business day.',
      ar: 'شاركنا جدول الكميات أو ملخص نطاق العمل وموقع المشروع والجدول الزمني وأي مخططات عبر صفحة التواصل، وسيقوم فريق التسعير بالرد خلال يوم عمل واحد.',
    },
  },
];

export function EngineeringPremiumSections() {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      <style>{`
        @keyframes corematrixMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .cm-marquee-track {
          display: flex;
          width: max-content;
          animation: corematrixMarquee 34s linear infinite;
        }
        .cm-marquee-wrap:hover .cm-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      {/* SECTION 1: Smooth Infinite Standards & Disciplines Marquee */}
      <section
        aria-label={t('Standards and capabilities', 'المعايير والقدرات')}
        className="ni-reveal cm-marquee-wrap relative overflow-hidden bg-[#042d1f] py-4 border-y border-emerald-500/20"
        dir="ltr"
      >
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#042d1f] to-transparent"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#042d1f] to-transparent"
          aria-hidden
        />
        <div className="cm-marquee-track items-center gap-6">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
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

      {/* SECTION 2: Sectors We Serve (3×2 Premium Card Grid) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#e3eee8]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 ni-reveal">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#0b8a4e]">
                <span className="h-[2.5px] w-10 bg-[#0fb565]" aria-hidden />
                {t('INDUSTRIES & SECTORS', 'القطاعات التي نخدمها')}
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-[2.2rem] font-extrabold tracking-tight text-[#052a1e]">
                <UnderlinedHeading text={t('Built for demanding project environments', 'حلول مصممة لأصعب بيئات المشاريع')} variant="emerald" />
              </h2>
              <p className="mt-2.5 text-[14.5px] text-[#4a6658]">
                {t(
                  'Tailored construction, installation, and maintenance expertise serving industrial, commercial, and national infrastructure programs.',
                  'خبرة متخصصة في الإنشاءات والتركيبات والصيانة لخدمة المشاريع الصناعية والتجارية ومبادرات البنية التحتية الوطنية.'
                )}
              </p>
            </div>
            <Link
              href="/projects"
              className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#0fb565]/50 bg-[#f1fbf5] px-5 py-2.5 text-xs font-bold text-[#0b8a4e] hover:bg-[#0fb565] hover:text-white transition"
            >
              {t('Explore Projects', 'استكشف المشاريع')}
              <span aria-hidden>{isRtl ? '←' : '→'}</span>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SECTORS.map((sector, idx) => (
              <article
                key={sector.title.en}
                className={`ni-reveal ni-delay-${(idx % 3) + 1} group relative overflow-hidden rounded-2xl border border-[#dce8e1] bg-[#f9fcfa] p-6 transition-all duration-300 hover:bg-white hover:border-[#0fb565]/55 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(4,40,27,0.08)]`}
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#0fb565] to-emerald-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#c6e8d5] bg-[#eaf8f0] text-[#0fb565] group-hover:bg-[#0fb565] group-hover:text-white transition-colors">
                    <i className={`${sector.icon} text-lg`} aria-hidden />
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {(isRtl ? sector.tags.ar : sector.tags.en).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#d6e8de] bg-white px-2.5 py-0.5 text-[10.5px] font-bold text-[#14653f]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="mt-5 font-display text-[17px] font-extrabold text-[#07291c] group-hover:text-[#0b8a4e] transition-colors">
                  {t(sector.title.en, sector.title.ar)}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#4f6a5c]">
                  {t(sector.desc.en, sector.desc.ar)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Our Proven Process (5-step horizontal timeline matching screenshot) */}
      <ProvenProcessSection
        headingEn="Our Proven Process"
        headingAr="خطوات العمل المعتمدة لدينا"
        steps={ENGINEERING_PROCESS_STEPS}
      />

      {/* SECTION 4: Dark Emerald HSE, Quality & Performance Panel */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#03261a] via-[#053626] to-[#022016] text-white py-16 lg:py-20">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#0fb565]/15 blur-3xl"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 ni-reveal">
              <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#22d780]">
                <span className="h-[2.5px] w-10 bg-[#22d780]" aria-hidden />
                {t('HSE & QUALITY COMMITMENT', 'الالتزام بالسلامة والجودة')}
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-[2.25rem] font-extrabold leading-[1.18]">
                <UnderlinedHeading text={t('Zero-harm safety meets precision engineering', 'سلامة بلا حوادث وهندسة دقيقة')} variant="light" />
              </h2>
              <p className="mt-4 text-[14.5px] leading-relaxed text-emerald-100/80">
                {t(
                  'Every civil foundation, pipe weld, cable termination, and commissioning test is supervised under strict permit-to-work, inspection test plans, and QA/QC verification.',
                  'تُنفذ كل الأعمال المدنية ولحام الأنابيب وتمديدات الكابلات واختبارات التشغيل تحت إشراف صارم لتصاريح العمل وخطط الفحص وضبط الجودة.'
                )}
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    icon: 'fas fa-user-shield',
                    en: 'NEBOSH & OSHA certified safety supervision',
                    ar: 'إشراف سلامة معتمد بشهادات NEBOSH و OSHA',
                  },
                  {
                    icon: 'fas fa-microscope',
                    en: 'Full ITP, NDT, calibration & hydro-test traceability',
                    ar: 'توثيق كامل لخطط الفحص والمعايرة واختبارات الضغط',
                  },
                  {
                    icon: 'fas fa-file-signature',
                    en: 'Transparent daily & weekly client reporting',
                    ar: 'تقارير تقدم يومية وأسبوعية شفافة للعملاء',
                  },
                ].map((row) => (
                  <div
                    key={row.en}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold text-white/95"
                  >
                    <i className={`${row.icon} text-[#22d780]`} aria-hidden />
                    {t(row.en, row.ar)}
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5">
              {HSE_STATS.map((stat, idx) => (
                <div
                  key={stat.value}
                  className={`ni-reveal ni-delay-${idx + 1} rounded-2xl border border-emerald-400/20 bg-white/[0.06] p-6 sm:p-8 backdrop-blur-sm hover:border-[#22d780]/55 hover:bg-white/[0.09] transition`}
                >
                  <div className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#25e085]">
                    {stat.value}
                  </div>
                  <p className="mt-3 text-sm font-semibold text-emerald-50/85 leading-snug">
                    {t(stat.label.en, stat.label.ar)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Featured Spotlight Card + Interactive Engineering FAQ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Featured Project / Consultation Card */}
            <div className="lg:col-span-5 ni-reveal overflow-hidden rounded-3xl border border-[#d6e7dd] bg-[#f4faf6] shadow-lg">
              <div className="relative h-56 overflow-hidden">
                <img
                  src="/images/non-it/hero-engineering-hq.jpg"
                  alt={t('Corematrix engineering site team', 'فريق كورماتريكس الهندسي')}
                  className="h-full w-full object-cover object-[center_58%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04281b]/80 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-[#0fb565] px-3.5 py-1 text-[11px] font-bold text-white shadow">
                  {t('Saudi Arabia Delivery', 'تنفيذ في جميع مناطق المملكة')}
                </span>
                <p className="absolute bottom-4 left-5 right-5 font-display text-xl font-extrabold text-white leading-tight">
                  {t('Need a reliable engineering & contracting partner?', 'هل تبحث عن شريك هندسي ومقاولات موثوق؟')}
                </p>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-[#3f5d4e]">
                  {t(
                    'Combine multi-discipline field execution, skilled manpower supply, and modern project coordination in one responsive partner.',
                    'اجمع بين التنفيذ الميداني متعدد التخصصات وتوفير القوى العاملة المتخصصة وإدارة المشاريع الحديثة عبر شريك واحد موثوق.'
                  )}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/more-works/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-6 py-2.5 text-sm font-bold text-white shadow hover:bg-[#0c9c56] transition"
                  >
                    {t('Request a Proposal', 'اطلب عرض سعر')}
                    <span aria-hidden>{isRtl ? '‹' : '›'}</span>
                  </Link>
                  <Link
                    href="/facilities-manpower"
                    className="inline-flex items-center gap-2 rounded-full border border-[#0b8a4e]/35 bg-white px-5 py-2.5 text-sm font-bold text-[#0b8a4e] hover:bg-[#ebf7f0] transition"
                  >
                    {t('Manpower Supply', 'توفير الكوادر')}
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Interactive Bilingual FAQ Accordion */}
            <div className="lg:col-span-7 ni-reveal ni-delay-2">
              <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#0b8a4e]">
                <span className="h-[2.5px] w-10 bg-[#0fb565]" aria-hidden />
                {t('COMMON QUESTIONS', 'الأسئلة الشائعة')}
              </div>
              <h2 className="mt-2.5 font-display text-3xl font-extrabold text-[#052a1e]">
                <UnderlinedHeading text={t('Engineering & Contracting FAQs', 'أسئلة حول الهندسة والمقاولات')} variant="emerald" />
              </h2>

              <div className="mt-6 space-y-3">
                {ENGINEERING_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q.en}
                      className={`rounded-2xl border transition-all ${
                        isOpen
                          ? 'border-[#0fb565]/55 bg-[#f4fbf7] shadow-sm'
                          : 'border-[#dce8e1] bg-white hover:border-[#b7d9c6]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start cursor-pointer"
                      >
                        <span className="font-display text-[15px] font-bold text-[#07291c]">
                          {t(faq.q.en, faq.q.ar)}
                        </span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs transition ${
                            isOpen
                              ? 'border-[#0fb565] bg-[#0fb565] text-white rotate-180'
                              : 'border-[#c8dfd2] text-[#0b8a4e]'
                          }`}
                        >
                          <i className="fas fa-chevron-down" aria-hidden />
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-[13.5px] leading-relaxed text-[#435e50] border-t border-[#e1efe7] pt-3">
                          {t(faq.a.en, faq.a.ar)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
