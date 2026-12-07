import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  FileSearch,
  Github,
  Layers,
  Network,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { staggerContainer, staggerItem } from '../animations/motionPresets';
import { TiltCard } from '../animations/TiltCard';
import { SectionHeader } from '../components/SectionHeader';
import { PROJECTS } from '../data/portfolioData';
import { ProjectCategory, ProjectItem } from '../types/portfolio';

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem) => void;
}

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'ALL', label: 'ALL PROJECTS' },
  { id: 'NETWORKING', label: 'NETWORKING' },
  { id: 'CYBERSECURITY', label: 'CYBERSECURITY' },
  { id: 'DEVELOPMENT', label: 'DEVELOPMENT' },
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenProject,
}) => {
  const [filter, setFilter] = useState<ProjectCategory>('ALL');

  const filtered =
    filter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  const countFor = (cat: ProjectCategory) =>
    cat === 'ALL'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === cat).length;

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <SectionHeader
        nodeCode="NODE_04 / ENGINEERING PORTFOLIO"
        title="Featured Projects"
        subtitle="Exploring enterprise networking, infrastructure engineering, cybersecurity, and network tooling through hands-on technical projects."
      />

      {/* Category Filter Tabs */}
      <motion.div
        variants={staggerItem}
        role="group"
        aria-label="Filter projects by category"
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`relative rounded-xl border px-4 py-2 font-mono text-[11px] font-medium tracking-wider transition ${
                  active
                    ? 'border-[#00E5FF] text-[#050914]'
                    : 'border-slate-400/15 bg-[#0A1425]/75 text-[#94A3B8] hover:border-[#00E5FF]/40 hover:text-[#F8FAFC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-[11px] bg-gradient-to-r from-[#00E5FF] to-[#1769FF]"
                  />
                )}
                <span className="relative z-10">
                  {cat.label} ({String(countFor(cat.id)).padStart(2, '0')})
                </span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] tracking-widest text-[#94A3B8]">
          SHOWING {String(filtered.length).padStart(2, '0')} REPOSITORY RECORDS
        </span>
      </motion.div>

      {/* Project Grid */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((project, idx) => {
          const CategoryIcon =
            project.category === 'CYBERSECURITY'
              ? ShieldAlert
              : project.category === 'NETWORKING'
              ? Network
              : Layers;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="group"
            >
              <TiltCard className="h-full">
                <article
                  className={`glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-2xl p-5 ${
                    project.featured
                      ? 'border-[#00E5FF]/40 shadow-[0_0_32px_rgba(0,229,255,0.08)]'
                      : ''
                  }`}
                >
                  <div>
                    {/* Top Metadata */}
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00E5FF]/25 bg-[#0A1425] text-[#00E5FF]">
                          <CategoryIcon className="h-4 w-4" />
                        </span>
                        <div>
                          <span className="block font-mono text-[10px] tracking-[0.18em] text-[#00E5FF]">
                            {project.code}
                          </span>
                          <span className="block font-mono text-[10px] tracking-wider text-[#94A3B8]">
                            {project.subtitle}
                          </span>
                        </div>
                      </div>

                      {project.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#00E5FF]">
                          <Sparkles className="h-3 w-3" />
                          FEATURED
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC] transition-colors group-hover:text-[#00E5FF]">
                      {project.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-400/15 bg-[#0A1425] px-2 py-0.5 font-mono text-[11px] text-[#E2E8F0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-400/15 pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#805BFF]/35 bg-[#805BFF]/10 px-3 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#DDD6FE] transition hover:border-[#805BFF] hover:bg-[#805BFF]/20"
                    >
                      <FileSearch className="h-3.5 w-3.5" />
                      {project.caseStudy ? 'CASE STUDY' : 'DETAILS'}
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#00E5FF] transition hover:bg-[#00E5FF]/20"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GITHUB
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] tracking-wider text-[#94A3B8]">
                        CV ARCHIVE
                      </span>
                    )}
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};
