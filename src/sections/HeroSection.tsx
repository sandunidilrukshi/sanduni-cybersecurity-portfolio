import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  CYBER_EASE,
  staggerContainer,
  staggerItem,
} from '../animations/motionPresets';
import { PROFILE } from '../data/portfolioData';
import { SectionId } from '../types/portfolio';

interface HeroSectionProps {
  onNavigate: (section: SectionId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const nameWords = PROFILE.name.split(' ');

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="mx-auto flex min-h-full max-w-7xl flex-col justify-center px-4 py-4 sm:px-6 sm:py-6 lg:px-8"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12">
        {/* Left / Main Identity Column */}
        <div className="order-2 space-y-5 lg:order-1 lg:col-span-7 xl:col-span-8">
          <motion.div
            variants={staggerItem}
            className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#00E5FF]/30 bg-[#0A1425]/85 px-3.5 py-1.5 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00E5FF] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00E5FF]" />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#00E5FF]">
              CORE NODE ONLINE · {PROFILE.headlineTitle.toUpperCase()}
            </span>
          </motion.div>

          {/* Hero Name - Most Prominent Element */}
          <div className="space-y-3">
            <h1 className="font-display text-[clamp(2.6rem,5.9vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.03em] text-[#F8FAFC]">
              {nameWords.map((word, wordIndex) => (
                <span
                  key={word}
                  className="mr-3.5 inline-block overflow-hidden align-top sm:mr-4"
                >
                  <motion.span
                    initial={{ y: '105%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.1 + wordIndex * 0.14,
                      ease: CYBER_EASE,
                    }}
                    className={`inline-block ${
                      wordIndex === 1
                        ? 'bg-gradient-to-r from-[#F8FAFC] via-[#00E5FF] to-[#805BFF] bg-clip-text text-transparent drop-shadow-[0_0_28px_rgba(0,229,255,0.28)]'
                        : 'drop-shadow-[0_0_22px_rgba(0,229,255,0.16)]'
                    }`}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* Positioning Strip */}
            <motion.div
              variants={staggerItem}
              className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs font-medium tracking-[0.16em] text-[#00E5FF] sm:text-sm"
            >
              {PROFILE.positioning.map((item, idx) => (
                <React.Fragment key={item}>
                  <span className="uppercase">{item}</span>
                  {idx < PROFILE.positioning.length - 1 && (
                    <span className="text-[#805BFF]" aria-hidden="true">
                      //
                    </span>
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* Existing Introduction */}
          <motion.p
            variants={staggerItem}
            className="max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base lg:text-lg"
          >
            {PROFILE.aboutShort}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            variants={staggerItem}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#00E5FF] via-[#22D3EE] to-[#1769FF] px-6 py-3 font-mono text-xs font-bold tracking-[0.14em] text-[#050914] shadow-[0_0_28px_rgba(0,229,255,0.32)] transition hover:scale-[1.02] hover:shadow-[0_0_38px_rgba(0,229,255,0.5)] active:scale-[0.99]"
            >
              <Terminal className="h-4 w-4" />
              VIEW PROJECTS
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href={PROFILE.cvUrl}
              download="Sanduni-Abeweera-CV.pdf"
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#00E5FF]/40 bg-[#0A1425]/85 px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-[#F8FAFC] transition hover:border-[#00E5FF] hover:bg-[#00E5FF]/10 hover:text-[#00E5FF]"
            >
              <Download className="h-4 w-4 text-[#00E5FF]" />
              DOWNLOAD CV
            </a>
          </motion.div>

          {/* Verified Direct Channels */}
          <motion.div
            variants={staggerItem}
            className="flex flex-wrap items-center gap-2.5 pt-1"
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-400/15 bg-[#0A1425]/75 px-3.5 py-2 font-mono text-xs text-[#94A3B8] transition hover:border-[#00E5FF]/45 hover:text-[#F8FAFC]"
            >
              <Github className="h-4 w-4 text-[#00E5FF]" />
              GitHub
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-400/15 bg-[#0A1425]/75 px-3.5 py-2 font-mono text-xs text-[#94A3B8] transition hover:border-[#1769FF]/60 hover:text-[#F8FAFC]"
            >
              <Linkedin className="h-4 w-4 text-[#1769FF]" />
              LinkedIn
            </a>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-400/15 bg-[#0A1425]/75 px-3.5 py-2 font-mono text-xs text-[#94A3B8] transition hover:border-[#805BFF]/60 hover:text-[#F8FAFC]"
            >
              <Mail className="h-4 w-4 text-[#805BFF]" />
              {PROFILE.email}
            </a>
          </motion.div>
        </div>

        {/* Right / Original Profile Photograph Node */}
        <motion.div
          variants={staggerItem}
          className="order-1 flex flex-col items-center justify-center lg:order-2 lg:col-span-5 xl:col-span-4"
        >
          <div className="relative flex h-[250px] w-[250px] items-center justify-center sm:h-[300px] sm:w-[300px] xl:h-[332px] xl:w-[332px]">
            {/* Ambient radial glow */}
            <div
              aria-hidden="true"
              className="animate-pulse-ring absolute inset-3 rounded-full bg-gradient-to-tr from-[#00E5FF]/25 via-[#1769FF]/20 to-[#805BFF]/25 blur-2xl"
            />

            {/* Outer rotating telemetry ring */}
            <div
              aria-hidden="true"
              className="animate-orbit-slow absolute inset-0 rounded-full border border-dashed border-[#00E5FF]/35"
            />

            {/* Inner counter-rotating ring */}
            <div
              aria-hidden="true"
              className="animate-orbit-reverse absolute inset-4 rounded-full border border-[#805BFF]/30"
            >
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#00E5FF] shadow-[0_0_12px_#00E5FF]" />
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#805BFF] shadow-[0_0_12px_#805BFF]" />
            </div>

            {/* Original Profile Photograph */}
            <div className="relative z-10 h-48 w-48 overflow-hidden rounded-full border-2 border-[#00E5FF]/65 bg-[#0A1425] p-1.5 shadow-[0_0_45px_rgba(0,229,255,0.22)] sm:h-56 sm:w-56 xl:h-64 xl:w-64">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#0A1425]">
                <img
                  src={PROFILE.profileImage}
                  alt={PROFILE.profileAlt}
                  decoding="async"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fallbackApplied) return;
                    img.dataset.fallbackApplied = 'true';
                    img.src =
                      'https://network-cyber-portfolio.vercel.app/profile.jpg';
                  }}
                  className="h-full w-full scale-[1.04] object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Cleanly Anchored Status Badge Below Orbital Frame */}
          <div className="glass-panel mt-3 inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/35 px-4 py-1.5 shadow-lg">
            <ShieldCheck className="h-3.5 w-3.5 text-[#00E5FF]" />
            <span className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#F8FAFC]">
              USJ · BICT (NETWORK TECH)
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Telemetry Strip */}
      <motion.div
        variants={staggerItem}
        className="mt-6 grid gap-3 border-t border-slate-400/10 pt-5 sm:grid-cols-3 lg:mt-8"
      >
        {PROFILE.highlights.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() =>
              onNavigate(item.label === 'EDUCATION' ? 'education' : 'about')
            }
            className="glass-panel glass-panel-hover flex flex-col items-start rounded-xl px-4 py-3 text-left"
          >
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#00E5FF]">
              {item.label}
            </span>
            <span className="mt-0.5 font-display text-sm font-semibold text-[#F8FAFC]">
              {item.value}
            </span>
            <span className="mt-0.5 text-xs text-[#94A3B8]">{item.detail}</span>
          </button>
        ))}
      </motion.div>
    </motion.div>
  );
};
