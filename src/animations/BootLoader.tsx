import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface BootLoaderProps {
  onComplete?: () => void;
}

/**
 * Brief cinematic security-handshake page loader.
 * Respects reduced-motion and allows instant skip.
 */
export const BootLoader: React.FC<BootLoaderProps> = ({ onComplete }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(!reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      onComplete?.();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 950);

    return () => window.clearTimeout(timer);
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.42, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050914] px-6"
          aria-label="Loading portfolio"
        >
          <div className="relative flex flex-col items-center gap-5 text-center">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#00E5FF]/40 bg-[#0A1425] shadow-[0_0_35px_rgba(0,229,255,0.22)]"
            >
              <ShieldCheck className="h-8 w-8 text-[#00E5FF]" />
            </motion.div>

            <div className="space-y-1.5">
              <p className="font-mono text-xs tracking-[0.28em] text-[#00E5FF]">
                ESTABLISHING SECURE TOPOLOGY
              </p>
              <p className="font-display text-lg font-semibold tracking-wider text-[#F8FAFC]">
                SANDUNI ABEAWEERA
              </p>
            </div>

            <div className="h-1 w-52 overflow-hidden rounded-full bg-[#0A1425]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#00E5FF] via-[#1769FF] to-[#805BFF]"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete?.();
              }}
              className="mt-2 font-mono text-[11px] tracking-widest text-[#94A3B8] transition hover:text-[#00E5FF]"
            >
              SKIP INTRO
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
