'use client';

import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/context/LanguageContext';

export function NonItFooter() {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';

  const socialLinks = [
    { icon: 'fab fa-linkedin-in', href: siteConfig.linkedin, label: 'LinkedIn', hover: 'hover:bg-[#0077B5] hover:border-[#0077B5]' },
    { icon: 'fab fa-instagram', href: siteConfig.instagram, label: 'Instagram', hover: 'hover:bg-[#e1306c] hover:border-[#e1306c]' },
    { icon: 'fab fa-facebook-f', href: siteConfig.facebook, label: 'Facebook', hover: 'hover:bg-[#1877F2] hover:border-[#1877F2]' },
    { icon: 'fab fa-youtube', href: siteConfig.youtube, label: 'YouTube', hover: 'hover:bg-[#FF0000] hover:border-[#FF0000]' },
    { icon: 'fab fa-google', href: siteConfig.google, label: 'Google', hover: 'hover:bg-[#4285F4] hover:border-[#4285F4]' },
  ];

  const divisionLinks = [
    { href: '/more-works', en: 'Company Overview', ar: 'نظرة عامة على الشركة' },
    { href: '/engineering-infrastructure', en: 'Engineering & Infrastructure', ar: 'الهندسة والبنية التحتية' },
    { href: '/facilities-manpower', en: 'Facilities & Manpower', ar: 'المرافق والقوى العاملة' },
    { href: '/projects', en: 'Projects & Track Record', ar: 'المشاريع وسجل الإنجازات' },
    { href: '/more-works/contact', en: 'Request a Quote', ar: 'اطلب عرض سعر' },
  ];

  const corporateLinks = [
    { href: '/', en: 'IT & AI Solutions Home', ar: 'الصفحة الرئيسية للتقنية' },
    { href: '/services', en: 'Technology Services', ar: 'خدمات تقنية المعلومات' },
    { href: '/about', en: 'About Corematrix', ar: 'عن كورماتريكس' },
    { href: '/careers', en: 'Careers', ar: 'الوظائف' },
    { href: '/blog', en: 'Engineering Blog', ar: 'المدونة' },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#022016] via-[#042d1f] to-[#021a12] text-white border-t border-emerald-500/20">
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#0fb565]/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#0fb565]/10 blur-3xl"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-14 pb-4">
        {/* First Row — Exact Previous 4-Column Layout */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 pb-12 border-b border-white/10">
          {/* Column 1: Brand + Description + Socials */}
          <div className="lg:col-span-4 ni-reveal">
            <Link href="/more-works" className="inline-flex items-center" aria-label="Corematrix More Works">
              <Image
                src="/images/logo.svg"
                alt={t('Corematrix logo', 'شعار كورماتريكس')}
                width={173}
                height={40}
                style={{ width: 'auto', height: '40px' }}
                priority
              />
            </Link>

            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-emerald-100/75">
              {t(
                'Saudi Arabia-based multi-discipline contracting, engineering, infrastructure, and technical manpower partner aligned with Vision 2030.',
                'شريك مقاولات وهندسة وبنية تحتية وتوفير قوى عاملة فنية متعددة التخصصات في المملكة العربية السعودية بما يتوافق مع رؤية 2030.'
              )}
            </p>

            {/* Social Icons — All 5 Updated Official Links */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/90 transition-all duration-300 hover:scale-110 hover:text-white ${s.hover}`}
                >
                  <i className={`${s.icon} text-sm`} aria-hidden />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Contracting & Non-IT Divisions */}
          <div className="lg:col-span-3 ni-reveal ni-delay-1">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-400">
              {t('Contracting Divisions', 'قطاعات المقاولات')}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {divisionLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-[13.5px] text-emerald-50/80 hover:text-emerald-300 transition"
                  >
                    <span className="text-emerald-400/70 text-xs" aria-hidden>{isRtl ? '‹' : '›'}</span>
                    {t(link.en, link.ar)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Corematrix Corporate / IT */}
          <div className="lg:col-span-2 ni-reveal ni-delay-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-400">
              {t('Corematrix Group', 'مجموعة كورماتريكس')}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {corporateLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-[13.5px] text-emerald-50/80 hover:text-emerald-300 transition"
                  >
                    <span className="text-emerald-400/70 text-xs" aria-hidden>{isRtl ? '‹' : '›'}</span>
                    {t(link.en, link.ar)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Riyadh Contact Details + Quick CTA */}
          <div className="lg:col-span-3 ni-reveal ni-delay-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-400">
              {t('Riyadh Headquarters', 'المقر الرئيسي - الرياض')}
            </h3>
            <ul className="mt-4 space-y-3 text-[13px] text-emerald-50/80">
              <li className="flex items-start gap-2.5">
                <i className="fas fa-map-marker-alt mt-1 text-emerald-400 shrink-0" aria-hidden />
                <span className="whitespace-pre-line leading-relaxed">
                  {t(siteConfig.location, 'الدور الأول، مكتب سوبر، شارع صعدة،\nالدريهمية، الرياض 12791')}
                </span>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2.5 hover:text-emerald-300 transition"
                >
                  <i className="fas fa-envelope text-emerald-400 shrink-0" aria-hidden />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.phoneTel}
                  className="flex items-center gap-2.5 hover:text-emerald-300 transition"
                >
                  <i className="fas fa-phone-alt text-emerald-400 shrink-0" aria-hidden />
                  {siteConfig.phone}
                </a>
              </li>
            </ul>

            <Link
              href="/more-works/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0fb565] px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-[#0fb565]/25 hover:bg-[#14ca72] transition"
            >
              {t('Discuss a Project', 'ناقش مشروعك')}
              <span aria-hidden>{isRtl ? '‹' : '›'}</span>
            </Link>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-6 pb-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-emerald-100/65">
          <p>
            © {siteConfig.currentYear} {t('Corematrix Technologies & Contracting. All rights reserved.', 'شركة نواة المصفوفة للتقنية والمقاولات. جميع الحقوق محفوظة.')}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-0.5 text-[11px] font-bold text-emerald-300">
              <i className="fas fa-landmark text-[10px]" aria-hidden />
              {t('Vision 2030 Partner', 'شريك رؤية 2030')}
            </span>
            <Link href="/privacy" className="hover:text-emerald-300 transition">
              {t('Privacy Policy', 'سياسة الخصوصية')}
            </Link>
            <Link href="/terms" className="hover:text-emerald-300 transition">
              {t('Terms', 'الشروط')}
            </Link>
          </div>
        </div>
      </div>

      {/* Oversized Bottom Watermark Wordmark: "Corematrix" */}
      <div
        aria-hidden="true"
        dir="ltr"
        className="pointer-events-none select-none w-full overflow-hidden text-center leading-none -mt-2 sm:-mt-3 -mb-[0.14em]"
      >
        <span className="inline-block font-display font-extrabold tracking-[-0.045em] text-[clamp(3.9rem,17.2vw,16.5rem)] leading-[0.82] bg-gradient-to-b from-white/[0.16] via-white/[0.09] to-white/[0.015] bg-clip-text text-transparent whitespace-nowrap px-2">
          Corematrix
        </span>
      </div>
    </footer>
  );
}
