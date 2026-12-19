import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Lang } from '../types/portfolio';

interface BrandMarkProps {
  className?: string;
  size?: number;
}

/**
 * Geometric 4-petal rotational monogram matching the reference studio emblem aesthetic,
 * tailored as a clean personal engineering mark for Omar Mokhtar Al-Sarori.
 */
export function BrandMark({ className = 'text-white', size = 24 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 4.5C19.6 4.5 22.2 7.1 22.2 10.4C22.2 12.1 21.4 13.4 20.1 14.3L16 11.4V4.5Z"
        fill="currentColor"
      />
      <path
        d="M27.5 16C27.5 19.6 24.9 22.2 21.6 22.2C19.9 22.2 18.6 21.4 17.7 20.1L20.6 16H27.5Z"
        fill="currentColor"
      />
      <path
        d="M16 27.5C12.4 27.5 9.8 24.9 9.8 21.6C9.8 19.9 10.6 18.6 11.9 17.7L16 20.6V27.5Z"
        fill="currentColor"
      />
      <path
        d="M4.5 16C4.5 12.4 7.1 9.8 10.4 9.8C12.1 9.8 13.4 10.6 14.3 11.9L11.4 16H4.5Z"
        fill="currentColor"
      />
      <circle cx="16" cy="16" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function DirectionalArrow({
  lang,
  className = 'w-4 h-4',
}: {
  lang: Lang;
  className?: string;
}) {
  return lang === 'ar' ? (
    <ArrowLeft className={className} aria-hidden="true" />
  ) : (
    <ArrowRight className={className} aria-hidden="true" />
  );
}

interface SectionKickerProps {
  label: string;
  variant?: 'light' | 'dark' | 'forest';
  centered?: boolean;
}

export function SectionKicker({
  label,
  variant = 'light',
  centered = false,
}: SectionKickerProps) {
  const colorClass =
    variant === 'light'
      ? 'text-[#146338]'
      : variant === 'forest'
        ? 'text-[#e5ff33]'
        : 'text-[#e5ff33]';

  return (
    <div
      className={`inline-flex items-center gap-2 text-xs font-medium font-kicker ${colorClass} ${
        centered ? 'justify-center' : ''
      }`}
    >
      <BrandMark size={15} className={colorClass} />
      <span className="uppercase tracking-[0.12em]">{label}</span>
    </div>
  );
}

interface LimeCtaButtonProps {
  label: string;
  lang: Lang;
  onClick?: () => void;
  href?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Signature Atlas dual-capsule acid-lime CTA:
 * [ Bright lime pill label ] + [ Connected circular arrow button ]
 */
export function LimeCtaButton({
  label,
  lang,
  onClick,
  href,
  size = 'md',
  className = '',
}: LimeCtaButtonProps) {
  const pillPadding =
    size === 'sm'
      ? 'px-4 py-2 text-[13px]'
      : size === 'lg'
        ? 'px-7 py-3.5 text-[15px]'
        : 'px-6 py-3 text-[14px]';

  const circleSize =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-12 h-12' : 'w-11 h-11';

  const content = (
    <>
      <span
        className={`inline-flex items-center justify-center rounded-full bg-[#e5ff33] text-[#141414] font-semibold whitespace-nowrap shrink-0 transition-all duration-200 group-hover:bg-[#dcf724] ${pillPadding} ${
          size !== 'sm' ? 'lime-glow group-hover:shadow-[0_10px_30px_rgba(229,255,51,0.48)]' : ''
        }`}
      >
        {label}
      </span>
      <span
        className={`inline-flex items-center justify-center rounded-full bg-[#e5ff33] text-[#141414] shrink-0 transition-transform duration-200 group-hover:bg-[#dcf724] ${
          lang === 'ar'
            ? 'group-hover:-translate-x-0.5'
            : 'group-hover:translate-x-0.5'
        } ${circleSize} ${size !== 'sm' ? 'lime-glow' : ''}`}
      >
        <DirectionalArrow lang={lang} className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
      </span>
    </>
  );

  const sharedClasses = `group inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146338] focus-visible:ring-offset-2 rounded-full cursor-pointer ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={sharedClasses}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={sharedClasses}>
      {content}
    </button>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#16271d] via-[#121614] to-[#1f2920] text-[#e5ff33] p-6 text-center ${className}`}
      >
        <BrandMark size={32} className="text-[#e5ff33] mb-3 opacity-85" />
        <span className="text-sm font-medium text-white/90">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
