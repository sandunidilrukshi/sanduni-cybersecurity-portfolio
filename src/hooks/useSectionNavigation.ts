import { useCallback, useEffect, useState } from 'react';
import { SECTIONS } from '../data/portfolioData';
import { SectionId } from '../types/portfolio';

const VALID_IDS = new Set<SectionId>(SECTIONS.map((s) => s.id));

function readHashSection(): SectionId {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace('#', '').toLowerCase() as SectionId;
  return VALID_IDS.has(raw) ? raw : 'home';
}

interface UseSectionNavigationOptions {
  isModalOpen?: boolean;
}

/**
 * Manages full-screen section navigation, direction tracking for transitions,
 * URL hash synchronization, and accessible keyboard shortcuts.
 */
export function useSectionNavigation({
  isModalOpen = false,
}: UseSectionNavigationOptions = {}) {
  const [activeSection, setActiveSection] = useState<SectionId>(readHashSection);
  const [direction, setDirection] = useState<number>(1);

  const activeIndex = SECTIONS.findIndex((s) => s.id === activeSection);

  const goToSection = useCallback(
    (target: SectionId) => {
      if (target === activeSection) return;
      const nextIndex = SECTIONS.findIndex((s) => s.id === target);
      if (nextIndex === -1) return;
      setDirection(nextIndex > activeIndex ? 1 : -1);
      setActiveSection(target);
      if (typeof window !== 'undefined') {
        window.history.replaceState(null, '', `#${target}`);
      }
    },
    [activeIndex, activeSection]
  );

  const goNext = useCallback(() => {
    if (activeIndex < SECTIONS.length - 1) {
      goToSection(SECTIONS[activeIndex + 1].id);
    }
  }, [activeIndex, goToSection]);

  const goPrev = useCallback(() => {
    if (activeIndex > 0) {
      goToSection(SECTIONS[activeIndex - 1].id);
    }
  }, [activeIndex, goToSection]);

  useEffect(() => {
    const onHashChange = () => {
      const next = readHashSection();
      if (next !== activeSection) {
        const nextIndex = SECTIONS.findIndex((s) => s.id === next);
        setDirection(nextIndex >= activeIndex ? 1 : -1);
        setActiveSection(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [activeIndex, activeSection]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isModalOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ((e.target as HTMLElement | null)?.isContentEditable) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSection(SECTIONS[0].id);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSection(SECTIONS[SECTIONS.length - 1].id);
      } else if (/^[1-7]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const idx = Number(e.key) - 1;
        if (SECTIONS[idx]) {
          e.preventDefault();
          goToSection(SECTIONS[idx].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, goToSection, isModalOpen]);

  return {
    activeSection,
    activeIndex,
    direction,
    sections: SECTIONS,
    hasPrev: activeIndex > 0,
    hasNext: activeIndex < SECTIONS.length - 1,
    goToSection,
    goNext,
    goPrev,
  };
}
