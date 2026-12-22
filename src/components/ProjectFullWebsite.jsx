import { useEffect, useRef } from 'react';
import { SparkleIcon } from './Icons';
import KinfolkSite from './websites/KinfolkSite';
import WoodcraftSite from './websites/WoodcraftSite';
import GazuSite from './websites/GazuSite';
import SentinelSite from './websites/SentinelSite';
import PulseOpsSite from './websites/PulseOpsSite';
import ApiForgeSite from './websites/ApiForgeSite';

export default function ProjectFullWebsite({
  project,
  projects,
  onClose,
  onBackToDetails,
  onSwitchProject,
  onOpenInquiry,
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!project) return null;

  const idx = projects.findIndex((p) => p.id === project.id);
  const prevProject = idx > -1 ? projects[(idx - 1 + projects.length) % projects.length] : null;
  const nextProject = idx > -1 ? projects[(idx + 1) % projects.length] : null;

  const switchAndResetScroll = (targetProject) => {
    onSwitchProject(targetProject);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div
      ref={scrollRef}
      className="no-print fixed inset-0 z-50 overflow-y-auto bg-[#070707] text-[#f2f2f2]"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} full website preview`}
    >
      {/* Persistent Portfolio Return & Switcher Bar */}
      <div className="sticky top-0 z-50 h-10 bg-black/95 backdrop-blur-md border-b border-[#242424] px-4 sm:px-6 flex items-center justify-between gap-3 text-[10px] uppercase tracking-[0.15em]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="text-white hover:text-[#d91e24] font-semibold transition-colors shrink-0 cursor-pointer"
          >
            ← BACK TO PORTFOLIO
          </button>
          <span className="text-[#333] hidden sm:inline">|</span>
          <button
            type="button"
            onClick={onBackToDetails}
            className="hidden sm:inline text-[#9b9b9b] hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            PROJECT DETAILS
          </button>
        </div>

        <div className="hidden md:flex items-center gap-2 text-[#8d8d8d]">
          <SparkleIcon className="w-2.5 h-2.5 text-[#d91e24]" />
          <span>
            FULL WEBSITE · {project.id} / {project.title}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {prevProject && nextProject && (
            <div className="hidden sm:flex items-center gap-2 text-[#9b9b9b]">
              <button
                type="button"
                onClick={() => switchAndResetScroll(prevProject)}
                className="hover:text-white cursor-pointer"
                title={prevProject.title}
              >
                ← PREV
              </button>
              <span className="text-[#333]">/</span>
              <button
                type="button"
                onClick={() => switchAndResetScroll(nextProject)}
                className="hover:text-white cursor-pointer"
                title={nextProject.title}
              >
                NEXT →
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => onOpenInquiry(project.title)}
            className="px-2.5 py-1 bg-[#d91e24] hover:bg-[#b8161b] text-white font-semibold transition-colors cursor-pointer"
          >
            HIRE SIDHARTH
          </button>
        </div>
      </div>

      {/* Rendered Full Project Website */}
      <div>
        {project.slug === 'kinfolk-decor' && <KinfolkSite key={project.id} />}
        {project.slug === 'woodcraft' && <WoodcraftSite key={project.id} project={project} />}
        {project.slug === 'gazu' && <GazuSite key={project.id} />}
        {project.slug === 'sentinel-qa' && <SentinelSite key={project.id} project={project} />}
        {project.slug === 'pulseops-monitor' && <PulseOpsSite key={project.id} project={project} />}
        {project.slug === 'apiforge-gateway' && <ApiForgeSite key={project.id} project={project} />}
      </div>
    </div>
  );
}
