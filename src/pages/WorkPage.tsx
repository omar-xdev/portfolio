import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import type { Lang, ProjectCategory, RouteId } from '../types/portfolio';
import { PROJECTS } from '../data/content';
import { filterProjectsByCategory, t } from '../utils/portfolio';
import {
  DirectionalArrow,
  LimeCtaButton,
  SafeImage,
  SectionKicker,
} from '../components/BrandMark';
import { ProjectFolderCard } from '../components/ProjectFolderCard';
import { ClosingCta } from '../components/ClosingCta';

interface WorkPageProps {
  lang: Lang;
  selectedSlug?: string;
  onSelectProject: (slug?: string) => void;
  onNavigate: (route: RouteId, section?: string) => void;
  onOpenBooking: () => void;
}

const CATEGORIES: Array<{ id: ProjectCategory; en: string; ar: string }> = [
  { id: 'all', en: 'All', ar: 'الكل' },
  { id: 'ai', en: 'AI & Vision', ar: 'الذكاء والرؤية' },
  { id: 'mobile', en: 'Mobile App', ar: 'تطبيقات الجوال' },
  { id: 'fullstack', en: 'Full-Stack', ar: 'أنظمة متكاملة' },
  { id: 'identity', en: 'Brand & Solutions', ar: 'هوية وحلول' },
];

export function WorkPage({
  lang,
  selectedSlug,
  onSelectProject,
  onNavigate,
  onOpenBooking,
}: WorkPageProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const isRtl = lang === 'ar';

  const activeProject = selectedSlug
    ? PROJECTS.find((p) => p.slug === selectedSlug)
    : undefined;

  // FULL CASE STUDY DETAIL VIEW
  if (activeProject) {
    const currentIndex = PROJECTS.findIndex((p) => p.slug === activeProject.slug);
    const prevProject =
      PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
    const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

    return (
      <div className="page-enter pt-28 sm:pt-36">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          {/* Breadcrumb Back Action */}
          <button
            type="button"
            onClick={() => onSelectProject(undefined)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#525252] hover:text-[#146338] transition-colors cursor-pointer mb-8"
          >
            {isRtl ? (
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            )}
            <span>
              {lang === 'ar' ? 'العودة إلى جميع المشاريع' : 'Back to all projects'}
            </span>
          </button>

          {/* Header Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-12 border-b border-black/10">
            <div className="lg:col-span-8">
              <SectionKicker
                label={`${activeProject.index} · ${t(activeProject.categoryLabel, lang)}`}
              />
              <h1 className="mt-4 font-display text-[38px] sm:text-[60px] font-medium leading-[1.06] text-[#1c1c1c]">
                {t(activeProject.title, lang)}
              </h1>
              <p className="mt-4 text-[17px] sm:text-[19px] leading-relaxed text-[#525252] max-w-[680px]">
                {t(activeProject.overview, lang)}
              </p>
            </div>

            <div className="lg:col-span-4 space-y-4 rounded-3xl bg-white border border-black/[0.08] p-6">
              <div>
                <p className="text-xs font-kicker uppercase tracking-[0.12em] text-[#737373]">
                  {lang === 'ar' ? 'الدور الهندسي' : 'Engineering Role'}
                </p>
                <p className="mt-1 text-sm font-medium text-[#1c1c1c]">
                  {t(activeProject.role, lang)}
                </p>
              </div>
              <div className="pt-3 border-t border-black/[0.08]">
                <p className="text-xs font-kicker uppercase tracking-[0.12em] text-[#737373]">
                  {lang === 'ar' ? 'التصنيف' : 'Focus Area'}
                </p>
                <p className="mt-1 text-sm font-medium text-[#146338]">
                  {t(activeProject.statusLabel, lang)}
                </p>
              </div>
            </div>
          </div>

          {/* Primary Showcase Presentation Frame */}
          <div className="mt-12">
            <div className="rounded-[32px] overflow-hidden bg-[#ececec] border border-black/[0.06] aspect-[16/10] sm:aspect-[16/9]">
              <SafeImage
                src={activeProject.image}
                alt={t(activeProject.title, lang)}
                fallbackTitle={t(activeProject.title, lang)}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="mt-3 text-xs text-[#666666] text-end">
              {lang === 'ar'
                ? 'عرض تقديمي بصري مخصص لهوية المشروع — قابل للاستبدال بلقطات الإنتاج النهائية.'
                : 'Editorial visual showcase presentation — structured for future production screenshots.'}
            </p>
          </div>

          {/* Technical Breakdown Grid */}
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Challenge & Architecture */}
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="text-2xl sm:text-3xl font-medium text-[#1c1c1c]">
                  {lang === 'ar' ? 'التحدي الهندسي' : 'Technical Context'}
                </h2>
                <p className="mt-3 text-[16px] leading-relaxed text-[#525252]">
                  {t(activeProject.challenge, lang)}
                </p>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-medium text-[#1c1c1c]">
                  {lang === 'ar' ? 'المعمارية والتنفيذ' : 'Architecture & Implementation'}
                </h2>
                <p className="mt-3 text-[16px] leading-relaxed text-[#525252]">
                  {t(activeProject.architectureSummary, lang)}
                </p>
              </div>

              {/* Architectural Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {activeProject.highlights.map((hl) => (
                  <div
                    key={hl.title.en}
                    className="rounded-3xl bg-white border border-black/[0.08] p-6"
                  >
                    <Layers className="w-5 h-5 text-[#146338] mb-3" aria-hidden="true" />
                    <h3 className="text-lg font-semibold text-[#1c1c1c]">
                      {t(hl.title, lang)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#525252]">
                      {t(hl.description, lang)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Features & Verified Stack Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-[28px] bg-[#141414] text-white p-7 sm:p-8">
                <h2 className="text-xl font-medium text-white">
                  {lang === 'ar' ? 'المزايا والقدرات الأساسية' : 'Core Capabilities'}
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {activeProject.features.map((feat) => (
                    <li
                      key={feat.en}
                      className="flex items-start gap-3 text-sm leading-relaxed text-white/80"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#e5ff33] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{t(feat, lang)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[28px] bg-white border border-black/[0.08] p-7 sm:p-8">
                <h2 className="text-lg font-semibold text-[#1c1c1c]">
                  {lang === 'ar' ? 'التقنيات المستخدمة' : 'Verified Tech Stack'}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      dir="ltr"
                      className="px-3.5 py-1.5 rounded-xl bg-[#f3f4f1] text-xs font-medium text-[#1c1c1c] font-mono-code"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 pt-6 border-t border-black/10">
                  <p className="text-sm text-[#525252] mb-4">
                    {lang === 'ar'
                      ? 'تخطط لبناء مشروع مشابه أو نظام مخصص؟'
                      : 'Planning a similar platform or custom engineering build?'}
                  </p>
                  <LimeCtaButton
                    label={lang === 'ar' ? 'ناقش مشروعك' : 'Discuss your project'}
                    lang={lang}
                    size="sm"
                    onClick={() => onNavigate('contact', 'contact-form')}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Prev / Next Project Navigation */}
          <div className="mt-16 pt-10 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject.slug)}
              className="group rounded-3xl bg-white border border-black/[0.08] p-6 text-start hover:border-[#146338]/40 transition-colors cursor-pointer"
            >
              <span className="text-xs font-kicker text-[#737373] uppercase">
                {lang === 'ar' ? 'المشروع السابق' : 'Previous project'}
              </span>
              <p className="mt-1.5 text-xl font-medium text-[#1c1c1c] group-hover:text-[#146338] transition-colors">
                {t(prevProject.title, lang)}
              </p>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject.slug)}
              className="group rounded-3xl bg-white border border-black/[0.08] p-6 text-end hover:border-[#146338]/40 transition-colors cursor-pointer"
            >
              <span className="text-xs font-kicker text-[#737373] uppercase">
                {lang === 'ar' ? 'المشروع التالي' : 'Next project'}
              </span>
              <p className="mt-1.5 text-xl font-medium text-[#1c1c1c] group-hover:text-[#146338] transition-colors">
                {t(nextProject.title, lang)}
              </p>
            </button>
          </div>
        </div>

        <ClosingCta
          lang={lang}
          onNavigate={onNavigate}
          onOpenBooking={onOpenBooking}
        />
      </div>
    );
  }

  // WORK ARCHIVE VIEW
  const visibleProjects = filterProjectsByCategory(PROJECTS, category);

  return (
    <div className="page-enter pt-28 sm:pt-36">
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pb-12">
        <div className="max-w-[740px]">
          <SectionKicker label={lang === 'ar' ? 'المشاريع' : 'Work'} />
          <h1
            className={`mt-4 font-display font-medium text-[#1c1c1c] ${
              lang === 'ar'
                ? 'text-[44px] sm:text-[68px] lg:text-[82px] leading-[1.12]'
                : 'text-[46px] sm:text-[74px] lg:text-[90px] leading-[1.0]'
            }`}
          >
            {lang === 'ar'
              ? 'مشاريع حقيقية وأنظمة رقمية متكاملة.'
              : 'Real products & engineering systems.'}
          </h1>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-relaxed text-[#525252] max-w-[600px]">
            {lang === 'ar'
              ? 'مجموعة مختارة من تطبيقات Flutter، ومنصات الذكاء الاصطناعي والرؤية الحاسوبية، والأنظمة المتكاملة. اضغط على أي مجلد لاستعراض دراسة الحالة الكاملة.'
              : 'Selected Flutter applications, AI & computer vision platforms, and digital systems. Click any folder card to inspect its architecture and verified stack.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <LimeCtaButton
              label={lang === 'ar' ? 'احجز جلسة مجانية' : 'Book a free call'}
              lang={lang}
              onClick={onOpenBooking}
            />
            <button
              type="button"
              onClick={() => onNavigate('contact', 'contact-form')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1c1c1c] hover:text-[#146338] transition-colors cursor-pointer"
            >
              <span>{lang === 'ar' ? 'أرسل رسالة' : 'Send a message'}</span>
              <DirectionalArrow lang={lang} className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="mt-14 pt-8 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label={lang === 'ar' ? 'تصفية المشاريع' : 'Filter projects'}
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#eceee9]"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#181818] text-white shadow-sm'
                      : 'text-[#525252] hover:text-[#181818]'
                  }`}
                >
                  {lang === 'ar' ? cat.ar : cat.en}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#666666] inline-flex items-center gap-1.5">
            <span className="font-mono-code">{visibleProjects.length}</span>
            <span>
              {lang === 'ar'
                ? visibleProjects.length === 1
                  ? 'مشروع'
                  : 'مشاريع'
                : visibleProjects.length === 1
                  ? 'project'
                  : 'projects'}
            </span>
          </p>
        </div>

        {/* 2-Column Frosted Folder Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {visibleProjects.map((project) => (
            <ProjectFolderCard
              key={project.slug}
              project={project}
              lang={lang}
              onOpenProject={(slug) => onSelectProject(slug)}
            />
          ))}
        </div>
      </section>

      <ClosingCta
        lang={lang}
        onNavigate={onNavigate}
        onOpenBooking={onOpenBooking}
      />
    </div>
  );
}
