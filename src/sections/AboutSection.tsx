import React from 'react';
import { motion } from 'framer-motion';
import {
  Globe,
  GraduationCap,
  MapPin,
  Network,
  Shield,
  Sparkles,
} from 'lucide-react';
import { staggerContainer, staggerItem } from '../animations/motionPresets';
import { SectionHeader } from '../components/SectionHeader';
import { PROFILE } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <SectionHeader
        nodeCode="NODE_02 / PROFILE"
        title="About Me"
        subtitle="Academic foundation, technical focus, and professional profile in enterprise networking and cybersecurity."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Narrative & Soft Skills */}
        <motion.div
          variants={staggerItem}
          className="glass-panel flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-[#00E5FF]">
              <Network className="h-4 w-4" />
              PROFILE OVERVIEW
            </div>

            <p className="text-lg font-medium leading-relaxed text-[#F8FAFC] sm:text-xl">
              {PROFILE.aboutShort}
            </p>

            <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {PROFILE.aboutExtended}
            </p>
          </div>

          <div className="grid gap-4 border-t border-slate-400/15 pt-5 sm:grid-cols-2">
            {/* Languages */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#94A3B8]">
                <Globe className="h-3.5 w-3.5 text-[#00E5FF]" />
                LANGUAGES
              </div>
              <div className="flex flex-wrap gap-2">
                {PROFILE.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="rounded-lg border border-slate-400/15 bg-[#0A1425] px-3 py-1.5 font-mono text-xs text-[#F8FAFC]"
                  >
                    {lang.name}{' '}
                    <span className="text-[#00E5FF]">({lang.level})</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#94A3B8]">
                <Sparkles className="h-3.5 w-3.5 text-[#805BFF]" />
                CORE STRENGTHS
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PROFILE.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[#805BFF]/25 bg-[#805BFF]/10 px-2.5 py-1 font-mono text-[11px] text-[#E2E8F0]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Identity Card & Highlights */}
        <motion.div variants={staggerItem} className="space-y-4 lg:col-span-5">
          <div className="glass-panel flex items-center gap-4 rounded-2xl p-5">
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#00E5FF]/50 bg-[#0A1425]">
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
            <div className="min-w-0 space-y-1">
              <h3 className="truncate font-display text-lg font-bold text-[#F8FAFC]">
                {PROFILE.name}
              </h3>
              <p className="font-mono text-xs text-[#00E5FF]">
                {PROFILE.headlineTitle}
              </p>
              <p className="flex items-center gap-1.5 text-xs text-[#94A3B8]">
                <MapPin className="h-3.5 w-3.5 text-[#805BFF]" />
                {PROFILE.location}
              </p>
            </div>
          </div>

          <div className="grid gap-3">
            {PROFILE.highlights.map((item, index) => {
              const Icon =
                index === 0 ? GraduationCap : index === 1 ? Network : Shield;
              return (
                <div
                  key={item.label}
                  className="glass-panel glass-panel-hover flex items-start gap-4 rounded-2xl p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00E5FF]/25 bg-[#0A1425] text-[#00E5FF]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#00E5FF]">
                      {item.label}
                    </span>
                    <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
                      {item.value}
                    </h4>
                    <p className="text-xs text-[#94A3B8]">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
