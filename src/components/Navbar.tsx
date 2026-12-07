import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Download,
  Github,
  Linkedin,
  Menu,
  Shield,
  X,
} from 'lucide-react';
import { PROFILE, SECTIONS } from '../data/portfolioData';
import { SectionId } from '../types/portfolio';

interface NavbarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onSelectSection,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleSelect = (id: SectionId) => {
    onSelectSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-400/10 bg-[#050914]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            aria-label="Go to Home section"
            className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00E5FF]/35 bg-[#0A1425] text-[#00E5FF] shadow-[0_0_20px_rgba(0,229,255,0.14)] transition group-hover:border-[#00E5FF]/70">
              <Shield className="h-4 w-4" />
            </span>
            <div className="flex flex-col">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#F8FAFC]">
                {PROFILE.brandHandle}
              </span>
              <span className="hidden items-center gap-1.5 font-mono text-[10px] tracking-widest text-[#00E5FF] sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF]" />
                NODE ONLINE
              </span>
            </div>
          </button>

          {/* Desktop Section Nav */}
          <nav
            aria-label="Primary sections"
            className="hidden items-center gap-1 rounded-full border border-slate-400/15 bg-[#0A1425]/75 p-1 lg:flex"
          >
            {SECTIONS.map((section) => {
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleSelect(section.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] ${
                    isActive
                      ? 'text-[#050914]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00E5FF] via-[#38BDF8] to-[#1769FF] shadow-[0_0_20px_rgba(0,229,255,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{section.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Actions & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-400/15 bg-[#0A1425]/70 text-[#94A3B8] transition hover:border-[#00E5FF]/45 hover:text-[#00E5FF] sm:flex"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-400/15 bg-[#0A1425]/70 text-[#94A3B8] transition hover:border-[#00E5FF]/45 hover:text-[#00E5FF] sm:flex"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.cvUrl}
              download="Sanduni-Abeweera-CV.pdf"
              className="hidden items-center gap-2 rounded-lg border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wider text-[#00E5FF] transition hover:bg-[#00E5FF]/20 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" />
              CV
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/20 bg-[#0A1425] text-[#F8FAFC] transition hover:border-[#00E5FF]/50 lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#050914] lg:hidden"
          >
            <div className="flex h-16 items-center justify-between border-b border-slate-400/10 px-4 sm:px-6">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#F8FAFC]">
                {PROFILE.brandHandle}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/20 bg-[#0A1425] text-[#F8FAFC]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <motion.nav
              aria-label="Mobile sections"
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="flex h-[calc(100dvh-4rem)] flex-col justify-between overflow-y-auto px-6 py-6"
            >
              <div className="space-y-2">
                {SECTIONS.map((section) => {
                  const isActive = activeSection === section.id;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => handleSelect(section.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-left transition ${
                        isActive
                          ? 'border-[#00E5FF]/50 bg-[#00E5FF]/10 text-[#F8FAFC]'
                          : 'border-slate-400/10 bg-[#0A1425]/60 text-[#94A3B8] hover:border-slate-400/30 hover:text-[#F8FAFC]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#00E5FF]">
                          {section.code}
                        </span>
                        <span className="font-display text-base font-semibold tracking-wide">
                          {section.label}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-[#94A3B8]">
                        {section.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-slate-400/15 pt-5">
                <a
                  href={PROFILE.cvUrl}
                  download="Sanduni-Abeweera-CV.pdf"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#1769FF] px-4 py-3 font-mono text-xs font-semibold tracking-wider text-[#050914]"
                >
                  <Download className="h-4 w-4" />
                  DOWNLOAD CV
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-400/20 bg-[#0A1425] text-[#F8FAFC]"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-400/20 bg-[#0A1425] text-[#F8FAFC]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
