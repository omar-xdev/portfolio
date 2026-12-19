import React, { useEffect, useRef } from 'react';
import type { Lang } from '../types/portfolio';

export interface HeroStripCard {
  id: string;
  src: string;
  title: string;
  slug: string;
  tone?: string;
}

interface HeroStripProps {
  cards: HeroStripCard[];
  lang: Lang;
  onOpenProject: (slug: string) => void;
}

/**
 * Exact Atlas HeroStrip Catmull-Rom height scaling curve:
 * Cards expand smoothly to 1.41 aspect ratio as they pass through center (pos 0)
 * and compress symmetrically outward while inner `.hero-face` applies inverse `scaleY(1/a)`.
 */
const HEIGHT_CURVE = [1.41, 1.29, 1.157, 1.03, 0.95, 0.9, 0.86, 0.84, 0.83];
const BASE_HEIGHT = HEIGHT_CURVE[0];

function sampleHeightCurve(dist: number): number {
  const clamped = Math.min(Math.abs(dist), HEIGHT_CURVE.length - 2);
  const idx = Math.floor(clamped);
  const frac = clamped - idx;
  const at = (i: number) =>
    HEIGHT_CURVE[Math.abs(i)] ?? HEIGHT_CURVE[HEIGHT_CURVE.length - 1];
  const p0 = at(idx - 1);
  const p1 = at(idx);
  const p2 = at(idx + 1);
  const p3 = at(idx + 2);
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * frac +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * frac * frac +
      (-p0 + 3 * p1 - 3 * p2 + p3) * frac * frac * frac)
  );
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function outerFrostOpacity(dist: number, isMobile: boolean): number {
  return isMobile
    ? smoothstep(0.25, 1.0, Math.abs(dist))
    : smoothstep(2.2, 3.0, Math.abs(dist));
}

export function HeroStrip({ cards, onOpenProject }: HeroStripProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const cardEls = Array.from(row.querySelectorAll<HTMLElement>('.hero-card'));
    const count = cardEls.length;
    if (!count) return;

    const positions = cardEls.map((el) => Number(el.dataset.pos ?? 0));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobileMq = window.matchMedia('(max-width: 640px)');

    // Static fallback for reduced motion
    if (reducedMotion) {
      const pitch = (cardEls[0]?.offsetWidth ?? 220) + 11;
      cardEls.forEach((el, idx) => {
        const s = positions[idx];
        const scaleY = sampleHeightCurve(s) / BASE_HEIGHT;
        el.style.transform = `translate3d(${(s * pitch).toFixed(2)}px, 0, 0) scaleY(${scaleY.toFixed(4)})`;
        const face = el.querySelector<HTMLElement>('.hero-face');
        if (face) face.style.transform = `scaleY(${(1 / scaleY).toFixed(4)})`;
        el.dataset.side = s < 0 ? 'l' : 'r';
      });
      return;
    }

    let anims: Animation[] = [];
    let stepMs = 2500;
    let pitch = 0;
    let mode: 'manual' | 'auto' = 'manual';
    let manualTime = 0;
    let ramp = 0;
    let hoverSpeed = 1;
    let targetHoverSpeed = 1;
    let impulse = 0;
    let lastTs = 0;
    let rafId = 0;
    let activeAutoRate = 0;
    let isVisible = true;
    let started = false;

    const getCurrentTime = (): number => {
      if (mode === 'auto' && anims[0]) {
        const ct = Number(anims[0].currentTime ?? manualTime);
        return Number.isFinite(ct) ? ct : manualTime;
      }
      return manualTime;
    };

    const buildAnimations = () => {
      const prevTime = anims.length
        ? getCurrentTime()
        : 1000 * count * (mobileMq.matches ? 3500 : 2500);

      anims.forEach((a) => a.cancel());
      const isMobile = mobileMq.matches;
      stepMs = (isMobile ? 3.5 : 2.5) * 1000;
      pitch = (cardEls[0]?.offsetWidth ?? 220) + 11;

      const samples = 8 * count;
      const cardFrames: Keyframe[] = [];
      const faceFrames: Keyframe[] = [];
      const frostFrames: Keyframe[] = [];

      for (let i = 0; i <= samples; i++) {
        const s = count / 2 - (i / samples) * count;
        const a = sampleHeightCurve(s) / BASE_HEIGHT;
        cardFrames.push({
          transform: `translate3d(${(s * pitch).toFixed(2)}px, 0, 0) scaleY(${a.toFixed(4)})`,
        });
        faceFrames.push({
          transform: `scaleY(${(1 / a).toFixed(4)})`,
        });
        frostFrames.push({
          opacity: Math.round(50 * outerFrostOpacity(s, isMobile)) / 50,
        });
      }

      anims = [];
      manualTime = prevTime;
      mode = 'manual';

      cardEls.forEach((el, idx) => {
        const timing: KeyframeAnimationOptions = {
          duration: count * stepMs,
          iterations: Infinity,
          delay: -(count / 2 - positions[idx]) * stepMs,
          easing: 'linear',
        };
        const created: Animation[] = [el.animate(cardFrames, timing)];
        const face = el.querySelector<HTMLElement>('.hero-face');
        if (face) created.push(face.animate(faceFrames, timing));
        el.querySelectorAll<HTMLElement>('.hf').forEach((hf) => {
          created.push(hf.animate(frostFrames, timing));
        });
        created.forEach((a) => {
          a.pause();
          a.currentTime = manualTime;
          anims.push(a);
        });
      });
    };

    const shouldRun = () => started && isVisible && !document.hidden;

    const pauseManual = () => {
      if (mode === 'auto') {
        manualTime = getCurrentTime();
      }
      mode = 'manual';
      anims.forEach((a) => {
        if (a.playState !== 'paused') a.pause();
      });
    };

    const tick = (ts: number) => {
      rafId = 0;
      if (!shouldRun() || !anims.length) {
        pauseManual();
        lastTs = 0;
        return;
      }

      const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
      lastTs = ts;

      ramp = Math.min(1, ramp + dt / 1.2);
      hoverSpeed += (targetHoverSpeed - hoverSpeed) * Math.min(1, 4 * dt);
      impulse *= Math.pow(0.04, dt);
      if (Math.abs(impulse) < 0.002) impulse = 0;
      if (Math.abs(hoverSpeed - targetHoverSpeed) < 0.002) {
        hoverSpeed = targetHoverSpeed;
      }

      const baseSecRate = 1 / (mobileMq.matches ? 3.5 : 2.5);
      const speed = ramp * ramp * (3 - 2 * ramp) * hoverSpeed + impulse / baseSecRate;

      if (ramp < 1 || hoverSpeed !== targetHoverSpeed || impulse !== 0) {
        pauseManual();
        manualTime += speed * dt * 1000;
        anims.forEach((a) => {
          a.currentTime = manualTime;
        });
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (mode !== 'auto' || activeAutoRate !== speed) {
        const ct = getCurrentTime();
        anims.forEach((a) => {
          a.currentTime = ct;
          a.playbackRate = speed;
          a.play();
        });
        mode = 'auto';
        activeAutoRate = speed;
      }
      lastTs = 0;
    };

    const wake = () => {
      if (!rafId && started) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // Keep left/right frost edge side attribute synced only while visible and active
    const sideTimer = window.setInterval(() => {
      if (!shouldRun() || !anims.length) return;
      const shift = getCurrentTime() / stepMs;
      cardEls.forEach((el, idx) => {
        let s = (((positions[idx] - shift) % count) + count) % count;
        if (s >= count / 2) s -= count;
        const side = s < 0 ? 'l' : 'r';
        if (el.dataset.side !== side) el.dataset.side = side;
      });
    }, 450);

    buildAnimations();
    let lastCardWidth = cardEls[0]?.offsetWidth ?? 0;

    // Slight entrance settle before starting glide
    const startTimer = window.setTimeout(() => {
      started = true;
      wake();
    }, 320);

    const ro = new ResizeObserver(() => {
      const nextW = cardEls[0]?.offsetWidth ?? 0;
      if (nextW && nextW !== lastCardWidth) {
        lastCardWidth = nextW;
        buildAnimations();
        wake();
      }
    });
    ro.observe(row);

    const onMqChange = () => {
      buildAnimations();
      wake();
    };
    mobileMq.addEventListener('change', onMqChange);

    // Scroll velocity kinetic impulse (skip completely when HeroStrip is scrolled out of view)
    let prevScrollY = window.scrollY;
    let prevScrollTime = performance.now();
    const onScroll = () => {
      if (!shouldRun()) {
        prevScrollY = window.scrollY;
        prevScrollTime = performance.now();
        return;
      }
      const now = performance.now();
      const y = window.scrollY;
      const vel = (y - prevScrollY) / Math.max(8, now - prevScrollTime);
      prevScrollY = y;
      prevScrollTime = now;
      if (pitch) {
        impulse = Math.max(-3, Math.min(6, impulse + ((1000 * vel * 0.35) / pitch) * 0.25));
      }
      wake();
    };

    // Touch drag momentum
    let touchX = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchX = e.touches[0]?.clientX ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      const cx = e.touches[0]?.clientX ?? touchX;
      if (pitch) {
        impulse = Math.max(-4, Math.min(6, impulse + ((touchX - cx) / pitch) * 2.5));
      }
      touchX = cx;
      wake();
    };

    const onPointerEnter = () => {
      targetHoverSpeed = 0.2;
      wake();
    };
    const onPointerLeave = () => {
      targetHoverSpeed = 1;
      wake();
    };

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (!shouldRun()) pauseManual();
      wake();
    });
    io.observe(row);

    const onVisibility = () => {
      if (!shouldRun()) pauseManual();
      wake();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    row.addEventListener('touchstart', onTouchStart, { passive: true });
    row.addEventListener('touchmove', onTouchMove, { passive: true });
    row.addEventListener('pointerenter', onPointerEnter);
    row.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(sideTimer);
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      mobileMq.removeEventListener('change', onMqChange);
      window.removeEventListener('scroll', onScroll);
      row.removeEventListener('touchstart', onTouchStart);
      row.removeEventListener('touchmove', onTouchMove);
      row.removeEventListener('pointerenter', onPointerEnter);
      row.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      anims.forEach((a) => a.cancel());
    };
  }, [cards.length]);

  const half = Math.floor(cards.length / 2);

  return (
    <div className="atlas-hero-strip mt-6 sm:mt-8" dir="ltr">
      <div ref={rowRef} className="hero-row-flow">
        {cards.map((card, idx) => {
          const pos = idx - half;
          return (
            <button
              key={card.id}
              type="button"
              data-pos={pos}
              data-side={pos < 0 ? 'l' : 'r'}
              onClick={() => onOpenProject(card.slug)}
              aria-label={card.title}
              style={{ backgroundColor: card.tone ?? '#ececec' }}
              className="hero-card group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#005840]"
            >
              <span className="hero-face">
                <img
                  src={card.src}
                  alt={card.title}
                  loading={Math.abs(pos) <= 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <span className="hero-card-scrim">
                  <span className="text-[12.5px] font-medium text-white block truncate">
                    {card.title}
                  </span>
                </span>
              </span>
              <span aria-hidden="true" className="hf hf-t" />
              <span aria-hidden="true" className="hf hf-b" />
              <span aria-hidden="true" className="hf hf-i" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
