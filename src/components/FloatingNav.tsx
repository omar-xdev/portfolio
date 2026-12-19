import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Globe,
  Home,
  Layers,
  LayoutGrid,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react';
import type { Lang, RouteId } from '../types/portfolio';
import { BrandMark, DirectionalArrow } from './BrandMark';

interface FloatingNavProps {
  lang: Lang;
  activeRoute: RouteId;
  onNavigate: (route: RouteId, section?: string) => void;
  onChangeLang: (lang: Lang) => void;
  onOpenBooking: () => void;
}

const NAV_ITEMS: Array<{
  id: RouteId;
  label: { en: string; ar: string };
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'home', label: { en: 'Home', ar: 'الرئيسية' }, icon: Home },
  { id: 'work', label: { en: 'Work', ar: 'المشاريع' }, icon: LayoutGrid },
  { id: 'services', label: { en: 'Services', ar: 'الخدمات' }, icon: Layers },
  { id: 'about', label: { en: 'About', ar: 'عني' }, icon: User },
  { id: 'contact', label: { en: 'Contact', ar: 'تواصل' }, icon: Mail },
];

/**
 * Exact concave gooey bridge joining Atlas's floating #1c1c1c capsules
 * at both desktop (64px) and mobile (56px) heights.
 */
function GooeyBridge({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      width={compact ? '18' : '20'}
      height={compact ? '36' : '42'}
      viewBox="0 0 20 42"
      fill="none"
      aria-hidden="true"
      className="-mx-2 shrink-0 pointer-events-none select-none"
    >
      <path
        d="M0 3C6 3 7.5 13 10 13C12.5 13 14 3 20 3V39C14 39 12.5 29 10 29C7.5 29 6 39 0 39V3Z"
        fill="#1c1c1c"
      />
    </svg>
  );
}

export function FloatingNav({
  lang,
  activeRoute,
  onNavigate,
  onChangeLang,
  onOpenBooking,
}: FloatingNavProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(event.target as Node)
      ) {
        setLangOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setLangOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLinkClick = (route: RouteId) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const ctaLabel = lang === 'ar' ? 'احجز جلسة مجانية' : 'Book a free call';

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-3 pointer-events-none">
      {/* Desktop Signature 4-Capsule Gooey Dock (exact 64px height matching Atlas) */}
      <nav
        aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}
        className="hidden lg:flex items-center justify-center max-w-fit mx-auto pointer-events-auto drop-shadow-[0_14px_34px_rgba(0,0,0,0.16)]"
      >
        {/* Capsule 1: Brand Mark (64x64) */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          aria-label={
            lang === 'ar' ? 'عمر مختار السروري — الرئيسية' : 'Omar Mokhtar Al-Sarori — Home'
          }
          className="w-16 h-16 rounded-full bg-[#1c1c1c] text-white flex items-center justify-center hover:text-[#e5ff33] transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5ff33]"
        >
          <BrandMark size={30} className="transition-transform duration-300 hover:rotate-45" />
        </button>

        <GooeyBridge />

        {/* Capsule 2: Navigation Pages (64px tall outer shell + subtle inner border ring) */}
        <div className="bg-[#1c1c1c] rounded-full p-2 h-16 flex items-center">
          <ul className="flex items-center rounded-full border border-white/10 p-0.5 h-12">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeRoute === item.id;
              const Icon = item.icon;
              return (
                <li key={item.id} className="flex items-center">
                  <button
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex items-center gap-2 px-4 h-11 rounded-full text-[15px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5ff33] ${
                      isActive
                        ? 'bg-white text-[#1c1c1c] shadow-sm font-medium'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {isActive && <Icon className="w-4 h-4 shrink-0" />}
                    <span>{item.label[lang]}</span>
                  </button>
                  {idx < NAV_ITEMS.length - 1 &&
                    !isActive &&
                    activeRoute !== NAV_ITEMS[idx + 1].id && (
                      <span
                        aria-hidden="true"
                        className="w-px h-4 bg-white/12 mx-0.5 shrink-0"
                      />
                    )}
                </li>
              );
            })}
          </ul>
        </div>

        <GooeyBridge />

        {/* Capsule 3: Language Switcher (LTR / RTL, 64px tall) */}
        <div ref={langMenuRef} className="relative">
          <div className="bg-[#1c1c1c] rounded-full p-1.5 h-16 flex items-center">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="menu"
              aria-label={
                lang === 'ar'
                  ? 'تغيير اللغة: العربية'
                  : 'Change language: English'
              }
              className="inline-flex items-center gap-1.5 px-4 h-[52px] rounded-full border border-white/10 text-white/85 hover:text-white text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5ff33]"
            >
              <Globe className="w-4 h-4 text-white/75 shrink-0" aria-hidden="true" />
              <span>{lang === 'ar' ? 'عربي' : 'EN'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-white/60 transition-transform duration-200 ${
                  langOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          {langOpen && (
            <div
              role="menu"
              className="absolute top-[72px] inset-inline-start-0 min-w-[158px] rounded-2xl bg-[#1c1c1c] border border-white/12 p-1.5 shadow-2xl"
            >
              <button
                type="button"
                role="menuitemradio"
                aria-checked={lang === 'en'}
                onClick={() => {
                  onChangeLang('en');
                  setLangOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#1c1c1c] font-semibold'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>English</span>
                <span className="text-[11px] opacity-65 font-mono-code">LTR</span>
              </button>
              <button
                type="button"
                role="menuitemradio"
                aria-checked={lang === 'ar'}
                onClick={() => {
                  onChangeLang('ar');
                  setLangOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] mt-1 transition-colors cursor-pointer ${
                  lang === 'ar'
                    ? 'bg-white text-[#1c1c1c] font-semibold'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>العربية</span>
                <span className="text-[11px] opacity-65 font-mono-code">RTL</span>
              </button>
            </div>
          )}
        </div>

        <GooeyBridge />

        {/* Capsule 4: Primary Action CTA (64px tall) */}
        <div className="flex items-center bg-[#1c1c1c] rounded-full p-2 h-16">
          <button
            type="button"
            onClick={onOpenBooking}
            className="group inline-flex items-center gap-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5ff33] rounded-full"
          >
            <span className="inline-flex items-center justify-center px-5 h-12 rounded-full bg-[#e5ff33] text-[#1c1c1c] text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors group-hover:bg-[#dcf724]">
              {ctaLabel}
            </span>
            <span
              className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#e5ff33] text-[#1c1c1c] shrink-0 transition-transform duration-200 group-hover:bg-[#dcf724] ${
                lang === 'ar'
                  ? 'group-hover:-translate-x-0.5'
                  : 'group-hover:translate-x-0.5'
              }`}
            >
              <DirectionalArrow lang={lang} className="w-4 h-4" />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Signature 3-Capsule Centered Gooey Dock (exact Atlas mobile header!) */}
      <div className="lg:hidden pointer-events-auto flex flex-col items-center">
        <div className="flex items-center justify-center drop-shadow-[0_12px_28px_rgba(0,0,0,0.18)]">
          {/* Mobile Capsule 1: Brand Mark Circle */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            aria-label={lang === 'ar' ? 'الرئيسية' : 'Home'}
            className="w-14 h-14 rounded-full bg-[#1c1c1c] text-white flex items-center justify-center cursor-pointer shrink-0"
          >
            <BrandMark size={26} />
          </button>

          <GooeyBridge compact />

          {/* Mobile Capsule 2: Menu Toggle Pill */}
          <div className="bg-[#1c1c1c] rounded-full p-1.5 h-14 flex items-center">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
              className="inline-flex items-center gap-2.5 px-5 h-11 rounded-full border border-white/12 text-white text-[14px] font-medium whitespace-nowrap cursor-pointer"
            >
              <span>{lang === 'ar' ? 'القائمة' : 'Menu'}</span>
              {mobileOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>

          <GooeyBridge compact />

          {/* Mobile Capsule 3: Lime Circular CTA */}
          <div className="w-14 h-14 rounded-full bg-[#1c1c1c] p-1.5 flex items-center justify-center shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              aria-label={ctaLabel}
              className="w-11 h-11 rounded-full bg-[#e5ff33] text-[#1c1c1c] flex items-center justify-center cursor-pointer"
            >
              <DirectionalArrow lang={lang} className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile RTL-Aware Dropdown Drawer (includes instant EN / AR switch) */}
        {mobileOpen && (
          <div className="mt-3 w-full max-w-[360px] rounded-[28px] bg-[#1c1c1c] text-white p-4 shadow-2xl border border-white/10">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.id;
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#1c1c1c] font-semibold'
                          : 'text-white/80 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon className="w-4 h-4" />
                        <span>{item.label[lang]}</span>
                      </span>
                      <DirectionalArrow lang={lang} className="w-4 h-4 opacity-60" />
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Language Switcher Row */}
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onChangeLang('en');
                  setMobileOpen(false);
                }}
                className={`flex-1 py-2.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-[#1c1c1c] font-semibold'
                    : 'bg-white/8 text-white/75'
                }`}
              >
                English (LTR)
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeLang('ar');
                  setMobileOpen(false);
                }}
                className={`flex-1 py-2.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  lang === 'ar'
                    ? 'bg-white text-[#1c1c1c] font-semibold'
                    : 'bg-white/8 text-white/75'
                }`}
              >
                العربية (RTL)
              </button>
            </div>

            <div className="mt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#e5ff33] text-[#1c1c1c] text-sm font-semibold cursor-pointer"
              >
                <span>{ctaLabel}</span>
                <DirectionalArrow lang={lang} className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
