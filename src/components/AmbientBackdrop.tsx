import React from 'react';

/**
 * Layered futuristic ambient lighting and tactical cyber grid.
 */
export const AmbientBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="cyber-grid absolute inset-0 opacity-85" />
      <div className="absolute -left-40 -top-40 h-[540px] w-[540px] rounded-full bg-[#1769FF]/15 blur-[140px]" />
      <div className="absolute -right-32 top-1/4 h-[460px] w-[460px] rounded-full bg-[#00E5FF]/10 blur-[140px]" />
      <div className="absolute bottom-[-180px] left-1/3 h-[480px] w-[480px] rounded-full bg-[#805BFF]/12 blur-[150px]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#050914_95%)]" />
    </div>
  );
};
