import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { staggerContainer, staggerItem } from '../animations/motionPresets';
import { SectionHeader } from '../components/SectionHeader';
import { PROFILE } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <SectionHeader
        nodeCode="NODE_07 / COMMUNICATION"
        title="Establish Connection"
        subtitle="Have an internship opportunity, technical collaboration, or professional enquiry? Send a message or connect directly."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Direct Channels */}
        <motion.div
          variants={staggerItem}
          className="glass-panel flex flex-col justify-between gap-6 rounded-2xl p-6 sm:p-8 lg:col-span-5"
        >
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#00E5FF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF]" />
              {PROFILE.availability}
            </div>

            <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
              Let&apos;s build something secure together.
            </h3>

            <p className="text-sm leading-relaxed text-[#94A3B8]">
              Open to networking and cybersecurity internship opportunities,
              technical collaborations and professional conversations.
            </p>
          </div>

          <div className="space-y-3">
            {/* Email */}
            <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-400/15 bg-[#0A1425]/85 p-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex min-w-0 items-center gap-3 text-left"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#00E5FF]/30 bg-[#050914] text-[#00E5FF]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] tracking-widest text-[#94A3B8]">
                    EMAIL ADDRESS
                  </span>
                  <span className="block truncate text-sm font-medium text-[#F8FAFC] hover:text-[#00E5FF]">
                    {PROFILE.email}
                  </span>
                </div>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-400/20 text-[#94A3B8] transition hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[#00E5FF]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>

            {/* Phone & Location from CV */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 rounded-xl border border-slate-400/15 bg-[#0A1425]/85 p-3.5 transition hover:border-[#00E5FF]/40"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1769FF]/35 bg-[#050914] text-[#60A5FA]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] tracking-widest text-[#94A3B8]">
                    PHONE
                  </span>
                  <span className="block text-xs font-medium text-[#F8FAFC]">
                    {PROFILE.phone}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-slate-400/15 bg-[#0A1425]/85 p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#805BFF]/35 bg-[#050914] text-[#A78BFA]">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <span className="block font-mono text-[10px] tracking-widest text-[#94A3B8]">
                    LOCATION
                  </span>
                  <span className="block text-xs font-medium text-[#F8FAFC]">
                    {PROFILE.location}
                  </span>
                </div>
              </div>
            </div>

            {/* GitHub & LinkedIn */}
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-400/15 bg-[#0A1425]/85 px-4 py-3 text-sm font-medium text-[#F8FAFC] transition hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-[#00E5FF]" />
                  GitHub
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-400/15 bg-[#0A1425]/85 px-4 py-3 text-sm font-medium text-[#F8FAFC] transition hover:border-[#1769FF]/60 hover:text-[#60A5FA]"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[#60A5FA]" />
                  LinkedIn
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-[#94A3B8]" />
              </a>
            </div>
          </div>

          <div className="border-t border-slate-400/15 pt-4">
            <a
              href={PROFILE.cvUrl}
              download="Sanduni-Abeweera-CV.pdf"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 px-4 py-3 font-mono text-xs font-semibold tracking-wider text-[#00E5FF] transition hover:bg-[#00E5FF]/20"
            >
              <Download className="h-4 w-4" />
              DOWNLOAD CV (Sanduni-Abeweera-CV.pdf)
            </a>
          </div>
        </motion.div>

        {/* Right: Transmission Terminal Form */}
        <motion.div
          variants={staggerItem}
          className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="mb-5 flex items-center justify-between border-b border-slate-400/15 pb-4">
            <div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#00E5FF]">
                TRANSMISSION TERMINAL
              </span>
              <h3 className="font-display text-xl font-bold text-[#F8FAFC]">
                Secure Message Channel
              </h3>
            </div>
            <span className="hidden rounded-md border border-[#00E5FF]/25 bg-[#0A1425] px-2.5 py-1 font-mono text-[10px] text-[#00E5FF] sm:inline-block">
              MAILTO READY
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] tracking-wider text-[#94A3B8]">
                  FULL NAME
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-400/20 bg-[#0A1425]/90 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="font-mono text-[11px] tracking-wider text-[#94A3B8]">
                  EMAIL ADDRESS
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@example.com"
                  className="w-full rounded-xl border border-slate-400/20 bg-[#0A1425]/90 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="font-mono text-[11px] tracking-wider text-[#94A3B8]">
                SUBJECT
              </span>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="What would you like to discuss?"
                className="w-full rounded-xl border border-slate-400/20 bg-[#0A1425]/90 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-wider text-[#94A3B8]">
                  MESSAGE
                </span>
                <span className="font-mono text-[10px] text-[#94A3B8]">
                  {message.length} / 2000 CHARACTERS
                </span>
              </div>
              <textarea
                required
                rows={4}
                maxLength={2000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="w-full resize-none rounded-xl border border-slate-400/20 bg-[#0A1425]/90 px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="text-xs text-[#94A3B8]">
                {submitted
                  ? 'Email client triggered with your prepared message.'
                  : 'Your default email application will open with your message prepared for sending.'}
              </p>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#1769FF] px-6 py-3 font-mono text-xs font-bold tracking-[0.14em] text-[#050914] shadow-[0_0_24px_rgba(0,229,255,0.28)] transition hover:brightness-110"
              >
                <Send className="h-3.5 w-3.5" />
                SEND MESSAGE
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};
