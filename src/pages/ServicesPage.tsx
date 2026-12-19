import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus } from 'lucide-react';
import type { Lang, RouteId } from '../types/portfolio';
import { HOME_FAQS, PROCESS_STEPS, SERVICES } from '../data/content';
import { t } from '../utils/portfolio';
import {
  DirectionalArrow,
  LimeCtaButton,
  SectionKicker,
} from '../components/BrandMark';
import { ProcessSection } from '../components/ProcessSection';
import { FaqFolderAccordion } from '../components/FaqFolderAccordion';
import { ClosingCta } from '../components/ClosingCta';

interface ServicesPageProps {
  lang: Lang;
  initialFocusSlug?: string;
  onNavigate: (route: RouteId, section?: string) => void;
  onOpenBooking: () => void;
}

export function ServicesPage({
  lang,
  initialFocusSlug,
  onNavigate,
  onOpenBooking,
}: ServicesPageProps) {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    initialFocusSlug && SERVICES.some((s) => s.slug === initialFocusSlug)
      ? initialFocusSlug
      : SERVICES[0].slug,
  );

  return (
    <div className="page-enter pt-28 sm:pt-36">
      {/* Services Hero matching Atlas /en/services/ */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pb-16 sm:pb-24">
        <div className="max-w-[760px]">
          <SectionKicker label={lang === 'ar' ? 'الخدمات والخبرات' : 'Services'} />
          <h1
            className={`mt-4 font-display font-medium text-[#1c1c1c] ${
              lang === 'ar'
                ? 'text-[44px] sm:text-[68px] lg:text-[82px] leading-[1.12]'
                : 'text-[46px] sm:text-[74px] lg:text-[90px] leading-[1.0]'
            }`}
          >
            {lang === 'ar'
              ? 'مهندس واحد. منهجية واضحة. من المعمارية إلى الإطلاق.'
              : 'One engineer. One process. From architecture to launch.'}
          </h1>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-relaxed text-[#525252] max-w-[600px]">
            {lang === 'ar'
              ? 'أرافق مشروعك في كل مرحلة—من تصميم المعمارية وتطوير تطبيقات Flutter أو الويب ودمج الذكاء الاصطناعي، وحتى تحصين الأمان والتسليم النهائي.'
              : 'I carry your product through every technical layer—from architecture, Flutter & web engineering, and AI integration to security hardening and handover.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <LimeCtaButton
              label={lang === 'ar' ? 'احجز جلسة مجانية' : 'Book a free call'}
              lang={lang}
              size="lg"
              onClick={onOpenBooking}
            />
            <button
              type="button"
              onClick={() => onNavigate('contact', 'contact-form')}
              className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#1c1c1c] hover:text-[#146338] transition-colors cursor-pointer"
            >
              <span>{lang === 'ar' ? 'أرسل رسالة' : 'Send a message'}</span>
              <DirectionalArrow lang={lang} className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Expandable A-to-Z Engineering Capabilities */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pb-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <SectionKicker
              label={lang === 'ar' ? 'نطاق التنفيذ الكامل' : 'The A–Z Engineering Build'}
            />
            <h2 className="mt-3 text-[34px] sm:text-[48px] font-medium leading-[1.08] text-[#1c1c1c]">
              {lang === 'ar'
                ? 'ثماني قدرات تقنية مترابطة.'
                : 'Eight interconnected disciplines.'}
            </h2>
          </div>
          <p className="lg:col-span-5 text-[15.5px] leading-relaxed text-[#525252]">
            {lang === 'ar'
              ? 'لكل مجال هدف واضح ومخرجات هندسية محددة. افتح أي خدمة للاطلاع على التفاصيل والمخرجات.'
              : 'Each discipline has a focused technical objective and clear deliverables. Expand any item to inspect scope and outputs.'}
          </p>
        </div>

        <div className="border-t border-black/10 divide-y divide-black/10">
          {SERVICES.map((service) => {
            const isOpen = expandedSlug === service.slug;
            return (
              <div key={service.slug} id={service.slug} className="py-6 sm:py-8">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() =>
                    setExpandedSlug(isOpen ? null : service.slug)
                  }
                  className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start lg:items-center text-start cursor-pointer group"
                >
                  <span className="lg:col-span-1 text-xs font-mono-code text-[#666666]">
                    {service.index}
                  </span>

                  <div className="lg:col-span-5">
                    <h3 className="text-[24px] sm:text-[32px] font-medium text-[#1c1c1c] group-hover:text-[#146338] transition-colors">
                      {t(service.title, lang)}
                    </h3>
                    <p className="mt-1 text-sm text-[#666666]">
                      {t(service.subtitle, lang)}
                    </p>
                  </div>

                  <p className="lg:col-span-5 text-[15px] leading-relaxed text-[#4f4f4f]">
                    {t(service.description, lang)}
                  </p>

                  <div className="lg:col-span-1 flex lg:justify-end">
                    <span
                      aria-hidden="true"
                      className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'bg-[#e5ff33] text-[#141414]'
                          : 'border border-black/15 text-[#1c1c1c] group-hover:bg-[#181818] group-hover:text-white'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-6 lg:ms-[8.333%] rounded-3xl bg-white border border-black/[0.08] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    <div className="md:col-span-7 space-y-4">
                      <p className="text-xs font-kicker uppercase tracking-[0.12em] text-[#146338]">
                        {lang === 'ar' ? 'تفاصيل التنفيذ' : 'Scope & Approach'}
                      </p>
                      <p className="text-[15.5px] leading-relaxed text-[#454545]">
                        {t(service.detailedScope, lang)}
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => onNavigate('contact', 'contact-form')}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#146338] hover:text-[#1c1c1c] transition-colors cursor-pointer"
                        >
                          <span>
                            {lang === 'ar'
                              ? 'استفسر حول هذه الخدمة'
                              : 'Inquire about this discipline'}
                          </span>
                          <DirectionalArrow lang={lang} className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-5 rounded-2xl bg-[#f7f8f5] p-5">
                      <p className="text-xs font-kicker uppercase tracking-[0.12em] text-[#5a5a5a] mb-3">
                        {lang === 'ar' ? 'المخرجات الرئيسية' : 'Key Deliverables'}
                      </p>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((del) => (
                          <li
                            key={del.en}
                            className="flex items-start gap-2.5 text-sm text-[#1c1c1c]"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#146338] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{t(del, lang)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Process Section */}
      <ProcessSection
        steps={PROCESS_STEPS}
        lang={lang}
        onExploreServices={() => onNavigate('contact', 'contact-form')}
      />

      {/* Inset Dark Architectural "What's Included" Block matching Atlas /en/services/ */}
      <section className="max-w-[1320px] mx-auto px-3 sm:px-5 py-16 sm:py-24">
        <div className="rounded-[32px] sm:rounded-[40px] bg-[#1c1c1c] text-white px-6 sm:px-12 lg:px-16 py-16 sm:py-24">
          <div className="max-w-[1140px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-16">
              <div className="lg:col-span-7">
                <SectionKicker
                  label={lang === 'ar' ? 'ما يتضمنه كل مشروع' : "What's included"}
                  variant="dark"
                />
                <h2 className="mt-3 font-display text-[34px] sm:text-[48px] font-medium leading-[1.06] text-white">
                  {lang === 'ar'
                    ? 'معايير هندسية ثابتة في كل تسليم.'
                    : 'Built-in engineering standards on every build.'}
                </h2>
              </div>
              <p className="lg:col-span-5 text-[15.5px] leading-relaxed text-white/65">
                {lang === 'ar'
                  ? 'لا توجد بنود مخفية—كل نظام يُسلّم بكود نظيف ومُحصّن أمنياً وجاهز للتوسع والتشغيل الفوري.'
                  : 'No hidden add-ons—every engagement ships with clean source architecture, baseline security hardening, and clear handover docs.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {[
                {
                  num: '01',
                  enTitle: 'Direct engineer access',
                  arTitle: 'تواصل مباشر مع المهندس',
                  enBody:
                    'You work directly with Omar from architecture decisions through deployment—no account-manager telephone.',
                  arBody:
                    'تعمل مباشرة مع عمر من قرارات المعمارية حتى النشر دون وسطاء أو فقدان للسياق التقني.',
                },
                {
                  num: '02',
                  enTitle: 'Security-by-default',
                  arTitle: 'الأمان كمعيار أساسي',
                  enBody:
                    'Role-based access controls, validated inputs, hardened headers, and secure auth baked into the foundation.',
                  arBody:
                    'صلاحيات دقيقة، تحقق صارم من المدخلات، ومصادقة آمنة مدمجة في أساس النظام منذ اليوم الأول.',
                },
                {
                  num: '03',
                  enTitle: 'Bilingual & RTL ready',
                  arTitle: 'دعم أصيل للعربية وRTL',
                  enBody:
                    'First-class Arabic and English layouts with authentic typography, mirrored flows, and crisp responsiveness.',
                  arBody:
                    'واجهات عربية وإنجليزية متقنة بخطوط مخصصة واتجاهات منطقية سليمة واستجابة دقيقة لكل الشاشات.',
                },
                {
                  num: '04',
                  enTitle: 'Full ownership & docs',
                  arTitle: 'ملكية كاملة وتوثيق واضح',
                  enBody:
                    'Clean repositories, environment templates, deployment runbooks, and structured technical handover.',
                  arBody:
                    'مستودعات كود نظيفة، قوالب بيئة التشغيل، وأدلة نشر وتوثيق تقني كامل لملكية مطلقة لمشروعك.',
                },
              ].map((item) => (
                <div
                  key={item.num}
                  className="rounded-[24px] bg-white/[0.04] border border-white/[0.08] p-6 sm:p-7 flex flex-col justify-between min-h-[220px]"
                >
                  <span className="font-mono-code text-[12px] tracking-[0.14em] text-[#e5ff33]">
                    {item.num}
                  </span>
                  <div className="mt-6">
                    <h3 className="font-display text-[20px] font-medium text-white leading-snug">
                      {lang === 'ar' ? item.arTitle : item.enTitle}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-white/62">
                      {lang === 'ar' ? item.arBody : item.enBody}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services FAQ Folder Accordion */}
      <section className="max-w-[1240px] mx-auto px-5 sm:px-8 pt-6 pb-20 sm:pb-28">
        <div className="max-w-[720px] mb-10 sm:mb-14">
          <SectionKicker
            label={lang === 'ar' ? 'الأسئلة الشائعة' : 'Common Questions'}
          />
          <h2 className="mt-3 font-display text-[34px] sm:text-[48px] font-medium leading-[1.08] text-[#1c1c1c]">
            {lang === 'ar'
              ? 'إجابات واضحة حول التنفيذ والتعاون.'
              : 'Clear answers on scope, security, and delivery.'}
          </h2>
        </div>
        <FaqFolderAccordion items={HOME_FAQS} lang={lang} />
      </section>

      <ClosingCta
        lang={lang}
        onNavigate={onNavigate}
        onOpenBooking={onOpenBooking}
      />
    </div>
  );
}
