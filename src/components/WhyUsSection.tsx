import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { SignatureSvg } from './SignatureSvg';

interface ContainerDims {
  w: number;
  h: number;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function WhyUsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [dims, setDims] = useState<ContainerDims>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  });
  const dimsRef = useRef<ContainerDims>(dims);
  dimsRef.current = dims;

  // Live scroll-scrubbed counters grounded in resume highlights (3 publications, 6-member team, 3 projects, 10 competency domains)
  const [counts, setCounts] = useState({
    publications: prefersReducedMotion ? 3 : 0,
    team: prefersReducedMotion ? 6 : 0,
    projects: prefersReducedMotion ? 3 : 0,
    domains: prefersReducedMotion ? 10 : 0,
  });

  // Measure the actual sticky stage container (exact in iframes and across resizes)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setDims({ w: Math.round(rect.width), h: Math.round(rect.height) });
      }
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

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 32,
    mass: 0.3,
  });

  // Compute target arch geometry from actual stage dimensions
  const isDesktop = dims.w >= 1024;
  const targetArchW = isDesktop
    ? Math.min(372, Math.max(308, Math.round(dims.w * 0.252)))
    : Math.min(336, Math.round(dims.w * 0.84));
  const targetArchH = isDesktop
    ? Math.min(600, Math.max(456, Math.round(dims.h * 0.66)))
    : Math.min(460, Math.round(dims.h * 0.56));
  const finalTopRadius = targetArchW / 2;

  // Dynamic clip-path morph: full-bleed blue -> tall dome -> centered semicircular arch
  // Reads live dimsRef so resize always stays aligned
  const archClipPath = useTransform(smoothProgress, (latest) => {
    const { w, h } = dimsRef.current;
    const desktop = w >= 1024;
    const archW = desktop
      ? Math.min(372, Math.max(308, Math.round(w * 0.252)))
      : Math.min(336, Math.round(w * 0.84));
    const archH = desktop
      ? Math.min(600, Math.max(456, Math.round(h * 0.66)))
      : Math.min(460, Math.round(h * 0.56));

    const targetSide = Math.max(0, (w - archW) / 2);
    const targetTop = Math.max(0, (h - archH) / 2);
    const targetBottom = Math.max(0, (h - archH) / 2);
    const targetRad = archW / 2;

    if (prefersReducedMotion) {
      return `inset(${targetTop.toFixed(1)}px ${targetSide.toFixed(1)}px ${targetBottom.toFixed(1)}px ${targetSide.toFixed(1)}px round ${targetRad.toFixed(1)}px ${targetRad.toFixed(1)}px 0px 0px)`;
    }

    // Horizontal & top arch lead slightly; bottom edge pulls up slightly after (matching video frames 2->4)
    const sideT = easeInOutCubic(clamp01((latest - 0.04) / 0.4));
    const topT = easeInOutCubic(clamp01((latest - 0.08) / 0.38));
    const bottomT = easeInOutCubic(clamp01((latest - 0.16) / 0.34));
    const radT = easeInOutCubic(clamp01((latest - 0.04) / 0.36));

    const ix = targetSide * sideT;
    const it = targetTop * topT;
    const ib = targetBottom * bottomT;
    const rad = targetRad * radT;

    return `inset(${it.toFixed(1)}px ${ix.toFixed(1)}px ${ib.toFixed(1)}px ${ix.toFixed(1)}px round ${rad.toFixed(1)}px ${rad.toFixed(1)}px 0px 0px)`;
  });

  // Ambient elevation shadow fades in once arch settles
  const archShadowOpacity = useTransform(smoothProgress, (v) =>
    prefersReducedMotion ? 1 : clamp01((v - 0.38) / 0.16)
  );

  // Metrics fade in softly EARLY while blue surface is still wide (matching video frame 2),
  // then crisp up to full opacity as the light canvas reveals underneath them
  const statsOpacity = useTransform(smoothProgress, (v) =>
    prefersReducedMotion ? 1 : 0.0 + clamp01((v - 0.02) / 0.24)
  );

  // Metric ink transitions seamlessly from pale ice-blue (over full-bleed blue) -> rich slate blue (over #F4F5F7)
  const metricNumColor = useTransform(
    smoothProgress,
    [0.06, 0.26],
    ['rgba(218, 232, 250, 0.62)', 'rgba(43, 84, 138, 1)']
  );
  const metricCaptionColor = useTransform(
    smoothProgress,
    [0.06, 0.26],
    ['rgba(226, 236, 248, 0.55)', 'rgba(78, 86, 100, 1)']
  );

  // Four SVG architectural leader lines draw cleanly from the arch shoulders outward
  const linePathLength = useTransform(smoothProgress, (v) =>
    prefersReducedMotion ? 1 : clamp01((v - 0.28) / 0.28)
  );
  const dotOpacity = useTransform(smoothProgress, (v) =>
    prefersReducedMotion ? 1 : clamp01((v - 0.34) / 0.12)
  );

  // Scrub counters smoothly from 0 -> final targets (3, 6, 3, 10)
  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (prefersReducedMotion) return;
    const raw = clamp01((latest - 0.14) / 0.68);
    const eased = 1 - Math.pow(1 - raw, 1.65);

    const nextPublications = Math.round(eased * 3);
    const nextTeam = Math.round(eased * 6);
    const nextProjects = Math.round(eased * 3);
    const nextDomains = Math.round(eased * 10);

    setCounts((prev) => {
      if (
        prev.publications === nextPublications &&
        prev.team === nextTeam &&
        prev.projects === nextProjects &&
        prev.domains === nextDomains
      ) {
        return prev;
      }
      return {
        publications: nextPublications,
        team: nextTeam,
        projects: nextProjects,
        domains: nextDomains,
      };
    });
  });

  // Unified collision-free coordinate geometry for desktop 4-corner metrics & SVG leader lines
  const archLeft = (dims.w - targetArchW) / 2;
  const archRight = (dims.w + targetArchW) / 2;
  const archTop = (dims.h - targetArchH) / 2;
  const archBottom = (dims.h + targetArchH) / 2;

  const leftMetricX = Math.max(44, Math.round(dims.w * 0.095));
  const rightMetricX = Math.min(
    dims.w - 248,
    Math.round(archRight + Math.max(122, (dims.w - archRight) * 0.34))
  );

  const upperAnchorY = Math.round(archTop + targetArchH * 0.245);
  const lowerAnchorY = Math.round(archBottom - targetArchH * 0.275);

  const upperLineY = Math.round(archTop + targetArchH * 0.075);
  const lowerLineY = Math.round(archBottom - targetArchH * 0.145);

  // Left connector points (guaranteed clear of left numbers)
  const leftDotX = Math.round(archLeft - 14);
  const tlEndX = Math.min(leftDotX - 68, leftMetricX + 128);
  const tlElbowX = Math.round(tlEndX + (leftDotX - tlEndX) * 0.44);

  const blEndX = Math.min(leftDotX - 60, leftMetricX + 186);
  const blElbowX = Math.round(blEndX + (leftDotX - blEndX) * 0.46);

  // Right connector points (guaranteed clear of right numbers at all widths >= 1024px)
  const rightDotX = Math.round(archRight + 14);
  const rightEndX = Math.max(rightDotX + 64, rightMetricX - 20);
  const trElbowX = Math.round(rightDotX + (rightEndX - rightDotX) * 0.6);
  const brElbowX = Math.round(rightDotX + (rightEndX - rightDotX) * 0.54);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      aria-label="Why work with Mr. VIKKY — results and metrics"
      className="relative w-full bg-[#F4F5F7] text-[#111318]"
      style={{ height: prefersReducedMotion ? 'auto' : '240vh' }}
    >
      <div
        ref={stageRef}
        className={`${
          prefersReducedMotion ? 'relative py-24 min-h-[760px]' : 'sticky top-0 h-screen'
        } w-full overflow-hidden flex items-center justify-center`}
      >
        {/* Subtle Architectural Drafting Grid on Light Studio Canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(17, 19, 24, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 19, 24, 0.045) 1px, transparent 1px)',
            backgroundSize: '20% 25%',
          }}
        />

        {/* Soft Ambient Drop Shadow beneath the contracted central arch */}
        <motion.div
          aria-hidden="true"
          style={{
            width: `${targetArchW}px`,
            height: `${targetArchH}px`,
            borderTopLeftRadius: `${finalTopRadius}px`,
            borderTopRightRadius: `${finalTopRadius}px`,
            opacity: archShadowOpacity,
          }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 shadow-[0_32px_72px_-20px_rgba(30,63,107,0.34)]"
        />

        {/* Desktop SVG Leader Lines (z-15: emerge cleanly from behind the contracting arch edge) */}
        <div className="hidden lg:block pointer-events-none absolute inset-0 z-[15]">
          <svg
            width={dims.w}
            height={dims.h}
            viewBox={`0 0 ${dims.w} ${dims.h}`}
            fill="none"
            className="w-full h-full"
            aria-hidden="true"
          >
            {/* Top-Left Leader Line */}
            <motion.path
              d={`M ${leftDotX} ${upperAnchorY} L ${tlElbowX} ${upperLineY} L ${tlEndX} ${upperLineY}`}
              stroke="#35639B"
              strokeOpacity="0.52"
              strokeWidth="1.2"
              style={{ pathLength: linePathLength }}
            />
            <motion.circle
              cx={leftDotX}
              cy={upperAnchorY}
              r="3.2"
              fill="#35639B"
              style={{ opacity: dotOpacity }}
            />

            {/* Bottom-Left Leader Line */}
            <motion.path
              d={`M ${leftDotX} ${lowerAnchorY} L ${blElbowX} ${lowerLineY} L ${blEndX} ${lowerLineY}`}
              stroke="#35639B"
              strokeOpacity="0.52"
              strokeWidth="1.2"
              style={{ pathLength: linePathLength }}
            />
            <motion.circle
              cx={leftDotX}
              cy={lowerAnchorY}
              r="3.2"
              fill="#35639B"
              style={{ opacity: dotOpacity }}
            />

            {/* Top-Right Leader Line */}
            <motion.path
              d={`M ${rightDotX} ${upperAnchorY} L ${trElbowX} ${upperLineY} L ${rightEndX} ${upperLineY}`}
              stroke="#35639B"
              strokeOpacity="0.52"
              strokeWidth="1.2"
              style={{ pathLength: linePathLength }}
            />
            <motion.circle
              cx={rightDotX}
              cy={upperAnchorY}
              r="3.2"
              fill="#35639B"
              style={{ opacity: dotOpacity }}
            />

            {/* Bottom-Right Leader Line */}
            <motion.path
              d={`M ${rightDotX} ${lowerAnchorY} L ${brElbowX} ${lowerLineY} L ${rightEndX} ${lowerLineY}`}
              stroke="#35639B"
              strokeOpacity="0.52"
              strokeWidth="1.2"
              style={{ pathLength: linePathLength }}
            />
            <motion.circle
              cx={rightDotX}
              cy={lowerAnchorY}
              r="3.2"
              fill="#35639B"
              style={{ opacity: dotOpacity }}
            />
          </svg>
        </div>

        {/* Full-Bleed Slate Blue Surface morphing via GPU clip-path into the Central Arch (z-20) */}
        <motion.div
          style={{
            clipPath: archClipPath,
            background:
              'linear-gradient(180deg, #1E3F6B 0%, #295388 54%, #3D6FA9 100%)',
          }}
          className="relative z-20 w-full h-full flex items-center justify-center px-6 will-change-[clip-path]"
        >
          <div className="w-full max-w-[266px] sm:max-w-[280px] text-left text-white">
            <div className="flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-white/80 mb-3.5">
              <span className="w-1 h-1 rounded-full bg-white/90" aria-hidden="true" />
              <span>Expertise</span>
            </div>

            <h2 className="font-editorial font-normal text-[38px] sm:text-[45px] leading-[1.04] tracking-[-0.02em] text-white [text-wrap:balance]">
              AI systems
              <br />
              built for real
              <br />
              impact
            </h2>

            <p className="mt-7 text-[13.5px] sm:text-[14px] leading-[1.64] text-white/85">
              Developing end-to-end machine learning, deep learning, and generative AI pipelines
              across academic and industrial domains.
            </p>

            <div className="mt-6 text-white/95">
              <SignatureSvg className="w-[124px] sm:w-[136px] h-auto" />
            </div>
          </div>
        </motion.div>

        {/* Desktop 4-Corner Metrics (z-30: softly visible over the wide blue surface, then crisp on light canvas) */}
        <div className="hidden lg:block pointer-events-none absolute inset-0 z-30">
          {/* Top-Left Metric */}
          <motion.div
            style={{
              opacity: statsOpacity,
              top: `${Math.max(64, upperLineY - 40)}px`,
              left: `${leftMetricX}px`,
            }}
            className="absolute max-w-[235px]"
          >
            <motion.div
              style={{ color: prefersReducedMotion ? '#2B548A' : metricNumColor }}
              className="font-editorial text-[54px] xl:text-[64px] leading-none font-normal tracking-[-0.02em] tabular-nums"
            >
              {counts.publications}
            </motion.div>
            <motion.p
              style={{ color: prefersReducedMotion ? '#4E5664' : metricCaptionColor }}
              className="mt-3 text-[10.5px] font-medium uppercase tracking-[0.15em] leading-[1.65]"
            >
              Published research papers at IJERT &amp; CISES-2025
            </motion.p>
          </motion.div>

          {/* Bottom-Left Metric */}
          <motion.div
            style={{
              opacity: statsOpacity,
              top: `${Math.min(dims.h - 165, lowerLineY - 38)}px`,
              left: `${leftMetricX}px`,
            }}
            className="absolute max-w-[245px]"
          >
            <motion.div
              style={{ color: prefersReducedMotion ? '#2B548A' : metricNumColor }}
              className="font-editorial text-[54px] xl:text-[64px] leading-none font-normal tracking-[-0.02em] tabular-nums"
            >
              {counts.projects}+
            </motion.div>
            <motion.p
              style={{ color: prefersReducedMotion ? '#4E5664' : metricCaptionColor }}
              className="mt-3 text-[10.5px] font-medium uppercase tracking-[0.15em] leading-[1.65]"
            >
              End-to-end GenAI, LLM &amp; Deep Learning flagship projects
            </motion.p>
          </motion.div>

          {/* Top-Right Metric */}
          <motion.div
            style={{
              opacity: statsOpacity,
              top: `${Math.max(64, upperLineY - 40)}px`,
              left: `${rightMetricX}px`,
            }}
            className="absolute w-[225px]"
          >
            <motion.div
              style={{ color: prefersReducedMotion ? '#2B548A' : metricNumColor }}
              className="font-editorial text-[54px] xl:text-[64px] leading-none font-normal tracking-[-0.02em] tabular-nums"
            >
              {counts.team}
            </motion.div>
            <motion.p
              style={{ color: prefersReducedMotion ? '#4E5664' : metricCaptionColor }}
              className="mt-3 text-[10.5px] font-medium uppercase tracking-[0.15em] leading-[1.65]"
            >
              Member AI engineering team at University of Nizwa, Oman
            </motion.p>
          </motion.div>

          {/* Bottom-Right Metric */}
          <motion.div
            style={{
              opacity: statsOpacity,
              top: `${Math.min(dims.h - 165, lowerLineY - 38)}px`,
              left: `${rightMetricX}px`,
            }}
            className="absolute w-[225px]"
          >
            <motion.div
              style={{ color: prefersReducedMotion ? '#2B548A' : metricNumColor }}
              className="font-editorial text-[54px] xl:text-[64px] leading-none font-normal tracking-[-0.02em] tabular-nums"
            >
              {counts.domains}+
            </motion.div>
            <motion.p
              style={{ color: prefersReducedMotion ? '#4E5664' : metricCaptionColor }}
              className="mt-3 text-[10.5px] font-medium uppercase tracking-[0.15em] leading-[1.65]"
            >
              Core AI, ML, GenAI, BI &amp; Engineering skill domains
            </motion.p>
          </motion.div>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Metrics Grid */}
      <div className="lg:hidden relative z-30 bg-[#F4F5F7] px-6 sm:px-11 pb-16 pt-4 grid grid-cols-2 gap-8 border-b border-black/8">
        <div>
          <div className="font-editorial text-[42px] leading-none text-[#2B548A] tabular-nums">
            3
          </div>
          <p className="mt-2.5 text-[10.5px] font-medium uppercase tracking-[0.14em] leading-relaxed text-[#4E5664]">
            Published research papers at IJERT &amp; CISES-2025
          </p>
        </div>
        <div>
          <div className="font-editorial text-[42px] leading-none text-[#2B548A] tabular-nums">
            6
          </div>
          <p className="mt-2.5 text-[10.5px] font-medium uppercase tracking-[0.14em] leading-relaxed text-[#4E5664]">
            Member AI engineering team at University of Nizwa
          </p>
        </div>
        <div>
          <div className="font-editorial text-[42px] leading-none text-[#2B548A] tabular-nums">
            3+
          </div>
          <p className="mt-2.5 text-[10.5px] font-medium uppercase tracking-[0.14em] leading-relaxed text-[#4E5664]">
            End-to-end GenAI, LLM &amp; Deep Learning projects
          </p>
        </div>
        <div>
          <div className="font-editorial text-[42px] leading-none text-[#2B548A] tabular-nums">
            10+
          </div>
          <p className="mt-2.5 text-[10.5px] font-medium uppercase tracking-[0.14em] leading-relaxed text-[#4E5664]">
            Core AI, ML, GenAI &amp; Data Science domains
          </p>
        </div>
      </div>
    </section>
  );
}
