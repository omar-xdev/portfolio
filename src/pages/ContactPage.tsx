import React, { useRef, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
} from 'lucide-react';
import type {
  ContactFormData,
  ContactFormErrors,
  Lang,
  RouteId,
} from '../types/portfolio';
import { CONTACT_CONFIG, CONTACT_FAQS, IDENTITY } from '../data/content';
import {
  hasValidationErrors,
  MIN_MESSAGE_LENGTH,
  t,
  validateContactForm,
} from '../utils/portfolio';
import {
  DirectionalArrow,
  LimeCtaButton,
  SectionKicker,
} from '../components/BrandMark';
import { FaqFolderAccordion } from '../components/FaqFolderAccordion';
import { ClosingCta } from '../components/ClosingCta';

interface ContactPageProps {
  lang: Lang;
  onNavigate: (route: RouteId, section?: string) => void;
  onOpenBooking: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  organization: '',
  projectType: '',
  message: '',
  preferredContact: 'email',
  consent: false,
};

const PROJECT_TYPES = [
  { value: 'mobile-app', en: 'Mobile App (Flutter)', ar: 'تطبيق جوال (Flutter)' },
  {
    value: 'ai-vision',
    en: 'AI & Computer Vision System',
    ar: 'نظام ذكاء اصطناعي ورؤية حاسوبية',
  },
  {
    value: 'web-backend',
    en: 'Web Platform / Backend API',
    ar: 'منصة ويب / واجهات API خلفية',
  },
  {
    value: 'security-forensics',
    en: 'Application Security / Forensics',
    ar: 'أمن التطبيقات / التحقيق الرقمي',
  },
  {
    value: 'ui-ux-digital',
    en: 'UI/UX & Digital Solution',
    ar: 'تصميم وتنفيذ UI/UX وحلول رقمية',
  },
  { value: 'other', en: 'Other', ar: 'أخرى' },
];

/**
 * Pixel-faithful recreation of https://atlasuiuxdesign.com/en/contact/
 * transformed into Omar Mokhtar Al-Sarori's bilingual EN (LTR) / AR (RTL) contact experience.
 */
export function ContactPage({
  lang,
  onNavigate,
  onOpenBooking,
  onOpenLegal,
}: ContactPageProps) {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormData | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const formSectionRef = useRef<HTMLElement>(null);

  const scrollToForm = () => {
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 450);
  };

  const updateField = <K extends keyof ContactFormData>(
    key: K,
    value: ContactFormData[K],
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData, lang);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedData({ ...formData });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const messageLen = formData.message.trim().length;

  return (
    <div className="page-enter pt-28 sm:pt-36">
      {/* 1. CONTACT HERO */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-10 sm:pb-12">
        <div className="max-w-[820px]">
          <SectionKicker label={lang === 'ar' ? 'تواصل' : 'Contact'} />
          <h1
            className={`mt-4 font-display font-medium text-[#1c1c1c] ${
              lang === 'ar'
                ? 'text-[46px] sm:text-[68px] lg:text-[82px] leading-[1.12]'
                : 'text-[48px] sm:text-[74px] lg:text-[90px] leading-[1.0]'
            }`}
          >
            {lang === 'ar' ? (
              <>
                لديك فكرة؟
                <br />
                دعنا نبنِها.
              </>
            ) : (
              <>
                Have an idea?
                <br />
                Let&apos;s build it.
              </>
            )}
          </h1>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-relaxed text-[#5e5e5e] max-w-[540px]">
            {lang === 'ar'
              ? 'احجز جلسة تعارف تقنية مجانية، أو تواصل عبر واتساب، أو أرسل تفاصيل مشروعك مباشرة دون أي التزام.'
              : 'Book a free call, send a WhatsApp message, or share your project brief below. Direct response and zero obligation.'}
          </p>
        </div>
      </section>

      {/* 2. THREE CONTACT OPTIONS CARDS (#contact-options) — Exact Compact Atlas Proportions */}
      <section
        id="contact-options"
        aria-label={lang === 'ar' ? 'خيارات التواصل' : 'Choose how to reach out'}
        className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-12 sm:pb-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Dark #1c1c1c Recommended Card */}
          <div className="rounded-[24px] bg-[#1c1c1c] text-white p-7 flex flex-col justify-between min-h-[268px] shadow-[0_14px_34px_rgba(0,0,0,0.1)]">
            <div>
              <div className="flex items-start justify-between gap-4">
                <span className="w-11 h-11 rounded-full bg-[#e5ff33] text-[#1c1c1c] inline-flex items-center justify-center shrink-0">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="px-3 py-1 rounded-full bg-[#e5ff33] text-[#1c1c1c] text-[11px] font-kicker font-semibold uppercase tracking-[0.08em]">
                  {lang === 'ar' ? 'مُوصى به' : 'Recommended'}
                </span>
              </div>

              <h2 className="mt-5 text-[22px] font-medium text-white">
                {lang === 'ar' ? 'احجز جلسة مجانية' : 'Book a free call'}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-white/70">
                {lang === 'ar'
                  ? 'اختر الموعد المناسب لك: 30 دقيقة لمناقشة فكرة المشروع والمعمارية المقترحة عن بُعد.'
                  : 'Pick a time that suits you: 30 minutes to discuss architecture, scope, and technical direction.'}
              </p>
            </div>

            <div className="mt-6">
              <LimeCtaButton
                label={lang === 'ar' ? 'اختر موعداً' : 'Pick a time'}
                lang={lang}
                size="sm"
                onClick={onOpenBooking}
              />
            </div>
          </div>

          {/* Card 2: WhatsApp Direct Messaging */}
          <div className="rounded-[24px] bg-white border border-black/[0.08] p-7 flex flex-col justify-between min-h-[268px]">
            <div>
              <span className="w-11 h-11 rounded-full bg-[#eff5f1] text-[#005840] inline-flex items-center justify-center">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
              </span>

              <h2 className="mt-5 text-[22px] font-medium text-[#1c1c1c]">
                {lang === 'ar' ? 'واتساب' : 'WhatsApp'}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#5e5e5e]">
                {lang === 'ar'
                  ? 'الطريقة الأسرع للمحادثة المباشرة حول استفساراتك السريعة أو تفاصيل مشروعك.'
                  : 'The quickest way to start a direct conversation about your app, AI module, or security review.'}
              </p>
            </div>

            <div className="mt-6">
              <a
                href={CONTACT_CONFIG.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-black/14 bg-white text-sm font-medium text-[#1c1c1c] hover:border-[#005840] hover:text-[#005840] transition-colors"
              >
                <span>
                  {lang === 'ar' ? 'تحدث عبر واتساب' : 'Chat on WhatsApp'}
                </span>
                <DirectionalArrow lang={lang} className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Card 3: Send a Message */}
          <div className="rounded-[24px] bg-white border border-black/[0.08] p-7 flex flex-col justify-between min-h-[268px]">
            <div>
              <span className="w-11 h-11 rounded-full bg-[#eff5f1] text-[#005840] inline-flex items-center justify-center">
                <Pencil className="w-5 h-5" aria-hidden="true" />
              </span>

              <h2 className="mt-5 text-[22px] font-medium text-[#1c1c1c]">
                {lang === 'ar' ? 'أرسل رسالة' : 'Send a message'}
              </h2>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#5e5e5e]">
                {lang === 'ar'
                  ? 'اشرح تفاصيل مشروعك في بضعة أسطر عبر النموذج أدناه وسأعود إليك برد واضح.'
                  : 'Tell me about your project in a few lines using the brief form below for a structured response.'}
              </p>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={scrollToForm}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-black/14 bg-white text-sm font-medium text-[#1c1c1c] hover:border-[#005840] hover:text-[#005840] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'اكتب لي' : 'Write to me'}</span>
                <DirectionalArrow lang={lang} className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TWO-COLUMN PROJECT INQUIRY FORM + DARK CONTACT DETAILS SIDEBAR */}
      <section
        ref={formSectionRef}
        id="contact-form"
        aria-labelledby="contact-form-heading"
        className="max-w-[1240px] mx-auto px-5 sm:px-8 pb-20 sm:pb-28 scroll-mt-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left 8 Cols: Crisp White Inquiry Form Card */}
          <div className="lg:col-span-8 rounded-[30px] bg-white border border-black/[0.08] p-6 sm:p-10">
            <h2
              id="contact-form-heading"
              className="text-[28px] sm:text-[34px] font-medium text-[#1c1c1c]"
            >
              {lang === 'ar' ? 'أخبرني عن مشروعك' : 'Tell me about your project'}
            </h2>
            <p className="mt-1.5 text-sm text-[#666666]">
              {lang === 'ar'
                ? 'الحقول المعلّمة بـ * مطلوبة.'
                : 'Fields marked * are required.'}
            </p>

            {submittedData ? (
              <div
                role="status"
                className="mt-8 rounded-3xl bg-[#f4f8f4] border border-[#146338]/25 p-7 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="w-11 h-11 rounded-full bg-[#146338] text-[#e5ff33] inline-flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold text-[#1c1c1c]">
                      {lang === 'ar'
                        ? 'تم استلام تفاصيل مشروعك بنجاح'
                        : 'Your project inquiry has been recorded'}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4f4f4f]">
                      {lang === 'ar'
                        ? `شكراً ${submittedData.name}. سأراجع تفاصيل «${submittedData.organization}» وأتواصل معك عبر ${
                            submittedData.preferredContact === 'whatsapp'
                              ? 'واتساب'
                              : 'البريد الإلكتروني'
                          }.`
                        : `Thank you, ${submittedData.name}. I will review your brief for "${submittedData.organization}" and reply via ${
                            submittedData.preferredContact === 'whatsapp'
                              ? 'WhatsApp'
                              : 'Email'
                          }.`}
                    </p>

                    <div className="mt-5 rounded-2xl bg-white border border-black/[0.07] p-4 text-xs text-[#525252] space-y-1.5">
                      <p>
                        <strong className="text-[#1c1c1c]">
                          {lang === 'ar' ? 'البريد:' : 'Email:'}
                        </strong>{' '}
                        <span dir="ltr">{submittedData.email}</span>
                      </p>
                      <p>
                        <strong className="text-[#1c1c1c]">
                          {lang === 'ar' ? 'نوع المشروع:' : 'Project type:'}
                        </strong>{' '}
                        {PROJECT_TYPES.find((p) => p.value === submittedData.projectType)?.[
                          lang
                        ] ?? submittedData.projectType}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedData(null);
                          setFormData(INITIAL_FORM);
                        }}
                        className="px-5 py-2.5 rounded-full bg-[#181818] text-white text-sm font-medium hover:bg-[#146338] transition-colors cursor-pointer"
                      >
                        {lang === 'ar' ? 'إرسال استفسار آخر' : 'Send another inquiry'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#1c1c1c] mb-2"
                    >
                      {lang === 'ar' ? 'الاسم *' : 'Name *'}
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full h-12 rounded-2xl bg-white border px-4 text-[15px] text-[#1c1c1c] focus:outline-none transition-colors ${
                        errors.name
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-black/14 focus:border-[#146338]'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="mt-1.5 text-xs text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#1c1c1c] mb-2"
                    >
                      {lang === 'ar' ? 'البريد الإلكتروني *' : 'Email *'}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      dir="ltr"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full h-12 rounded-2xl bg-white border px-4 text-[15px] text-[#1c1c1c] focus:outline-none transition-colors ${
                        errors.email
                          ? 'border-red-500 focus:border-red-600'
                          : 'border-black/14 focus:border-[#146338]'
                      }`}
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Company / Project Name */}
                <div>
                  <label
                    htmlFor="contact-organization"
                    className="block text-sm font-medium text-[#1c1c1c] mb-2"
                  >
                    {lang === 'ar'
                      ? 'اسم الجهة أو المشروع *'
                      : 'Company / project name *'}
                  </label>
                  <input
                    id="contact-organization"
                    name="organization"
                    type="text"
                    value={formData.organization}
                    onChange={(e) => updateField('organization', e.target.value)}
                    aria-invalid={Boolean(errors.organization)}
                    className={`w-full h-12 rounded-2xl bg-white border px-4 text-[15px] text-[#1c1c1c] focus:outline-none transition-colors ${
                      errors.organization
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-black/14 focus:border-[#146338]'
                    }`}
                  />
                  {errors.organization && (
                    <p role="alert" className="mt-1.5 text-xs text-red-600">
                      {errors.organization}
                    </p>
                  )}
                </div>

                {/* Row 3: Project Type */}
                <div>
                  <label
                    htmlFor="contact-project-type"
                    className="block text-sm font-medium text-[#1c1c1c] mb-2"
                  >
                    {lang === 'ar' ? 'نوع المشروع *' : 'Project type *'}
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={(e) => updateField('projectType', e.target.value)}
                    aria-invalid={Boolean(errors.projectType)}
                    className={`w-full h-12 rounded-2xl bg-white border px-4 text-[15px] text-[#1c1c1c] focus:outline-none transition-colors ${
                      errors.projectType
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-black/14 focus:border-[#146338]'
                    }`}
                  >
                    <option value="" disabled>
                      {lang === 'ar' ? 'اختر نوع المشروع…' : 'Choose…'}
                    </option>
                    {PROJECT_TYPES.map((pt) => (
                      <option key={pt.value} value={pt.value}>
                        {pt[lang]}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <p role="alert" className="mt-1.5 text-xs text-red-600">
                      {errors.projectType}
                    </p>
                  )}
                </div>

                {/* Row 4: Message + Live Character Counter */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#1c1c1c] mb-2"
                  >
                    {lang === 'ar' ? 'تفاصيل المشروع *' : 'Message *'}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'اكتب فكرة المشروع والمنصات المستهدفة...'
                        : 'Tell me about your idea'
                    }
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-2xl bg-white border p-4 text-[15px] text-[#1c1c1c] placeholder:text-[#9a9a9a] focus:outline-none transition-colors resize-y ${
                      errors.message
                        ? 'border-red-500 focus:border-red-600'
                        : 'border-black/14 focus:border-[#146338]'
                    }`}
                  />
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#666666]">
                    <span>
                      {lang === 'ar'
                        ? 'صف باختصار ما ترغب في بنائه والموعد المستهدف إن وجد.'
                        : "Tell me a bit about your project: what you want to build and your target timeline."}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 ${
                        messageLen >= MIN_MESSAGE_LENGTH
                          ? 'text-[#146338] font-medium'
                          : 'text-[#737373]'
                      }`}
                    >
                      <span dir="ltr" className="font-mono-code">
                        {messageLen} / {MIN_MESSAGE_LENGTH}
                      </span>
                      <span>{lang === 'ar' ? 'حرف كحد أدنى' : 'min'}</span>
                    </span>
                  </div>
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Row 5: Preferred Contact Radio Pills */}
                <fieldset>
                  <legend className="text-sm font-medium text-[#1c1c1c] mb-2.5">
                    {lang === 'ar' ? 'وسيلة التواصل المفضلة' : 'Preferred contact'}
                  </legend>
                  <div className="flex flex-wrap items-center gap-3">
                    {(
                      [
                        { value: 'email', en: 'Email', ar: 'البريد الإلكتروني' },
                        { value: 'whatsapp', en: 'WhatsApp', ar: 'واتساب' },
                      ] as const
                    ).map((opt) => {
                      const checked = formData.preferredContact === opt.value;
                      return (
                        <label
                          key={opt.value}
                          className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border text-sm font-medium cursor-pointer transition-colors ${
                            checked
                              ? 'border-[#181818] text-[#181818] bg-[#f9faf8]'
                              : 'border-black/14 text-[#525252] hover:border-black/30'
                          }`}
                        >
                          <input
                            type="radio"
                            name="preferredContact"
                            value={opt.value}
                            checked={checked}
                            onChange={() => updateField('preferredContact', opt.value)}
                            className="accent-[#146338] w-4 h-4"
                          />
                          <span>{opt[lang]}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Row 6: Privacy Consent Checkbox */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer text-sm text-[#454545]">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(e) => updateField('consent', e.target.checked)}
                      className="mt-1 w-4 h-4 accent-[#146338] rounded shrink-0"
                    />
                    <span>
                      {lang === 'ar' ? (
                        <>
                          أوافق على استخدام{' '}
                          {t(IDENTITY.shortBrand, lang)} لبياناتي للرد على رسالتي وفق{' '}
                          <button
                            type="button"
                            onClick={() => onOpenLegal('privacy')}
                            className="text-[#146338] underline underline-offset-4 hover:text-[#1c1c1c] cursor-pointer"
                          >
                            سياسة الخصوصية
                          </button>
                          . *
                        </>
                      ) : (
                        <>
                          I agree that {t(IDENTITY.shortBrand, lang)} uses my details to
                          reply to me, as described in the{' '}
                          <button
                            type="button"
                            onClick={() => onOpenLegal('privacy')}
                            className="text-[#146338] underline underline-offset-4 hover:text-[#1c1c1c] cursor-pointer"
                          >
                            privacy policy
                          </button>
                          . *
                        </>
                      )}
                    </span>
                  </label>
                  {errors.consent && (
                    <p role="alert" className="mt-1.5 text-xs text-red-600">
                      {errors.consent}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#e5ff33] hover:bg-[#dcf724] text-[#141414] text-[15px] font-semibold lime-glow transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146338] focus-visible:ring-offset-2"
                  >
                    <span>
                      {lang === 'ar' ? 'أرسل تفاصيل المشروع' : 'Send my project'}
                    </span>
                    <DirectionalArrow lang={lang} className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right 4 Cols: Dark #1c1c1c Contact Details Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-[24px] bg-[#1c1c1c] text-white p-7 shadow-[0_14px_34px_rgba(0,0,0,0.1)]">
            <h2 className="text-2xl font-medium text-white">
              {lang === 'ar' ? 'بيانات التواصل' : 'Contact details'}
            </h2>
            <p className="mt-2 text-sm text-white/65 leading-relaxed">
              {lang === 'ar'
                ? 'تفضّل التواصل المباشر؟ إليك القنوات المتاحة.'
                : "Prefer to reach out directly? Here's everything."}
            </p>

            <ul className="mt-6 pt-6 border-t border-white/10 space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#e5ff33] shrink-0" aria-hidden="true" />
                <a
                  href={CONTACT_CONFIG.phoneHref}
                  dir="ltr"
                  className="text-white/90 hover:text-[#e5ff33] underline underline-offset-4 decoration-white/30 transition-colors font-mono-code"
                >
                  {CONTACT_CONFIG.phoneDisplay}
                </a>
              </li>

              <li className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-[#e5ff33] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    dir="ltr"
                    className="text-white/90 hover:text-[#e5ff33] underline underline-offset-4 decoration-white/30 transition-colors truncate"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                </span>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    lang === 'ar' ? 'نسخ البريد الإلكتروني' : 'Copy email address'
                  }
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-[#e5ff33] inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="w-3.5 h-3.5 text-[#e5ff33]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </li>

              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#e5ff33] shrink-0" aria-hidden="true" />
                <span className="text-white/80">{t(CONTACT_CONFIG.location, lang)}</span>
              </li>
            </ul>

            <p className="mt-6 pt-5 border-t border-white/10 text-xs text-white/45 leading-relaxed">
              {lang === 'ar'
                ? 'بيانات التواصل قابلة للتخصيص السريع من ملف الإعدادات المركزي قبل النشر النهائي.'
                : 'Contact placeholders are centralized in the configuration module for instant deployment customization.'}
            </p>
          </aside>
        </div>
      </section>

      {/* 4. BEFORE YOU WRITE — STACKED FOLDER FAQ */}
      <section
        aria-labelledby="contact-faq-heading"
        className="max-w-[1240px] mx-auto px-5 sm:px-8 pb-16 sm:pb-24"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionKicker label={lang === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'} />
            <h2
              id="contact-faq-heading"
              className="mt-3 text-[36px] sm:text-[52px] font-medium leading-[1.06] text-[#1c1c1c]"
            >
              {lang === 'ar' ? 'قبل أن تكتب.' : 'Before you write.'}
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#525252] max-w-[360px]">
              {lang === 'ar'
                ? 'إجابات سريعة حول الجلسة الأولى، وسير العمل، والتعاون عن بُعد.'
                : 'Quick answers about the initial discussion, response process, and remote collaboration.'}
            </p>
          </div>

          <div className="lg:col-span-7">
            <FaqFolderAccordion items={CONTACT_FAQS} lang={lang} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* 5. CLOSING BRAND LOCKUP + OBSIDIAN CTA */}
      <ClosingCta
        lang={lang}
        onNavigate={onNavigate}
        onOpenBooking={onOpenBooking}
      />
    </div>
  );
}
