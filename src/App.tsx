import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { CurvedCarousel } from './components/CurvedCarousel';
import { StudioCutoutPortrait } from './components/StudioCutoutPortrait';
import { SignatureSvg } from './components/SignatureSvg';
import { WhyUsSection } from './components/WhyUsSection';
import { HowWeWorkSection } from './components/HowWeWorkSection';
import {
  DrawerSection,
  PortfolioDrawer,
  ProjectModal,
} from './components/PortfolioDrawer';
import { PortfolioProject } from './data/portfolioData';

export default function App() {
  const [activeDrawer, setActiveDrawer] = useState<DrawerSection>(null);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <main className="w-full bg-[#F4F5F7] text-[#111318]">
      {/* Section 1: Light Editorial Hero with Male Portrait & Interactive 3D Curved Carousel */}
      <section
        id="top"
        aria-label="Hero showcase"
        className="relative w-full h-screen min-h-[680px] overflow-hidden studio-light-bg select-none"
      >
        {/* Background: Continuously Running & Draggable 3D Curved Showcase Carousel */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-10"
        >
          <CurvedCarousel onSelectProject={(project) => setSelectedProject(project)} />
        </motion.div>

        {/* Center Foreground: Studio Male Designer Portrait Cutout layered in front of carousel */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0 z-20"
        >
          <StudioCutoutPortrait />
        </motion.div>

        {/* Top Navigation & Status Bar */}
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none relative z-30 w-full px-6 sm:px-11 lg:px-14 pt-6 sm:pt-8 lg:pt-9 flex items-start justify-between gap-4"
        >
          {/* Left: Editorial Serif Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveDrawer(null);
              setSelectedProject(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="pointer-events-auto font-editorial font-semibold text-[22px] sm:text-[26px] lg:text-[30px] leading-none tracking-[-0.025em] text-[#111318] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318] rounded-sm"
          >
            Mr. VIKKY
          </a>

          {/* Center: Clean Unboxed Role & Location Metadata */}
          <div className="pointer-events-auto hidden md:flex items-center gap-6 lg:gap-8 pt-2 text-[13px] lg:text-[13.5px] leading-none">
            <button
              type="button"
              onClick={() => setActiveDrawer('about')}
              className="flex items-center gap-2.5 text-[#5E6674] hover:text-[#111318] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318] rounded-sm"
            >
              <span
                className="w-2 h-2 rounded-full bg-[#111318] shrink-0"
                aria-hidden="true"
              />
              <span>
                AI Engineer /{' '}
                <strong className="font-semibold text-[#111318]">University of Nizwa</strong>
              </span>
            </button>

            <span className="h-4 w-px bg-black/12 shrink-0" aria-hidden="true" />

            <div className="flex items-center gap-2 text-[#5E6674] whitespace-nowrap shrink-0">
              <MapPin className="w-3.5 h-3.5 text-[#111318] shrink-0" strokeWidth={2.2} />
              <span>
                Based in /{' '}
                <strong className="font-semibold text-[#111318]">Meerut, India</strong>
              </span>
            </div>
          </div>

          {/* Right: Vertically Stacked Editorial Navigation */}
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto flex flex-col items-end gap-1 pt-0.5 text-[13.5px] sm:text-[14px] leading-snug font-medium text-[#2A303C] shrink-0"
          >
            {(['about', 'works', 'research', 'contact'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setActiveDrawer(item)}
                className="capitalize hover:text-[#111318] hover:underline underline-offset-4 decoration-black/35 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111318] rounded-sm"
              >
                {item}
              </button>
            ))}
          </nav>
        </motion.header>

        {/* Bottom Left: Kicker, Editorial Display Title, and Primary CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute left-6 sm:left-11 lg:left-14 bottom-8 sm:bottom-11 lg:bottom-14 z-30 max-w-[340px] sm:max-w-[440px]"
        >
          <p className="text-[11px] sm:text-[11.5px] font-medium uppercase tracking-[0.2em] text-[#646C7B] mb-2.5 sm:mb-3">
            Hi, I’m VIKKY
          </p>

          <h1 className="font-editorial font-normal text-[44px] sm:text-[56px] lg:text-[66px] leading-[1.03] tracking-[-0.02em] text-[#111318] [text-wrap:balance]">
            AI Engineer &amp;
            <br />
            Data Scientist
          </h1>

          <div className="mt-6 sm:mt-7 pointer-events-auto">
            <button
              type="button"
              onClick={() => setActiveDrawer('contact')}
              className="group inline-flex items-center gap-3.5 pl-1.5 pr-6 py-1.5 rounded-full bg-[#111318] text-white hover:bg-[#1E222C] active:scale-[0.985] transition-all duration-200 shadow-[0_14px_30px_-10px_rgba(17,19,24,0.34)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#111318]"
            >
              <span className="w-10 h-10 rounded-full bg-white text-[#111318] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </span>
              <span className="text-[14px] sm:text-[14.5px] font-medium tracking-[-0.01em] whitespace-nowrap">
                Get in touch
              </span>
            </button>
          </div>
        </motion.div>

        {/* Bottom Right: Founder Quote & Calligraphic Signature */}
        <motion.aside
          aria-label="Engineering philosophy"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none hidden sm:block absolute right-6 sm:right-11 lg:right-14 bottom-8 sm:bottom-11 lg:bottom-14 z-30 max-w-[290px] md:max-w-[330px] lg:max-w-[355px]"
        >
          <blockquote className="font-editorial text-[16.5px] md:text-[18.5px] lg:text-[19.5px] leading-[1.36] tracking-[-0.01em] text-[#4C5463] drop-shadow-[0_1px_12px_rgba(244,245,247,0.9)]">
            “I build end-to-end machine learning and generative AI systems for{' '}
            <strong className="font-semibold text-[#111318]">
              scalable, real-world solutions,
            </strong>{' '}
            across diverse domains”
          </blockquote>
          <div className="mt-2.5 text-[#111318]">
            <SignatureSvg className="w-[136px] lg:w-[154px] h-auto" />
          </div>
        </motion.aside>
      </section>

      {/* Section 2: Why Us — Full-Bleed Blue to Architectural Arch Scroll Morph + Animated Metrics */}
      <WhyUsSection />

      {/* Section 3: How We Work — Alternating Editorial Process Rows with Scroll-Linked Showcases */}
      <HowWeWorkSection onBeginProject={() => setActiveDrawer('contact')} />

      {/* Slide-over Drawers for About, Works, Contact, Blog */}
      <PortfolioDrawer
        activeSection={activeDrawer}
        onClose={() => setActiveDrawer(null)}
        onSelectProject={(project) => {
          setActiveDrawer(null);
          setSelectedProject(project);
        }}
        onOpenContact={() => setActiveDrawer('contact')}
      />

      {/* Lightbox Modal when clicking a carousel showcase card */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onStartProject={() => setActiveDrawer('contact')}
      />
    </main>
  );
}
