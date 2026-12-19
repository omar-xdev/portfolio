import React, { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import type { Lang, RouteId } from '../types/portfolio';
import {
  BUILD_TYPES,
  ENGINEERING_PILLARS,
  HERO_TYPING_WORDS,
  HOME_FAQS,
  IMAGES,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  TECH_ECOSYSTEM,
} from '../data/content';
import { t } from '../utils/portfolio';
import {
  BrandMark,
  DirectionalArrow,
  SectionKicker,
} from '../components/BrandMark';
import { HeroIdentityShowcase } from '../components/HeroIdentityShowcase';
import { ProjectFolderCard } from '../components/ProjectFolderCard';
import { HeroStrip, type HeroStripCard } from '../components/HeroStrip';
import {
  ProcessSignatureBand,
  ProcessStory,
  StoryLine,
} from '../components/StoryLineProcess';
import { FaqFolderAccordion } from '../components/FaqFolderAccordion';
import { ClosingCta } from '../components/ClosingCta';

interface HomePageProps {
  lang: Lang;
  onNavigate: (route: RouteId, section?: string) => void;
  onOpenProject: (slug: string) => void;
  onOpenBooking: () => void;
}

const CARE_QUEUE_INCOMING = [
  { en: 'API Auth · Auditing', ar: 'مصادقة API · قيد الفحص' },
  { en: 'PyTorch Model · Exporting ONNX', ar: 'نموذج PyTorch · تصدير ONNX' },
  { en: 'Secure Storage · Configuring', ar: 'التخزين المشفر · قيد التهيئة' },
  { en: 'SQL Schema · Indexing', ar: 'قاعدة SQL · فهرسة الجداول' },
  { en: 'Flutter Build · Testing', ar: 'بناء Flutter · قيد الاختبار' },
];

const CARE_QUEUE_READY = [
  { en: 'API Auth · Hardened', ar: 'مصادقة API · محصّنة' },
  { en: 'ONNX Inference · Optimized', ar: 'استدلال ONNX · محسّن' },
  { en: 'Secure Storage · Encrypted', ar: 'التخزين المشفر · مؤمّن' },
  { en: 'SQL Schema · Verified', ar: 'قاعدة SQL · جاهزة' },
  { en: 'Flutter Build · Release Ready', ar: 'بناء Flutter · جاهز للإطلاق' },
];

function TypingHeadline({ lang }: { lang: Lang }) {
  const isRtl = lang === 'ar';
  const words = HERO_TYPING_WORDS[lang];
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(words[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    setWordIndex(0);
    setDisplayedText(HERO_TYPING_WORDS[lang][0]);
    setIsDeleting(false);
  }, [lang]);

  useEffect(() => {
    const targetWord = words[wordIndex % words.length];
    let timeoutId: number;

    if (!isDeleting && displayedText === targetWord) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 2100);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      const nextText = isDeleting
        ? targetWord.slice(0, Math.max(0, displayedText.length - 1))
        : targetWord.slice(0, displayedText.length + 1);
      timeoutId = window.setTimeout(
        () => setDisplayedText(nextText),
        isDeleting ? 65 : 105,
      );
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayedText, isDeleting, wordIndex, words]);

  return (
    <h2
      id="showcase-reel-heading"
      className={`mt-3 font-display font-medium text-[#1c1c1c] ${
        isRtl
          ? 'text-[36px] sm:text-[54px] lg:text-[66px] leading-[1.16]'
          : 'text-[38px] sm:text-[58px] lg:text-[72px] leading-[1.04]'
      }`}
    >
      <span>{lang === 'ar' ? 'من الفكرة إلى ' : 'From Idea to '}</span>
      <span className="rw-wrap min-w-[3ch] px-1">
        <span aria-hidden="true" className="rw-hl" />
        <span className="rw-text">{displayedText}</span>
        <span
          aria-hidden="true"
          className="inline-block w-[2px] sm:w-[3px] h-[0.82em] bg-[#005840] ms-1 animate-cursor align-baseline"
        />
      </span>
    </h2>
  );
}

export function HomePage({
  lang,
  onNavigate,
  onOpenProject,
  onOpenBooking,
}: HomePageProps) {
  const [activePillarIndex, setActivePillarIndex] = useState(0);
  const activePillar = ENGINEERING_PILLARS[activePillarIndex];

  const handleExploreWork = useCallback(() => {
    const target = document.getElementById('selected-work');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onNavigate('work');
    }
  }, [onNavigate]);

  const heroStripCards: HeroStripCard[] = [
    { id: 'c1', src: IMAGES.cybersecurity, title: lang === 'ar' ? 'أمن التطبيقات' : 'Application Security', slug: 'eemaa', tone: '#141918' },
    { id: 'c2', src: IMAGES.digitalMakers, title: t(PROJECTS[3].title, lang), slug: 'digital-makers', tone: '#1c1c1c' },
    { id: 'c3', src: IMAGES.mari, title: t(PROJECTS[2].title, lang), slug: 'mari-worker', tone: '#222526' },
    { id: 'c4', src: IMAGES.sakan, title: t(PROJECTS[1].title, lang), slug: 'sakan', tone: '#dcd8d1' },
    { id: 'c5', src: IMAGES.digitalMakers, title: lang === 'ar' ? 'هندسة الواجهات' : 'UI/UX Engineering', slug: 'digital-makers', tone: '#181818' },
    { id: 'c6', src: IMAGES.mari, title: t(PROJECTS[2].title, lang), slug: 'mari-worker', tone: '#d4dce3' },
    { id: 'c7', src: IMAGES.eemaa, title: t(PROJECTS[0].title, lang), slug: 'eemaa', tone: '#d6d3ce' },
    { id: 'c8', src: IMAGES.sakan, title: t(PROJECTS[1].title, lang), slug: 'sakan', tone: '#dbd7cf' },
    { id: 'c9', src: IMAGES.cybersecurity, title: lang === 'ar' ? 'الأمن السيبراني' : 'Cybersecurity Architecture', slug: 'eemaa', tone: '#151918' },
    { id: 'c10', src: IMAGES.eemaa, title: lang === 'ar' ? 'الرؤية الحاسوبية' : 'Computer Vision AI', slug: 'eemaa', tone: '#cfc9c0' },
    { id: 'c11', src: IMAGES.mari, title: lang === 'ar' ? 'تطبيقات Flutter' : 'Flutter Mobile Apps', slug: 'mari-worker', tone: '#cdd5de' },
    { id: 'c12', src: IMAGES.sakan, title: lang === 'ar' ? 'منصات الويب' : 'Full-Stack Platforms', slug: 'sakan', tone: '#d7d3cb' },
  ];

  return (
    <div className="page-enter">
      {/* 1. ART-DIRECTED HERO — Digital Identity Display + Kinetic Role Typography */}
      <HeroIdentityShowcase
        lang={lang}
        onNavigate={onNavigate}
        onExploreWork={handleExploreWork}
      />

      {/* 2. SHOWCASE REEL SECTION — Kinetic "From Idea to Launch" Headline + Rounded Scaling Carousel */}
      <section
        aria-labelledby="showcase-reel-heading"
        className="py-14 sm:py-20 border-t border-black/[0.06] overflow-x-clip"
      >
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 text-center mb-4 sm:mb-6">
          <SectionKicker
            label={lang === 'ar' ? 'معرض الأعمال الحي' : 'Live Craft Showcase'}
            centered
          />
          <TypingHeadline lang={lang} />
        </div>

        {/* Continuous WAAPI Showcase Carousel with refined rounded gallery frames */}
        <HeroStrip
          cards={heroStripCards}
          lang={lang}
          onOpenProject={onOpenProject}
        />

        {/* Tech Stack Marquee Ribbon */}
        <div
          aria-label={lang === 'ar' ? 'التقنيات المستخدمة' : 'Technology ecosystem'}
          className="mt-10 sm:mt-12 pt-8 border-t border-black/[0.06] overflow-hidden"
        >
          <p className="text-center text-xs font-kicker uppercase tracking-[0.14em] text-[#737373] mb-5">
            {lang === 'ar'
              ? 'المنظومة التقنية والأدوات الأساسية'
              : 'Core engineering stack & ecosystem'}
          </p>

          <div className="relative overflow-hidden">
            <div className="animate-marquee items-center gap-10 sm:gap-14 px-6">
              {[...TECH_ECOSYSTEM, ...TECH_ECOSYSTEM].map((tech, idx) => (
                <span
                  key={`${tech.name}-${idx}`}
                  className="inline-flex items-center gap-3 text-[16px] sm:text-[18px] font-medium text-[#707070] hover:text-[#181818] transition-colors whitespace-nowrap select-none"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#146338]/40" aria-hidden="true" />
                  <span dir="ltr">{tech.name}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONTINUOUS NEON STORYLINE PROCESS CHAIN -> ARCHITECTURAL GREY SIGNATURE ENDING */}
      <StoryLine lang={lang}>
        <ProcessStory
          steps={PROCESS_STEPS}
          lang={lang}
          onExploreServices={() => onNavigate('services', 'process')}
        />
        <ProcessSignatureBand lang={lang} />
      </StoryLine>

      {/* 4. SELECTED WORK — CONTINUOUSLY LIVING 2x2 MASTERPIECE FOLDERS */}
      <section
        id="selected-work"
        aria-labelledby="selected-work-heading"
        className="py-16 sm:py-24 px-5 sm:px-8"
      >
        <div className="max-w-[1240px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-[580px]">
              <SectionKicker
                label={lang === 'ar' ? 'أعمال مختارة' : 'Selected work'}
              />
              <h2
                id="selected-work-heading"
                className="mt-3 text-[34px] sm:text-[50px] font-medium leading-[1.08] text-[#1c1c1c]"
              >
                {lang === 'ar'
                  ? 'مشاريع حقيقية بهندسة عملية.'
                  : 'Real engineering projects & systems.'}
              </h2>
            </div>

            <div className="max-w-[390px] space-y-3">
              <p className="text-[15.5px] leading-relaxed text-[#525252]">
                {lang === 'ar'
                  ? 'تطبيقات جوال، ومنصات ذكاء اصطناعي ورؤية حاسوبية، وأنظمة رقمية متكاملة. كل بطاقة تفتح دراسة حالة تفصيلية.'
                  : 'Cross-platform apps, AI computer vision platforms, and digital technology initiatives. Every folder opens a full case study.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#146338] hover:text-[#1c1c1c] transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'ar' ? 'عرض جميع المشاريع' : 'View all projects'}
                </span>
                <DirectionalArrow lang={lang} className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {PROJECTS.map((project, idx) => (
              <ProjectFolderCard
                key={project.slug}
                project={project}
                lang={lang}
                staggerIndex={idx}
                onOpenProject={onOpenProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5. SERVICES / EXPERTISE LIST (01–08) */}
      <section
        aria-labelledby="home-services-heading"
        className="py-12 sm:py-20 px-5 sm:px-8 border-t border-black/[0.06]"
      >
        <div className="max-w-[1240px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-[640px]">
              <SectionKicker
                label={lang === 'ar' ? 'الخبرات والخدمات' : 'Services'}
              />
              <h2
                id="home-services-heading"
                className="mt-3 text-[34px] sm:text-[50px] font-medium leading-[1.08] text-[#1c1c1c]"
              >
                {lang === 'ar'
                  ? 'مهندس واحد. منهجية متكاملة. من الفكرة إلى الإطلاق.'
                  : 'One engineer. One disciplined process. From idea to launch.'}
              </h2>
            </div>

            <div className="max-w-[380px] space-y-3">
              <p className="text-[15.5px] leading-relaxed text-[#525252]">
                {lang === 'ar'
                  ? 'كل نظام برمجي يُبنى بعناية ليجمع بين الأداء العالي، وسلاسة التجربة، والمتانة الأمنية.'
                  : 'Every product is engineered for clean architecture, dependable performance, and built-in security.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#146338] hover:text-[#1c1c1c] transition-colors cursor-pointer"
              >
                <span>
                  {lang === 'ar' ? 'استكشف جميع الخدمات' : 'Explore services'}
                </span>
                <DirectionalArrow lang={lang} className="w-4 h-4" />
              </button>
            </div>
          </div>

          <ul className="border-t border-black/10 divide-y divide-black/10">
            {SERVICES.map((service) => (
              <li key={service.slug}>
                <button
                  type="button"
                  onClick={() => onNavigate('services', service.slug)}
                  className="group w-full py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center text-start transition-colors hover:bg-black/[0.015] px-2 sm:px-3 rounded-2xl cursor-pointer"
                >
                  <span className="lg:col-span-1 text-xs font-mono-code text-[#666666]">
                    {service.index}
                  </span>

                  <div className="lg:col-span-5">
                    <h3 className="text-[24px] sm:text-[32px] font-medium text-[#1c1c1c] group-hover:text-[#146338] transition-colors leading-tight">
                      {t(service.title, lang)}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#666666]">
                      {t(service.subtitle, lang)}
                    </p>
                  </div>

                  <div className="lg:col-span-5 space-y-3">
                    <p className="text-[15px] leading-relaxed text-[#454545]">
                      {t(service.description, lang)}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#5a5a5a]">
                      {service.capabilities.map((cap, cIdx) => (
                        <React.Fragment key={cap.en}>
                          <span>{t(cap, lang)}</span>
                          {cIdx < service.capabilities.length - 1 && (
                            <span aria-hidden="true" className="text-black/25">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                      {service.featuredTag && (
                        <>
                          <span aria-hidden="true" className="text-black/25">
                            ·
                          </span>
                          <span className="text-[#146338] font-semibold">
                            {t(service.featuredTag, lang)}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-1 flex lg:justify-end">
                    <span
                      aria-hidden="true"
                      className="w-12 h-12 rounded-full border border-black/15 flex items-center justify-center text-[#1c1c1c] transition-all duration-200 group-hover:bg-[#181818] group-hover:text-[#e5ff33] group-hover:border-[#181818]"
                    >
                      <DirectionalArrow lang={lang} className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-10 pt-8 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs font-kicker uppercase tracking-[0.14em] text-[#737373]">
              {lang === 'ar' ? 'ما أبنيه' : 'What I build'}
            </span>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-[#1c1c1c]">
              {BUILD_TYPES.map((item, idx) => (
                <li key={item.en} className="inline-flex items-center gap-5">
                  <span>{t(item, lang)}</span>
                  {idx < BUILD_TYPES.length - 1 && (
                    <span aria-hidden="true" className="text-black/20">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. OBSIDIAN ARCHITECTURAL GRID — ENGINEERING PILLARS SWITCHER */}
      <section
        aria-labelledby="pillars-heading"
        className="py-10 sm:py-16 px-4 sm:px-8"
      >
        <div className="max-w-[1240px] mx-auto bg-grid-obsidian rounded-[32px] sm:rounded-[40px] px-6 py-16 sm:px-14 sm:py-22 text-center text-white">
          <SectionKicker
            label={lang === 'ar' ? 'ركائز الهندسة' : 'Engineering Principles'}
            variant="dark"
            centered
          />
          <h2 id="pillars-heading" className="sr-only">
            {lang === 'ar' ? 'ركائز الهندسة' : 'Engineering Principles'}
          </h2>

          <div
            role="tabpanel"
            id={`pillar-panel-${activePillar.id}`}
            aria-labelledby={`pillar-tab-${activePillar.id}`}
            className="max-w-[820px] mx-auto mt-10"
          >
            <blockquote className="relative">
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -top-6 -start-10 text-6xl text-white/15 font-serif select-none"
              >
                “
              </span>
              <p className="font-display text-[24px] sm:text-[36px] lg:text-[42px] font-medium leading-[1.28] text-white">
                {t(activePillar.quote, lang)}
              </p>
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-8 -end-10 text-6xl text-white/15 font-serif select-none"
              >
                ”
              </span>
            </blockquote>

            <p className="mt-8 text-xs font-kicker tracking-[0.14em] text-white/55">
              {t(activePillar.roleLine, lang)}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={
              lang === 'ar' ? 'اختر مجال التركيز' : 'Choose engineering pillar'
            }
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          >
            {ENGINEERING_PILLARS.map((pillar, idx) => {
              const selected = idx === activePillarIndex;
              return (
                <button
                  key={pillar.id}
                  id={`pillar-tab-${pillar.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`pillar-panel-${pillar.id}`}
                  onClick={() => setActivePillarIndex(idx)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                    selected
                      ? 'bg-white text-[#141414] font-semibold shadow-md'
                      : 'bg-white/10 text-white/75 hover:bg-white/18 hover:text-white'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full inline-flex items-center justify-center text-[11px] font-mono-code ${
                      selected
                        ? 'bg-[#141414] text-[#e5ff33]'
                        : 'bg-white/10 text-white/80'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span>{t(pillar.label, lang)}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => onOpenProject(activePillar.linkedProjectSlug)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#e5ff33] hover:text-white transition-colors cursor-pointer"
            >
              <span>{t(activePillar.linkedProjectLabel, lang)}</span>
              <DirectionalArrow lang={lang} className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. AFTER-LAUNCH SECURITY & DIGITAL MAKERS BENTO PAIR */}
      <section
        aria-label={lang === 'ar' ? 'الجودة والأمان بعد الإطلاق' : 'Reliability & Solutions'}
        className="py-14 sm:py-20 px-5 sm:px-8"
      >
        <div className="max-w-[1240px] mx-auto">
          <p className="font-display text-[28px] sm:text-[42px] lg:text-[48px] font-medium leading-[1.2] text-[#1c1c1c] max-w-[960px] mx-auto text-center mb-12 sm:mb-14">
            {lang === 'ar' ? (
              <>
                إطلاق التطبيق ليس سوى البداية. أبني الأنظمة لتبقى{' '}
                <span className="text-[#005840]">سريعة ومحصّنة أمنياً،</span>{' '}
                وقابلة للتوسع مع نمو مشروعك.
              </>
            ) : (
              <>
                Shipping code is just the beginning. I architect products to stay{' '}
                <span className="text-[#005840]">fast, security-hardened,</span>{' '}
                and maintainable as your platform grows.
              </>
            )}
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-7">
            <article className="lg:col-span-7 rounded-[28px] bg-white border border-black/[0.08] overflow-hidden flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="relative h-[260px] overflow-hidden bg-gradient-to-b from-white via-[#fafafa] to-white"
              >
                <div className="h-[130px] overflow-hidden flex justify-center px-6">
                  <div className="w-full max-w-[340px] animate-care-down space-y-2.5 py-2">
                    {[...CARE_QUEUE_INCOMING, ...CARE_QUEUE_INCOMING].map((item, idx) => (
                      <div
                        key={`in-${idx}`}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-black/[0.06] shadow-[0_2px_10px_rgba(0,0,0,0.03)] text-[13px] text-[#787878]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#ededed] text-[#9a9a9a] inline-flex items-center justify-center shrink-0">
                          <Terminal className="w-3 h-3" />
                        </span>
                        <span className="truncate">{t(item, lang)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="h-[130px] overflow-hidden flex justify-center px-6">
                  <div className="w-full max-w-[340px] animate-care-down space-y-2.5 py-2">
                    {[...CARE_QUEUE_READY, ...CARE_QUEUE_READY].map((item, idx) => (
                      <div
                        key={`out-${idx}`}
                        className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white border border-black/[0.07] shadow-[0_4px_14px_rgba(0,0,0,0.04)] text-[13px] font-medium text-[#1c1c1c]"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#d9f930] text-[#054626] inline-flex items-center justify-center shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                        <span className="truncate">{t(item, lang)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[58px] flex items-center justify-center pointer-events-none">
                  <div
                    className="w-full h-full flex items-center justify-center gap-2.5 text-white shadow-[0_8px_28px_rgba(22,101,52,0.22)]"
                    style={{
                      background:
                        'linear-gradient(90deg, #1b691d 0%, #55a616 32%, #2f7d1c 58%, #84cc16 100%)',
                    }}
                  >
                    <BrandMark size={20} className="text-white" />
                    <span className="text-sm font-kicker font-semibold tracking-[0.22em] uppercase">
                      {lang === 'ar' ? 'أمان مستمر' : 'OMAR CARE'}
                    </span>
                  </div>
                </div>

                <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />
              </div>

              <div className="p-7 sm:p-9 pt-5">
                <p className="text-[11px] font-kicker uppercase tracking-[0.14em] text-[#005840]">
                  {lang === 'ar' ? 'الأمان والموثوقية' : 'Security & Care'}
                </p>
                <h3 className="mt-2.5 text-[28px] sm:text-[34px] font-medium leading-[1.1] text-[#1c1c1c]">
                  {lang === 'ar'
                    ? 'برمجيات محصّنة قبل أن تصل للمستخدم.'
                    : 'Built to stay resilient after launch.'}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5e5e5e] max-w-[490px]">
                  {lang === 'ar'
                    ? 'تشفير للتخزين المحلي، مراجعة لواجهات API، وهيكلة نظيفة تسهل الصيانة والتطوير المستقبلي.'
                    : 'Secure local storage, hardened API endpoints, normalized databases, and clean repositories designed for long-term maintainability.'}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#525252]">
                  {(lang === 'ar'
                    ? ['أمن التطبيقات', 'أمن الويب', 'SQL Server', 'ONNX', 'Flutter']
                    : ['App Security', 'Web Security', 'SQL Server', 'ONNX', 'Flutter']
                  ).map((tag, tIdx, arr) => (
                    <React.Fragment key={tag}>
                      <span>{tag}</span>
                      {tIdx < arr.length - 1 && (
                        <span aria-hidden="true" className="text-black/25">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </article>

            <article className="lg:col-span-5 rounded-[28px] bg-white border border-black/[0.08] overflow-hidden flex flex-col justify-between relative">
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[3px]"
                style={{
                  background:
                    'linear-gradient(90deg, #b8f51b 0%, #22c55e 45%, transparent 78%)',
                }}
              />

              <div
                aria-hidden="true"
                className="relative h-[260px] flex flex-col items-center justify-center overflow-hidden px-6"
              >
                <svg
                  viewBox="0 0 360 220"
                  fill="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  <path
                    d="M40 0 C95 85, 138 110, 152 152 L208 152 C222 110, 265 85, 320 0 Z"
                    fill="#f1f2f0"
                  />
                </svg>

                <div className="relative z-10 flex items-center gap-3 mb-4 text-[11px] font-mono-code text-[#3f3f3f]">
                  {['Flutter', 'PyTorch', 'API', 'Sec'].map((chip, idx, arr) => (
                    <React.Fragment key={chip}>
                      <span>{chip}</span>
                      {idx < arr.length - 1 && (
                        <span aria-hidden="true" className="text-black/25">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <div className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-[#c6ff1a] via-[#65c91f] to-[#0a6b31] text-white flex items-center justify-center shadow-[0_12px_30px_rgba(101,201,31,0.38)]">
                  <BrandMark size={24} className="text-white" />
                </div>

                <div className="relative z-10 mt-3.5 animate-leads-float flex flex-col items-center gap-1.5">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-black/10 shadow-sm text-xs font-medium text-[#1c1c1c]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#005840]" />
                    <span>
                      {lang === 'ar' ? 'حلول رقمية متكاملة' : 'Production System'}
                    </span>
                  </span>
                </div>
              </div>

              <div className="p-7 sm:p-9 pt-5">
                <span className="text-[11px] font-kicker uppercase tracking-[0.14em] text-[#5e5e5e] block">
                  {lang === 'ar' ? 'هوية تقنية مخصصة' : 'Technology Identity'}
                </span>
                <h3 className="mt-2.5 text-[28px] sm:text-[32px] font-medium leading-tight text-[#1c1c1c]">
                  {lang === 'ar'
                    ? 'صُنّاع الذكاء الرقمي'
                    : 'Digital Intelligence Makers'}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5e5e5e]">
                  {lang === 'ar'
                    ? 'مظلة تقنية لتقديم خدمات تطوير البرمجيات والتطبيقات الذكية وتجارب المستخدم والحلول الرقمية المخصصة.'
                    : 'A dedicated digital technology identity focused on software development, mobile applications, artificial intelligence, and UI/UX solutions.'}
                </p>
                <button
                  type="button"
                  onClick={() => onOpenProject('digital-makers')}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#005840] hover:text-[#1c1c1c] transition-colors cursor-pointer"
                >
                  <span>
                    {lang === 'ar' ? 'تعرّف على الهوية' : 'View initiative details'}
                  </span>
                  <DirectionalArrow lang={lang} className="w-4 h-4" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 8. FAQ STACKED FOLDER ACCORDION */}
      <section
        aria-labelledby="home-faq-heading"
        className="py-14 sm:py-20 px-5 sm:px-8 border-t border-black/[0.06]"
      >
        <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionKicker label={lang === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'} />
            <h2
              id="home-faq-heading"
              className="mt-3 text-[34px] sm:text-[50px] font-medium leading-[1.08] text-[#1c1c1c]"
            >
              {lang === 'ar' ? 'أسئلة شائعة قبل البدء.' : 'Questions clients ask.'}
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#525252] max-w-[380px]">
              {lang === 'ar'
                ? 'هل لديك استفسار تقني محدد؟ راسلني مباشرة عبر نموذج التواصل أو واتساب.'
                : 'Still have a specific technical question? Send a brief through the contact page or reach out directly.'}
            </p>
          </div>

          <div className="lg:col-span-7">
            <FaqFolderAccordion items={HOME_FAQS} lang={lang} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* 9. BIG CLOSING LOCKUP + OBSIDIAN GRID CTA */}
      <ClosingCta
        lang={lang}
        onNavigate={onNavigate}
        onOpenBooking={onOpenBooking}
      />
    </div>
  );
}
