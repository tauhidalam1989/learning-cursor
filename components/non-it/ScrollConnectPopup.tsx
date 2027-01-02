'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { useLanguage } from '@/context/LanguageContext';

export function ScrollConnectPopup({
  storageKey,
  imageSrc,
  imageAltEn,
  imageAltAr,
  quoteEn,
  quoteAr,
  primaryCtaEn = 'Connect With Us',
  primaryCtaAr = 'تواصل معنا',
  primaryHref = '/more-works/contact',
  triggerPercent = 0.45,
}: {
  storageKey: string;
  imageSrc: string;
  imageAltEn: string;
  imageAltAr: string;
  quoteEn: string;
  quoteAr: string;
  primaryCtaEn?: string;
  primaryCtaAr?: string;
  primaryHref?: string;
  triggerPercent?: number;
}) {
  const { t, language } = useLanguage();
  const isRtl = language === 'ar';
  const [open, setOpen] = useState(false);

  const dismiss = useCallback(() => {
    setOpen(false);
    try {
      sessionStorage.setItem(storageKey, '1');
    } catch {
      // ignore storage restrictions
    }
  }, [storageKey]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(storageKey) === '1') return;
    } catch {
      // continue if sessionStorage unavailable
    }

    let triggered = false;
    const handleScroll = () => {
      if (triggered) return;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const ratio = scrollTop / docHeight;
      if (ratio >= triggerPercent) {
        triggered = true;
        setOpen(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [storageKey, triggerPercent]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, dismiss]);

  if (!open) return null;

  const whatsappDigits = siteConfig.phone.replace(/[^\d]/g, '');

  return (
    <>
      <style>{`
        @keyframes cmPopupFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes cmPopupRise {
          from { opacity: 0; transform: translateY(24px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .cm-popup-backdrop { animation: cmPopupFade 0.28s ease-out forwards; }
        .cm-popup-card { animation: cmPopupRise 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
      `}</style>

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cm-scroll-popup-title"
        className="cm-popup-backdrop fixed inset-0 z-[9990] flex items-center justify-center bg-[#01130d]/72 p-3 sm:p-5 overflow-y-auto backdrop-blur-sm"
        onClick={dismiss}
      >
        <div
          className="cm-popup-card relative w-full max-w-[1020px] max-h-[92vh] overflow-y-auto md:overflow-hidden rounded-2xl sm:rounded-[2rem] border border-emerald-400/35 bg-gradient-to-br from-[#03261a] via-[#063c29] to-[#021d14] text-white shadow-[0_36px_110px_rgba(0,0,0,0.65)] grid grid-cols-1 md:grid-cols-[48%_52%]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Ambient Glow */}
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#12d178]/20 blur-3xl"
            aria-hidden
          />

          {/* Close Button */}
          <button
            type="button"
            onClick={dismiss}
            aria-label={t('Close popup', 'إغلاق')}
            className={`absolute top-3 sm:top-4 ${
              isRtl ? 'left-3 sm:left-4' : 'right-3 sm:right-4'
            } z-20 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/25 bg-black/50 text-white/95 hover:bg-[#0fb565] hover:border-[#0fb565] hover:text-white transition cursor-pointer backdrop-blur-sm`}
          >
            <i className="fas fa-times text-xs sm:text-sm" aria-hidden />
          </button>

          {/* Left Visual Column */}
          <div className="relative h-[185px] sm:h-[240px] md:h-auto md:min-h-[500px] overflow-hidden bg-[#021d14]">
            <img
              src={imageSrc}
              alt={t(imageAltEn, imageAltAr)}
              className="h-full w-full object-cover object-center"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t from-[#03261a]/90 via-[#03261a]/25 to-transparent ${
                isRtl ? 'md:bg-gradient-to-l' : 'md:bg-gradient-to-r'
              } md:from-transparent md:via-transparent md:to-[#042d1f]/80`}
              aria-hidden
            />
            {/* Floating Bottom Location Chip */}
            <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center gap-2 rounded-xl sm:rounded-2xl border border-emerald-300/25 bg-[#03261a]/80 px-3 sm:px-3.5 py-2 sm:py-2.5 backdrop-blur-md">
              <span className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-lg bg-[#0fb565] text-white text-[10px] sm:text-xs">
                <i className="fas fa-hard-hat" aria-hidden />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="text-[10.5px] sm:text-[11px] font-bold text-emerald-300 truncate">
                  {t('Corematrix Saudi Arabia', 'كورماتريكس السعودية')}
                </p>
                <p className="text-[9.5px] sm:text-[10px] text-white/80 truncate">
                  {t('Vision 2030 Partner • 24h Response', 'شريك رؤية 2030 • رد خلال 24 ساعة')}
                </p>
              </div>
            </div>
          </div>

          {/* Right Emerald Content Column */}
          <div className="relative z-10 p-5 sm:p-9 lg:p-12 flex flex-col justify-center">
            {/* Official Logo */}
            <div className="mb-4 sm:mb-6">
              <Image
                src="/images/logo.svg"
                alt={t('Corematrix logo', 'شعار كورماتريكس')}
                width={185}
                height={42}
                className="h-[32px] sm:h-[42px] w-auto"
                priority
              />
            </div>

            {/* Badge */}
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 sm:px-4 py-1 sm:py-1.5 text-[10.5px] sm:text-[11.5px] font-bold uppercase tracking-[0.12em] text-emerald-300">
              <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#1df088] animate-pulse" aria-hidden />
              {t('Build a Better Tomorrow', 'نبني غداً أفضل معاً')}
            </span>

            {/* Headline */}
            <h2
              id="cm-scroll-popup-title"
              className="mt-3.5 sm:mt-5 font-display text-xl sm:text-[1.85rem] lg:text-[2.25rem] font-extrabold leading-[1.16] tracking-tight text-white"
            >
              {t(
                'Still Scrolling? Connect With Us for a Better Tomorrow.',
                'لا تزال تتصفح؟ تواصل معنا لبناء مستقبل أفضل.'
              )}
            </h2>

            {/* Inspirational Quote */}
            <p className="mt-3 sm:mt-4 text-[13px] sm:text-[15px] leading-relaxed text-emerald-100/85 border-s-2 border-[#16d479] ps-3.5 sm:ps-4 italic">
              “{t(quoteEn, quoteAr)}”
            </p>

            {/* Action Buttons */}
            <div className="mt-5 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3.5">
              <Link
                href={primaryHref}
                onClick={dismiss}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#12c871] to-[#0b9452] px-6 sm:px-7 py-2.5 sm:py-3 text-[13px] sm:text-sm font-bold text-white shadow-[0_12px_28px_rgba(15,181,101,0.4)] hover:brightness-110 transition"
              >
                {t(primaryCtaEn, primaryCtaAr)}
                <span className="text-base leading-none" aria-hidden>
                  {isRtl ? '‹' : '›'}
                </span>
              </Link>

              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={dismiss}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/[0.08] px-5 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-sm font-semibold text-white hover:bg-white/15 hover:border-emerald-300/60 transition"
              >
                <i className="fab fa-whatsapp text-[#25D366] text-base" aria-hidden />
                {t('WhatsApp Us', 'واتساب')}
              </a>
            </div>

            {/* Dismiss Link */}
            <button
              type="button"
              onClick={dismiss}
              className="mt-4 sm:mt-5 w-fit self-center sm:self-start text-[11.5px] sm:text-xs font-medium text-emerald-200/65 hover:text-white transition cursor-pointer"
            >
              {t('Maybe later, continue browsing', 'ربما لاحقاً، متابعة التصفح')}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
