import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import type { Lang, RouteId } from '../types/portfolio';
import { CONTACT_CONFIG, IDENTITY } from '../data/content';
import { t } from '../utils/portfolio';
import { BrandMark, LimeCtaButton } from './BrandMark';

interface FooterProps {
  lang: Lang;
  onNavigate: (route: RouteId, section?: string) => void;
  onOpenBooking: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

/**
 * Full-bleed high-density pure-white SVG dot-matrix halftone wordmark
 * matching Atlas's signature bottom-anchored footer typographic grid.
 */
function DotMatrixWordmark({ lang }: { lang: Lang }) {
  // High-density 13-row lowercase architectural bitmap for "omar" matching Atlas's dense halftone dots
  const glyphsEn: Record<string, string[]> = {
    o: [
      '0000000000',
      '0000000000',
      '0000000000',
      '0011111100',
      '0111111110',
      '1110000111',
      '1110000111',
      '1110000111',
      '1110000111',
      '1110000111',
      '1110000111',
      '0111111110',
      '0011111100',
    ],
    m: [
      '00000000000000',
      '00000000000000',
      '00000000000000',
      '11101111011110',
      '11111111111111',
      '11100111000111',
      '11100111000111',
      '11100111000111',
      '11100111000111',
      '11100111000111',
      '11100111000111',
      '11100111000111',
      '11100111000111',
    ],
    a: [
      '0000000000',
      '0000000000',
      '0000000000',
      '0011111100',
      '0111111110',
      '0000000111',
      '0011111111',
      '0111111111',
      '1110000111',
      '1110000111',
      '1110000111',
      '0111111111',
      '0011110111',
    ],
    r: [
      '00000000',
      '00000000',
      '00000000',
      '11101111',
      '11111111',
      '11100000',
      '11100000',
      '11100000',
      '11100000',
      '11100000',
      '11100000',
      '11100000',
      '11100000',
    ],
  };

  // High-density 11-row geometric Kufic dot-matrix bitmap for "عمر"
  const kuficAr: string[] = [
    '000000000000000000000000000000000111111100',
    '000000000000000000000000000000001111111110',
    '000000000000000000000000000000011100000000',
    '000000000000000001111111000000011100000000',
    '000000000000000011111111100000011111111100',
    '000111000000000111000001110000001111111110',
    '000111000000000111000001110000000000001110',
    '000111000000000111000001110000000000001110',
    '000111111111111111111111111111111111111110',
    '000111111111111111111111111111111111111100',
    '111111000000000000000000000000000000000000',
  ];

  const dots: Array<{ cx: number; cy: number }> = [];
  const pitch = 14;
  let totalCols = 0;
  let totalRows = 0;

  if (lang === 'ar') {
    totalRows = kuficAr.length;
    totalCols = kuficAr[0].length;
    kuficAr.forEach((row, r) => {
      for (let c = 0; c < row.length; c++) {
        if (row[c] === '1') {
          dots.push({ cx: c * pitch + pitch / 2, cy: r * pitch + pitch / 2 });
        }
      }
    });
  } else {
    const letters = ['o', 'm', 'a', 'r'];
    totalRows = 13;
    let colOffset = 0;
    letters.forEach((char, idx) => {
      const grid = glyphsEn[char];
      grid.forEach((row, r) => {
        for (let c = 0; c < row.length; c++) {
          if (row[c] === '1') {
            dots.push({
              cx: (colOffset + c) * pitch + pitch / 2,
              cy: r * pitch + pitch / 2,
            });
          }
        }
      });
      colOffset += grid[0].length + (idx < letters.length - 1 ? 2 : 0);
    });
    totalCols = colOffset;
  }

  const width = totalCols * pitch;
  const height = totalRows * pitch;

  return (
    <div className="w-full pt-10 sm:pt-14 select-none overflow-hidden" aria-hidden="true">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto max-h-[340px] text-white block"
        preserveAspectRatio="xMidYMax meet"
      >
        {dots.map((d, i) => (
          <circle key={i} cx={d.cx} cy={d.cy} r="4.6" fill="currentColor" />
        ))}
      </svg>
    </div>
  );
}

export function Footer({
  lang,
  onNavigate,
  onOpenBooking,
  onOpenLegal,
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      aria-label={lang === 'ar' ? 'تذييل الصفحة' : 'Footer'}
      className="bg-grid-footer text-[#f9f9f9] pt-24 sm:pt-28 pb-0"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* 4-Column Top Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Col 1: Brand & Copyright */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label={lang === 'ar' ? 'العودة للرئيسية' : 'Return home'}
              className="text-white hover:text-[#e5ff33] inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <BrandMark size={34} />
            </button>
            <div>
              <p className="text-[11px] font-kicker uppercase tracking-[0.12em] text-white/85">
                {t(IDENTITY.shortBrand, lang)} · {t(IDENTITY.title, lang)}
              </p>
              <p className="mt-2.5 text-[11px] font-kicker uppercase tracking-[0.1em] text-white/45 inline-flex items-center gap-1.5">
                <span className="font-mono-code">©2026</span>
                <span>·</span>
                <span>{t(CONTACT_CONFIG.location, lang)}</span>
              </p>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-[11px] font-kicker uppercase tracking-[0.14em] text-white/45 mb-4">
              {lang === 'ar' ? 'التنقل' : 'Portfolio'}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {(
                [
                  { id: 'home', en: 'Home', ar: 'الرئيسية' },
                  { id: 'work', en: 'Work', ar: 'المشاريع' },
                  { id: 'services', en: 'Services', ar: 'الخدمات' },
                  { id: 'about', en: 'About', ar: 'عني' },
                  { id: 'contact', en: 'Contact', ar: 'تواصل' },
                ] as Array<{ id: RouteId; en: string; ar: string }>
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-white/85 hover:text-[#e5ff33] transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? item.ar : item.en}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Connect */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-kicker uppercase tracking-[0.14em] text-white/45 mb-4">
              {lang === 'ar' ? 'الروابط' : 'Connect'}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'GitHub', href: CONTACT_CONFIG.githubHref },
                { label: 'LinkedIn', href: CONTACT_CONFIG.linkedinHref },
                { label: 'X', href: CONTACT_CONFIG.xHref },
                {
                  label: lang === 'ar' ? 'واتساب' : 'WhatsApp',
                  href: CONTACT_CONFIG.whatsappHref,
                },
              ].map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-white/85 hover:text-[#e5ff33] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-55" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & CTA */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] font-kicker uppercase tracking-[0.14em] text-white/45 mb-4">
              {lang === 'ar' ? 'تواصل مباشر' : 'Contact'}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="text-white/90 hover:text-[#e5ff33] transition-colors break-all"
                  dir="ltr"
                >
                  {CONTACT_CONFIG.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_CONFIG.phoneHref}
                  className="text-white/90 hover:text-[#e5ff33] transition-colors font-mono-code"
                  dir="ltr"
                >
                  {CONTACT_CONFIG.phoneDisplay}
                </a>
              </li>
              <li className="pt-3">
                <LimeCtaButton
                  label={lang === 'ar' ? 'احجز جلسة مجانية' : 'Book a free call'}
                  lang={lang}
                  size="sm"
                  onClick={onOpenBooking}
                />
              </li>
            </ul>
          </div>
        </div>

        {/* Sub-bar: Legal + Back to Top */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-[11px] font-kicker uppercase tracking-[0.12em] text-white/55">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {lang === 'ar' ? 'الخصوصية' : 'Privacy'}
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {lang === 'ar' ? 'الشروط' : 'Terms'}
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 hover:text-[#e5ff33] transition-colors cursor-pointer"
          >
            <span>{lang === 'ar' ? 'العودة للأعلى' : 'Back to top'}</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Full-bleed Edge-to-Edge High-Density Pure-White Dot-Matrix Wordmark */}
      <div className="max-w-[1440px] mx-auto px-2 sm:px-4">
        <DotMatrixWordmark lang={lang} />
      </div>
    </footer>
  );
}
