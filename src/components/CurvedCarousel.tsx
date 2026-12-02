import React, { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_PROJECTS, PortfolioProject } from '../data/portfolioData';
import { LiveMockupCard } from './LiveMockupCard';

interface CurvedCarouselProps {
  onSelectProject: (project: PortfolioProject) => void;
}

// 16 slots around a 360-degree concave cylinder (8 unique projects repeated cleanly on opposite sides
// so no duplicate ever appears simultaneously in the visible [-72deg, +72deg] panoramic arc)
const RING_SLOTS: { slotId: string; project: PortfolioProject }[] = [
  ...PORTFOLIO_PROJECTS.map((project) => ({ slotId: `${project.id}-a`, project })),
  ...PORTFOLIO_PROJECTS.map((project) => ({ slotId: `${project.id}-b`, project })),
];

const SLOT_COUNT = RING_SLOTS.length;
const ANGLE_STEP = 360 / SLOT_COUNT; // 22.5 degrees per card
const AUTO_SPEED_DEG_PER_SEC = -5.4; // Smooth calm right-to-left panoramic drift

function normalizeAngle(deg: number): number {
  let a = ((deg + 180) % 360 + 360) % 360 - 180;
  if (a < -180) a += 360;
  return a;
}

export function CurvedCarousel({ onSelectProject }: CurvedCarouselProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Physics state stored in refs for 60fps compositor-only updates without React re-renders
  const rotationRef = useRef<number>(11.25); // Initial balanced framing on left & right of portrait
  const velocityRef = useRef<number>(AUTO_SPEED_DEG_PER_SEC);
  const isDraggingRef = useRef<boolean>(false);
  const pointerIdRef = useRef<number | null>(null);
  const lastClientXRef = useRef<number>(0);
  const lastMoveTimeRef = useRef<number>(0);
  const dragDistanceRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(false);
  const viewportWidthRef = useRef<number>(1440);

  const [isDraggingUI, setIsDraggingUI] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    if (mq.matches) {
      velocityRef.current = 0;
    }
    const onMqChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener('change', onMqChange);

    const updateSize = () => {
      viewportWidthRef.current = containerRef.current?.clientWidth || window.innerWidth;
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    let rafId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTimestamp) / 1000);
      lastTimestamp = now;

      if (!isDraggingRef.current) {
        const targetSpeed = reducedMotionRef.current ? 0 : AUTO_SPEED_DEG_PER_SEC;
        // Exponentially ease inertia back into steady auto-drift
        const decay = Math.pow(0.935, dt * 60);
        velocityRef.current = targetSpeed + (velocityRef.current - targetSpeed) * decay;
        rotationRef.current += velocityRef.current * dt;
      }

      // Responsive concave cylinder radius & depth center
      const vw = viewportWidthRef.current;
      const scaleFactor = Math.max(0.58, Math.min(1.12, vw / 1440));
      const radius = 1140 * scaleFactor;
      const zCenter = 540 * scaleFactor;
      const cardW = 412 * scaleFactor;
      const cardH = 236 * scaleFactor;

      const rot = rotationRef.current;

      for (let i = 0; i < SLOT_COUNT; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const alphaDeg = normalizeAngle(i * ANGLE_STEP + rot);
        const absAlpha = Math.abs(alphaDeg);

        if (absAlpha > 84) {
          el.style.visibility = 'hidden';
          el.style.pointerEvents = 'none';
          continue;
        }

        const alphaRad = (alphaDeg * Math.PI) / 180;
        const x = radius * Math.sin(alphaRad);
        const z = zCenter - radius * Math.cos(alphaRad);

        // Smooth edge opacity fade near outer panoramic horizon
        let opacity = 1;
        if (absAlpha > 68) {
          opacity = Math.max(0, 1 - (absAlpha - 68) / 16);
        }

        // Subtle vertical depth cue so center cards sit serenely back
        el.style.visibility = 'visible';
        el.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none';
        el.style.width = `${cardW}px`;
        el.style.height = `${cardH}px`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = `${Math.round(100 + absAlpha)}`;
        el.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x.toFixed(2)}px, 0px, ${z.toFixed(2)}px) rotateY(${(-alphaDeg).toFixed(2)}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    // Keyboard arrow support for accessibility
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowLeft') {
        velocityRef.current += 34;
      } else if (e.key === 'ArrowRight') {
        velocityRef.current -= 34;
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      mq.removeEventListener('change', onMqChange);
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isDraggingRef.current = true;
    pointerIdRef.current = e.pointerId;
    lastClientXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    dragDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || pointerIdRef.current !== e.pointerId) return;
    const now = performance.now();
    const dx = e.clientX - lastClientXRef.current;
    const dt = Math.max(0.008, (now - lastMoveTimeRef.current) / 1000);

    dragDistanceRef.current += Math.abs(dx);

    if (dragDistanceRef.current > 4 && !e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.setPointerCapture(e.pointerId);
      setIsDraggingUI(true);
      velocityRef.current = 0;
    }

    if (dragDistanceRef.current > 4) {
      // Map horizontal pixels cleanly onto cylindrical degrees
      const sensitivity = 0.085;
      const deltaDeg = dx * sensitivity;
      rotationRef.current += deltaDeg;

      // Smoothly track throw velocity for momentum release
      const instantVel = deltaDeg / dt;
      velocityRef.current = velocityRef.current * 0.65 + instantVel * 0.35;
    }

    lastClientXRef.current = e.clientX;
    lastMoveTimeRef.current = now;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || pointerIdRef.current !== e.pointerId) return;
    isDraggingRef.current = false;
    setIsDraggingUI(false);
    pointerIdRef.current = null;

    // Clamp max fling velocity so motion stays refined and calm
    if (dragDistanceRef.current > 4) {
      velocityRef.current = Math.max(-145, Math.min(145, velocityRef.current));
    }

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    // Allow horizontal trackpad swipe or shift+wheel to scrub carousel smoothly
    const horizontalDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (horizontalDelta !== 0) {
      rotationRef.current -= horizontalDelta * 0.045;
      velocityRef.current = -horizontalDelta * 0.32;
    }
  };

  const handleCardClick = (project: PortfolioProject) => {
    // Only open project preview on deliberate tap/click, never after dragging
    if (dragDistanceRef.current > 6) return;
    onSelectProject(project);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onWheel={handleWheel}
      role="region"
      aria-label="Interactive curved portfolio showcase carousel. Drag horizontally to explore projects."
      className={`absolute inset-0 z-10 overflow-hidden select-none touch-pan-y ${
        isDraggingUI ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* Curved 3D panoramic band positioned cleanly behind the portrait's head & upper shoulders */}
      <div className="carousel-stage absolute inset-x-0 top-[33%] sm:top-[34%] h-[340px] -translate-y-1/2">
        {RING_SLOTS.map(({ slotId, project }, idx) => {
          const isDarkCard = project.tone === 'dark';

          return (
            <button
              key={slotId}
              type="button"
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => handleCardClick(project)}
              aria-label={`Inspect project: ${project.title}`}
              className={`carousel-card-3d group rounded-2xl overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318] transition-shadow duration-200 ${
                isDarkCard
                  ? 'bg-[#0D0F13] shadow-[0_22px_48px_-14px_rgba(15,23,42,0.28),0_0_0_1px_rgba(17,19,24,0.14)]'
                  : 'bg-white shadow-[0_22px_48px_-14px_rgba(15,23,42,0.16),0_0_0_1px_rgba(15,23,42,0.08)]'
              }`}
              style={{ visibility: 'hidden' }}
            >
              <div className="w-full h-full pointer-events-none">
                <LiveMockupCard variant={project.liveMockupKey} />
              </div>

              {/* Subtle hover caption scrim for inspection affordance */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 py-3 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between">
                <div>
                  <div className="text-[11px] text-white/75">{project.client} · {project.year}</div>
                  <div className="text-[13px] font-medium text-white leading-snug">{project.title}</div>
                </div>
                <span className="text-[11px] text-white/90 font-medium">View ↗</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
