import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import {
  CORE_COMPETENCIES,
  EDUCATION_TIMELINE,
  EXPERIENCE_TIMELINE,
  PORTFOLIO_PROJECTS,
  PROFILE_INFO,
  PortfolioProject,
  ProjectCategory,
  RESEARCH_PUBLICATIONS,
} from '../data/portfolioData';
import { LiveMockupCard } from './LiveMockupCard';

export type DrawerSection = 'about' | 'works' | 'research' | 'contact' | null;

interface PortfolioDrawerProps {
  activeSection: DrawerSection;
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
  onOpenContact: () => void;
}

const SCOPES = [
  'AI / ML Model',
  'LLM & RAG Agent',
  'Computer Vision',
  'Data & BI Analytics',
] as const;

export function PortfolioDrawer({
  activeSection,
  onClose,
  onSelectProject,
  onOpenContact,
}: PortfolioDrawerProps) {
  const [workFilter, setWorkFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedScope, setSelectedScope] = useState<string>('AI / ML Model');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!activeSection) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeSection, onClose]);

  useEffect(() => {
    if (activeSection !== 'contact') {
      setSubmitted(false);
    }
  }, [activeSection]);

  if (!activeSection) return null;

  const filteredProjects =
    workFilter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === workFilter);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111318]/28 backdrop-blur-[3px] transition-opacity duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${activeSection} panel`}
    >
      <div
        className="relative w-full max-w-[560px] h-full bg-[#FAFBFD] text-[#111318] shadow-2xl border-l border-black/8 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-7 py-6 border-b border-black/8 shrink-0">
          <div>
            <h2 className="font-editorial text-2xl font-medium tracking-[-0.02em] capitalize">
              {activeSection === 'contact'
                ? 'Get in Touch'
                : activeSection === 'research'
                  ? 'Research & Publications'
                  : activeSection}
            </h2>
            <p className="text-xs text-[#646B7A] mt-0.5">
              {activeSection === 'about' &&
                `${PROFILE_INFO.displayName} · ${PROFILE_INFO.role} · ${PROFILE_INFO.location}`}
              {activeSection === 'works' &&
                'AI Agents, Deep Learning Systems & Research Implementations'}
              {activeSection === 'research' &&
                'Peer-reviewed publications at IJERT.ORG & CISES-2025'}
              {activeSection === 'contact' &&
                `${PROFILE_INFO.email} · ${PROFILE_INFO.phone}`}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center text-[#111318] hover:bg-black/5 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-7 py-7">
          {activeSection === 'about' && (
            <div className="space-y-8">
              <div className="space-y-3.5">
                <p className="font-editorial text-[21px] leading-[1.35] text-[#111318]">
                  AI Engineer &amp; Data Scientist building predictive models, deep learning
                  pipelines, and scalable GenAI systems.
                </p>
                <p className="text-[14px] leading-relaxed text-[#4B5262]">
                  {PROFILE_INFO.summary}
                </p>
              </div>

              {/* Professional Experience */}
              <div className="pt-6 border-t border-black/8">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646B7A] mb-5">
                  Professional Experience
                </h3>
                <div className="space-y-5">
                  {EXPERIENCE_TIMELINE.map((item) => (
                    <div key={item.period} className="space-y-2">
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="text-[15px] font-semibold text-[#111318]">
                          {item.role}
                        </span>
                        <span className="text-xs tabular-nums text-[#646B7A] shrink-0">
                          {item.period}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-[#2B548A]">{item.company}</div>
                      <ul className="space-y-1.5 pt-1 text-[13.5px] leading-relaxed text-[#4B5262] list-disc pl-4">
                        {item.highlights.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="pt-6 border-t border-black/8">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646B7A] mb-4 flex items-center gap-2">
                  <GraduationCap className="w-3.5 h-3.5 text-[#2B548A]" />
                  <span>Education</span>
                </h3>
                <div className="space-y-4">
                  {EDUCATION_TIMELINE.map((edu) => (
                    <div key={edu.degree} className="space-y-0.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[14px] font-semibold text-[#111318]">
                          {edu.degree}
                        </span>
                        <span className="text-xs tabular-nums text-[#646B7A] shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <div className="text-[13px] text-[#5A606E]">{edu.institution}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Competencies */}
              <div className="pt-6 border-t border-black/8">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646B7A] mb-4">
                  Core Competencies
                </h3>
                <div className="space-y-4">
                  {CORE_COMPETENCIES.map((group) => (
                    <div key={group.category} className="space-y-1.5">
                      <div className="text-xs font-semibold text-[#111318]">
                        {group.category}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {group.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-md bg-white border border-black/8 text-[12px] text-[#3B4250]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-black/8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#5A606E]">
                  <MapPin className="w-3.5 h-3.5 text-[#111318]" />
                  <span>{PROFILE_INFO.location} · IST (GMT+5:30)</span>
                </div>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111318] text-white text-xs font-medium hover:bg-[#232732] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Get in touch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {activeSection === 'works' && (
            <div className="space-y-6">
              <div className="flex items-center gap-1 p-1 bg-black/[0.04] rounded-lg w-fit">
                {(['All', 'GenAI', 'Vision', 'Research'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setWorkFilter(cat)}
                    className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      workFilter === cat
                        ? 'bg-white text-[#111318] shadow-sm'
                        : 'text-[#5A606E] hover:text-[#111318]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="space-y-5">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="group w-full text-left block rounded-xl overflow-hidden border border-black/8 bg-white hover:border-black/20 transition-colors cursor-pointer"
                  >
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#ECEEF2]">
                      <LiveMockupCard variant={project.liveMockupKey} />
                    </div>
                    <div className="p-4 flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs text-[#646B7A]">
                          {project.client} · {project.category} · {project.year}
                        </div>
                        <div className="font-editorial text-lg text-[#111318] mt-0.5">
                          {project.title}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#646B7A] group-hover:text-[#111318] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'research' && (
            <div className="space-y-6">
              <p className="text-[13.5px] leading-relaxed text-[#4B5262]">
                Peer-reviewed research exploring Vision Transformers, Explainable AI, and
                Convolutional Neural Networks across medical CT imaging and agricultural disease
                classification.
              </p>

              <div className="space-y-5">
                {RESEARCH_PUBLICATIONS.map((pub) => (
                  <article
                    key={pub.id}
                    className="rounded-xl border border-black/8 bg-white p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-[#2B548A] font-semibold">
                      <span className="flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{pub.type}</span>
                      </span>
                      <span className="tabular-nums text-[#646B7A]">{pub.year}</span>
                    </div>

                    <h3 className="font-editorial text-[19px] leading-snug text-[#111318]">
                      {pub.title}
                    </h3>

                    <div className="text-xs font-medium text-[#4B5262]">{pub.venue}</div>

                    <div className="text-[11px] font-medium text-[#646B7A] uppercase tracking-[0.1em]">
                      {pub.focus}
                    </div>

                    <ul className="space-y-1.5 pt-2 border-t border-black/6 text-[13px] leading-relaxed text-[#4B5262] list-disc pl-4">
                      {pub.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'contact' && (
            <div className="space-y-6">
              {/* Direct Resume Contact Details */}
              <div className="rounded-xl border border-black/8 bg-white p-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#646B7A]">
                  Direct Contact
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13px]">
                  <a
                    href={`mailto:${PROFILE_INFO.email}`}
                    className="flex items-center gap-2 text-[#111318] hover:text-[#2B548A] transition-colors truncate"
                  >
                    <Mail className="w-3.5 h-3.5 shrink-0 text-[#2B548A]" />
                    <span className="truncate">{PROFILE_INFO.email}</span>
                  </a>
                  <a
                    href="tel:+918869087750"
                    className="flex items-center gap-2 text-[#111318] hover:text-[#2B548A] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0 text-[#2B548A]" />
                    <span>{PROFILE_INFO.phone}</span>
                  </a>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-black/6 text-xs text-[#5A606E]">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#111318]" />
                    <span>{PROFILE_INFO.location}</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#F3F5F8] text-[#111318] font-medium">
                      GitHub
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#F3F5F8] text-[#111318] font-medium">
                      LinkedIn
                    </span>
                  </div>
                </div>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#111318] text-white mx-auto flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="font-editorial text-2xl text-[#111318]">
                    Thank you, {name.trim().split(' ')[0]}.
                  </h3>
                  <p className="text-sm text-[#5A606E] max-w-sm mx-auto leading-relaxed">
                    Your inquiry regarding{' '}
                    <span className="font-medium text-[#111318]">{selectedScope}</span> has been
                    noted. You can also reach me directly at{' '}
                    <a
                      href={`mailto:${PROFILE_INFO.email}`}
                      className="font-medium text-[#111318] underline"
                    >
                      {PROFILE_INFO.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setBrief('');
                    }}
                    className="mt-4 inline-flex items-center px-5 py-2.5 rounded-full border border-black/15 text-xs font-medium text-[#111318] hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#646B7A] mb-2.5">
                      Project Scope
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {SCOPES.map((scope) => (
                        <button
                          key={scope}
                          type="button"
                          onClick={() => setSelectedScope(scope)}
                          className={`px-3.5 py-2.5 rounded-lg text-xs font-medium text-left border transition-colors cursor-pointer ${
                            selectedScope === scope
                              ? 'bg-[#111318] text-white border-[#111318]'
                              : 'bg-white text-[#2A2F3A] border-black/10 hover:border-black/25'
                          }`}
                        >
                          {scope}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#4B5262] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/12 text-sm text-[#111318] placeholder:text-black/35 focus:outline-none focus:border-[#111318]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#4B5262] mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/12 text-sm text-[#111318] placeholder:text-black/35 focus:outline-none focus:border-[#111318]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-brief"
                        className="block text-xs font-medium text-[#4B5262] mb-1.5"
                      >
                        What are you building?
                      </label>
                      <textarea
                        id="contact-brief"
                        rows={4}
                        value={brief}
                        onChange={(e) => setBrief(e.target.value)}
                        placeholder="Share a quick overview of your AI/ML goals, dataset, or timeline..."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-black/12 text-sm text-[#111318] placeholder:text-black/35 focus:outline-none focus:border-[#111318] resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-5 rounded-full bg-[#111318] text-white text-sm font-medium hover:bg-[#1F232D] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Send inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onStartProject: () => void;
}

export function ProjectModal({ project, onClose, onStartProject }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#111318]/45 backdrop-blur-[4px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="w-full max-w-[780px] rounded-2xl bg-[#FAFBFD] text-[#111318] shadow-2xl border border-black/10 overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full bg-[#ECEEF2] overflow-hidden shrink-0">
          <LiveMockupCard variant={project.liveMockupKey} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 text-[#111318] shadow-md flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5 overflow-y-auto">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <div className="text-xs text-[#646B7A]">
                {project.client} · {project.category} · {project.year}
              </div>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#111318] mt-1">
                {project.title}
              </h3>
            </div>
            <span className="text-xs font-medium text-[#4B5262]">{project.role}</span>
          </div>

          <p className="text-[14.5px] leading-relaxed text-[#4B5262]">{project.summary}</p>

          {project.highlights && project.highlights.length > 0 && (
            <ul className="space-y-1.5 text-[13.5px] leading-relaxed text-[#4B5262] list-disc pl-4">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}

          {project.stack && project.stack.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-white border border-black/10 text-xs text-[#2A2F3A]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-black/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#646B7A]">Outcome</div>
              <div className="text-sm font-medium text-[#111318] mt-0.5">{project.outcome}</div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartProject();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#111318] text-white text-xs font-medium hover:bg-[#232732] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span>Discuss a similar project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
