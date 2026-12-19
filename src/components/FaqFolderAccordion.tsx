import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { FaqItem, Lang } from '../types/portfolio';
import { t } from '../utils/portfolio';
import { BrandMark } from './BrandMark';

interface FaqFolderAccordionProps {
  items: FaqItem[];
  lang: Lang;
  defaultOpenIndex?: number;
}

/**
 * Pixel-faithful recreation of the Atlas stacked dark-backed frosted folder FAQ accordion:
 * - Pale grey outer bezel (#ebebea, rounded-[24px], p-[5px])
 * - Textured charcoal (#222222) folder backplate visible behind the smooth S-curved front pocket notch
 * - Crisp white answer card with #c9f827 acid-lime border rising inside the dark backing when expanded
 * - Sleek front pocket (`faq-pocket-front`) with tabular index (01..05), question, and circular (+ / ×) toggle.
 */
export function FaqFolderAccordion({
  items,
  lang,
  defaultOpenIndex = 0,
}: FaqFolderAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(defaultOpenIndex);

  return (
    <div className="flex flex-col gap-3.5">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `faq-panel-${item.index}-${idx}`;
        const buttonId = `faq-btn-${item.index}-${idx}`;

        return (
          <div
            key={item.index}
            className="rounded-[24px] bg-[#ebebea] p-[5px] transition-all duration-300"
          >
            <div
              className="relative rounded-[20px] bg-[#222222] overflow-hidden pt-2"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 0)',
                backgroundSize: '6px 6px',
              }}
            >
              {/* Rising White Answer Sheet inside Dark Folder */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] px-2.5 ${
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100 pb-2'
                    : 'grid-rows-[0fr] opacity-0 pb-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="rounded-[15px] bg-white border-2 border-[#c9f827] px-5 pt-4 pb-8 text-[#1c1c1c]">
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#1c1c1c] text-[#e5ff33] inline-flex items-center justify-center shrink-0">
                        <BrandMark size={11} className="text-[#e5ff33]" />
                      </span>
                      <span className="text-xs font-semibold text-[#1c1c1c]">
                        {lang === 'ar' ? 'عمر مختار السروري' : 'Omar Al-Sarori'}
                      </span>
                    </div>
                    <p className="text-[14.5px] leading-[1.6] text-[#454545]">
                      {t(item.answer, lang)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Smooth S-Curved Front Frosted Folder Pocket */}
              <div className={`relative z-10 ${isOpen ? '-mt-6' : 'mt-0'}`}>
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="faq-pocket-front w-full flex items-center justify-between gap-4 px-5 sm:px-6 pt-7 pb-4 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005840]"
                  >
                    <span className="flex items-center gap-4 sm:gap-5 min-w-0">
                      <span
                        aria-hidden="true"
                        className="text-[22px] sm:text-[26px] font-medium font-mono-code text-[#1c1c1c] shrink-0 leading-none"
                      >
                        {item.index}
                      </span>
                      <span className="text-[15.5px] sm:text-[17px] font-medium text-[#1c1c1c] leading-snug">
                        {t(item.question, lang)}
                      </span>
                    </span>

                    <span
                      aria-hidden="true"
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#e5ff33] text-[#1c1c1c]'
                          : 'bg-[#1c1c1c] text-white'
                      }`}
                    >
                      {isOpen ? (
                        <X className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>
                </h3>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
