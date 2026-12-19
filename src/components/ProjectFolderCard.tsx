import React, { memo, useEffect, useRef, useState } from 'react';
import type { Lang, ProjectItem } from '../types/portfolio';
import { t } from '../utils/portfolio';
import { DirectionalArrow, SafeImage } from './BrandMark';

interface ProjectFolderCardProps {
  project: ProjectItem;
  lang: Lang;
  onOpenProject: (slug: string) => void;
  staggerIndex?: number;
}

const WIDE_OUTLINE_LTR =
  'M0,44 C0,20 20,0 44,0 L420,0 C450,0 462,12 478,32 C494,53 508,65 538,65 L676,65 C700,65 720,85 720,109 L720,396 C720,420 700,440 676,440 L44,440 C20,440 0,420 0,396 Z';

const WIDE_OUTLINE_RTL =
  'M720,44 C720,20 700,0 676,0 L300,0 C270,0 258,12 242,32 C226,53 212,65 182,65 L44,65 C20,65 0,85 0,109 L0,396 C0,420 20,440 44,440 L676,440 C700,440 720,420 720,396 Z';

const TALL_OUTLINE_LTR =
  'M0,44 C0,20 20,0 44,0 L380,0 C412,0 426,14 444,36 C462,60 478,80 510,80 L796,80 C820,80 840,100 840,124 L840,616 C840,640 820,660 796,660 L44,660 C20,660 0,640 0,616 Z';

const TALL_OUTLINE_RTL =
  'M840,44 C840,20 820,0 796,0 L460,0 C428,0 414,14 396,36 C378,60 362,80 330,80 L44,80 C20,80 0,100 0,124 L0,616 C0,640 20,660 44,660 L796,660 C820,660 840,640 840,616 Z';

/**
 * Exact Atlas Selected Work Frosted Folder Card:
 * - Container-queried `.fc-plate` (5:4 desktop, 5:5.4 compact)
 * - Soft grey `.fc-back` folder backing + dynamic `.fc-shadow`
 * - 3 staggered white-bordered 4:5 `.fc-file` cards animated smoothly ONLY when in viewport
 * - Frosted glass `.fc-panel` clipped with SVG mask + crisp white SVG outline + rotating circular arrow button
 */
export const ProjectFolderCard = memo(function ProjectFolderCard({
  project,
  lang,
  onOpenProject,
  staggerIndex = 0,
}: ProjectFolderCardProps) {
  const isRtl = lang === 'ar';
  const cardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px 0px 120px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const imgMain = project.image;
  const imgLeft = project.secondaryImages[0] ?? project.image;
  const imgRight = project.secondaryImages[1] ?? project.secondaryImages[0] ?? project.image;
  const projectTitle = t(project.title, lang);
  const projectSubtitle = t(project.subtitle, lang);
  const projectSummary = t(project.tagline, lang);
  const idxNum = project.index;

  return (
    <div
      ref={cardRef}
      className="fc-item"
      data-inview={inView ? 'true' : 'false'}
      style={{ '--fc-stagger': `${staggerIndex * 0.5}s` } as React.CSSProperties}
    >
      <button
        type="button"
        onClick={() => onOpenProject(project.slug)}
        aria-label={`${projectTitle} — ${projectSubtitle}`}
        className="fc fc-live rounded-[26px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005840] focus-visible:ring-offset-4"
      >
        <div className="fc-plate">
          {/* Layer 1: Architectural folder backing */}
          <span aria-hidden="true" className="fc-back" />

          {/* Layer 1b: Dynamic ambient shadow beneath glass pocket */}
          <span aria-hidden="true" className="fc-shadow" />

          {/* Layer 2: 3 Continuously Emerging & Trembling Masterpiece Interface Cards */}
          <span aria-hidden="true" className="fc-file fc-file-l">
            <span className="fc-file-chrome" />
            <SafeImage
              src={imgLeft}
              alt=""
              fallbackTitle={projectTitle}
              className="block size-full object-cover"
            />
          </span>

          <span aria-hidden="true" className="fc-file fc-file-c">
            <span className="fc-file-chrome" />
            <SafeImage
              src={imgMain}
              alt={projectTitle}
              fallbackTitle={projectTitle}
              className="block size-full object-cover"
            />
          </span>

          <span aria-hidden="true" className="fc-file fc-file-r">
            <span className="fc-file-chrome" />
            <SafeImage
              src={imgRight}
              alt=""
              fallbackTitle={projectTitle}
              className="block size-full object-cover"
            />
          </span>

          {/* Layer 3: Frosted Glass S-Curve Folder Front Panel */}
          <div className="fc-panel">
            {/* Wide SVG Perimeter Highlight Stroke */}
            <svg
              className="fc-outline fc-outline-wide"
              viewBox="0 0 720 440"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d={isRtl ? WIDE_OUTLINE_RTL : WIDE_OUTLINE_LTR} />
            </svg>

            {/* Tall Compact SVG Perimeter Highlight Stroke */}
            <svg
              className="fc-outline fc-outline-tall"
              viewBox="0 0 840 660"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d={isRtl ? TALL_OUTLINE_RTL : TALL_OUTLINE_LTR} />
            </svg>

            <div className="fc-info">
              <p className="fc-name">{projectTitle}</p>
              <p className="fc-sub">{projectSubtitle}</p>
            </div>

            <p className="fc-badge">
              {idxNum} · {t(project.categoryLabel, lang)}
            </p>

            <span aria-hidden="true" className="fc-btn">
              <DirectionalArrow lang={lang} className="w-[40%] h-[40%]" />
            </span>
          </div>
        </div>
      </button>

      {/* Clean unboxed typographic metadata beneath folder */}
      <p className="mt-3.5 px-1 text-[14.5px] leading-snug text-[#5e5e5e] line-clamp-2">
        {projectSummary}
      </p>
    </div>
  );
});
