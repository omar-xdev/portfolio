import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, X } from 'lucide-react';
import type { Lang } from '../types/portfolio';
import { CONTACT_CONFIG } from '../data/content';
import { BrandMark, DirectionalArrow } from './BrandMark';

interface BookingModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onJumpToForm: (prefillTopic?: string) => void;
}

const SLOTS = ['10:00', '13:30', '16:00', '19:30'];

const DAYS = [
  { id: 'sun', en: 'Sun', ar: 'الأحد' },
  { id: 'mon', en: 'Mon', ar: 'الإثنين' },
  { id: 'tue', en: 'Tue', ar: 'الثلاثاء' },
  { id: 'wed', en: 'Wed', ar: 'الأربعاء' },
  { id: 'thu', en: 'Thu', ar: 'الخميس' },
];

export function BookingModal({
  open,
  lang,
  onClose,
  onJumpToForm,
}: BookingModalProps) {
  const [selectedDay, setSelectedDay] = useState('mon');
  const [selectedTime, setSelectedTime] = useState('16:00');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setError(
        lang === 'ar'
          ? 'يرجى إدخال الاسم وبريد إلكتروني صحيح لتأكيد الموعد.'
          : 'Please enter your name and a valid email to confirm.',
      );
      return;
    }
    setError('');
    setConfirmed(true);
  };

  const resetAndClose = () => {
    setConfirmed(false);
    setError('');
    onClose();
  };

  const dayLabel = DAYS.find((d) => d.id === selectedDay)?.[lang] ?? selectedDay;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="w-full max-w-[520px] rounded-[28px] bg-[#141414] text-white border border-white/12 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-[#e5ff33] text-[#141414] inline-flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="booking-modal-title" className="text-xl font-semibold text-white">
                {lang === 'ar' ? 'احجز جلسة استشارية مجانية' : 'Book a free discovery call'}
              </h2>
              <p className="text-xs text-white/60 mt-0.5">
                {lang === 'ar'
                  ? '30 دقيقة لمناقشة الفكرة والمعمارية التقنية'
                  : '30-minute technical discussion · Remote (UTC+3)'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close dialog'}
            className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {confirmed ? (
          <div className="mt-7 rounded-2xl bg-white/[0.06] border border-[#e5ff33]/35 p-6 text-center">
            <CheckCircle2 className="w-11 h-11 text-[#e5ff33] mx-auto" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-semibold text-white">
              {lang === 'ar' ? 'تم استلام طلب الموعد' : 'Session slot reserved'}
            </h3>
            <p className="mt-2 text-sm text-white/75 leading-relaxed">
              {lang === 'ar'
                ? `شكراً ${guestName}. تم تسجيل طلبك ليوم ${dayLabel} الساعة ${selectedTime}، وسأرسل تفاصيل الاجتماع إلى ${guestEmail}.`
                : `Thank you, ${guestName}. Your ${dayLabel} at ${selectedTime} request has been recorded—follow-up details will be sent to ${guestEmail}.`}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-5 py-2.5 rounded-full bg-[#e5ff33] text-[#141414] text-sm font-semibold cursor-pointer"
              >
                {lang === 'ar' ? 'حسناً' : 'Done'}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="mt-6 space-y-5" noValidate>
            <div>
              <p className="text-xs font-medium text-white/65 mb-2.5">
                {lang === 'ar' ? 'اختر اليوم المناسب' : 'Preferred day'}
              </p>
              <div className="grid grid-cols-5 gap-2">
                {DAYS.map((day) => (
                  <button
                    key={day.id}
                    type="button"
                    onClick={() => setSelectedDay(day.id)}
                    className={`py-2.5 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      selectedDay === day.id
                        ? 'bg-[#e5ff33] text-[#141414] font-semibold'
                        : 'bg-white/8 text-white/80 hover:bg-white/15'
                    }`}
                  >
                    {day[lang]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-white/65 mb-2.5 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'ar' ? 'اختر التوقيت' : 'Preferred time slot'}</span>
              </p>
              <div className="grid grid-cols-4 gap-2">
                {SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedTime(slot)}
                    className={`py-2 rounded-xl text-xs font-mono-code transition-colors cursor-pointer ${
                      selectedTime === slot
                        ? 'bg-white text-[#141414] font-semibold'
                        : 'bg-white/8 text-white/80 hover:bg-white/15'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-xs text-white/70 mb-1.5"
                >
                  {lang === 'ar' ? 'الاسم *' : 'Name *'}
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={lang === 'ar' ? 'اسمك الكامل' : 'Your full name'}
                  className="w-full rounded-xl bg-white/8 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#e5ff33]"
                />
              </div>
              <div>
                <label
                  htmlFor="booking-email"
                  className="block text-xs text-white/70 mb-1.5"
                >
                  {lang === 'ar' ? 'البريد الإلكتروني *' : 'Email *'}
                </label>
                <input
                  id="booking-email"
                  type="email"
                  dir="ltr"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-xl bg-white/8 border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#e5ff33]"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs text-[#ff8b8b]">
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  resetAndClose();
                  onJumpToForm();
                }}
                className="text-xs text-white/70 hover:text-white underline underline-offset-4 cursor-pointer"
              >
                {lang === 'ar'
                  ? 'أو اكتب تفاصيل مشروعك مباشرة'
                  : 'Or send a written brief instead'}
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#e5ff33] text-[#141414] text-sm font-semibold hover:bg-[#dcf724] transition-colors cursor-pointer"
              >
                <span>{lang === 'ar' ? 'تأكيد الموعد' : 'Confirm slot'}</span>
                <DirectionalArrow lang={lang} className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  lang: Lang;
  onClose: () => void;
}

export function LegalModal({ type, lang, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;

  const isPrivacy = type === 'privacy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[540px] rounded-[28px] bg-white text-[#1c1c1c] p-6 sm:p-8 shadow-2xl border border-black/10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#181818] text-[#e5ff33] inline-flex items-center justify-center">
              <BrandMark size={18} className="text-[#e5ff33]" />
            </span>
            <h2 id="legal-modal-title" className="text-xl font-semibold">
              {isPrivacy
                ? lang === 'ar'
                  ? 'سياسة الخصوصية'
                  : 'Privacy Policy'
                : lang === 'ar'
                  ? 'شروط الاستخدام'
                  : 'Terms of Use'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close dialog'}
            className="w-9 h-9 rounded-full bg-[#f2f2f2] hover:bg-[#e5e5e5] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-[#4f4f4f]">
          {isPrivacy ? (
            lang === 'ar' ? (
              <>
                <p>
                  يُستخدم البريد الإلكتروني وبيانات المشروع التي تدخلها عبر نموذج التواصل حصراً للرد على استفسارك ومناقشة مشروعك مع المهندس عمر مختار السروري.
                </p>
                <p>
                  لا تتم مشاركة معلوماتك مع أي طرف ثالث ولا تُستخدم لأغراض تسويقية غير مرغوب فيها. يمكنك طلب حذف مراسلاتك في أي وقت عبر البريد الإلكتروني{' '}
                  <span dir="ltr" className="font-mono-code text-[#181818]">
                    {CONTACT_CONFIG.email}
                  </span>
                  .
                </p>
              </>
            ) : (
              <>
                <p>
                  Any contact details and project information submitted through this portfolio are used solely by Omar Mokhtar Al-Sarori to respond to your inquiry and evaluate technical scope.
                </p>
                <p>
                  Your details are never sold or shared with third parties. You may request removal of your inquiry details at any time by writing to{' '}
                  <span className="font-mono-code text-[#181818]">
                    {CONTACT_CONFIG.email}
                  </span>
                  .
                </p>
              </>
            )
          ) : lang === 'ar' ? (
            <>
              <p>
                يعرض هذا الموقع الأعمال الشخصية والمهارات التقنية للمهندس عمر مختار السروري. جميع الأوصاف التقنية ودراسات الحالة مخصصة لأغراض العرض المهني.
              </p>
              <p>
                تخضع مشاريع التطوير أو الاستشارات الأمنية لاتفاقية نطاق واضحة يتم الاتفاق عليها خطياً قبل بدء التنفيذ.
              </p>
            </>
          ) : (
            <>
              <p>
                This website presents the personal portfolio, technical capabilities, and selected engineering projects of Omar Mokhtar Al-Sarori.
              </p>
              <p>
                Any software development or cybersecurity engagement is governed by a mutually agreed scope and written project specification prior to work beginning.
              </p>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-full bg-[#181818] text-white text-sm font-medium hover:bg-[#146338] transition-colors cursor-pointer"
          >
            {lang === 'ar' ? 'فهمت' : 'Got it'}
          </button>
        </div>
      </div>
    </div>
  );
}
