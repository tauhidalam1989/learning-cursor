'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { NonItLogo } from './NonItLogo';

type NavItem = {
  href: string;
  en: string;
  ar: string;
};

const NON_IT_NAV_ITEMS: NavItem[] = [
  { href: '/', en: 'Home', ar: 'الرئيسية' },
  { href: '/more-works', en: 'About', ar: 'عن الشركة' },
  { href: '/engineering-infrastructure', en: 'Engineering & Infrastructure', ar: 'الهندسة والبنية التحتية' },
  { href: '/facilities-manpower', en: 'Facilities & Manpower', ar: 'المرافق والقوى العاملة' },
  { href: '/projects', en: 'Projects', ar: 'المشاريع' },
  { href: '/more-works/contact', en: 'Contact', ar: 'تواصل معنا' },
];

export function NonItHeader({
  variant = 'dark',
  overlay = false,
  ctaLabelEn = 'Request a Quote',
  ctaLabelAr = 'اطلب عرض سعر',
}: {
  variant?: 'dark' | 'light';
  overlay?: boolean;
  ctaLabelEn?: string;
  ctaLabelAr?: string;
}) {
  const pathname = usePathname() || '/more-works';
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const isDark = variant === 'dark';

  const headerBg = overlay
    ? scrolled || menuOpen
      ? 'fixed top-0 left-0 right-0 z-50 bg-[#03261a]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(2,24,16,0.35)] text-white border-b border-emerald-400/20'
      : 'fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-[#022419]/85 via-[#032a1d]/55 to-transparent text-white border-b border-white/[0.08]'
    : isDark
      ? 'sticky top-0 z-50 border-b border-white/10 bg-[#05291d]/95 text-white backdrop-blur-md shadow-sm'
      : 'sticky top-0 z-50 border-b border-[#e4ece7] bg-white/95 text-[#092b1d] shadow-sm backdrop-blur-md';

  return (
    <header className={`transition-all duration-300 ${headerBg}`}>
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex h-[74px] items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/more-works" className="shrink-0 flex items-center" aria-label="Corematrix More Works">
            {isDark ? (
              <Image
                src="/images/logo.svg"
                alt={t('Corematrix logo', 'شعار كورماتريكس')}
                width={173}
                height={40}
                style={{ width: 'auto', height: '38px' }}
                priority
              />
            ) : (
              <NonItLogo variant="light" />
            )}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-3" aria-label={t('Non-IT navigation', 'قائمة الأعمال الهندسية')}>
            {NON_IT_NAV_ITEMS.map((item) => {
              const isActive = item.href === '/' ? false : pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap px-3 py-2 text-[13.5px] font-medium transition-colors ${
                    isDark
                      ? isActive
                        ? 'text-[#18d178] font-semibold'
                        : 'text-white/90 hover:text-white'
                      : isActive
                        ? 'text-[#0b8a4e] font-semibold'
                        : 'text-[#244335] hover:text-[#0b8a4e]'
                  }`}
                >
                  {t(item.en, item.ar)}
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-3 right-3 h-[2px] rounded-full ${
                        isDark ? 'bg-[#18d178]' : 'bg-[#0b8a4e]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right controls: EN | AR + divider + CTA */}
          <div className="hidden lg:flex items-center gap-3.5 shrink-0">
            <div
              className={`flex items-center gap-2 text-[12.5px] font-semibold tracking-wide ${
                isDark ? 'text-white/75' : 'text-[#355445]'
              }`}
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`transition cursor-pointer ${
                  language === 'en'
                    ? isDark
                      ? 'text-white font-bold'
                      : 'text-[#0b8a4e] font-bold'
                    : 'hover:opacity-100 opacity-65'
                }`}
              >
                EN
              </button>
              <span className={isDark ? 'text-white/30' : 'text-[#c2d4ca]'}>|</span>
              <button
                type="button"
                onClick={() => setLanguage('ar')}
                className={`transition cursor-pointer ${
                  language === 'ar'
                    ? isDark
                      ? 'text-white font-bold'
                      : 'text-[#0b8a4e] font-bold'
                    : 'hover:opacity-100 opacity-65'
                }`}
              >
                AR
              </button>
            </div>

            <span className={`h-6 w-px ${isDark ? 'bg-white/20' : 'bg-[#d5e3db]'}`} aria-hidden />

            <Link
              href="/more-works/contact"
              className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2 text-[13px] font-bold text-white shadow-lg transition ${
                isDark
                  ? 'bg-[#0fb565] hover:bg-[#14ca72] shadow-[#0fb565]/25'
                  : 'bg-[#0b8a4e] hover:bg-[#086d3d]'
              }`}
            >
              {t(ctaLabelEn, ctaLabelAr)}
              <span className="text-base leading-none" aria-hidden>{language === 'ar' ? '‹' : '›'}</span>
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className={`rounded-full px-3 py-1 text-xs font-bold border ${
                isDark ? 'border-white/25 text-white bg-black/20' : 'border-[#cfe0d6] text-[#092b1d]'
              }`}
            >
              {language === 'en' ? 'عربي' : 'EN'}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${
                isDark
                  ? 'border-white/20 text-white hover:bg-white/10'
                  : 'border-[#d4e2da] text-[#092b1d] hover:bg-[#f2f7f4]'
              }`}
            >
              <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'} text-base`} aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className={`lg:hidden border-t px-4 py-4 space-y-2 ${
            isDark
              ? 'border-white/10 bg-[#042117]/95 text-white backdrop-blur-md'
              : 'border-[#e4ece7] bg-white text-[#092b1d]'
          }`}
        >
          {NON_IT_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`block rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  isDark
                    ? isActive
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'text-white/85 hover:bg-white/10'
                    : isActive
                      ? 'bg-[#e8f5ee] text-[#0b8a4e]'
                      : 'text-[#244335] hover:bg-[#f3f8f5]'
                }`}
              >
                {t(item.en, item.ar)}
              </Link>
            );
          })}
          <Link
            href="/more-works/contact"
            onClick={closeMenu}
            className="mt-2 block w-full rounded-full bg-[#0fb565] py-3 text-center text-sm font-bold text-white"
          >
            {t(ctaLabelEn, ctaLabelAr)}
          </Link>
        </div>
      )}
    </header>
  );
}
