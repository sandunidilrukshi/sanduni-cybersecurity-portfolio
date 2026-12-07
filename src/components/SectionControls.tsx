import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SECTIONS } from '../data/portfolioData';
import { SectionId } from '../types/portfolio';

interface SectionControlsProps {
  activeSection: SectionId;
  activeIndex: number;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSelectSection: (section: SectionId) => void;
}

export const SectionControls: React.FC<SectionControlsProps> = ({
  activeSection,
  activeIndex,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onSelectSection,
}) => {
  const prevSection = hasPrev ? SECTIONS[activeIndex - 1] : null;
  const nextSection = hasNext ? SECTIONS[activeIndex + 1] : null;
  const progressPercent = ((activeIndex + 1) / SECTIONS.length) * 100;

  return (
    <footer className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-400/10 bg-[#050914]/85 backdrop-blur-xl">
      {/* Top animated progress hairline */}
      <div className="h-[2px] w-full bg-slate-800/60">
        <motion.div
          className="h-full bg-gradient-to-r from-[#00E5FF] via-[#1769FF] to-[#805BFF]"
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Previous Button */}
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          aria-label={
            prevSection ? `Previous section: ${prevSection.label}` : 'No previous section'
          }
          className="inline-flex min-w-[96px] items-center gap-1.5 rounded-lg border border-slate-400/15 bg-[#0A1425]/80 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#F8FAFC] transition hover:border-[#00E5FF]/45 hover:text-[#00E5FF] disabled:cursor-not-allowed disabled:opacity-35 sm:min-w-[140px]"
        >
          <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            {prevSection ? prevSection.shortLabel : 'START'}
          </span>
        </button>

        {/* Progress Dots & Numeric Indicator */}
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[11px] tracking-widest text-[#94A3B8] md:inline">
            <span className="text-[#00E5FF]">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>{' '}
            / {String(SECTIONS.length).padStart(2, '0')}
          </span>

          <div
            role="tablist"
            aria-label="Section progress indicator"
            className="flex items-center gap-1.5"
          >
            {SECTIONS.map((section) => {
              const isActive = section.id === activeSection;
              return (
                <button
                  key={section.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Jump to ${section.label}`}
                  onClick={() => onSelectSection(section.id)}
                  className="group flex h-6 items-center px-0.5 focus:outline-none"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? 'w-7 bg-[#00E5FF] shadow-[0_0_12px_rgba(0,229,255,0.65)]'
                        : 'w-2 bg-slate-600 group-hover:w-3.5 group-hover:bg-slate-400'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span className="hidden font-mono text-[10px] tracking-widest text-[#94A3B8]/70 xl:inline">
            KEYS: ← → OR 1–7
          </span>
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={onNext}
          disabled={!hasNext}
          aria-label={
            nextSection ? `Next section: ${nextSection.label}` : 'End of sections'
          }
          className="inline-flex min-w-[96px] items-center justify-end gap-1.5 rounded-lg border border-slate-400/15 bg-[#0A1425]/80 px-3 py-1.5 font-mono text-[11px] tracking-wider text-[#F8FAFC] transition hover:border-[#00E5FF]/45 hover:text-[#00E5FF] disabled:cursor-not-allowed disabled:opacity-35 sm:min-w-[140px]"
        >
          <span className="truncate">
            {nextSection ? nextSection.shortLabel : 'END'}
          </span>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" />
        </button>
      </div>
    </footer>
  );
};
