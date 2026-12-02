import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';

interface HowWeWorkSectionProps {
  onBeginProject: () => void;
}

const STEP_1_FASHION_IMG = '/src/assets/images/process_editorial_fashion_1795429135760.jpg';
const STEP_1_CLEAT_IMG = '/src/assets/images/process_gold_cleat_1795429160928.jpg';
const STEP_2_INTERIOR_IMG = '/src/assets/images/process_calm_interior_1795429134721.jpg';
const STEP_3_SYSTEM_IMG = '/src/assets/images/process_design_system_1795429137786.jpg';

const COMPETENCY_BADGES = ['TensorFlow', 'PyTorch', 'LangChain', 'RAG', 'OpenCV'];

interface ProcessStep {
  id: string;
  number: string;
  shortIndex: string;
  phase: string;
  titleLine1: string;
  titleLine2: string;
  fullTitle: string;
  description: string;
  backMeta: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'data',
    number: '01.',
    shortIndex: '01',
    phase: 'Data & Analytics',
    titleLine1: 'Statistical Analysis &',
    titleLine2: 'Predictive Modeling',
    fullTitle: 'Statistical Analysis & Predictive Modeling',
    description:
      'Transforming raw datasets into clean features and decision-ready insights using Python, SQL, Pandas, NumPy, Scikit-learn, Tableau, and Power BI.',
    backMeta: 'PYTHON · SQL · PANDAS · POWER BI',
  },
  {
    id: 'models',
    number: '02.',
    shortIndex: '02',
    phase: 'Deep Learning & GenAI',
    titleLine1: 'Building Neural, Vision',
    titleLine2: '& LLM Architectures',
    fullTitle: 'Building Neural, Vision & LLM Architectures',
    description:
      'Designing and optimizing CNNs, Vision Transformers, fine-tuned LLMs, and RAG pipelines with TensorFlow, PyTorch, OpenCV, LangChain, and LangGraph.',
    backMeta: 'TENSORFLOW · PYTORCH · VIT · RAG',
  },
  {
    id: 'deploy',
    number: '03.',
    shortIndex: '03',
    phase: 'Automation & Deployment',
    titleLine1: 'Orchestrating Scalable',
    titleLine2: 'Agentic AI Workflows',
    fullTitle: 'Orchestrating Scalable Agentic AI Workflows',
    description:
      'Integrating external APIs, vector databases (FAISS, ChromaDB), n8n workflow automation, and Docker containers for reliable real-world AI deployment.',
    backMeta: 'DOCKER · N8N · FAISS · AGENT WORKFLOWS',
  },
];

type CardVariant =
  | 'step1-analytics'
  | 'step1-stack'
  | 'step2-vision'
  | 'step3-agents';

interface CylinderCardConfig {
  stepIndex: number;
  variant: CardVariant;
  backImage: string;
}

// 6 volumetric cards (2 full 01 -> 02 -> 03 cycles) so circular wrapping occurs
// completely off-screen at |offset| = 3.0 with zero clipping or pop-outs.
const CYLINDER_CARDS: CylinderCardConfig[] = [
  { stepIndex: 0, variant: 'step1-analytics', backImage: STEP_1_FASHION_IMG },
  { stepIndex: 1, variant: 'step2-vision', backImage: STEP_2_INTERIOR_IMG },
  { stepIndex: 2, variant: 'step3-agents', backImage: STEP_3_SYSTEM_IMG },
  { stepIndex: 0, variant: 'step1-stack', backImage: STEP_1_CLEAT_IMG },
  { stepIndex: 1, variant: 'step2-vision', backImage: STEP_2_INTERIOR_IMG },
  { stepIndex: 2, variant: 'step3-agents', backImage: STEP_3_SYSTEM_IMG },
];

// Physical 3D volumetric thickness slices spanning -1.47px to +1.47px
const THICKNESS_LAYERS = [-1.47, -0.73, 0, 0.73, 1.47];

function StepCardFrontFace({ variant }: { variant: CardVariant }) {
  if (variant === 'step1-analytics') {
    return (
      <div className="relative w-full h-full bg-[#10151F] overflow-hidden flex flex-col justify-between p-4 select-none">
        <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.16em] text-white/55">
          <span>01 · Data Science</span>
          <span>Python · SQL</span>
        </div>

        <div className="my-auto text-center">
          <div className="font-editorial text-[22px] sm:text-[26px] leading-[1.02] text-[#F2F5FA]">
            Predictive Models &amp;
            <span className="italic text-[#8EB8EB]"> Data Clarity</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5 text-left">
            {[
              { k: 'Analysis', v: 'Pandas / NumPy' },
              { k: 'ML', v: 'Scikit-learn' },
              { k: 'BI', v: 'Tableau / Power BI' },
            ].map((item) => (
              <div key={item.k} className="rounded bg-white/8 px-2 py-1.5 border border-white/10">
                <div className="text-[6px] uppercase tracking-wider text-white/50">{item.k}</div>
                <div className="text-[7.5px] font-medium text-white mt-0.5 truncate">{item.v}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[7px] text-white/60">
          <span>Matplotlib · Seaborn</span>
          <span>End-to-End Pipelines</span>
        </div>
      </div>
    );
  }

  if (variant === 'step1-stack') {
    return (
      <div className="relative w-full h-full bg-[#120F18] overflow-hidden flex flex-col justify-between p-4 select-none">
        <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.16em] text-white/60">
          <span>Deep Learning &amp; Research</span>
          <span>University of Nizwa</span>
        </div>

        <div className="my-auto space-y-2">
          <div className="font-sans font-extrabold uppercase tracking-[-0.03em] leading-[0.92] text-[22px] sm:text-[26px] bg-gradient-to-b from-[#9EC3F2] to-[#4A78B5] bg-clip-text text-transparent">
            MACHINE LEARNING
            <br />
            &amp; VISION SYSTEMS
          </div>
          <p className="text-[7.5px] text-white/70 leading-relaxed max-w-[230px]">
            Supervised, Unsupervised, Reinforcement &amp; Transfer Learning with CNN, RNN, and
            Vision Transformers.
          </p>
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-1.5 text-[6.8px] text-white/75">
          {COMPETENCY_BADGES.map((badge) => (
            <span key={badge} className="px-1.5 py-0.5 rounded bg-white/8 border border-white/10">
              {badge}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'step2-vision') {
    return (
      <div className="relative w-full h-full bg-[#FAFBFD] text-[#111318] overflow-hidden flex flex-col justify-between p-4 select-none">
        <div className="flex items-center justify-between border-b border-black/8 pb-2 text-[7.5px] uppercase tracking-[0.14em] text-[#2B548A] font-medium">
          <span>02 · GenAI &amp; Computer Vision</span>
          <span>IJERT · CISES-2025</span>
        </div>

        <div className="my-auto space-y-2">
          <div className="font-editorial text-[20px] sm:text-[22px] leading-[1.08] text-[#111318]">
            Transformers, CNNs &amp; Medical / Agri Imaging
          </div>
          <div className="grid grid-cols-2 gap-2 text-[7.5px]">
            <div className="rounded-lg bg-[#EFF3F8] p-2">
              <div className="font-semibold text-[#111318]">Vision Models</div>
              <div className="text-black/60 mt-0.5">Multi-Scale ViT, FaceNet, OpenCV</div>
            </div>
            <div className="rounded-lg bg-[#EFF3F8] p-2">
              <div className="font-semibold text-[#111318]">LLM Engineering</div>
              <div className="text-black/60 mt-0.5">GPT, Fine-tuning, Hugging Face</div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-black/8 pt-2 text-[7px] text-black/55">
          <span>TensorFlow · PyTorch · OpenAI API</span>
          <span className="font-medium text-[#111318]">Research &amp; Production</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#0E131B] text-[#F5F6F8] overflow-hidden flex flex-col justify-between p-4 select-none">
      <div className="flex items-center justify-between border-b border-white/10 pb-2 text-[7.5px] uppercase tracking-[0.14em] text-white/55">
        <span>03 · Agentic AI &amp; Automation</span>
        <span>Scalable Deployment</span>
      </div>

      <div className="my-auto space-y-2">
        <div className="font-editorial text-[20px] sm:text-[22px] leading-[1.08] text-white">
          RAG Pipelines, Vector DBs &amp; n8n Orchestration
        </div>
        <div className="flex flex-wrap gap-1.5 text-[7px]">
          {['LangChain', 'LangGraph', 'LlamaIndex', 'FAISS', 'ChromaDB', 'n8n', 'Docker'].map(
            (item) => (
              <span
                key={item}
                className="px-2 py-0.5 rounded bg-white/10 text-white/90 border border-white/10"
              >
                {item}
              </span>
            )
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[7px] text-white/55">
        <span>API Integration · Git &amp; GitHub</span>
        <span className="text-[#9DB7CD] font-medium">Production Ready</span>
      </div>
    </div>
  );
}

export function HowWeWorkSection({ onBeginProject }: HowWeWorkSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardCount = CYLINDER_CARDS.length;

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frameId = useRef<number>(0);

  // Continuous 3D cylinder scroll progress, momentum, and magnetic dwell blend
  const progress = useRef<number>(0);
  const targetProgressRef = useRef<number | null>(null);
  const resumeDelayRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const dwellBlendRef = useRef<number>(1);
  const wheelSnapTimerRef = useRef<number | null>(null);

  // Pointer drag state for physical drag-to-rotate interaction
  const dragStateRef = useRef({
    active: false,
    pointerId: -1,
    lastY: 0,
    totalDistance: 0,
    lastTime: 0,
  });
  const [isDragging, setIsDragging] = useState<boolean>(false);

  // Mouse coordinates for interactive 3D parallax tilt with inertia damping
  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  const [activeStep, setActiveStep] = useState<number>(0);
  const activeStepRef = useRef<number>(0);

  const [stageMetrics, setStageMetrics] = useState({
    cardW: 336,
    cardH: 211, // 1.5925 standard ratio
    stageH: 720,
  });
  const stageMetricsRef = useRef(stageMetrics);
  stageMetricsRef.current = stageMetrics;

  // Measure the 3D stage container dynamically so cards scale cleanly at all viewports
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const stageW = rect.width || window.innerWidth;
      const stageH = rect.height || 700;

      // Account for perspective magnification at z=400 (D/(D-z) = 1350/950 ≈ 1.421)
      const widthBudgetCardW = Math.floor((stageW * 0.78) / 1.421);
      const heightFactor = Math.min(1.0, Math.max(0.62, stageH / 760));
      let cardW = Math.round(Math.min(336, widthBudgetCardW) * heightFactor);
      cardW = Math.min(336, Math.max(176, cardW));
      const cardH = Math.round(cardW / 1.5925);

      setStageMetrics({ cardW, cardH, stageH });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  // Track pointer offset relative to 3D stage center for smooth inertia-damped tilt
  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const rx = (e.clientX - centerX) / (Math.max(rect.width, 320) / 2);
      const ry = (e.clientY - centerY) / (Math.max(rect.height, 320) / 2);

      mouse.current.targetX = Math.max(-1, Math.min(1, rx));
      mouse.current.targetY = Math.max(-1, Math.min(1, ry));
    };

    const handleMouseLeave = () => {
      mouse.current.targetX = 0;
      mouse.current.targetY = 0;
    };

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    sectionEl.addEventListener('mousemove', handleMouseMove);
    sectionEl.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      sectionEl.removeEventListener('mousemove', handleMouseMove);
      sectionEl.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion]);

  // Smoothly navigate the 3D cylinder to a specific step (0, 1, or 2)
  const jumpToStep = useCallback((desiredStepIdx: number) => {
    velocityRef.current = 0;
    const currentBase = targetProgressRef.current ?? progress.current;
    const currentRound = Math.round(currentBase);
    const currentMod = ((currentRound % 3) + 3) % 3;
    let delta = desiredStepIdx - currentMod;
    if (delta > 1) delta -= 3;
    if (delta < -1) delta += 3;

    targetProgressRef.current = currentRound + delta;
    resumeDelayRef.current = 110;
  }, []);

  const stepByDelta = useCallback((delta: number) => {
    velocityRef.current = 0;
    const currentBase = targetProgressRef.current ?? progress.current;
    targetProgressRef.current = Math.round(currentBase) + delta;
    resumeDelayRef.current = 110;
  }, []);

  // Mouse wheel / trackpad scroll over the 3D stage to smoothly scroll through works
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rawDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(rawDelta) < 0.5) return;

      const clampedDelta = Math.max(-140, Math.min(140, rawDelta));
      targetProgressRef.current = null;
      resumeDelayRef.current = 120;

      // Immediate tactile response + smooth momentum coast
      progress.current += clampedDelta * 0.0014;
      velocityRef.current = Math.max(
        -0.12,
        Math.min(0.12, velocityRef.current + clampedDelta * 0.00045)
      );

      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
      wheelSnapTimerRef.current = window.setTimeout(() => {
        wheelSnapTimerRef.current = null;
        if (!dragStateRef.current.active && Math.abs(velocityRef.current) < 0.018) {
          targetProgressRef.current = Math.round(progress.current);
          velocityRef.current = 0;
        }
      }, 160);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
      if (wheelSnapTimerRef.current !== null) {
        window.clearTimeout(wheelSnapTimerRef.current);
      }
    };
  }, []);

  const handleStagePointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);

    if (wheelSnapTimerRef.current !== null) {
      window.clearTimeout(wheelSnapTimerRef.current);
      wheelSnapTimerRef.current = null;
    }

    targetProgressRef.current = null;
    velocityRef.current = 0;
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      lastY: e.clientY,
      totalDistance: 0,
      lastTime: performance.now(),
    };
    setIsDragging(true);
  }, []);

  const handleStagePointerMove = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const now = performance.now();
    const dt = Math.max(8, now - drag.lastTime);
    const dy = e.clientY - drag.lastY;

    drag.lastY = e.clientY;
    drag.lastTime = now;
    drag.totalDistance += Math.abs(dy);

    const sensitivity = Math.max(190, (stageMetricsRef.current.cardH + 36) * 1.15);
    const deltaProgress = dy / sensitivity;
    progress.current += deltaProgress;

    const instVel = Math.max(-0.14, Math.min(0.14, (deltaProgress / dt) * 16.67));
    velocityRef.current = velocityRef.current * 0.55 + instVel * 0.45;
  }, []);

  const finishStageDrag = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const drag = dragStateRef.current;
      if (!drag.active || drag.pointerId !== e.pointerId) return;

      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }

      const moved = drag.totalDistance;
      drag.active = false;
      setIsDragging(false);

      if (moved < 6) {
        velocityRef.current = 0;
        stepByDelta(1);
        return;
      }

      resumeDelayRef.current = 120;
      if (Math.abs(velocityRef.current) < 0.008) {
        velocityRef.current = 0;
        targetProgressRef.current = Math.round(progress.current);
      }
    },
    [stepByDelta]
  );

  // 60fps requestAnimationFrame 3D cylinder engine
  useEffect(() => {
    const renderLoop = () => {
      // Advance progress from active drag, flick/wheel momentum, target snap, or calm auto-flow
      if (dragStateRef.current.active) {
        // Direct 1:1 rotation handled by pointermove
      } else if (Math.abs(velocityRef.current) > 0.0005) {
        progress.current += velocityRef.current;
        velocityRef.current *= 0.9;

        if (Math.abs(velocityRef.current) < 0.0055) {
          velocityRef.current = 0;
          targetProgressRef.current = Math.round(progress.current);
          resumeDelayRef.current = 110;
        }
      } else if (targetProgressRef.current !== null) {
        const diff = targetProgressRef.current - progress.current;
        if (prefersReducedMotion || Math.abs(diff) < 0.003) {
          progress.current = targetProgressRef.current;
          targetProgressRef.current = null;
        } else {
          progress.current += diff * 0.09;
        }
      } else if (resumeDelayRef.current > 0) {
        resumeDelayRef.current -= 1;
      } else if (!prefersReducedMotion) {
        // Exact calm continuous transition speed from reference physics
        progress.current += 0.0016;
      }

      // Smoothly damp mouse tilt coordinates (0.08 inertia factor)
      if (prefersReducedMotion) {
        mouse.current.x = 0;
        mouse.current.y = 0;
      } else {
        mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
        mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;
      }

      const cards = cardsRefs.current;
      const { cardH, stageH: h } = stageMetricsRef.current;

      const continuousProgress = progress.current;
      const roundedIndex = Math.round(continuousProgress);
      const diffFromRound = continuousProgress - roundedIndex; // [-0.5, 0.5]

      // Sync React editorial copy only when the active step actually changes
      const syncedStepIdx = ((roundedIndex % 3) + 3) % 3;
      if (syncedStepIdx !== activeStepRef.current) {
        activeStepRef.current = syncedStepIdx;
        setActiveStep(syncedStepIdx);
      }

      // Blend out magnetic dwell curve during direct drag/scroll/seek for 1:1 responsiveness,
      // then smoothly restore iconic pow(4.2) center dwell during calm continuous flow.
      const isDirectControl =
        dragStateRef.current.active ||
        targetProgressRef.current !== null ||
        Math.abs(velocityRef.current) > 0.0005;
      const targetBlend = isDirectControl ? 0 : 1;
      dwellBlendRef.current +=
        (targetBlend - dwellBlendRef.current) * (isDirectControl ? 0.25 : 0.06);

      const magneticDiff =
        (Math.sign(diffFromRound) * Math.pow(Math.abs(diffFromRound) * 2, 4.2)) / 2;
      const easedDiff =
        diffFromRound + (magneticDiff - diffFromRound) * dwellBlendRef.current;
      const virtualActiveIndex = roundedIndex + easedDiff;

      const gap = 36;
      const peekAmount = -55;
      const D = 1350; // Perspective distance matching wrapper

      for (let i = 0; i < cardCount; i++) {
        const card = cards[i];
        if (!card) continue;

        // Circular wrapping in [-cardCount/2, cardCount/2]
        let offset = i - virtualActiveIndex;
        const halfCount = cardCount / 2;
        while (offset > halfCount) offset -= cardCount;
        while (offset < -halfCount) offset += cardCount;

        const absOffset = Math.abs(offset);
        const sign = Math.sign(offset);

        // Hide smoothly once completely off-screen beyond 3.0
        if (absOffset > 3.0) {
          card.style.visibility = 'hidden';
          continue;
        }
        card.style.visibility = 'visible';

        let y = 0;
        let z = 0;
        let rot = 0;

        if (absOffset <= 1) {
          // Smoothstep 0 -> 1: Center card to adjacent tilted back-face card
          const t = absOffset;
          const easedT = t * t * (3 - 2 * t);

          const targetY = cardH + gap;
          y = -sign * (easedT * targetY);
          z = 400 + easedT * (220 - 400);
          rot = easedT * 132;
        } else if (absOffset <= 2) {
          // Smoothstep 1 -> 2: Adjacent card to peeking boundary card
          const t = absOffset - 1;
          const easedT = t * t * (3 - 2 * t);

          const yStart = cardH + gap;
          const zStart = 220;
          const rotStart = 132;

          const zEnd = -60;
          const rotEnd = 175;

          const sEnd = D / (D - zEnd);
          const rawYEnd = (h / 2 - peekAmount) / sEnd - cardH / 2;
          const yEnd = Math.max(yStart + 42, rawYEnd);

          const currentY = yStart + easedT * (yEnd - yStart);
          y = -sign * currentY;
          z = zStart + easedT * (zEnd - zStart);
          rot = rotStart + easedT * (rotEnd - rotStart);
        } else {
          // Smoothstep 2 -> 3: Peeking card to completely off-screen
          const t = Math.min(absOffset - 2, 1);
          const easedT = t * t * (3 - 2 * t);

          const yStart = cardH + gap;
          const zStart = -60;
          const rotStart = 175;

          const zEnd3 = -250;
          const rotEnd3 = 195;

          const sEnd2 = D / (D - zStart);
          const yEnd2 = Math.max(yStart + 42, (h / 2 - peekAmount) / sEnd2 - cardH / 2);

          const sEnd3 = D / (D - zEnd3);
          const yEnd3 = Math.max(yEnd2 + 80, (h / 2 + 100) / sEnd3 + cardH / 2);

          const currentY = yEnd2 + easedT * (yEnd3 - yEnd2);
          y = -sign * currentY;
          z = zStart + easedT * (zEnd3 - zStart);
          rot = rotStart + easedT * (rotEnd3 - rotStart);
        }

        const localCardRotation = -sign * rot;

        // Interactive 3D parallax tilt concentrated on the centered hero card
        const centerFactor = Math.max(0, 1 - absOffset);
        const maxTiltY = 15;
        const maxTiltX = 12;

        const activeTiltX = -mouse.current.y * maxTiltX * centerFactor;
        const activeTiltY = mouse.current.x * maxTiltY * centerFactor;

        const totalRotX = localCardRotation + activeTiltX;
        const totalRotY = activeTiltY;

        // Positive zIndex offset so receding cards stay above background surface
        card.style.zIndex = String(Math.round(z + 400));
        card.style.opacity = '1';
        card.style.transform = `translateY(${y.toFixed(2)}px) translateZ(${z.toFixed(2)}px) rotateX(${totalRotX.toFixed(2)}deg) rotateY(${totalRotY.toFixed(2)}deg) rotateZ(-3deg)`;
      }
    };

    const tick = () => {
      renderLoop();
      frameId.current = requestAnimationFrame(tick);
    };

    frameId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId.current);
  }, [cardCount, prefersReducedMotion]);

  const currentStep = PROCESS_STEPS[activeStep];

  return (
    <section
      id="how-we-work"
      ref={sectionRef}
      aria-label="How we work — design process"
      className="relative w-full bg-[#F4F5F7] text-[#111318] pt-6 sm:pt-10 pb-20 sm:pb-24"
    >
      {/* Top Full-Width Architectural Hairline */}
      <div className="w-full border-t border-black/10" aria-hidden="true" />

      <div className="w-full max-w-[1400px] mx-auto px-6 sm:px-11 lg:px-14 pt-6 sm:pt-8">
        {/* Eyebrow Header & Playback Controls Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex items-center gap-3 text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#2B548A]">
            <span className="w-4 h-px bg-[#2B548A]" aria-hidden="true" />
            <span>AI Engineering Workflow</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepByDelta(-1)}
              aria-label="Previous step"
              className="w-10 h-10 rounded-full border border-black/12 bg-white/75 text-[#111318] hover:bg-white hover:border-black/25 active:scale-[0.97] transition-all duration-150 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318]"
            >
              <ChevronUp className="w-4 h-4" strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={() => stepByDelta(1)}
              aria-label="Next step"
              className="w-10 h-10 rounded-full border border-black/12 bg-white/75 text-[#111318] hover:bg-white hover:border-black/25 active:scale-[0.97] transition-all duration-150 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318]"
            >
              <ChevronDown className="w-4 h-4" strokeWidth={1.9} />
            </button>
          </div>
        </div>

        {/* Main 3D Volumetric Cylinder Split Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Interactive 3D Cylinder Stage with Volumetric Cards */}
          <div className="lg:col-span-7">
            <div
              ref={stageRef}
              tabIndex={0}
              role="region"
              aria-label="Interactive 3D process showcase — scroll, drag, or use arrow keys to rotate"
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={finishStageDrag}
              onPointerCancel={finishStageDrag}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                  e.preventDefault();
                  stepByDelta(1);
                } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                  e.preventDefault();
                  stepByDelta(-1);
                }
              }}
              className={`relative w-full h-[500px] sm:h-[620px] lg:h-[720px] overflow-hidden select-none touch-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B548A]/40 rounded-2xl ${
                isDragging ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {/* Soft Studio Radial Backdrop behind centered 3D card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 52% at 50% 50%, rgba(43, 84, 138, 0.085) 0%, rgba(244, 245, 247, 0) 72%)',
                }}
              />

              {/* 3D Perspective Camera Space (perspective: 1350px) */}
              <div
                className="relative z-10 isolate w-full h-full flex items-center justify-center pointer-events-none"
                style={{
                  perspective: '1350px',
                }}
              >
                {/* Dynamic 3D Coordinate Viewport */}
                <div
                  className="absolute"
                  style={{
                    width: `${stageMetrics.cardW}px`,
                    height: `${stageMetrics.cardH}px`,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {CYLINDER_CARDS.map((cardConfig, i) => {
                    const step = PROCESS_STEPS[cardConfig.stepIndex];

                    return (
                      <div
                        key={i}
                        ref={(el) => {
                          cardsRefs.current[i] = el;
                        }}
                        className="absolute inset-0 will-change-transform"
                        style={{
                          width: `${stageMetrics.cardW}px`,
                          height: `${stageMetrics.cardH}px`,
                          transformStyle: 'preserve-3d',
                          backfaceVisibility: 'visible',
                        }}
                      >
                        {/* Volumetric 3D Card Thickness via 5 Stacked Parallel Slices */}
                        {THICKNESS_LAYERS.map((zOffset, layerIdx) => {
                          const isFrontFace = layerIdx === THICKNESS_LAYERS.length - 1;
                          const isBackFace = layerIdx === 0;

                          // Middle structural slices creating real 3D physical thickness
                          if (!isFrontFace && !isBackFace) {
                            return (
                              <div
                                key={layerIdx}
                                className="absolute inset-0 rounded-[16px] border border-[#969FA9] pointer-events-none overflow-hidden"
                                style={{
                                  backgroundColor: '#7C8592',
                                  transform: `translateZ(${zOffset}px)`,
                                }}
                              />
                            );
                          }

                          // Front Face Slice
                          if (isFrontFace) {
                            return (
                              <div
                                key={layerIdx}
                                className="absolute inset-0 rounded-[16px] border border-black/15 pointer-events-none overflow-hidden bg-[#120B0C]"
                                style={{
                                  transform: `translateZ(${zOffset}px)`,
                                  backfaceVisibility: 'hidden',
                                  boxShadow:
                                    '0 28px 56px -18px rgba(17, 19, 24, 0.28), inset 0 1px 1px rgba(255, 255, 255, 0.22)',
                                }}
                              >
                                <StepCardFrontFace variant={cardConfig.variant} />
                              </div>
                            );
                          }

                          // Back Face Slice (blurred visual + frosted dark band + step metadata)
                          if (isBackFace) {
                            return (
                              <div
                                key={layerIdx}
                                className="absolute inset-0 rounded-[16px] border border-white/15 pointer-events-none overflow-hidden bg-[#111318]"
                                style={{
                                  transform: `translateZ(${zOffset}px) rotateX(180deg)`,
                                  backfaceVisibility: 'hidden',
                                  boxShadow:
                                    '0 24px 48px -18px rgba(17, 19, 24, 0.24), inset 0 1px 1px rgba(255, 255, 255, 0.16)',
                                }}
                              >
                                {/* Blurred Step Visual Background */}
                                <div
                                  className="absolute inset-0 pointer-events-none"
                                  style={{ filter: 'blur(16px)', transform: 'scale(1.16)' }}
                                >
                                  <img
                                    src={cardConfig.backImage}
                                    alt=""
                                    aria-hidden="true"
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover opacity-80"
                                  />
                                </div>

                                <div className="absolute inset-0 bg-[#111318]/55" />

                                {/* Sleek Dark Architectural Band across Upper Back Face */}
                                <div className="absolute left-0 right-0 top-4 sm:top-5 h-7 sm:h-8 bg-black/75 backdrop-blur-md z-10 flex items-center justify-between px-4 sm:px-5">
                                  <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.18em] text-white/80 uppercase">
                                    Mr. VIKKY
                                  </span>
                                  <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.14em] text-white/60 tabular-nums">
                                    {step.shortIndex} / 03
                                  </span>
                                </div>

                                {/* Step Metadata on Bottom-Left */}
                                <div className="absolute left-4 sm:left-5 right-4 sm:right-5 bottom-4 sm:bottom-5 z-20 flex flex-col gap-1 text-left">
                                  <div className="font-editorial text-[14px] sm:text-[16px] leading-tight text-white">
                                    {step.fullTitle}
                                  </div>
                                  <div className="font-mono text-[7.5px] sm:text-[8.5px] font-medium text-white/70 tracking-[0.12em] uppercase">
                                    {step.backMeta}
                                  </div>
                                </div>
                              </div>
                            );
                          }

                          return null;
                        })}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Seamless Top & Bottom Studio Fade Masks for Peeking Cylinder Cards */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 sm:h-24 z-[900] bg-gradient-to-b from-[#F4F5F7] via-[#F4F5F7]/75 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 z-[900] bg-gradient-to-t from-[#F4F5F7] via-[#F4F5F7]/75 to-transparent"
              />
            </div>
          </div>

          {/* Right: Synced Editorial Process Narrative & Interactive 3-Step Index */}
          <div className="lg:col-span-5 lg:pl-4 flex flex-col justify-center">
            {/* Active Step Featured Editorial Copy */}
            <div className="min-h-[250px] sm:min-h-[280px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex items-baseline gap-4">
                    <div className="font-editorial text-[60px] sm:text-[74px] lg:text-[84px] leading-none font-normal tracking-[-0.03em] text-[#4C78B3] tabular-nums">
                      {currentStep.number}
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#646C7B]">
                      {currentStep.phase}
                    </span>
                  </div>

                  <h2 className="mt-3 font-editorial font-normal text-[34px] sm:text-[42px] lg:text-[46px] leading-[1.08] tracking-[-0.02em] text-[#111318] [text-wrap:balance]">
                    {currentStep.titleLine1}
                    <br />
                    {currentStep.titleLine2}
                  </h2>

                  <p className="mt-4 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#4E5664] max-w-[420px]">
                    {currentStep.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Interactive 3-Step Editorial Index (all 3 steps immediately accessible) */}
            <div
              role="tablist"
              aria-label="Design process steps"
              className="mt-8 sm:mt-10 border-t border-black/10"
            >
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = idx === activeStep;
                return (
                  <button
                    key={step.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => jumpToStep(idx)}
                    className={`group w-full text-left py-4 border-b border-black/10 flex items-baseline justify-between gap-4 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318] ${
                      isActive ? 'text-[#111318]' : 'text-[#646C7B] hover:text-[#111318]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-editorial text-[19px] leading-none tabular-nums transition-colors duration-200 ${
                          isActive
                            ? 'text-[#4C78B3]'
                            : 'text-[#8C95A6] group-hover:text-[#4C78B3]'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        className={`text-[14.5px] sm:text-[15px] tracking-[-0.01em] truncate ${
                          isActive ? 'font-semibold text-[#111318]' : 'font-medium'
                        }`}
                      >
                        {step.fullTitle}
                      </span>
                    </div>

                    <span
                      className={`text-[11px] uppercase tracking-[0.14em] whitespace-nowrap shrink-0 transition-opacity duration-200 ${
                        isActive
                          ? 'text-[#2B548A] font-medium opacity-100'
                          : 'text-[#8C95A6] opacity-70 group-hover:opacity-100'
                      }`}
                    >
                      {step.phase}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean Editorial Footer Strip */}
        <footer className="mt-16 sm:mt-20 pt-10 border-t border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-editorial text-2xl sm:text-3xl text-[#111318] tracking-[-0.02em]">
              Ready to build intelligent AI solutions?
            </div>
            <p className="mt-1.5 text-xs sm:text-[13px] text-[#5E6674] flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>Mr. VIKKY · Meerut, India</span>
              <span aria-hidden="true">·</span>
              <a
                href="mailto:vikky20018@gmail.com"
                className="hover:text-[#111318] underline underline-offset-2"
              >
                vikky20018@gmail.com
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="tel:+918869087750"
                className="hover:text-[#111318] underline underline-offset-2"
              >
                +91 8869087750
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={onBeginProject}
            className="group inline-flex items-center gap-3.5 pl-1.5 pr-6 py-1.5 rounded-full bg-[#111318] text-white hover:bg-[#1E222C] active:scale-[0.985] transition-all duration-200 shadow-[0_14px_30px_-10px_rgba(17,19,24,0.3)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111318]"
          >
            <span className="w-9 h-9 rounded-full bg-white text-[#111318] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </span>
            <span className="text-[14px] font-medium tracking-[-0.01em]">Get in touch</span>
          </button>
        </footer>
      </div>
    </section>
  );
}
