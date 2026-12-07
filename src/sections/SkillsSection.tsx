import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Cpu,
  Database,
  Lock,
  Network,
  Router,
  Wrench,
} from 'lucide-react';
import { staggerContainer, staggerItem } from '../animations/motionPresets';
import { SectionHeader } from '../components/SectionHeader';
import { SKILL_GROUPS } from '../data/portfolioData';

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'network-engineering': Network,
  'routing-switching': Router,
  'network-security': Lock,
  'tools-technologies': Wrench,
  'programming-web': Code2,
  databases: Database,
};

const ACCENT_CLASSES: Record<
  'cyan' | 'blue' | 'violet',
  { border: string; text: string; bar: string; badge: string }
> = {
  cyan: {
    border: 'border-[#00E5FF]/35',
    text: 'text-[#00E5FF]',
    bar: 'from-[#00E5FF] to-[#1769FF]',
    badge: 'border-[#00E5FF]/25 bg-[#00E5FF]/10 text-[#00E5FF]',
  },
  blue: {
    border: 'border-[#1769FF]/40',
    text: 'text-[#60A5FA]',
    bar: 'from-[#1769FF] to-[#00E5FF]',
    badge: 'border-[#1769FF]/30 bg-[#1769FF]/15 text-[#93C5FD]',
  },
  violet: {
    border: 'border-[#805BFF]/40',
    text: 'text-[#A78BFA]',
    bar: 'from-[#805BFF] to-[#00E5FF]',
    badge: 'border-[#805BFF]/30 bg-[#805BFF]/15 text-[#DDD6FE]',
  },
};

const SHORT_TAB_LABELS: Record<string, string> = {
  'network-engineering': 'ENGINEERING',
  'routing-switching': 'ROUTING',
  'network-security': 'SECURITY',
  'tools-technologies': 'TOOLS',
  'programming-web': 'DEV & WEB',
  databases: 'DATABASES',
};

export const SkillsSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('ALL');

  const visibleGroups =
    selectedId === 'ALL'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selectedId);

  const totalTechnologies = SKILL_GROUPS.reduce(
    (sum, g) => sum + g.skills.length,
    0
  );

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <SectionHeader
        nodeCode="NODE_03 / TECHNICAL EXPERTISE"
        title="Technical Arsenal"
        subtitle="A collection of networking, infrastructure, cybersecurity, and software technologies explored through academic learning and practical projects."
      />

      {/* Interactive Domain Filter & Summary Matrix */}
      <motion.div
        variants={staggerItem}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedId('ALL')}
            className={`rounded-xl border px-3.5 py-2 font-mono text-[11px] tracking-wider transition ${
              selectedId === 'ALL'
                ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                : 'border-slate-400/15 bg-[#0A1425]/70 text-[#94A3B8] hover:text-[#F8FAFC]'
            }`}
          >
            ALL DOMAINS ({SKILL_GROUPS.length})
          </button>
          {SKILL_GROUPS.map((group) => {
            const active = selectedId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedId(group.id)}
                className={`rounded-xl border px-3 py-2 font-mono text-[11px] tracking-wider transition ${
                  active
                    ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                    : 'border-slate-400/15 bg-[#0A1425]/70 text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {group.number} · {SHORT_TAB_LABELS[group.id] ?? group.category}
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-slate-400/15 bg-[#0A1425]/80 px-3.5 py-2 font-mono text-[11px] text-[#94A3B8]">
          <Cpu className="h-3.5 w-3.5 text-[#00E5FF]" />
          <span>{totalTechnologies} VERIFIED CAPABILITIES</span>
        </div>
      </motion.div>

      {/* Skill Domain Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleGroups.map((group, idx) => {
          const Icon = GROUP_ICONS[group.id] ?? Network;
          const accent = ACCENT_CLASSES[group.accent];
          const coverageWidth = Math.min(100, Math.round((group.skills.length / 10) * 100));

          return (
            <motion.article
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl border p-5 ${accent.border}`}
            >
              <div>
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border bg-[#0A1425] ${accent.border} ${accent.text}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className={`font-mono text-[10px] tracking-[0.2em] ${accent.text}`}>
                        {group.number} // {group.subtitle.toUpperCase()}
                      </span>
                      <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                        {group.category}
                      </h3>
                    </div>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-md border border-slate-400/15 bg-[#0A1425] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                    {group.skills.length} ITEMS
                  </span>
                </div>

                <p className="mb-4 text-xs leading-relaxed text-[#94A3B8] sm:text-sm">
                  {group.description}
                </p>

                {/* Animated Domain Breadth Visualizer */}
                <div className="mb-4 space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[10px] text-[#94A3B8]">
                    <span>STACK COVERAGE</span>
                    <span className={accent.text}>{group.source.toUpperCase()}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#050914]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${coverageWidth}%` }}
                      transition={{ duration: 0.75, delay: 0.15 + idx * 0.06 }}
                      className={`h-full rounded-full bg-gradient-to-r ${accent.bar}`}
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] ${accent.badge}`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>
    </motion.div>
  );
};
