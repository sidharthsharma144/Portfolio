import { useEffect, useState } from 'react';
import { PROJECTS } from './data/portfolioData';
import FloatingNav from './components/FloatingNav';
import PageNavRail from './components/PageNavRail';
import ProjectModal from './components/ProjectModal';
import ProjectFullWebsite from './components/ProjectFullWebsite';
import ResumeModal from './components/ResumeModal';
import InquiryModal from './components/InquiryModal';
import HeroPage from './pages/HeroPage';
import ProjectsPage from './pages/ProjectsPage';
import CapabilitiesPage from './pages/CapabilitiesPage';
import AboutProcessPage from './pages/AboutProcessPage';
import ExperienceStackPage from './pages/ExperienceStackPage';
import ContactPage from './pages/ContactPage';

const SECTION_IDS = [
  'page-hero',
  'page-projects',
  'page-capabilities',
  'page-process',
  'page-experience',
  'page-contact',
];

export default function App() {
  const [activePage, setActivePage] = useState('page-hero');
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [fullWebsiteProject, setFullWebsiteProject] = useState(null);
  const [stackFilter, setStackFilter] = useState('ALL');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [inquiryState, setInquiryState] = useState({ open: false, topic: '' });

  useEffect(() => {
    let rafId = null;

    const updateActiveSection = () => {
      rafId = null;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollTop <= 16) {
        setActivePage(SECTION_IDS[0]);
        return;
      }

      if (docHeight > vh && scrollTop + vh >= docHeight - 16) {
        setActivePage(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }

      const focusY = vh * 0.4;
      let bestId = SECTION_IDS[0];
      let bestScore = -1;

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const visibleTop = Math.max(0, rect.top);
        const visibleBottom = Math.min(vh, rect.bottom);
        const visiblePx = Math.max(0, visibleBottom - visibleTop);
        const coversFocus = rect.top <= focusY && rect.bottom >= focusY ? 1 : 0;
        const score = visiblePx + coversFocus * 24;

        if (score > bestScore) {
          bestScore = score;
          bestId = id;
        }
      }

      setActivePage(bestId);
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(scheduleUpdate)
        : null;
    if (resizeObserver) {
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver?.disconnect();
    };
  }, []);

  const openInquiry = (topic = '') => {
    setInquiryState({ open: true, topic });
  };

  return (
    <div className="min-h-screen bg-[#090909] text-[#f2f2f2]">
      <FloatingNav
        activePage={activePage}
        onOpenResume={() => setResumeOpen(true)}
        onOpenInquiry={openInquiry}
      />

      <PageNavRail activePage={activePage} />

      <main className="no-print w-full">
        <HeroPage
          onOpenInquiry={() => openInquiry('Full-Time Role')}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ProjectsPage
          onSelectProject={(project) => {
            setShowAllProjects(false);
            setSelectedProject(project);
          }}
        />
        <CapabilitiesPage onSelectService={(serviceTag) => openInquiry(serviceTag)} />
        <AboutProcessPage
          onSelectSkillCategory={(category) => {
            setStackFilter(category);
            document
              .getElementById('page-experience')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
        />
        <ExperienceStackPage
          activeFilter={stackFilter}
          onFilterChange={setStackFilter}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ContactPage
          onOpenInquiry={openInquiry}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>

      <ProjectModal
        key={selectedProject?.id || (showAllProjects ? 'archive' : 'closed')}
        project={selectedProject}
        projects={PROJECTS}
        showAll={showAllProjects}
        onClose={() => {
          setSelectedProject(null);
          setShowAllProjects(false);
        }}
        onSelectProject={(project) => {
          if (!project) {
            setSelectedProject(null);
            setShowAllProjects(true);
          } else {
            setShowAllProjects(false);
            setSelectedProject(project);
          }
        }}
        onOpenFullWebsite={(project) => {
          setSelectedProject(null);
          setShowAllProjects(false);
          setFullWebsiteProject(project);
        }}
        onContact={(topic) => openInquiry(topic)}
      />

      <ProjectFullWebsite
        project={fullWebsiteProject}
        projects={PROJECTS}
        onClose={() => setFullWebsiteProject(null)}
        onBackToDetails={() => {
          const current = fullWebsiteProject;
          setFullWebsiteProject(null);
          setShowAllProjects(false);
          setSelectedProject(current);
        }}
        onSwitchProject={(project) => setFullWebsiteProject(project)}
        onOpenInquiry={(topic) => {
          setFullWebsiteProject(null);
          openInquiry(topic);
        }}
      />

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onContact={(topic) => openInquiry(topic)}
      />

      {inquiryState.open && (
        <InquiryModal
          key={inquiryState.topic || 'default'}
          initialTopic={inquiryState.topic}
          onClose={() => setInquiryState({ open: false, topic: '' })}
        />
      )}
    </div>
  );
}
