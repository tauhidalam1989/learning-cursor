'use client';

import { useEffect } from 'react';

export function NonItScrollReveal() {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      document.querySelectorAll('.ni-reveal').forEach((el) => el.classList.add('ni-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            el.classList.add('ni-visible');
          } else {
            // Re-arm animation for smooth up/down scroll replay
            el.dataset.revealFrom = entry.boundingClientRect.top < 0 ? 'top' : 'bottom';
            el.classList.remove('ni-visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    const observed = new WeakSet<Element>();
    const observeAll = () => {
      document.querySelectorAll('.ni-reveal').forEach((el) => {
        if (!observed.has(el)) {
          observed.add(el);
          // Immediately show elements already visible on load
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('ni-visible');
          }
          observer.observe(el);
        }
      });
    };

    observeAll();
    const mut = new MutationObserver(() => observeAll());
    mut.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mut.disconnect();
    };
  }, []);

  return (
    <style>{`
      .ni-reveal {
        opacity: 0;
        transform: translateY(28px);
        transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1),
                    transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        will-change: opacity, transform;
      }
      .ni-reveal[data-reveal-from="top"] {
        transform: translateY(-22px);
      }
      .ni-reveal.ni-visible {
        opacity: 1;
        transform: translateY(0);
      }
      .ni-delay-1 { transition-delay: 0.06s; }
      .ni-delay-2 { transition-delay: 0.12s; }
      .ni-delay-3 { transition-delay: 0.18s; }
      .ni-delay-4 { transition-delay: 0.24s; }
      .ni-delay-5 { transition-delay: 0.30s; }
      .ni-delay-6 { transition-delay: 0.36s; }
      @media (prefers-reduced-motion: reduce) {
        .ni-reveal {
          opacity: 1 !important;
          transform: none !important;
          transition: none !important;
        }
      }
    `}</style>
  );
}
