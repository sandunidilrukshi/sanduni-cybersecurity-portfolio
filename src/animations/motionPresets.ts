import { Variants } from 'framer-motion';

export const CYBER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const sectionTransitionVariants: Variants = {
  enter: (direction: number) => ({
    opacity: 0,
    y: direction >= 0 ? 28 : -28,
    scale: 0.985,
    filter: 'blur(6px)',
  }),
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.48,
      ease: CYBER_EASE,
    },
  },
  exit: (direction: number) => ({
    opacity: 0,
    y: direction >= 0 ? -24 : 24,
    scale: 0.985,
    filter: 'blur(4px)',
    transition: {
      duration: 0.32,
      ease: CYBER_EASE,
    },
  }),
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.08,
    },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: CYBER_EASE,
    },
  },
};
