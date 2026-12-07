import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BadgeCheck,
  Calendar,
  ExternalLink,
  Info,
  ShieldCheck,
} from 'lucide-react';
import { staggerContainer, staggerItem } from '../animations/motionPresets';
import { TiltCard } from '../animations/TiltCard';
import { SectionHeader } from '../components/SectionHeader';
import { CERTIFICATIONS } from '../data/portfolioData';

type CertFilter = 'ALL' | 'Certification' | 'Workshop';

export const CertificationsSection: React.FC = () => {
  const [filter, setFilter] = useState<CertFilter>('ALL');

  const items =
    filter === 'ALL'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.type === filter);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <SectionHeader
        nodeCode="NODE_06 / CREDENTIALS & DEVELOPMENT"
        title="Certifications & Workshops"
        subtitle="Verified professional certifications from Cisco Networking Academy and HP LIFE (from CV), alongside academic workshop participation."
      />

      {/* Filter Pills */}
      <motion.div
        variants={staggerItem}
        className="mb-6 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex flex-wrap gap-2">
          {(['ALL', 'Certification', 'Workshop'] as CertFilter[]).map((tab) => {
            const active = filter === tab;
            const count =
              tab === 'ALL'
                ? CERTIFICATIONS.length
                : CERTIFICATIONS.filter((c) => c.type === tab).length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-xl border px-4 py-2 font-mono text-[11px] font-medium tracking-wider transition ${
                  active
                    ? 'border-[#00E5FF] bg-[#00E5FF]/15 text-[#00E5FF]'
                    : 'border-slate-400/15 bg-[#0A1425]/75 text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {tab.toUpperCase()} ({String(count).padStart(2, '0')})
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-slate-400/15 bg-[#0A1425]/75 px-3.5 py-2 font-mono text-[11px] text-[#94A3B8]">
          <Info className="h-3.5 w-3.5 text-[#00E5FF]" />
          <span>External verification URLs were not included in source CV</span>
        </div>
      </motion.div>

      {/* Certifications Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((cert, idx) => {
          const isCisco = cert.issuer.includes('Cisco');
          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group"
            >
              <TiltCard className="h-full">
                <article className="glass-panel glass-panel-hover flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border bg-[#0A1425] ${
                          isCisco
                            ? 'border-[#00E5FF]/40 text-[#00E5FF]'
                            : 'border-[#805BFF]/40 text-[#A78BFA]'
                        }`}
                      >
                        {cert.type === 'Certification' ? (
                          <ShieldCheck className="h-5 w-5" />
                        ) : (
                          <BadgeCheck className="h-5 w-5" />
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/20 bg-[#0A1425] px-3 py-1 font-mono text-[10px] tracking-wider text-[#E2E8F0]">
                        <Calendar className="h-3 w-3 text-[#00E5FF]" />
                        {cert.date}
                      </span>
                    </div>

                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#00E5FF]">
                      {cert.issuer.toUpperCase()}
                    </span>

                    <h3 className="mt-1 font-display text-lg font-bold text-[#F8FAFC] transition-colors group-hover:text-[#00E5FF]">
                      {cert.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      {cert.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-400/15 pt-4">
                    <span className="font-mono text-[10px] tracking-wider text-[#94A3B8]">
                      SOURCE: {cert.source.toUpperCase()}
                    </span>

                    {cert.verificationUrl ? (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#00E5FF] hover:underline"
                      >
                        VERIFY
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span
                        title={cert.verificationNote}
                        className="rounded-md border border-slate-400/15 bg-[#0A1425] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8]"
                      >
                        NO URL PROVIDED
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
