import React from 'react';
import {
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  MapPin,
  Shield,
  Smartphone,
} from 'lucide-react';
import type { Lang, RouteId } from '../types/portfolio';
import {
  CONTACT_CONFIG,
  EDUCATION_JOURNEY,
  EXPERTISE_AREAS,
  IDENTITY,
  IMAGES,
  TECH_ECOSYSTEM,
} from '../data/content';
import { t } from '../utils/portfolio';
import {
  DirectionalArrow,
  LimeCtaButton,
  SafeImage,
  SectionKicker,
} from '../components/BrandMark';
import { ClosingCta } from '../components/ClosingCta';

interface AboutPageProps {
  lang: Lang;
  onNavigate: (route: RouteId, section?: string) => void;
  onOpenProject: (slug: string) => void;
  onOpenBooking: () => void;
}

export function AboutPage({
  lang,
  onNavigate,
  onOpenProject,
  onOpenBooking,
}: AboutPageProps) {
  const domainCards = [
    { key: 'mobile' as const, icon: Smartphone, data: EXPERTISE_AREAS.mobile },
    { key: 'ai' as const, icon: Cpu, data: EXPERTISE_AREAS.ai },
    { key: 'security' as const, icon: Shield, data: EXPERTISE_AREAS.security },
    { key: 'web' as const, icon: Code2, data: EXPERTISE_AREAS.web },
  ];

  return (
    <div className="page-enter pt-28 sm:pt-36">
      {/* Split Hero mirroring Atlas /en/about/ */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionKicker
              label={lang === 'ar' ? 'عن عمر السروري' : 'About Omar Al-Sarori'}
            />

            <h1
              className={`font-display font-medium text-[#1c1c1c] ${
                lang === 'ar'
                  ? 'text-[44px] sm:text-[66px] lg:text-[80px] leading-[1.12]'
                  : 'text-[46px] sm:text-[72px] lg:text-[90px] leading-[1.0]'
              }`}
            >
              <span className="block">
                {lang === 'ar' ? 'مرحباً، أنا' : "Hello, I'm"}
              </span>
              <span className="block text-[#005840] mt-1">
                {t(IDENTITY.fullName, lang)}
                <span className="text-[#1c1c1c]">.</span>
              </span>
            </h1>

            <p className="text-[17px] sm:text-[18px] leading-relaxed text-[#5e5e5e] max-w-[590px]">
              {lang === 'ar'
                ? 'مهندس برمجيات وأمن سيبراني أعمل على تطوير تطبيقات الهاتف متعددة المنصات بـ Flutter، وأنظمة الذكاء الاصطناعي والرؤية الحاسوبية بـ Python وPyTorch، ومنصات الويب والأنظمة الخلفية، مع تركيز عميق على أمن التطبيقات والهندسة العكسية والتحقيق الرقمي.'
                : 'Software & Cybersecurity Engineer specializing in cross-platform Flutter apps, artificial intelligence and computer vision with Python and PyTorch, web and backend engineering, and application security, Android reverse engineering, and digital forensics.'}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <LimeCtaButton
                label={lang === 'ar' ? 'احجز جلسة مجانية' : 'Book a free call'}
                lang={lang}
                size="lg"
                onClick={onOpenBooking}
              />

              <button
                type="button"
                onClick={() => onNavigate('contact', 'contact-form')}
                className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#1c1c1c] hover:text-[#005840] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'أرسل رسالة' : 'Send a message'}</span>
                <DirectionalArrow lang={lang} className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-4 space-y-3.5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-black/10 px-3.5 py-1.5 text-xs font-medium text-[#005840]">
                <span className="relative flex h-2 w-2">
                  <span
                    aria-hidden="true"
                    className="animate-fd-ping absolute inline-flex h-full w-full rounded-full bg-[#16a34a]"
                  />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16a34a]" />
                </span>
                <span>{t(IDENTITY.availability, lang)}</span>
              </div>
              <p className="text-[11px] font-kicker uppercase tracking-[0.14em] text-[#737373]">
                {t(IDENTITY.title, lang)} · {t(CONTACT_CONFIG.location, lang)}
              </p>
            </div>
          </div>

          {/* Portrait Card with Dark Scrim Caption matching Atlas About Hero */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[32px] overflow-hidden bg-[#0c1c12] aspect-[3/4] max-w-[440px] mx-auto shadow-[0_26px_64px_rgba(0,0,0,0.16)]">
              <SafeImage
                src={IMAGES.portrait}
                alt={t(IDENTITY.fullName, lang)}
                fallbackTitle={t(IDENTITY.fullName, lang)}
                loading="eager"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#141414]/88 backdrop-blur-md px-5 py-4 text-white border border-white/10">
                <p className="text-sm font-semibold">
                  {t(IDENTITY.fullName, lang)}
                </p>
                <p className="text-xs text-white/70 mt-0.5">
                  {t(IDENTITY.title, lang)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inset Dark Engineering Values Block matching Atlas /en/about/ #values */}
      <section className="px-4 sm:px-6 py-4">
        <div className="bg-[#1c1c1c] text-[#f9f9f9] rounded-[32px] sm:rounded-[40px] py-20 sm:py-28 px-6 sm:px-12 max-w-[1392px] mx-auto">
          <div className="max-w-[1160px] mx-auto">
            <SectionKicker
              label={lang === 'ar' ? 'المبادئ الهندسية' : 'Values'}
              variant="dark"
            />
            <h2 className="mt-3 text-[34px] sm:text-[50px] font-medium leading-[1.06] text-white max-w-[640px]">
              {lang === 'ar'
                ? 'ما ألتزم به في كل نظام أبنيه.'
                : 'What I care about in every build.'}
            </h2>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/10 pt-10">
              {[
                {
                  idx: '01',
                  title: { en: 'Clarity first', ar: 'الوضوح أولاً' },
                  desc: {
                    en: 'Every architecture decision, API contract, and data model is structured clearly before implementation.',
                    ar: 'كل قرار معماري وعقد API وهيكل بيانات يُصمّم بوضوح قبل بدء كتابة الشيفرة.',
                  },
                },
                {
                  idx: '02',
                  title: { en: 'Security by design', ar: 'الأمان بالتصميم' },
                  desc: {
                    en: 'Authentication, local storage, and endpoints are hardened proactively rather than patched later.',
                    ar: 'تحصين المصادقة والتخزين المحلي وواجهات API منذ اليوم الأول وليس كإضافة متأخرة.',
                  },
                },
                {
                  idx: '03',
                  title: { en: 'Applied intelligence', ar: 'ذكاء اصطناعي عملي' },
                  desc: {
                    en: 'PyTorch, MediaPipe, and ONNX models engineered to solve real accessibility and product challenges.',
                    ar: 'توظيف نماذج PyTorch وMediaPipe وONNX لحل تحديات حقيقية وقابلة للاستخدام اليومي.',
                  },
                },
                {
                  idx: '04',
                  title: { en: 'Direct ownership', ar: 'مسؤولية هندسية مباشرة' },
                  desc: {
                    en: 'You collaborate directly with the engineer building your mobile app, backend, and security layer.',
                    ar: 'تتعاون مباشرة مع المهندس الذي يبني التطبيق والخلفية وطبقة الحماية حتى التسليم.',
                  },
                },
              ].map((val) => (
                <div key={val.idx} className="space-y-3">
                  <span className="text-xs font-mono-code text-[#e5ff33]">
                    {val.idx}
                  </span>
                  <h3 className="text-xl font-medium text-white">
                    {t(val.title, lang)}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/65">
                    {t(val.desc, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Academic & Education Journey: High School -> Al-Hikma University, Sana'a */}
      <section className="py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
            <div className="lg:col-span-7">
              <SectionKicker
                label={lang === 'ar' ? 'التعليم والمسار الأكاديمي' : 'Education & Academic Path'}
              />
              <h2 className="mt-3 font-display text-[34px] sm:text-[48px] font-medium leading-[1.08] text-[#1c1c1c]">
                {lang === 'ar'
                  ? 'من المرحلة الثانوية إلى جامعة الحكمة في صنعاء.'
                  : "From High School to Al-Hikma University, Sana'a."}
              </h2>
            </div>
            <p className="lg:col-span-5 text-[15.5px] leading-relaxed text-[#5e5e5e]">
              {lang === 'ar'
                ? 'رحلة أكاديمية متدرجة جمعت بين التأسيس العلمي المتين في المرحلة الثانوية، والدراسة الجامعية في جامعة الحكمة بصنعاء مع التطبيق الهندسي المستمر.'
                : "A grounded academic progression moving from secondary scientific foundations into university studies at Al-Hikma University in Sana'a, paired with continuous practical engineering."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {EDUCATION_JOURNEY.map((edu, idx) => (
              <article
                key={edu.index}
                className={`rounded-[28px] p-7 sm:p-9 border flex flex-col justify-between transition-colors ${
                  idx === 1
                    ? 'bg-[#1c1c1c] text-white border-white/10'
                    : 'bg-white text-[#1c1c1c] border-black/[0.08]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`inline-flex items-center gap-2 font-mono-code text-xs tracking-[0.14em] uppercase ${
                        idx === 1 ? 'text-[#e5ff33]' : 'text-[#005840]'
                      }`}
                    >
                      <span>{edu.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(edu.stage, lang)}</span>
                    </span>
                    <span
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                        idx === 1
                          ? 'bg-[#e5ff33] text-[#1c1c1c]'
                          : 'bg-[#f3f3f3] text-[#005840]'
                      }`}
                    >
                      <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3
                    className={`mt-6 font-display text-[26px] sm:text-[30px] font-medium leading-tight ${
                      idx === 1 ? 'text-white' : 'text-[#1c1c1c]'
                    }`}
                  >
                    {t(edu.institution, lang)}
                  </h3>

                  <div
                    className={`mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm ${
                      idx === 1 ? 'text-white/70' : 'text-[#5e5e5e]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t(edu.location, lang)}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        idx === 1
                          ? 'text-[#e5ff33]/90 font-medium'
                          : 'text-[#005840] font-medium'
                      }
                    >
                      {t(edu.focus, lang)}
                    </span>
                  </div>

                  <p
                    className={`mt-5 text-[15.5px] leading-relaxed ${
                      idx === 1 ? 'text-white/75' : 'text-[#525252]'
                    }`}
                  >
                    {t(edu.description, lang)}
                  </p>
                </div>

                <ul
                  className={`mt-6 pt-5 border-t space-y-2.5 ${
                    idx === 1 ? 'border-white/10' : 'border-black/[0.08]'
                  }`}
                >
                  {edu.highlights.map((hl) => (
                    <li
                      key={hl.en}
                      className={`flex items-start gap-2.5 text-sm ${
                        idx === 1 ? 'text-white/85' : 'text-[#3b3b3b]'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          idx === 1 ? 'text-[#e5ff33]' : 'text-[#005840]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{t(hl, lang)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core Specializations 4-Domain Grid */}
      <section className="py-20 sm:py-24 bg-white border-y border-black/[0.07] px-5 sm:px-8">
        <div className="max-w-[1240px] mx-auto">
          <div className="max-w-[620px] mb-12">
            <SectionKicker
              label={lang === 'ar' ? 'مجالات التخصص' : 'Core Specializations'}
            />
            <h2 className="mt-3 text-[34px] sm:text-[48px] font-medium leading-[1.08] text-[#1c1c1c]">
              {lang === 'ar'
                ? 'تقاطع هندسة البرمجيات والذكاء الاصطناعي والأمن السيبراني.'
                : 'Where software engineering, AI, and cybersecurity meet.'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {domainCards.map((domain) => {
              const Icon = domain.icon;
              return (
                <div
                  key={domain.key}
                  className="rounded-[28px] bg-[#f9f9f9] border border-black/[0.07] p-7 sm:p-8"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#181818] text-[#e5ff33] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-2xl font-medium text-[#1c1c1c]">
                    {t(domain.data.title, lang)}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {domain.data.items.map((item) => (
                      <li
                        key={item.en}
                        className="flex items-start gap-2.5 text-[15px] text-[#4a4a4a]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#146338] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{t(item, lang)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete Verified Technology Ecosystem */}
      <section className="py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-[1240px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <SectionKicker
                label={lang === 'ar' ? 'المنظومة التقنية' : 'Tech Ecosystem'}
              />
              <h2 className="mt-3 text-[34px] sm:text-[46px] font-medium leading-[1.08] text-[#1c1c1c]">
                {lang === 'ar'
                  ? 'الأدوات والتقنيات التي أعمل بها.'
                  : 'Verified languages, frameworks & runtimes.'}
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#525252]">
                {lang === 'ar'
                  ? 'من تطبيقات Flutter ونماذج PyTorch وMediaPipe وONNX وحتى أنظمة ASP.NET Core وPHP وقواعد بيانات SQL Server.'
                  : 'Spanning cross-platform mobile, computer vision & deep learning inference, full-stack web backends, and version-controlled engineering.'}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {TECH_ECOSYSTEM.map((tech, idx) => (
                <div
                  key={tech.name}
                  className="rounded-2xl bg-white border border-black/[0.08] px-4 py-4 flex items-center justify-between gap-2 hover:border-[#146338]/40 transition-colors"
                >
                  <span dir="ltr" className="text-sm font-medium text-[#1c1c1c]">
                    {tech.name}
                  </span>
                  <span className="text-[11px] font-mono-code text-[#888888]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Digital Intelligence Makers Banner */}
          <div className="mt-16 rounded-[32px] bg-[#054626] bg-grid-forest text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-[640px]">
              <SectionKicker
                label={lang === 'ar' ? 'المبادرة التقنية' : 'Technology Identity'}
                variant="forest"
              />
              <h3 className="mt-3 text-[28px] sm:text-[38px] font-medium text-white leading-tight">
                {lang === 'ar'
                  ? 'صُنّاع الذكاء الرقمي — Digital Intelligence Makers'
                  : 'Digital Intelligence Makers — صُنّاع الذكاء الرقمي'}
              </h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-white/80">
                {lang === 'ar'
                  ? 'هوية تقنية مكرّسة لتطوير البرمجيات، وتطبيقات الهواتف الذكية، وحلول الذكاء الاصطناعي، وتصميم وتنفيذ واجهات المستخدم.'
                  : 'A dedicated technology identity uniting software development, mobile applications, artificial intelligence, UI/UX execution, and modern digital solutions.'}
              </p>
            </div>

            <LimeCtaButton
              label={lang === 'ar' ? 'استعرض تفاصيل المبادرة' : 'Explore initiative'}
              lang={lang}
              onClick={() => onOpenProject('digital-makers')}
            />
          </div>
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
