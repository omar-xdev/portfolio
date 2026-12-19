import React, { memo, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Github, Linkedin, Mail } from 'lucide-react';
import type { BilingualText, Lang, RouteId } from '../types/portfolio';
import { CONTACT_CONFIG, IMAGES } from '../data/content';
import { t } from '../utils/portfolio';
import {
  DirectionalArrow,
  LimeCtaButton,
  SafeImage,
} from './BrandMark';

interface IdentityDiscipline {
  id: string;
  index: string;
  title: BilingualText;
  /**
   * 4 rows x 9 columns (36 bits) bespoke hardware visual signature
   * rendered in the tiny OLED matrix beside the kinetic role readout.
   */
  matrix: readonly [string, string, string, string];
}

const DISCIPLINES: readonly IdentityDiscipline[] = [
  {
    id: 'software-engineer',
    index: '01',
    title: {
      en: 'SOFTWARE ENGINEER',
      ar: 'مهندس برمجيات',
    },
    matrix: [
      '100111001',
      '110101011',
      '011101110',
      '001111100',
    ],
  },
  {
    id: 'flutter-developer',
    index: '02',
    title: {
      en: 'FLUTTER DEVELOPER',
      ar: 'مطوّر تطبيقات FLUTTER',
    },
    matrix: [
      '000111100',
      '001110010',
      '011111100',
      '000111110',
    ],
  },
  {
    id: 'frontend-developer',
    index: '03',
    title: {
      en: 'FRONT-END DEVELOPER',
      ar: 'مطوّر واجهات أمامية',
    },
    matrix: [
      '111111111',
      '101111101',
      '100111001',
      '111111111',
    ],
  },
  {
    id: 'ai-vision',
    index: '04',
    title: {
      en: 'AI & COMPUTER VISION',
      ar: 'الذكاء الاصطناعي والرؤية الحاسوبية',
    },
    matrix: [
      '010010010',
      '101111101',
      '010111010',
      '100010001',
    ],
  },
  {
    id: 'cybersecurity',
    index: '05',
    title: {
      en: 'CYBERSECURITY',
      ar: 'الأمن السيبراني',
    },
    matrix: [
      '011111110',
      '110010011',
      '110111011',
      '001111100',
    ],
  },
  {
    id: 'ui-ux-designer',
    index: '06',
    title: {
      en: 'UI/UX DESIGNER',
      ar: 'مصمم تجارب وواجهات المستخدم',
    },
    matrix: [
      '111001111',
      '101010001',
      '111010111',
      '000011100',
    ],
  },
];

interface HeroIdentityShowcaseProps {
  lang: Lang;
  onNavigate: (route: RouteId, section?: string) => void;
  onExploreWork: () => void;
}

/**
 * Art-Directed Hero Section: "Digital Identity"
 * - Cohesive Upper Identity Lockup: Monumental double-bezel Swiss-architectural portrait frame
 *   paired directly beside "HELLO, I'M / Omar Al-Sarori"
 * - Restrained editorial gold reveal on Al-Sarori
 * - Zero-rerender Digital Identity Hardware Display + 4x9 micro pixel matrix below
 */
export const HeroIdentityShowcase = memo(function HeroIdentityShowcase({
  lang,
  onNavigate,
  onExploreWork,
}: HeroIdentityShowcaseProps) {
  const isRtl = lang === 'ar';
  const [roleIdx, setRoleIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const chassisRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % DISCIPLINES.length);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = DISCIPLINES[roleIdx];

  const stepRole = (delta: number) => {
    setRoleIdx((prev) => (prev + delta + DISCIPLINES.length) % DISCIPLINES.length);
  };

  // Update CSS custom properties directly — zero React re-renders during pointer movement
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const node = chassisRef.current;
    if (!node) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty('--rx', `${(-py * 3.2).toFixed(2)}deg`);
    node.style.setProperty('--ry', `${(px * 4.2).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    setIsPaused(false);
    const node = chassisRef.current;
    if (node) {
      node.style.setProperty('--rx', '0deg');
      node.style.setProperty('--ry', '0deg');
    }
  };

  return (
    <section
      id="about-intro"
      aria-labelledby="hero-identity-heading"
      className="pt-[94px] sm:pt-[110px] pb-16 sm:pb-22 px-4 sm:px-8 overflow-x-clip"
    >
      <div className="max-w-[980px] mx-auto">
        {/* ROW 1: Frameless Organic Doodle Portrait Cutout directly beside "Hello, I'm / Omar Al-Sarori" across all viewports */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="flex flex-row items-center gap-3.5 min-[420px]:gap-5 sm:gap-8 lg:gap-11"
        >
          {/* START SIDE: Frameless Floating Portrait Cutout directly on canvas */}
          <div className="identity-stagger-1 relative shrink-0 w-[138px] min-[420px]:w-[154px] sm:w-[202px] md:w-[222px] lg:w-[248px] select-none">
            <SafeImage
              src={IMAGES.heroCutout}
              alt={lang === 'ar' ? 'عمر السروري' : 'Omar Al-Sarori'}
              fallbackTitle={lang === 'ar' ? 'عمر السروري' : 'Omar Al-Sarori'}
              loading="eager"
              className="w-full h-auto block object-contain drop-shadow-[0_14px_24px_rgba(0,48,34,0.09)] transition-transform duration-700 ease-out hover:scale-[1.02]"
            />
          </div>

          {/* END SIDE: Direct Identity Nameplate ("HELLO, I'M / OMAR AL-SARORI") */}
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className="flex-1 min-w-0 flex flex-col items-start text-start space-y-1.5 sm:space-y-2.5"
          >
            {/* Minimal hardware status indicator */}
            <div
              className={`identity-stagger-1 inline-flex items-center gap-1.5 sm:gap-2.5 text-[#5c5b57] ${
                isRtl
                  ? 'text-[10.5px] min-[420px]:text-[11.5px] sm:text-[12.5px] font-medium'
                  : 'text-[9px] min-[420px]:text-[10px] sm:text-[11px] font-mono-code tracking-[0.12em] sm:tracking-[0.18em] uppercase'
              }`}
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="animate-fd-ping absolute inline-flex h-full w-full rounded-full bg-[#c99e19] opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c99e19]" />
              </span>
              <span className="leading-snug">
                {lang === 'ar' ? 'متاح للأعمال الإبداعية والهندسية' : 'AVAILABLE FOR WORK'}
              </span>
            </div>

            <div className="identity-stagger-2 space-y-0.5 sm:space-y-1">
              <p
                className={`text-[#73726e] ${
                  isRtl
                    ? 'text-[12.5px] sm:text-[14.5px] font-medium'
                    : 'text-[11px] sm:text-[13.5px] font-mono-code tracking-[0.16em] sm:tracking-[0.2em] uppercase'
                }`}
              >
                {lang === 'ar' ? 'مرحباً، أنا' : "HELLO, I'M"}
              </p>

              <h1
                id="hero-identity-heading"
                className={`font-display font-semibold tracking-[-0.03em] text-[#1c1c1c] ${
                  isRtl
                    ? 'text-[34px] min-[420px]:text-[38px] sm:text-[54px] md:text-[62px] lg:text-[74px] leading-[1.08]'
                    : 'text-[32px] min-[420px]:text-[36px] sm:text-[52px] md:text-[62px] lg:text-[74px] leading-[1.02] sm:leading-[0.98]'
                }`}
              >
                <span className="block sm:inline">{lang === 'ar' ? 'عمر' : 'Omar'}</span>{' '}
                <span className="hero-gold-surname inline-block">
                  <span aria-hidden="true" className="hero-gold-sweep" />
                  <span className="hero-gold-ink">
                    {lang === 'ar' ? 'السروري' : 'Al-Sarori'}
                  </span>
                </span>
              </h1>
            </div>
          </div>
        </div>

        {/* ROW 2: Digital Identity Display + Concise Statement + CTA */}
        <div className="mt-5 sm:mt-7 flex flex-col items-start space-y-5 sm:space-y-6">
          {/* DIGITAL IDENTITY DISPLAY — Machined Hardware Instrument + 4x9 Pixel Matrix */}
          <div
            className="identity-stagger-3 w-full max-w-[660px]"
            onPointerMove={handlePointerMove}
            onPointerEnter={() => setIsPaused(true)}
            onPointerLeave={handlePointerLeave}
          >
            <div
              ref={chassisRef}
              className="digital-chassis relative rounded-[20px] p-[2px] bg-gradient-to-b from-[#3b3c39] via-[#222422] to-[#131413] shadow-[0_22px_42px_-20px_rgba(18,18,16,0.32),0_2px_6px_rgba(0,0,0,0.08)]"
            >
              {/* Dark Recessed OLED Display Cavity */}
              <div className="relative rounded-[18px] bg-[#111312] text-white px-4 py-3.5 sm:px-6 sm:py-5 overflow-hidden border border-white/[0.06]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent"
                />

                {/* Instrument Micro-Header */}
                <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.07]">
                  <div
                    className={`flex items-center gap-2 text-[#8f928e] ${
                      isRtl
                        ? 'text-[11.5px] font-medium'
                        : 'text-[10.5px] font-mono-code tracking-[0.18em] uppercase'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#d4a826]"
                    />
                    <span>
                      {lang === 'ar' ? 'معرّف التخصص النشط' : 'DIGITAL IDENTITY'}
                    </span>
                  </div>

                  {/* 6-segment mode indicator dots + prev/next controls */}
                  <div className="flex items-center gap-3">
                    <div
                      role="tablist"
                      aria-label={lang === 'ar' ? 'تبديل التخصص' : 'Switch identity mode'}
                      className="flex items-center gap-1.5"
                    >
                      {DISCIPLINES.map((item, idx) => {
                        const active = idx === roleIdx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            aria-label={`${item.index} ${t(item.title, lang)}`}
                            onClick={() => setRoleIdx(idx)}
                            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                              active
                                ? 'w-5 bg-[#d4a826]'
                                : 'w-1.5 bg-white/20 hover:bg-white/45'
                            }`}
                          />
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-1 border-s border-white/10 ps-2.5">
                      <button
                        type="button"
                        onClick={() => stepRole(-1)}
                        aria-label={lang === 'ar' ? 'السابق' : 'Previous mode'}
                        className="w-6 h-6 rounded-md text-white/55 hover:text-[#d4a826] hover:bg-white/[0.06] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        {isRtl ? (
                          <ChevronRight className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronLeft className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => stepRole(1)}
                        aria-label={lang === 'ar' ? 'التالي' : 'Next mode'}
                        className="w-6 h-6 rounded-md text-white/55 hover:text-[#d4a826] hover:bg-white/[0.06] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        {isRtl ? (
                          <ChevronLeft className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Primary Screen Readout: Kinetic Role Typography + 4x9 Micro Pixel Matrix */}
                <div className="pt-3.5 sm:pt-4 flex items-center justify-between gap-3.5 sm:gap-5">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => stepRole(1)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        stepRole(1);
                      }
                    }}
                    aria-label={
                      lang === 'ar'
                        ? `${current.index} ${t(current.title, lang)} — اضغط للتبديل`
                        : `${current.index} / ${t(current.title, lang)} — Click to cycle`
                    }
                    className="min-w-0 flex-1 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#d4a826] rounded-md"
                  >
                    <div
                      key={current.id}
                      className="kinetic-role-enter flex items-baseline gap-2.5 sm:gap-3.5"
                    >
                      <span className="font-mono-code text-[13.5px] sm:text-[15px] font-semibold tracking-[0.1em] text-[#d4a826] shrink-0 tabular-nums">
                        {current.index}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-white/25 font-mono-code text-sm select-none shrink-0"
                      >
                        /
                      </span>
                      <span
                        className={`font-display font-medium text-[#f5f4ef] leading-[1.28] break-words ${
                          isRtl
                            ? 'text-[16px] sm:text-[21px]'
                            : 'text-[15.5px] sm:text-[21px] tracking-[0.03em]'
                        }`}
                      >
                        {t(current.title, lang)}
                      </span>
                    </div>
                  </div>

                  {/* 4 x 9 Micro Pixel Matrix Visual Signature */}
                  <div
                    dir="ltr"
                    aria-hidden="true"
                    className="shrink-0 rounded-[9px] bg-[#0a0b0a] border border-white/[0.06] px-2.5 py-2 shadow-[inset_0_1px_4px_rgba(0,0,0,0.85)]"
                  >
                    <div className="grid grid-cols-9 gap-[3.5px]">
                      {current.matrix.map((rowStr, rIdx) =>
                        rowStr.split('').map((bit, cIdx) => {
                          const lit = bit === '1';
                          return (
                            <span
                              key={`${rIdx}-${cIdx}`}
                              className="block w-[4px] h-[4px] sm:w-[4.5px] sm:h-[4.5px] rounded-[1px] transition-all duration-300"
                              style={{
                                transitionDelay: `${(rIdx * 3 + cIdx) * 14}ms`,
                                backgroundColor: lit ? '#d4a826' : '#252927',
                                opacity: lit ? 0.95 : 0.45,
                                transform: lit ? 'scale(1)' : 'scale(0.82)',
                              }}
                            />
                          );
                        }),
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Concise Single-Sentence Positioning */}
          <p className="identity-stagger-4 text-[16px] sm:text-[18px] leading-[1.6] text-[#52514d] max-w-[600px]">
            {lang === 'ar'
              ? 'أصمم وأهندس تجارب رقمية متكاملة تجمع بين دقة الكود، والذكاء، والتصميم الرفيع.'
              : 'Building digital experiences through code, intelligence & design.'}
          </p>

          {/* Primary Call to Action + Quiet Secondary Links */}
          <div className="identity-stagger-5 pt-0.5 flex flex-wrap items-center justify-between gap-5 w-full max-w-[660px]">
            <div className="flex flex-wrap items-center gap-5">
              <LimeCtaButton
                label={lang === 'ar' ? 'استكشف أعمالي' : 'Explore My Work'}
                lang={lang}
                size="md"
                onClick={onExploreWork}
              />

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-1 py-2 text-[14px] font-medium text-[#3b3b38] hover:text-[#1c1c1c] transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'ar' ? 'السيرة والمسار الأكاديمي' : 'About Omar'}
                </span>
                <DirectionalArrow lang={lang} className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {[
                { label: 'GitHub', href: CONTACT_CONFIG.githubHref, icon: Github },
                { label: 'LinkedIn', href: CONTACT_CONFIG.linkedinHref, icon: Linkedin },
                {
                  label: lang === 'ar' ? 'البريد الإلكتروني' : 'Email',
                  href: `mailto:${CONTACT_CONFIG.email}`,
                  icon: Mail,
                },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full border border-black/10 bg-white text-[#2b2b29] hover:bg-[#1c1c1c] hover:text-[#f5f4ef] hover:border-[#1c1c1c] flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
