import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Github, Layers, ShieldAlert, X } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050914]/82 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel panel-scroll max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#00E5FF]/30 p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-400/15 pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-[#00E5FF]">
                    {project.code}
                  </span>
                  <span className="rounded-full border border-[#805BFF]/40 bg-[#805BFF]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-[#C4B5FD]">
                    {project.subtitle}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-[#F8FAFC]"
                >
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-400/20 bg-[#0A1425] text-[#94A3B8] transition hover:border-[#00E5FF]/50 hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-6">
              <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {project.description}
              </p>

              {/* Technologies */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] tracking-widest text-[#94A3B8]">
                  <Layers className="h-3.5 w-3.5 text-[#00E5FF]" />
                  TECHNOLOGIES & STACK
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-400/20 bg-[#0A1425] px-3 py-1 font-mono text-xs text-[#F8FAFC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Technical Breakdown */}
              {project.caseStudy && project.caseStudy.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-[#00E5FF]">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    TECHNICAL BREAKDOWN
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.caseStudy.map((step) => (
                      <div
                        key={step.number}
                        className="rounded-xl border border-slate-400/15 bg-[#0A1425]/70 p-3.5"
                      >
                        <div className="mb-1 flex items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-[#00E5FF]">
                            {step.number}
                          </span>
                          <span className="font-mono text-xs font-semibold tracking-wider text-[#F8FAFC]">
                            {step.label}
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-[#94A3B8]">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {project.sourceNote && (
                <p className="rounded-xl border border-amber-400/20 bg-amber-500/5 px-4 py-3 font-mono text-xs text-amber-200/90">
                  {project.sourceNote}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/15 pt-5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#1769FF] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#050914] transition hover:brightness-110"
                  >
                    <Github className="h-4 w-4" />
                    VIEW ON GITHUB
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[#94A3B8]">
                    Repository URL not provided in original CV
                  </span>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-400/20 px-4 py-2 font-mono text-xs tracking-wider text-[#94A3B8] transition hover:border-slate-400/40 hover:text-[#F8FAFC]"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
