import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { BootLoader } from './animations/BootLoader';
import { NetworkCanvas } from './animations/NetworkCanvas';
import { sectionTransitionVariants } from './animations/motionPresets';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { Navbar } from './components/Navbar';
import { ProjectCaseStudyModal } from './components/ProjectCaseStudyModal';
import { SectionControls } from './components/SectionControls';
import { useSectionNavigation } from './hooks/useSectionNavigation';
import { AboutSection } from './sections/AboutSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectItem } from './types/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const {
    activeSection,
    activeIndex,
    direction,
    hasPrev,
    hasNext,
    goToSection,
    goNext,
    goPrev,
  } = useSectionNavigation({
    isModalOpen: selectedProject !== null,
  });

  const renderSection = () => {
    switch (activeSection) {
      case 'home':
        return <HeroSection onNavigate={goToSection} />;
      case 'about':
        return <AboutSection />;
      case 'skills':
        return <SkillsSection />;
      case 'projects':
        return <ProjectsSection onOpenProject={setSelectedProject} />;
      case 'education':
        return <EducationSection />;
      case 'certifications':
        return <CertificationsSection />;
      case 'contact':
        return <ContactSection />;
      default:
        return <HeroSection onNavigate={goToSection} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-dvh w-full overflow-hidden bg-[#050914] text-[#F8FAFC]">
        <BootLoader />
        <AmbientBackdrop />
        <NetworkCanvas />

        <Navbar
          activeSection={activeSection}
          onSelectSection={goToSection}
        />

        {/* Full-screen interactive section viewport */}
        <main
          aria-live="polite"
          className="relative z-10 h-dvh pt-16 pb-14"
        >
          <div className="relative h-full w-full overflow-hidden">
            <AnimatePresence mode="sync" initial={false} custom={direction}>
              <motion.section
                key={activeSection}
                custom={direction}
                variants={sectionTransitionVariants}
                initial="enter"
                animate="center"
                exit="exit"
                aria-label={activeSection}
                className="panel-scroll absolute inset-0 overflow-y-auto overflow-x-hidden"
              >
                {renderSection()}
              </motion.section>
            </AnimatePresence>
          </div>
        </main>

        <SectionControls
          activeSection={activeSection}
          activeIndex={activeIndex}
          hasPrev={hasPrev}
          hasNext={hasNext}
          onPrev={goPrev}
          onNext={goNext}
          onSelectSection={goToSection}
        />

        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
