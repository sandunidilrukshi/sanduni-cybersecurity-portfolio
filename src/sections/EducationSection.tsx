import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  Building2,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Users,
} from 'lucide-react';
import { staggerContainer, staggerItem } from '../animations/motionPresets';
import { SectionHeader } from '../components/SectionHeader';
import { EDUCATION, EXPERIENCES, REFERENCES } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  const [showRefs, setShowRefs] = useState(false);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <SectionHeader
        nodeCode="NODE_05 / ACADEMIC & JOURNEY"
        title="Education & Experience"
        subtitle="Academic foundation at the University of Sri Jayewardenepura alongside industry exposure and university leadership."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Academic Timeline */}
        <motion.div variants={staggerItem} className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#00E5FF]">
            <GraduationCap className="h-4 w-4" />
            ACADEMIC FOUNDATION
          </div>

          <div className="relative space-y-4 pl-6 before:absolute before:bottom-2 before:left-[7px] before:top-2 before:w-px before:bg-gradient-to-b before:from-[#00E5FF] before:via-[#1769FF] before:to-[#805BFF]/30">
            {EDUCATION.map((edu) => (
              <article
                key={edu.id}
                className="glass-panel glass-panel-hover relative rounded-2xl p-5 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-6 h-3 w-3 rounded-full border-2 border-[#050914] bg-[#00E5FF] shadow-[0_0_12px_#00E5FF]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md border border-[#00E5FF]/30 bg-[#00E5FF]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#00E5FF]">
                    {edu.period}
                  </span>
                  {edu.metric && (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#805BFF]/35 bg-[#805BFF]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#DDD6FE]">
                      <Award className="h-3 w-3 text-[#A78BFA]" />
                      {edu.metric}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                  {edu.degree}
                </h3>

                <p className="mt-1 flex items-center gap-1.5 text-sm font-medium text-[#00E5FF]">
                  <Building2 className="h-4 w-4 shrink-0" />
                  <span>
                    {edu.institution}
                    {edu.faculty ? ` · ${edu.faculty}` : ''}
                  </span>
                </p>

                {edu.specialization && (
                  <p className="mt-1.5 font-mono text-xs text-[#E2E8F0]">
                    Specialization: {edu.specialization}
                  </p>
                )}

                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                  {edu.description}
                </p>
              </article>
            ))}
          </div>
        </motion.div>

        {/* Right: Industry Exposure, Community & Academic References */}
        <motion.div variants={staggerItem} className="space-y-4 lg:col-span-6">
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#805BFF]">
            <Briefcase className="h-4 w-4" />
            EXPERIENCE & COMMUNITY
          </div>

          <div className="grid gap-3">
            {EXPERIENCES.map((exp) => {
              const isIndustry = exp.category === 'INDUSTRY EXPOSURE';
              return (
                <article
                  key={exp.id}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span
                        className={`font-mono text-[10px] tracking-[0.2em] ${
                          isIndustry ? 'text-[#00E5FF]' : 'text-[#A78BFA]'
                        }`}
                      >
                        {exp.category}
                      </span>
                      <h3 className="mt-1 font-display text-base font-bold text-[#F8FAFC] sm:text-lg">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-[#E2E8F0]">
                        {exp.organization}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-400/15 bg-[#0A1425] text-[#00E5FF]">
                      {isIndustry ? (
                        <Briefcase className="h-4 w-4" />
                      ) : (
                        <Users className="h-4 w-4 text-[#A78BFA]" />
                      )}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                    {exp.description}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Academic References Accordion from CV */}
          <div className="glass-panel rounded-2xl p-4 sm:p-5">
            <button
              type="button"
              onClick={() => setShowRefs((prev) => !prev)}
              aria-expanded={showRefs}
              className="flex w-full items-center justify-between text-left"
            >
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#00E5FF]">
                  CV VERIFIED CONTACTS
                </span>
                <h4 className="font-display text-sm font-semibold text-[#F8FAFC]">
                  Academic References ({REFERENCES.length})
                </h4>
              </div>
              {showRefs ? (
                <ChevronUp className="h-4 w-4 text-[#00E5FF]" />
              ) : (
                <ChevronDown className="h-4 w-4 text-[#94A3B8]" />
              )}
            </button>

            {showRefs && (
              <div className="mt-4 grid gap-3 border-t border-slate-400/15 pt-4 sm:grid-cols-2">
                {REFERENCES.map((ref) => (
                  <div
                    key={ref.email}
                    className="rounded-xl border border-slate-400/15 bg-[#0A1425]/80 p-3.5 text-xs"
                  >
                    <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                      {ref.name}
                    </p>
                    <p className="text-[#00E5FF]">{ref.role}</p>
                    <p className="mt-1 text-[#94A3B8]">{ref.department}</p>
                    <div className="mt-2 space-y-0.5 font-mono text-[11px] text-[#E2E8F0]">
                      <p>{ref.phone}</p>
                      <a
                        href={`mailto:${ref.email}`}
                        className="block text-[#00E5FF] hover:underline"
                      >
                        {ref.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
