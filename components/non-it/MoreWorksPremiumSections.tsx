'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { ProvenProcessSection, type ProcessStepItem } from './ProvenProcessSection';
import { UnderlinedHeading } from './EditorialAccents';

const OVERVIEW_MARQUEE: { icon: string; en: string; ar: string }[] = [
  { icon: 'fas fa-calendar-check', en: 'Established 2023 • Saudi Arabia', ar: 'تأسست 2023 • المملكة العربية السعودية' },
  { icon: 'fas fa-hard-hat', en: 'Engineering & Infrastructure', ar: 'الهندسة والبنية التحتية' },
  { icon: 'fas fa-users-cog', en: 'Facilities & Manpower', ar: 'المرافق والقوى العاملة' },
  { icon: 'fas fa-brain', en: 'IT & AI Solutions', ar: 'حلول التقنية والذكاء الاصطناعي' },
  { icon: 'fas fa-shield-alt', en: 'Zero-Harm HSE Culture', ar: 'ثقافة بيئة عمل بلا حوادث' },
  { icon: 'fas fa-landmark', en: 'Saudi Vision 2030 Aligned', ar: 'متوافقة مع رؤية السعودية 2030' },
  { icon: 'fas fa-map-marker-alt', en: 'Riyadh Headquarters', ar: 'المقر الرئيسي بالرياض' },
  { icon: 'fas fa-user-tie', en: '70+ Delivery Professionals', ar: 'أكثر من 70 متخصصاً ومهندساً' },
];

const BUSINESS_LINES = [
  {
    num: '01',
    icon: 'fas fa-microchip',
    href: '/services',
    image: '/images/non-it/riyadh-skyline-hq.jpg',
    title: { en: 'Technology & AI Solutions', ar: 'حلول التقنية والذكاء الاصطناعي' },
    desc: {
      en: 'Custom AI products, web & mobile applications, SaaS platforms, cloud infrastructure, and cybersecurity engineered for scale.',
      ar: 'منتجات الذكاء الاصطناعي وتطبيقات الويب والجوال ومنصات SaaS والبنية السحابية والأمن السيبراني.',
    },
    cta: { en: 'Explore IT Services', ar: 'استكشف خدمات التقنية' },
    tags: { en: ['AI & Data', 'Cloud', 'Cybersecurity'], ar: ['ذكاء اصطناعي', 'سحابة', 'أمن سيبراني'] },
  },
  {
    num: '02',
    icon: 'fas fa-hard-hat',
    href: '/engineering-infrastructure',
    image: '/images/non-it/hero-engineering-hq.jpg',
    title: { en: 'Engineering & Infrastructure', ar: 'الهندسة والبنية التحتية' },
    desc: {
      en: 'Multi-discipline civil, structural, mechanical, piping, electrical, instrumentation, MEP, and telecom construction.',
      ar: 'الأعمال المدنية والإنشائية والميكانيكية والأنابيب والكهرباء والتحكم و MEP والاتصالات.',
    },
    cta: { en: 'Explore Engineering', ar: 'استكشف الهندسة' },
    tags: { en: ['Civil & Steel', 'MEP', 'Telecom'], ar: ['مدني وإنشائي', 'كهروميكانيك', 'اتصالات'] },
  },
  {
    num: '03',
    icon: 'fas fa-users-cog',
    href: '/facilities-manpower',
    image: '/images/non-it/facilities-hero-hq.jpg',
    title: { en: 'Facilities & Manpower', ar: 'المرافق والقوى العاملة' },
    desc: {
      en: 'Rapid mobilization of vetted engineers, certified trades, shutdown crews, and 24/7 integrated facility operations.',
      ar: 'توفير سريع للمهندسين والحرفيين المعتمدين وفرق التوقفات وتشغيل وصيانة المرافق على مدار الساعة.',
    },
    cta: { en: 'Explore Manpower', ar: 'استكشف القوى العاملة' },
    tags: { en: ['Technical Crews', 'Hard/Soft FM', 'HSE'], ar: ['كوادر فنية', 'إدارة مرافق', 'سلامة'] },
  },
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: 'fas fa-layer-group',
    title: { en: 'Single-Source Accountability', ar: 'مسؤولية موحدة عبر شريك واحد' },
    desc: {
      en: 'Coordinate engineering, skilled manpower, and IT systems under one leadership team — cutting vendor handoffs and delays.',
      ar: 'تنسيق الهندسة والقوى العاملة والأنظمة التقنية تحت قيادة واحدة لتقليل التأخير وتعدد المقاولين.',
    },
  },
  {
    icon: 'fas fa-bolt',
    title: { en: 'Rapid KSA Mobilization', ar: 'سرعة الانتشار في المملكة' },
    desc: {
      en: 'Deploy engineers, supervisors, and certified trade crews quickly across Riyadh, Jubail, Dammam, Jeddah, and beyond.',
      ar: 'نشر سريع للمهندسين والمشرفين والفرق الفنية في الرياض والجبيل والدمام وجدة وجميع المناطق.',
    },
  },
  {
    icon: 'fas fa-shield-alt',
    title: { en: 'Zero-Harm HSE Discipline', ar: 'انضباط صارم في السلامة المهنية' },
    desc: {
      en: 'Every project follows strict permit-to-work systems, daily toolbox talks, PPE enforcement, and proactive hazard checks.',
      ar: 'تطبق جميع مشاريعنا أنظمة تصاريح العمل والتوعية اليومية وفحص معدات الوقاية والوقاية من المخاطر.',
    },
  },
  {
    icon: 'fas fa-check-double',
    title: { en: 'Documented QA/QC Rigor', ar: 'دقة وتوثيق كامل للجودة' },
    desc: {
      en: 'Full inspection test plans, material approvals, calibration logs, and clear as-built handover packages.',
      ar: 'خطط فحص واختبار كاملة واعتمادات مواد وسجلات معايرة وملفات تسليم نهائية موثقة.',
    },
  },
  {
    icon: 'fas fa-laptop-house',
    title: { en: 'Tech-Enabled Execution', ar: 'تنفيذ مدعوم بالتقنية الحديثة' },
    desc: {
      en: 'Our in-house IT DNA brings structured reporting, digital tracking, and crisp communication to traditional contracting.',
      ar: 'توفر قدراتنا التقنية تقارير منظمة وتابعاً رقمياً وتواصلاً دقيقاً يعزز كفاءة أعمال المقاولات.',
    },
  },
  {
    icon: 'fas fa-handshake',
    title: { en: 'Long-Term Partnership Focus', ar: 'شراكة طويلة الأمد مع العملاء' },
    desc: {
      en: 'We measure success by repeat clients, safe completions, and sustainable value aligned with Saudi Vision 2030.',
      ar: 'نقيس نجاحنا بثقة عملائنا المستمرة وسجل السلامة والقيمة المستدامة المتوافقة مع رؤية 2030.',
    },
  },
];

const CORE_VALUES = [
  { icon: 'fas fa-shield-alt', title: { en: 'Safety First', ar: 'السلامة أولاً' }, desc: { en: 'Zero compromise on worker & site wellbeing.', ar: 'لا تهاون في سلامة الكوادر والمواقع.' } },
  { icon: 'fas fa-balance-scale', title: { en: 'Integrity', ar: 'النزاهة' }, desc: { en: 'Transparent pricing, timelines, and reporting.', ar: 'شفافية تامة في التسعير والجدول الزمني.' } },
  { icon: 'fas fa-medal', title: { en: 'Quality', ar: 'الجودة' }, desc: { en: 'Built strictly to code, spec, and lasting durability.', ar: 'تنفيذ مطابق لأعلى الأكواد والمواصفات.' } },
  { icon: 'fas fa-users', title: { en: 'Partnership', ar: 'الشراكة' }, desc: { en: 'Aligned closely with clients and consultants.', ar: 'تعاون وثيق مع العملاء والاستشاريين.' } },
];

const OVERVIEW_PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: 1,
    title: { en: 'Consult', ar: 'الاستشارة' },
    desc: { en: 'We understand your goals, scope, and site needs.', ar: 'نفهم أهدافكم ونطاق العمل ومتطلبات الموقع.' },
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
    desc: { en: 'Detailed technical, safety, and schedule planning.', ar: 'إعداد الخطط الفنية والزمنية وإجراءات السلامة.' },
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
    title: { en: 'Mobilize', ar: 'التجهيز' },
    desc: { en: 'Deploy vetted teams, equipment, and materials.', ar: 'نشر الفرق المعتمدة والمعدات والمواد.' },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M11 16a7 7 0 0 1 14 0" />
        <path d="M8 16h20" />
        <path d="M13 16v3a5 5 0 0 0 10 0v-3" />
        <path d="M9 30v-3a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v3" />
      </svg>
    ),
  },
  {
    number: 4,
    title: { en: 'Execute', ar: 'التنفيذ' },
    desc: { en: 'Safe, inspected delivery across every discipline.', ar: 'تنفيذ آمن ومراقب الجودة في كافة التخصصات.' },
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
    number: 5,
    title: { en: 'Deliver', ar: 'التسليم' },
    desc: { en: 'On-time handover backed by lasting support.', ar: 'تسليم في الموعد مدعوم بخدمات ما بعد التسليم.' },
    icon: (
      <svg className="h-9 w-9" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="22" cy="13" r="6" />
        <circle cx="22" cy="13" r="2" />
        <path d="M17.5 17.5L8 27l3 3 2.5-2.5 2 2 2.5-2.5-2-2 5.5-5.5" />
      </svg>
    ),
  },
];

export function MoreWorksPremiumSections() {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';

  return (
    <>
      <style>{`
        @keyframes cmOverviewMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .cm-ov-marquee-track {
          display: flex;
          width: max-content;
          animation: cmOverviewMarquee 36s linear infinite;
        }
        .cm-ov-marquee-wrap:hover .cm-ov-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      {/* SECTION 1: Infinite Corematrix Group Marquee */}
      <section
        aria-label={t('Corematrix capabilities ticker', 'نبذة عن قدرات كورماتريكس')}
        className="ni-reveal cm-ov-marquee-wrap relative overflow-hidden bg-[#042d1f] py-4 border-y border-emerald-500/20"
        dir="ltr"
      >
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-[#042d1f] to-transparent" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-[#042d1f] to-transparent" aria-hidden />
        <div className="cm-ov-marquee-track items-center gap-6">
          {[...OVERVIEW_MARQUEE, ...OVERVIEW_MARQUEE].map((item, idx) => (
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

      {/* SECTION 2: Three Integrated Business Lines */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#e3eee8]">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="ni-reveal flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#0b8a4e]">
                <span className="h-[2.5px] w-10 bg-[#0fb565]" aria-hidden />
                {t('OUR 3 BUSINESS LINES', 'قطاعات أعمالنا الثلاثة')}
              </div>
              <h2 className="mt-2.5 font-display text-3xl sm:text-[2.2rem] font-extrabold tracking-tight text-[#052a1e]">
                <UnderlinedHeading text={t('One group. Three specialized divisions.', 'مجموعة واحدة. ثلاثة قطاعات متكاملة.')} variant="emerald" />
              </h2>
              <p className="mt-2 text-[14.5px] text-[#496557]">
                {t(
                  'From digital intelligence to heavy infrastructure and technical workforce mobilization — seamlessly integrated.',
                  'من الحلول الرقمية الذكية إلى البنية التحتية الثقيلة وتوفير القوى العاملة الفنية بتكامل تام.'
                )}
              </p>
            </div>
            <Link
              href="/projects"
              className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#0fb565]/50 bg-[#f1fbf5] px-5 py-2.5 text-xs font-bold text-[#0b8a4e] hover:bg-[#0fb565] hover:text-white transition"
            >
              {t('View Track Record', 'عرض سجل المشاريع')}
              <span aria-hidden>{isRtl ? '←' : '→'}</span>
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {BUSINESS_LINES.map((line, idx) => (
              <article
                key={line.num}
                className={`ni-reveal ni-delay-${idx + 1} group overflow-hidden rounded-3xl border border-[#d6e7dd] bg-[#f9fcfa] shadow-[0_6px_22px_rgba(4,40,27,0.05)] hover:shadow-[0_18px_40px_rgba(4,40,27,0.12)] hover:border-[#0fb565]/60 hover:-translate-y-1 transition-all duration-300 flex flex-col`}
              >
                <div className="relative h-52 overflow-hidden bg-[#04281b]">
                  <img
                    src={line.image}
                    alt={t(line.title.en, line.title.ar)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#032418]/80 via-[#032418]/15 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-[#0fb565] px-3 py-1 text-[11px] font-mono font-bold text-white shadow">
                    {line.num}
                  </span>
                  <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-[#0b8a4e] shadow-lg">
                    <i className={`${line.icon} text-lg`} aria-hidden />
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {(isRtl ? line.tags.ar : line.tags.en).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#d2e7da] bg-white px-2.5 py-0.5 text-[10.5px] font-bold text-[#0e6f40]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-[#07291c] group-hover:text-[#0b8a4e] transition-colors">
                    {t(line.title.en, line.title.ar)}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4b6658] flex-1">
                    {t(line.desc.en, line.desc.ar)}
                  </p>
                  <Link
                    href={line.href}
                    className="mt-5 pt-4 border-t border-[#e3efe8] inline-flex items-center justify-between text-sm font-bold text-[#0b8a4e] group-hover:text-[#065f38]"
                  >
                    <span>{t(line.cta.en, line.cta.ar)}</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#0fb565]/60 text-xs group-hover:bg-[#0fb565] group-hover:text-white transition">
                      {isRtl ? '←' : '→'}
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: Why Choose Corematrix (6 Cards Grid) */}
      <section
        className="py-16 lg:py-20 bg-[#f6faf7]"
        style={{
          backgroundImage: 'radial-gradient(#d5e2db 0.55px, transparent 0.55px)',
          backgroundSize: '20px 20px',
        }}
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="text-center max-w-2xl mx-auto ni-reveal">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#bce3cd] bg-[#e9f8ef] px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0a7c46]">
              {t('WHY COREMATRIX', 'لماذا كورماتريكس')}
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-[2.2rem] font-extrabold tracking-tight text-[#052a1e]">
              <UnderlinedHeading text={t('Built for reliability, speed & lasting value', 'بُنيت للموثوقية والسرعة والقيمة المستدامة')} variant="emerald" />
            </h2>
            <p className="mt-2.5 text-[14.5px] text-[#4a6658]">
              {t(
                'Six reasons industrial, commercial, and public-sector partners trust Corematrix with critical scopes.',
                'ستة أسباب تجعل عملاء القطاعات الصناعية والتجارية والحكومية يثقون بنا في مشاريعهم الحيوية.'
              )}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <article
                key={item.title.en}
                className={`ni-reveal ni-delay-${(idx % 3) + 1} group rounded-2xl border border-[#dce8e1] bg-white p-6 shadow-sm hover:shadow-[0_14px_30px_rgba(4,40,27,0.09)] hover:border-[#0fb565]/55 hover:-translate-y-1 transition-all`}
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#e7f8ef] to-[#d0f0df] text-[#0b8a4e] group-hover:from-[#0fb565] group-hover:to-[#088047] group-hover:text-white transition-all">
                  <i className={`${item.icon} text-lg`} aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-[17px] font-extrabold text-[#07291c]">
                  {t(item.title.en, item.title.ar)}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#4f6a5c]">
                  {t(item.desc.en, item.desc.ar)}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Dark Emerald Vision, Mission & Core Values */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#03261a] via-[#053626] to-[#022016] text-white py-16 lg:py-20">
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#0fb565]/15 blur-3xl"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-5 ni-reveal">
              <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#22d780]">
                <span className="h-[2.5px] w-10 bg-[#22d780]" aria-hidden />
                {t('PURPOSE & DIRECTION', 'الرؤية والرسالة')}
              </div>

              <div className="rounded-2xl border border-emerald-400/20 bg-white/[0.06] p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0fb565] text-white text-sm">
                    <i className="fas fa-eye" aria-hidden />
                  </span>
                  <h3 className="font-display text-xl font-extrabold">{t('Our Vision', 'رؤيتنا')}</h3>
                </div>
                <p className="text-sm leading-relaxed text-emerald-50/85">
                  {t(
                    'To be a trusted multi-discipline partner across Saudi Arabia, recognized for combining modern technology with safe, precision-engineered construction and workforce excellence.',
                    'أن نكون الشريك الموثوق متعدد التخصصات في المملكة العربية السعودية، من خلال دمج التقنية الحديثة مع دقة التنفيذ الهندسي والتميز في القوى العاملة.'
                  )}
                </p>
              </div>

              <div className="rounded-2xl border border-emerald-400/20 bg-white/[0.06] p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0fb565] text-white text-sm">
                    <i className="fas fa-bullseye" aria-hidden />
                  </span>
                  <h3 className="font-display text-xl font-extrabold">{t('Our Mission', 'رسالتنا')}</h3>
                </div>
                <p className="text-sm leading-relaxed text-emerald-50/85">
                  {t(
                    'To deliver every project to specification, on schedule, and with zero harm — empowering clients to scale faster through dependable engineering, IT, and manpower solutions.',
                    'تسليم كل مشروع وفق أعلى المواصفات وفي الموعد المحدد ودون حوادث، لتمكين عملائنا من النمو بسرعة عبر حلول هندسية وتقنية وكوادر موثوقة.'
                  )}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="ni-reveal mb-5">
                <div className="flex items-center gap-3 text-[11.5px] font-extrabold uppercase tracking-[0.18em] text-[#22d780]">
                  <span className="h-[2.5px] w-10 bg-[#22d780]" aria-hidden />
                  {t('CORE VALUES', 'قيمنا الجوهرية')}
                </div>
                <h2 className="mt-2 font-display text-3xl font-extrabold">
                  <UnderlinedHeading text={t('Principles guiding every site', 'مبادئ تقود عملنا في كل موقع')} variant="light" />
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CORE_VALUES.map((val, idx) => (
                  <div
                    key={val.title.en}
                    className={`ni-reveal ni-delay-${idx + 1} rounded-2xl border border-white/12 bg-white/[0.06] p-5 backdrop-blur-sm hover:border-[#22d780]/55 hover:bg-white/[0.1] transition`}
                  >
                    <i className={`${val.icon} text-[#22d780] text-xl mb-3 block`} aria-hidden />
                    <h3 className="font-display text-base font-extrabold text-white">
                      {t(val.title.en, val.title.ar)}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/80">
                      {t(val.desc.en, val.desc.ar)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: Our Proven Process (reuses aligned 5-step timeline) */}
      <ProvenProcessSection
        headingEn="Our Proven Process"
        headingAr="خطوات العمل المعتمدة لدينا"
        steps={OVERVIEW_PROCESS_STEPS}
      />
    </>
  );
}
