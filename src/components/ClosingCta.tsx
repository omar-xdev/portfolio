import React, { useEffect, useState } from 'react';
import type { Lang, RouteId } from '../types/portfolio';
import { CTA_ROTATING_WORDS, IDENTITY } from '../data/content';
import { t } from '../utils/portfolio';
import { BrandMark, DirectionalArrow, LimeCtaButton } from './BrandMark';

interface ClosingCtaProps {
  lang: Lang;
  onNavigate: (route: RouteId, section?: string) => void;
  onOpenBooking: () => void;
}

/**
 * Giant brand split display ("Omar [Emblem] Al-Sarori") + Signature Obsidian Grid CTA Card
 * with Atlas's translucent olive-lime highlighter sweep, blinking lime caret, and rounded
 * light bottom apron resting directly over the dark grid footer.
 */
export function ClosingCta({ lang, onNavigate, onOpenBooking }: ClosingCtaProps) {
  const words = CTA_ROTATING_WORDS[lang];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [words.length]);

  return (
    <section className="relative z-10 bg-[#f9f9f9] rounded-b-[32px] sm:rounded-b-[40px] pt-16 pb-16 sm:pt-24 sm:pb-24 px-4 sm:px-8 -mb-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Giant Split Brand Typography Lockup matching Atlas Studio Lockup */}
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center justify-between gap-4 sm:gap-8">
            <span className="font-display text-[44px] sm:text-[88px] lg:text-[118px] font-medium leading-none text-[#1c1c1c]">
              {t(IDENTITY.firstName, lang)}
            </span>

            {/* Sculptural Emerald & Lime Center Emblem */}
            <div
              aria-hidden="true"
              className="w-14 h-14 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-[24px] sm:rounded-[28px] bg-gradient-to-br from-[#06522e] via-[#178a47] to-[#d9f930] flex items-center justify-center shadow-[0_18px_40px_rgba(0,88,64,0.28)] shrink-0"
            >
              <BrandMark size={44} className="text-white" />
            </div>

            <span className="font-display text-[44px] sm:text-[88px] lg:text-[118px] font-medium leading-none text-[#1c1c1c]">
              {t(IDENTITY.lastName, lang)}
            </span>
          </div>

          <div className="mt-5 pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3 text-[11px] sm:text-xs font-kicker text-[#5e5e5e] uppercase tracking-[0.12em]">
            <span>{t(IDENTITY.title, lang)}</span>
            <span>
              {lang === 'ar' ? 'من الفكرة إلى الإطلاق' : 'From idea to launch'}
            </span>
          </div>
        </div>

        {/* Obsidian Architectural Grid CTA Card */}
        <div className="bg-grid-obsidian rounded-[32px] sm:rounded-[38px] px-6 py-20 sm:px-14 sm:py-28 min-h-[500px] sm:min-h-[580px] flex items-center justify-center text-center text-white relative overflow-hidden">
          <div className="max-w-[820px] mx-auto relative z-10">
            {/* Crisp Pure White Top Pill Badge matching Atlas */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white text-[#1c1c1c] text-xs font-medium shadow-sm mb-9">
              <span className="inline-flex items-center -space-x-1.5">
                <span className="w-5 h-5 rounded-full bg-[#1c1c1c] text-[#e5ff33] inline-flex items-center justify-center ring-2 ring-white">
                  <BrandMark size={10} className="text-[#e5ff33]" />
                </span>
                <span className="w-5 h-5 rounded-full bg-[#054626] text-white text-[9px] font-mono-code inline-flex items-center justify-center ring-2 ring-white">
                  AI
                </span>
              </span>
              <span>
                {lang === 'ar'
                  ? 'برمجيات · ذكاء اصطناعي · أمن سيبراني'
                  : 'Software · AI & Vision · Cybersecurity'}
              </span>
            </div>

            <h2 className="font-display text-[38px] sm:text-[64px] lg:text-[78px] font-semibold leading-[1.04] text-white uppercase">
              <span className="block">
                {lang === 'ar' ? 'لديك فكرة مشروع؟' : 'HAVE AN IDEA?'}
              </span>
              <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3 mt-1">
                <span>{lang === 'ar' ? 'دعنا' : "LET'S"}</span>
                <span className="rw-wrap text-[#e5ff33] px-1">
                  <span aria-hidden="true" className="rw-hl-dark" />
                  <span>{words[wordIndex]}</span>
                  <span
                    aria-hidden="true"
                    className="inline-block w-[2px] h-[0.84em] bg-[#e5ff33] ms-1 animate-cursor align-baseline"
                  />
                </span>
              </span>
            </h2>

            <p className="mt-7 text-[15px] sm:text-[17px] text-white/65 max-w-[480px] mx-auto leading-relaxed">
              {lang === 'ar'
                ? 'احجز جلسة تعارف تقنية مجانية أو أرسل تفاصيل مشروعك. تواصل مباشر ورد خلال 24 ساعة.'
                : 'Book a free technical discovery call. No commitment. Direct response within 24 hours.'}
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
              <LimeCtaButton
                label={lang === 'ar' ? 'احجز جلسة مجانية' : 'Book a free call'}
                lang={lang}
                size="lg"
                onClick={onOpenBooking}
              />

              <button
                type="button"
                onClick={() => onNavigate('contact', 'contact-form')}
                className="inline-flex items-center gap-2 px-4 py-3 text-[15px] font-medium text-white hover:text-[#e5ff33] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'أرسل رسالة' : 'Send a message'}</span>
                <DirectionalArrow lang={lang} className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
