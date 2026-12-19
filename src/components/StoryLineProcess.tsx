import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Lang, ProcessStep } from '../types/portfolio';
import { IDENTITY } from '../data/content';
import { t } from '../utils/portfolio';
import { BrandMark, DirectionalArrow, SectionKicker } from './BrandMark';

/* ============================================================================
   PROCESS SVG PATH & 6 STEP COORDINATES (1440 x 1560)
   Shifted cleanly rightward on entry & curves with clear medallion separation
   ============================================================================ */
const PROC_VB_W = 1440;
const PROC_VB_H = 1560;

// LTR desktop winding path with clear margins on both edges and wide icon clearance
const PROC_PATH_LTR =
  'M820 0 C840 170 1050 150 1050 330 C1050 470 460 450 460 610 C460 720 600 770 690 742 C800 708 810 600 736 596 C660 592 650 700 730 760 C820 828 1020 760 1020 880 C1020 1020 460 980 460 1120 C460 1260 1030 1180 1030 1330 C1030 1450 610 1370 610 1462 C610 1520 740 1500 740 1560';

const PROC_STEPS_LTR: ReadonlyArray<{ x: number; y: number; side: 'left' | 'right' }> = [
  { x: 1050, y: 330, side: 'right' },
  { x: 460, y: 610, side: 'left' },
  { x: 1020, y: 880, side: 'right' },
  { x: 460, y: 1120, side: 'left' },
  { x: 1030, y: 1330, side: 'right' },
  { x: 610, y: 1462, side: 'left' },
];

// RTL rightward-shifted entry (stays cleanly clear of the right-aligned Arabic .proc-head and right edge)
const PROC_PATH_RTL =
  'M580 0 C560 170 385 150 385 330 C385 470 1000 450 1000 610 C1000 720 880 770 790 742 C680 708 670 600 744 596 C820 592 830 700 750 760 C660 828 400 760 400 880 C400 1020 1000 980 1000 1120 C1000 1260 390 1180 390 1330 C390 1450 860 1370 860 1462 C860 1520 720 1500 720 1560';

const PROC_STEPS_RTL: ReadonlyArray<{ x: number; y: number; side: 'left' | 'right' }> = [
  { x: 385, y: 330, side: 'left' },
  { x: 1000, y: 610, side: 'right' },
  { x: 400, y: 880, side: 'left' },
  { x: 1000, y: 1120, side: 'right' },
  { x: 390, y: 1330, side: 'left' },
  { x: 860, y: 1462, side: 'right' },
];

/**
 * Generates ONE continuous unbroken cursive calligraphy SVG path inside `#process-signature`
 * (architectural grey band at bottom of #process):
 * - Arrives from top of grey band, sweeps gracefully to the LEFT side of the grey section
 * - Undulates smoothly from LEFT to RIGHT spelling "Omar" in one unbroken luminous ribbon
 * - Stops cleanly inside the grey band with zero bleed behind lower sections
 */
function buildOmarSignaturePath(
  startX: number,
  sigTop: number,
  sigH: number,
  wrapW: number,
): { path: string; endPt: { x: number; y: number } } {
  const isCompact = wrapW < 680;
  const sigWidth = isCompact ? Math.min(wrapW * 0.78, 350) : Math.min(wrapW * 0.42, 510);
  const sigHeight = Math.min(sigH * 0.43, 108);
  const ox = isCompact ? Math.max(30, (wrapW - sigWidth) * 0.36) : Math.max(92, wrapW * 0.095);
  // Elevate cursive "Omar" cleanly into the upper band above the caption copy
  const oy = sigTop + Math.max(18, sigH * 0.14);

  const sx = (nx: number) => (ox + (nx / 510) * sigWidth).toFixed(1);
  const sy = (ny: number) => (oy + (ny / 140) * sigHeight).toFixed(1);

  // Sweep gracefully through elevated upper corridor -> wrap outside left margin -> enter 'O' cleanly
  const railY = (sigTop + Math.min(18, sigH * 0.08)).toFixed(1);
  const farLeftX = sx(-36);
  const farLeftY = sy(54);

  let d = ` C${(startX - 24).toFixed(1)} ${(sigTop + sigH * 0.06).toFixed(1)} ${(ox + sigWidth * 0.54).toFixed(1)} ${railY} ${sx(36)} ${railY}`;
  d += ` C${sx(-18)} ${railY} ${sx(-46)} ${sy(20)} ${farLeftX} ${farLeftY}`;
  d += ` C${sx(-30)} ${sy(78)} ${sx(-18)} ${sy(94)} ${sx(8)} ${sy(52)}`;

  // Crisp clockwise 'O' loop -> drops along right inner edge to baseline so letters stay clean
  d += ` C${sx(22)} ${sy(16)} ${sx(66)} ${sy(12)} ${sx(86)} ${sy(32)}`;
  d += ` C${sx(102)} ${sy(52)} ${sx(94)} ${sy(104)} ${sx(52)} ${sy(114)}`;
  d += ` C${sx(14)} ${sy(122)} ${sx(-2)} ${sy(86)} ${sx(16)} ${sy(38)}`;
  d += ` C${sx(34)} ${sy(12)} ${sx(78)} ${sy(18)} ${sx(88)} ${sy(66)}`;
  d += ` C${sx(92)} ${sy(94)} ${sx(94)} ${sy(108)} ${sx(108)} ${sy(108)}`;

  // Cursive 'm' (3 clean uniform arches at x-height y=52)
  d += ` C${sx(118)} ${sy(108)} ${sx(124)} ${sy(52)} ${sx(140)} ${sy(52)}`;
  d += ` C${sx(154)} ${sy(52)} ${sx(154)} ${sy(106)} ${sx(162)} ${sy(106)}`;
  d += ` C${sx(170)} ${sy(106)} ${sx(178)} ${sy(52)} ${sx(196)} ${sy(52)}`;
  d += ` C${sx(210)} ${sy(52)} ${sx(210)} ${sy(106)} ${sx(218)} ${sy(106)}`;
  d += ` C${sx(226)} ${sy(106)} ${sx(234)} ${sy(52)} ${sx(252)} ${sy(52)}`;
  d += ` C${sx(266)} ${sy(52)} ${sx(264)} ${sy(108)} ${sx(280)} ${sy(108)}`;

  // Distinct cursive 'a': counter-clockwise bowl + vertical right stem
  d += ` C${sx(298)} ${sy(108)} ${sx(308)} ${sy(54)} ${sx(334)} ${sy(54)}`;
  d += ` C${sx(312)} ${sy(48)} ${sx(292)} ${sy(72)} ${sx(300)} ${sy(98)}`;
  d += ` C${sx(308)} ${sy(116)} ${sx(330)} ${sy(104)} ${sx(340)} ${sy(58)}`;
  d += ` C${sx(342)} ${sy(86)} ${sx(344)} ${sy(110)} ${sx(362)} ${sy(108)}`;

  // Distinct cursive 'r': rising peak, flat cursive shoulder, vertical stem & wavy tail
  d += ` C${sx(374)} ${sy(104)} ${sx(378)} ${sy(64)} ${sx(384)} ${sy(52)}`;
  d += ` C${sx(394)} ${sy(48)} ${sx(400)} ${sy(60)} ${sx(412)} ${sy(54)}`;
  d += ` C${sx(414)} ${sy(78)} ${sx(412)} ${sy(108)} ${sx(430)} ${sy(108)}`;
  d += ` C${sx(448)} ${sy(108)} ${sx(462)} ${sy(86)} ${sx(482)} ${sy(90)}`;
  d += ` C${sx(496)} ${sy(93)} ${sx(504)} ${sy(102)} ${sx(518)} ${sy(94)}`;

  return {
    path: d,
    endPt: { x: Number(sx(518)), y: Number(sy(94)) },
  };
}

interface SampledPolyline {
  total: number;
  ls: Float64Array;
  xs: Float64Array;
  ys: Float64Array;
}

function sampleSvgPath(pathD: string): SampledPolyline {
  const tokens = pathD.match(/[MLC]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const xs: number[] = [];
  const ys: number[] = [];
  const ls: number[] = [];
  let idx = 0;
  let cmd = 'M';
  let cx = 0;
  let cy = 0;
  let acc = 0;

  const pushPt = (x: number, y: number) => {
    if (xs.length) {
      acc += Math.hypot(x - xs[xs.length - 1], y - ys[ys.length - 1]);
    }
    xs.push(x);
    ys.push(y);
    ls.push(acc);
  };
  const nextNum = () => Number(tokens[idx++]);

  while (idx < tokens.length) {
    if (/[MLC]/.test(tokens[idx])) {
      cmd = tokens[idx++];
    }
    if (cmd === 'M') {
      cx = nextNum();
      cy = nextNum();
      if (!xs.length) pushPt(cx, cy);
      cmd = 'L';
    } else if (cmd === 'L') {
      cx = nextNum();
      cy = nextNum();
      pushPt(cx, cy);
    } else if (cmd === 'C') {
      const x1 = nextNum();
      const y1 = nextNum();
      const x2 = nextNum();
      const y2 = nextNum();
      const x3 = nextNum();
      const y3 = nextNum();
      for (let s = 1; s <= 40; s++) {
        const tVal = s / 40;
        const u = 1 - tVal;
        const px =
          u * u * u * cx +
          3 * u * u * tVal * x1 +
          3 * u * tVal * tVal * x2 +
          tVal * tVal * tVal * x3;
        const py =
          u * u * u * cy +
          3 * u * u * tVal * y1 +
          3 * u * tVal * tVal * y2 +
          tVal * tVal * tVal * y3;
        pushPt(px, py);
      }
      cx = x3;
      cy = y3;
    } else {
      idx++;
    }
  }

  return {
    total: acc,
    ls: Float64Array.from(ls),
    xs: Float64Array.from(xs),
    ys: Float64Array.from(ys),
  };
}

function pointAtLength(poly: SampledPolyline, target: number): { x: number; y: number } {
  const { ls, xs, ys } = poly;
  if (!ls.length) return { x: 0, y: 0 };
  if (target <= 0) return { x: xs[0], y: ys[0] };
  let lo = 0;
  let hi = ls.length - 1;
  if (target >= ls[hi]) return { x: xs[hi], y: ys[hi] };
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (ls[mid] <= target) lo = mid;
    else hi = mid;
  }
  const span = ls[hi] - ls[lo] || 1;
  const f = (target - ls[lo]) / span;
  return {
    x: xs[lo] + (xs[hi] - xs[lo]) * f,
    y: ys[lo] + (ys[hi] - ys[lo]) * f,
  };
}

/* ============================================================================
   STORYLINE CONTAINER (Wraps #process + Grey #process-signature band only!)
   ============================================================================ */
interface StoryLineProps {
  lang: Lang;
  children: React.ReactNode;
}

export function StoryLine({ lang, children }: StoryLineProps) {
  const isRtl = lang === 'ar';
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const glowUnderlayRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGGElement>(null);

  const [svgGeom, setSvgGeom] = useState<{
    d: string;
    vb: string;
    w: number;
    cutouts: Array<{ x: number; y: number; r: number }>;
  }>({
    d: '',
    vb: '0 0 1 1',
    w: 8,
    cutouts: [],
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const pathEl = pathRef.current;
    const underlayEl = glowUnderlayRef.current;
    const tipEl = tipRef.current;
    if (!wrap || !pathEl || !tipEl) return;

    const procEl = wrap.querySelector<HTMLElement>('#process');
    const sigEl = wrap.querySelector<HTMLElement>('#process-signature');
    if (!procEl) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stepEls = Array.from(procEl.querySelectorAll<HTMLElement>('.proc-step'));

    let totalLen = 1;
    let currentLen = 0;
    let targetLen = 0;
    let rafId = 0;
    let samples: Array<{ l: number; x: number; y: number; k: number }> = [];
    let lengthScale = 1;
    let poly: SampledPolyline = {
      total: 0,
      ls: new Float64Array(1),
      xs: new Float64Array(1),
      ys: new Float64Array(1),
    };
    let stepLengths: number[] = [];

    const computeLayout = () => {
      const wrapW = wrap.offsetWidth;
      const wrapH = wrap.offsetHeight;
      if (!wrapW || !wrapH) return;

      const wrapRect = wrap.getBoundingClientRect();
      const procRect = procEl.getBoundingClientRect();
      const procTop = procRect.top - wrapRect.top;
      const procH = procEl.offsetHeight;

      const sigRect = sigEl?.getBoundingClientRect();
      const sigTop = sigRect ? sigRect.top - wrapRect.top : procTop + procH;
      const sigH = sigEl?.offsetHeight ?? 260;

      const isDesktop = window.matchMedia('(min-width: 1101px)').matches;
      const centerOf = (el: Element) => {
        const r = el.getBoundingClientRect();
        return {
          x: r.left + r.width / 2 - wrapRect.left,
          y: r.top + r.height / 2 - wrapRect.top,
          r: Math.max(r.width, r.height) * 0.55,
        };
      };

      const iconCenters = stepEls
        .map((s) => s.querySelector('.proc-ic'))
        .filter((el): el is Element => Boolean(el))
        .map(centerOf);

      const lineStartY = procTop;
      wrap.style.setProperty('--line-top', `${procTop.toFixed(1)}px`);

      let pathD = '';
      let exitX = wrapW * 0.5;

      if (isDesktop) {
        const basePath = isRtl ? PROC_PATH_RTL : PROC_PATH_LTR;
        const scale = wrapW / PROC_VB_W;
        pathD = basePath
          .replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_m, x, y) => {
            return `${(Number(x) * scale).toFixed(1)} ${(Number(y) * scale + procTop).toFixed(1)}`;
          })
          .replace(/^M(-?[\d.]+) (-?[\d.]+)/, (_m, x) => `M${x} ${lineStartY.toFixed(1)}`);
        exitX = (isRtl ? 720 : 740) * scale;
      } else if (iconCenters.length > 0) {
        const firstX = iconCenters[0].x;
        pathD = `M${firstX.toFixed(1)} ${lineStartY.toFixed(1)} C${firstX.toFixed(1)} ${(lineStartY + 30).toFixed(1)} ${firstX.toFixed(1)} ${(iconCenters[0].y - 40).toFixed(1)} ${firstX.toFixed(1)} ${iconCenters[0].y.toFixed(1)}`;
        for (let i = 1; i < iconCenters.length; i++) {
          const prev = iconCenters[i - 1];
          const curr = iconCenters[i];
          const dy = curr.y - prev.y;
          const sway = (i % 2 ? 32 : -22) + (isRtl ? 14 : 10);
          if (i === 2) {
            const midY = prev.y + dy / 2;
            const lx = prev.x;
            pathD += ` C${prev.x.toFixed(1)} ${(prev.y + 0.2 * dy).toFixed(1)} ${(lx + 10).toFixed(1)} ${(midY - 34).toFixed(1)} ${(lx + 22).toFixed(1)} ${(midY - 14).toFixed(1)} C${(lx + 38).toFixed(1)} ${(midY + 14).toFixed(1)} ${(lx + 10).toFixed(1)} ${(midY + 34).toFixed(1)} ${(lx - 2).toFixed(1)} ${(midY + 14).toFixed(1)} C${(lx - 14).toFixed(1)} ${(midY - 6).toFixed(1)} ${(lx + 6).toFixed(1)} ${(midY - 30).toFixed(1)} ${(lx + 22).toFixed(1)} ${(midY - 8).toFixed(1)} C${(lx + 34).toFixed(1)} ${(midY + 10).toFixed(1)} ${curr.x.toFixed(1)} ${(curr.y - 0.25 * dy).toFixed(1)} ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
          } else {
            pathD += ` C${(prev.x + sway).toFixed(1)} ${(prev.y + 0.35 * dy).toFixed(1)} ${(curr.x + sway).toFixed(1)} ${(curr.y - 0.35 * dy).toFixed(1)} ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
          }
        }
        const last = iconCenters[iconCenters.length - 1];
        const procEnd = procTop + procH;
        exitX = wrapW * 0.52;
        pathD += ` C${last.x.toFixed(1)} ${(last.y + (procEnd - last.y) * 0.6).toFixed(1)} ${exitX.toFixed(1)} ${(procEnd - (procEnd - last.y) * 0.5).toFixed(1)} ${exitX.toFixed(1)} ${procEnd.toFixed(1)}`;
      }

      // Terminate cleanly INSIDE grey `#process-signature` section by sweeping left
      // and continuously writing connected cursive "Omar" rightward
      if (sigEl) {
        if (Math.abs(sigTop - (procTop + procH)) > 0.5) {
          pathD += ` L${exitX.toFixed(1)} ${sigTop.toFixed(1)}`;
        }
        const { path: omarPath } = buildOmarSignaturePath(exitX, sigTop, sigH, wrapW);
        pathD += omarPath;
      }

      pathEl.setAttribute('d', pathD);
      underlayEl?.setAttribute('d', pathD);

      const strokeW = isDesktop ? (9 * wrapW) / PROC_VB_W : 6.5;
      setSvgGeom({
        d: pathD,
        vb: `0 0 ${wrapW} ${wrapH}`,
        w: strokeW,
        cutouts: iconCenters,
      });

      poly = sampleSvgPath(pathD);
      totalLen = poly.total || 1;
      const svgTotal = pathEl.getTotalLength();
      lengthScale = svgTotal / totalLen || 1;

      const numSamples = Math.max(850, Math.round(totalLen / 3.2));
      samples = [];
      for (let i = 0; i <= numSamples; i++) {
        const l = (totalLen * i) / numSamples;
        const pt = pointAtLength(poly, l);
        samples.push({ l, x: pt.x, y: pt.y, k: 0 });
      }

      const procBottomIdx = Math.max(
        0,
        samples.findIndex((s) => s.y >= procTop + procH - 0.5),
      );
      const searchEnd = procBottomIdx > 0 ? procBottomIdx : numSamples;

      // Nearest arc-length along path for each of the 6 process icons
      stepLengths = iconCenters.map((ic) => {
        let bestL = 0;
        let bestD2 = Infinity;
        for (let i = 0; i <= searchEnd; i++) {
          const d2 = (samples[i].x - ic.x) ** 2 + (samples[i].y - ic.y) ** 2;
          if (d2 < bestD2) {
            bestD2 = d2;
            bestL = samples[i].l;
          }
        }
        return bestL;
      });

      // Map vertical scroll probe smoothly across both #process and the full horizontal "Omar" signature
      // so the complete name + wavy tail finishes drawing cleanly while #process-signature is centered in view
      let maxY = 0;
      const sigStartIdx = sigEl ? searchEnd : numSamples;
      const sigStartL = samples[sigStartIdx]?.l ?? totalLen;
      const sigArcSpan = Math.max(1, totalLen - sigStartL);
      const sigScrollSpan = Math.max(85, sigH * 0.58);
      samples.forEach((s, i) => {
        maxY = Math.max(maxY, s.y);
        if (i <= sigStartIdx) {
          s.k = maxY;
        } else {
          const frac = (s.l - sigStartL) / sigArcSpan;
          s.k = samples[sigStartIdx].k + frac * sigScrollSpan;
        }
      });

      if (!reducedMotion) {
        const dash = `${(totalLen * lengthScale).toFixed(1)} ${(totalLen * lengthScale).toFixed(1)}`;
        pathEl.style.strokeDasharray = dash;
        if (underlayEl) underlayEl.style.strokeDasharray = dash;
      } else {
        pathEl.style.strokeDasharray = 'none';
        pathEl.style.strokeDashoffset = '0';
        if (underlayEl) {
          underlayEl.style.strokeDasharray = 'none';
          underlayEl.style.strokeDashoffset = '0';
        }
      }
    };

    const computeScrollTarget = () => {
      if (!samples.length) return;
      const probeY = 0.68 * window.innerHeight - wrap.getBoundingClientRect().top;
      if (probeY < samples[0].k) {
        targetLen = 0;
        return;
      }
      let lo = 0;
      let hi = samples.length - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (samples[mid].k <= probeY) lo = mid;
        else hi = mid - 1;
      }
      targetLen = samples[lo].l;
    };

    const renderProgress = () => {
      const offsetStr = `${((totalLen - currentLen) * lengthScale).toFixed(1)}`;
      pathEl.style.strokeDashoffset = offsetStr;
      if (underlayEl) underlayEl.style.strokeDashoffset = offsetStr;

      const pt = pointAtLength(poly, Math.max(0.01, currentLen));
      tipEl.style.transform = `translate(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px)`;
      tipEl.style.opacity = currentLen > 1 ? '1' : '0';

      stepLengths.forEach((len, idx) => {
        const stepEl = stepEls[idx];
        if (!stepEl) return;
        if (currentLen >= len - 4) {
          if (!('on' in stepEl.dataset)) {
            stepEl.dataset.on = '';
          }
        } else if (currentLen < len - 14) {
          if ('on' in stepEl.dataset) {
            delete stepEl.dataset.on;
          }
        }
      });
    };

    const tick = () => {
      rafId = 0;
      currentLen += (targetLen - currentLen) * 0.14;
      if (Math.abs(targetLen - currentLen) < 0.6) {
        currentLen = targetLen;
      }
      renderProgress();
      if (currentLen !== targetLen) {
        rafId = requestAnimationFrame(tick);
      }
    };

    let isNearViewport = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        isNearViewport = entry.isIntersecting;
        if (isNearViewport && !reducedMotion) {
          computeScrollTarget();
          if (!rafId && Math.abs(targetLen - currentLen) >= 0.8) {
            rafId = requestAnimationFrame(tick);
          }
        }
      },
      { rootMargin: '240px 0px 240px 0px' },
    );
    io.observe(wrap);

    const onScroll = () => {
      if (!isNearViewport) return;
      computeScrollTarget();
      if (!rafId && Math.abs(targetLen - currentLen) >= 0.8) {
        rafId = requestAnimationFrame(tick);
      }
    };

    computeLayout();

    const ro = new ResizeObserver(() => {
      computeLayout();
      if (!reducedMotion) {
        computeScrollTarget();
        currentLen = Math.min(currentLen, totalLen);
        renderProgress();
      }
    });
    ro.observe(wrap);

    if (reducedMotion) {
      stepEls.forEach((el) => {
        el.dataset.on = '';
      });
      tipEl.style.opacity = '0';
      return () => {
        io.disconnect();
        ro.disconnect();
      };
    }

    computeScrollTarget();
    currentLen = targetLen;
    renderProgress();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [isRtl]);

  return (
    <div ref={wrapRef} className="story">
      {children}
      <svg
        className="story-svg"
        viewBox={svgGeom.vb}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="story-halo">
            <stop offset="0" stopColor="#E7FF25" stopOpacity="0.45" />
            <stop offset="1" stopColor="#E7FF25" stopOpacity="0" />
          </radialGradient>
          <mask id="story-icon-cutout" maskUnits="userSpaceOnUse">
            <rect x="-2000" y="-2000" width="12000" height="12000" fill="white" />
            {svgGeom.cutouts.map((c, idx) => (
              <circle key={idx} cx={c.x} cy={c.y} r={c.r} fill="black" />
            ))}
          </mask>
        </defs>
        <g mask="url(#story-icon-cutout)">
          <path
            ref={glowUnderlayRef}
            className="story-line-shadow"
            d={svgGeom.d}
            style={{ strokeWidth: svgGeom.w + 5 }}
          />
          <path
            ref={pathRef}
            id="story-line-path"
            className="story-line"
            d={svgGeom.d}
            style={{ strokeWidth: svgGeom.w }}
          />
          <g ref={tipRef} className="proc-tip" style={{ opacity: 0 }}>
            <circle className="proc-halo" r={16} fill="url(#story-halo)" />
            <circle r={6.5} fill="#E7FF25" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/* ============================================================================
   EXACT 6 ATLAS ANIMATED SVG PROCESS STEP ICONS
   ============================================================================ */
const INK = '#1C1C1C';
const LIME = '#E7FF25';
const PAPER = '#F9F9F9';
const STROKE_PROPS = {
  stroke: INK,
  strokeWidth: 2,
  strokeLinejoin: 'round' as const,
  strokeLinecap: 'round' as const,
};

function StepIcon({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 120 120">
          <circle className="pi-glow" cx="60" cy="50" r="38" fill={LIME} opacity="0" />
          <g className="pi-rays" stroke={LIME} strokeWidth="4" strokeLinecap="round">
            <path d="M60 6v10M24 20l7 7M96 20l-7 7M12 50h10M98 50h10" />
          </g>
          <path
            d="M60 24c-15 0-26 11-26 26 0 9 4 15 9 20 3 3 5 7 5 11v4h24v-4c0-4 2-8 5-11 5-5 9-11 9-20 0-15-11-26-26-26Z"
            fill={PAPER}
            {...STROKE_PROPS}
          />
          <path d="M53 72c0-8 3-14 7-18 4 4 7 10 7 18" fill="none" {...STROKE_PROPS} />
          <rect x="47" y="85" width="26" height="9" rx="2" fill={LIME} {...STROKE_PROPS} />
          <rect x="50" y="94" width="20" height="8" rx="3" fill={LIME} {...STROKE_PROPS} />
          <path
            d="M48 36c3-4 7-6 11-6"
            fill="none"
            stroke={INK}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.5"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 120 120">
          <path className="pi-link" d="M32 34h22" fill="none" stroke={LIME} strokeWidth="3" strokeLinecap="round" />
          <path
            className="pi-link pi-link-2"
            d="M76 46c10 6 14 16 12 28"
            fill="none"
            stroke={LIME}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M50 29l6 5-6 5M83 70l5 6 4-7"
            fill="none"
            stroke={LIME}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="34" r="12" fill={LIME} {...STROKE_PROPS} />
          <rect x="56" y="22" width="30" height="24" rx="6" fill={PAPER} {...STROKE_PROPS} />
          <path d="M62 31h18M62 37h11" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="88" cy="88" r="12" fill={PAPER} {...STROKE_PROPS} />
          <path
            d="M83 88l4 4 6-7"
            fill="none"
            stroke={INK}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className="pi-cursor">
            <path d="M30 70l18 7-7 3-3 7-8-17Z" fill={LIME} {...STROKE_PROPS} />
          </g>
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 120 120">
          <g transform="rotate(-8 60 52)">
            <rect x="18" y="32" width="84" height="42" fill={PAPER} {...STROKE_PROPS} />
            <text x="60" y="63" textAnchor="middle" className="pi-ui-text" fill="#005840">
              UI
            </text>
            {[
              [18, 32],
              [102, 32],
              [18, 74],
              [102, 74],
            ].map(([hx, hy]) => (
              <rect
                key={`${hx}-${hy}`}
                className="pi-handle"
                x={hx - 4.5}
                y={hy - 4.5}
                width="9"
                height="9"
                fill={LIME}
                {...STROKE_PROPS}
              />
            ))}
          </g>
          <g className="pi-click">
            <path d="M74 84l3 3M86 82l-1 4M68 92l4 0" stroke={LIME} strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <g className="pi-cursor">
            <path d="M78 88l16 6-6 3-3 6-7-15Z" fill={LIME} {...STROKE_PROPS} />
          </g>
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 120 120">
          <g className="pi-swing">
            <rect x="54" y="20" width="12" height="10" rx="3" fill={LIME} {...STROKE_PROPS} />
            <path d="M60 0V21" stroke={PAPER} strokeWidth="3" strokeLinecap="butt" />
            <path d="M60 30v10c0 6-4 9-9 9s-8-4-7-8" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
            <path d="M60 30v10c0 6-4 9-9 9s-8-4-7-8" fill="none" stroke={LIME} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M60 50L33 67M60 50L87 67" stroke={PAPER} strokeWidth="2" strokeLinecap="butt" />
            <circle cx="60" cy="50" r="3" fill={PAPER} {...STROKE_PROPS} />
            <rect x="24" y="66" width="72" height="38" rx="4" fill={INK} stroke={PAPER} strokeWidth="2" />
            <text x="60" y="92" textAnchor="middle" className="pi-code-text" fill={LIME}>
              {'</>'}
            </text>
          </g>
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 120 120">
          <path d="M52 14l32 12v24c0 22-14 36-32 44-18-8-32-22-32-44V26l32-12Z" fill={PAPER} {...STROKE_PROPS} />
          <path d="M52 22l24 9v19c0 17-10 28-24 35V22Z" fill={LIME} opacity="0.55" />
          <path
            className="pi-check"
            d="M38 52l10 10 18-20"
            fill="none"
            stroke="#005840"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="84" cy="80" r="17" fill="rgba(231,255,37,0.25)" stroke={INK} strokeWidth="6" />
          <circle cx="84" cy="80" r="17" fill="none" stroke={LIME} strokeWidth="3" />
          <path d="M96 93l12 12" stroke={INK} strokeWidth="9" strokeLinecap="round" />
          <path d="M96 93l12 12" stroke={LIME} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M77 74c2-3 5-4 8-4" fill="none" stroke={PAPER} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 120">
          <g className="pi-puffs" fill={PAPER} opacity="0.75">
            <circle cx="46" cy="104" r="7" />
            <circle cx="60" cy="110" r="8" />
            <circle cx="74" cy="104" r="6" />
            <circle cx="38" cy="112" r="4" />
            <circle cx="82" cy="112" r="4" />
          </g>
          <g className="pi-rocket">
            <path d="M60 88c-4 6-5 10-4 14 2-2 3-3 4-3s2 1 4 3c1-4 0-8-4-14Z" fill={LIME} {...STROKE_PROPS} />
            <path d="M46 62l-12 14 4 10 12-8M74 62l12 14-4 10-12-8" fill={PAPER} {...STROKE_PROPS} />
            <path
              d="M60 8c13 12 18 30 16 52-1 10-4 20-6 26H50c-2-6-5-16-6-26-2-22 3-40 16-52Z"
              fill={PAPER}
              {...STROKE_PROPS}
            />
            <path d="M51 20c4-5 6-7 9-10 3 3 5 5 9 10" fill="none" stroke={INK} strokeWidth="2" />
            <circle cx="60" cy="44" r="9" fill={LIME} {...STROKE_PROPS} />
            <path d="M60 64v18" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );
  }
}

/* ============================================================================
   PROCESS STORY SECTION (6 Steps positioned directly along the neon loop path)
   ============================================================================ */
interface ProcessStoryProps {
  steps: ProcessStep[];
  lang: Lang;
  onExploreServices?: () => void;
}

export function ProcessStory({ steps, lang, onExploreServices }: ProcessStoryProps) {
  const isRtl = lang === 'ar';
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.dataset.anim = '';
    }
  }, []);

  const coords = isRtl ? PROC_STEPS_RTL : PROC_STEPS_LTR;

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-labelledby="process-title"
      className="proc"
    >
      <div className="proc-head">
        <SectionKicker
          label={lang === 'ar' ? 'منهجية العمل' : 'Our Process'}
          variant="forest"
        />
        <h2
          id="process-title"
          className="mt-4 font-display text-[36px] sm:text-[48px] xl:text-[56px] font-medium leading-[1.08] text-white"
        >
          {lang === 'ar'
            ? 'من الفكرة إلى الإطلاق، خطوة بخطوة.'
            : 'From idea to launch, step by step.'}
        </h2>
        <p className="mt-4 text-[16px] sm:text-[17px] leading-relaxed text-[#b2cdc6] max-w-[500px]">
          {lang === 'ar'
            ? 'منهجية هندسية واضحة من جلسة التحليل الأولى وحتى التسليم الآمن، دون تعقيد أو مفاجآت.'
            : 'A disciplined engineering pipeline from initial architecture to secure launch—clear, transparent, and predictable.'}
        </p>

        {onExploreServices && (
          <button
            type="button"
            onClick={onExploreServices}
            className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-[#e7ff25] hover:text-white transition-colors cursor-pointer"
          >
            <span>
              {lang === 'ar' ? 'تعرّف على آلية العمل' : 'See how I work'}
            </span>
            <DirectionalArrow lang={lang} className="w-4 h-4" />
          </button>
        )}
      </div>

      <ol className="proc-list">
        {steps.slice(0, 6).map((step, idx) => {
          const coord = coords[idx] ?? coords[0];
          return (
            <li
              key={step.index}
              className="proc-step"
              data-side={coord.side}
              style={
                {
                  '--x': `${((coord.x / PROC_VB_W) * 100).toFixed(3)}%`,
                  '--y': `${((coord.y / PROC_VB_H) * 100).toFixed(3)}%`,
                } as React.CSSProperties
              }
            >
              <span className={`proc-ic proc-ic-${idx + 1}`} aria-hidden="true">
                <StepIcon index={idx} />
              </span>
              <span className="proc-txt">
                <span className="proc-num">{step.index}</span>
                <h3 className="proc-title">{t(step.title, lang)}</h3>
                <p className="proc-desc">{t(step.description, lang)}</p>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

/* ============================================================================
   ARCHITECTURAL GREY TERMINATION STAGE (#process-signature)
   The neon StoryLine exits #process, enters this slate-grey canvas cleanly,
   sweeps toward bottom-left and draws continuous wavy neon "Omar" signature.
   ============================================================================ */
export function ProcessSignatureBand({ lang }: { lang: Lang }) {
  const isRtl = lang === 'ar';
  return (
    <section
      id="process-signature"
      aria-label={lang === 'ar' ? 'توقيع الهندسة' : 'Engineering signature'}
      className="relative bg-grid-slate-grey border-y border-white/10 text-white pt-16 pb-10 sm:pt-20 sm:pb-14 px-5 sm:px-8 overflow-hidden"
    >
      <div
        dir="ltr"
        className="max-w-[1240px] mx-auto min-h-[245px] sm:min-h-[270px] grid grid-cols-1 lg:grid-cols-12 items-end gap-8 relative z-10"
      >
        {/* Physical LEFT upper space reserved cleanly for the elevated wavy neon "Omar" script */}
        <div className="lg:col-span-7 min-h-[145px] sm:min-h-[160px]" aria-hidden="true" />

        {/* Physical RIGHT lower architectural verification caption positioned below Omar's baseline */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`lg:col-span-5 space-y-2 pt-2 lg:pt-16 pb-1 ${
            isRtl ? 'text-right' : 'lg:text-right text-left'
          }`}
        >
          <div className="inline-flex items-center gap-2 text-[11.5px] font-mono-code uppercase tracking-[0.16em] text-[#e7ff25]">
            <BrandMark size={14} className="text-[#e7ff25]" />
            <span>{lang === 'ar' ? 'توقيع البناء والتسليم' : 'DELIVERED BY'}</span>
          </div>
          <p className="font-display text-[22px] sm:text-[26px] font-medium text-white leading-snug">
            {t(IDENTITY.fullName, lang)}
          </p>
          <p className="text-[14px] leading-relaxed text-white/70 max-w-[440px]">
            {lang === 'ar'
              ? 'كل سطر في المنهجية ينتهي بتسليم حقيقي موثّق ومحصّن، جاهز للإنتاج دون تعقيد.'
              : 'Every engineering step converges into verified, documented, security-hardened production delivery.'}
          </p>
        </div>
      </div>
    </section>
  );
}
