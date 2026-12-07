import React from 'react';
import { motion } from 'framer-motion';
import { staggerItem } from '../animations/motionPresets';

interface SectionHeaderProps {
  nodeCode: string;
  title: string;
  subtitle: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  nodeCode,
  title,
  subtitle,
}) => {
  return (
    <motion.div variants={staggerItem} className="mb-6 space-y-2 sm:mb-8">
      <div className="inline-flex items-center gap-2 rounded-full border border-[#00E5FF]/25 bg-[#00E5FF]/5 px-3 py-1">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00E5FF]" />
        <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#00E5FF]">
          {nodeCode}
        </span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      <p className="max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
        {subtitle}
      </p>
    </motion.div>
  );
};
