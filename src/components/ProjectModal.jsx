import { useEffect, useState } from 'react';
import { SparkleIcon, ShortArrowRight } from './Icons';
import ProjectLiveDemo from './ProjectLiveDemo';

const ARCHIVE_FILTERS = ['ALL', 'DEVELOPMENT', 'SDET & QA', 'SYSTEMS'];

export default function ProjectModal({
  project,
  projects,
  showAll,
  onClose,
  onSelectProject,
  onOpenFullWebsite,
  onContact,
}) {
  const [archiveFilter, setArchiveFilter] = useState('ALL');
  const [activeTab, setActiveTab] = useState('details');

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!project && !showAll) return null;

  const filteredArchive =
    archiveFilter === 'ALL'
      ? projects
      : projects.filter((item) => item.filterTag === archiveFilter);

  const currentIdx = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx > -1 ? projects[(currentIdx - 1 + projects.length) % projects.length] : null;
  const nextProject =
    currentIdx > -1 ? projects[(currentIdx + 1) % projects.length] : null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-3xl bg-[#0e0e0e] border border-[#262626] p-6 sm:p-8 max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222222] pb-4 mb-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#d91e24]">
            <SparkleIcon className="w-3 h-3" />
            <span>
              {showAll && !project
                ? 'ALL ENGINEERING WORKS'
                : `PROJECT ${project?.id} · ${project?.title}`}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {project && (
              <button
                type="button"
                onClick={() => onSelectProject(null)}
                className="text-xs uppercase tracking-[0.14em] text-[#9b9b9b] hover:text-white border border-[#2a2a2a] hover:border-[#444] px-3 py-1.5 transition-colors cursor-pointer"
              >
                ALL PROJECTS
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="text-xs uppercase tracking-[0.16em] text-[#8f8f8f] hover:text-white border border-[#2a2a2a] hover:border-[#d91e24] px-3 py-1.5 transition-colors cursor-pointer"
            >
              CLOSE
            </button>
          </div>
        </div>

        {showAll && !project ? (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="text-xl font-semibold uppercase tracking-[0.06em] text-white">
                PROJECT &amp; QA ARCHIVE ({filteredArchive.length})
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {ARCHIVE_FILTERS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setArchiveFilter(tag)}
                    className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                      archiveFilter === tag
                        ? 'border-[#d91e24] bg-[#d91e24] text-white'
                        : 'border-[#272727] bg-[#131313] text-[#999] hover:text-white'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {filteredArchive.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-[#222222] bg-[#121212] hover:border-[#d91e24] transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-11 object-cover border border-[#2a2a2a] shrink-0"
                    />
                    <span className="font-display text-3xl text-[#d91e24] leading-none w-7 shrink-0">
                      {item.id}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-white truncate">
                          {item.title}
                        </p>
                        <span className="text-[9px] uppercase tracking-[0.12em] border border-[#2a2a2a] px-2 py-0.5 text-[#9f9f9f] shrink-0">
                          {item.filterTag}
                        </span>
                      </div>
                      <p className="text-[12px] uppercase tracking-[0.13em] text-[#8f8f8f] mt-1 truncate">
                        {item.category} · {item.year}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#9e9e9e] group-hover:text-white shrink-0">
                    READ DETAILS <ShortArrowRight className="w-3.5 h-3.5 text-[#d91e24]" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          project && (
            <div>
              {/* Mode Switcher Tabs: Description & Overview vs Interactive Demo */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab('details')}
                    className={`px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                      activeTab === 'details'
                        ? 'border-[#d91e24] bg-[#d91e24] text-white'
                        : 'border-[#272727] bg-[#131313] text-[#9b9b9b] hover:text-white'
                    }`}
                  >
                    PROJECT DESCRIPTION
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('demo')}
                    className={`px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                      activeTab === 'demo'
                        ? 'border-[#d91e24] bg-[#d91e24] text-white'
                        : 'border-[#272727] bg-[#131313] text-[#9b9b9b] hover:text-white'
                    }`}
                  >
                    INTERACTIVE DEMO
                  </button>
                </div>

                {activeTab === 'details' ? (
                  <button
                    type="button"
                    onClick={() => onOpenFullWebsite(project)}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#d91e24] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d91e24] hover:bg-[#d91e24] hover:text-white transition-colors cursor-pointer"
                  >
                    OPEN FULL WEBSITE ↗
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenFullWebsite(project)}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#d91e24] text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d91e24] hover:bg-[#d91e24] hover:text-white transition-colors cursor-pointer"
                  >
                    EXPAND TO FULL WEBSITE ↗
                  </button>
                )}
              </div>

              {activeTab === 'demo' ? (
                <div className="mb-6">
                  <ProjectLiveDemo key={project.id} project={project} />
                </div>
              ) : (
                <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#242424] bg-[#0a0a0a] mb-6">
                  <img
                    src={project.image}
                    alt={`${project.title} project visual`}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-black/25"
                  />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] uppercase tracking-[0.16em]">
                    <span className="px-2.5 py-1 bg-black/75 border border-[#2b2b2b] text-[#e5e5e5]">
                      {project.filterTag}
                    </span>
                    <span className="px-2.5 py-1 bg-black/75 border border-[#2b2b2b] text-[#d91e24]">
                      {project.year}
                    </span>
                  </div>
                </div>
              )}

              {/* Project Title & Role Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
                <div>
                  <p className="text-[12px] uppercase tracking-[0.16em] text-[#d91e24] mb-1">
                    {project.category} · {project.year}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-semibold uppercase tracking-[0.04em] text-white">
                    {project.title}
                  </h3>
                </div>
                <p className="text-[13px] text-[#a3a3a3] uppercase tracking-[0.1em]">
                  {project.role}
                </p>
              </div>

              {/* Comprehensive Project Description Section */}
              {project.description ? (
                <div className="border border-[#202020] bg-[#111111] p-5 mb-6 space-y-4">
                  <div className="border-b border-[#1e1e1e] pb-3">
                    <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d91e24] mb-1.5">
                      PROJECT DESCRIPTION
                    </h4>
                    <p className="text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#dedede]">
                      {project.description.overview}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="border border-[#1d1d1d] bg-[#0d0d0d] p-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d91e24] mb-1.5">
                        PROBLEM &amp; CHALLENGE
                      </p>
                      <p className="text-[13.5px] leading-relaxed text-[#bcbcbc]">
                        {project.description.problem}
                      </p>
                    </div>
                    <div className="border border-[#1d1d1d] bg-[#0d0d0d] p-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d91e24] mb-1.5">
                        ARCHITECTURE &amp; SOLUTION
                      </p>
                      <p className="text-[13.5px] leading-relaxed text-[#bcbcbc]">
                        {project.description.solution}
                      </p>
                    </div>
                  </div>

                  <div className="border border-[#1d1d1d] bg-[#0d0d0d] p-3.5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#d91e24] mb-1.5">
                      QUALITY, TESTING &amp; RELIABILITY STRATEGY
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-[#c4c4c4]">
                      {project.description.testingStrategy}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-[15px] leading-relaxed text-[#bcbcbc] mb-5">
                  {project.summary}
                </p>
              )}

              {/* Metrics + Highlights */}
              {project.metrics && (
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="border border-[#222222] bg-[#121212] px-4 py-3"
                    >
                      <p className="font-display text-2xl text-[#d91e24] leading-none">
                        {m.value}
                      </p>
                      <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.13em] text-[#9b9b9b] mt-1">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {project.highlights && (
                <ul className="space-y-2 border border-[#1f1f1f] bg-[#111111] p-4 mb-6">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-[#cccccc]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d91e24] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="border-t border-[#222222] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.deliverables.map((tag) => (
                    <span
                      key={tag}
                      className="text-[12px] uppercase tracking-[0.1em] text-[#cfcfcf] border border-[#2a2a2a] bg-[#141414] px-3 py-1 rounded-[3px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenFullWebsite(project)}
                    className="px-4 py-2 bg-[#d91e24] hover:bg-[#b8161b] text-white text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer"
                  >
                    VIEW FULL WEBSITE ↗
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onContact(project.title);
                    }}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-[#d91e24] hover:text-white transition-colors cursor-pointer"
                  >
                    DISCUSS SIMILAR WORK <ShortArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Prev / Next Project Navigation */}
              {prevProject && nextProject && (
                <div className="mt-6 pt-4 border-t border-[#1c1c1c] flex items-center justify-between text-[11px] uppercase tracking-[0.14em]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="text-[#8f8f8f] hover:text-white transition-colors cursor-pointer"
                  >
                    ← {prevProject.id} {prevProject.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="text-[#8f8f8f] hover:text-white transition-colors cursor-pointer"
                  >
                    {nextProject.id} {nextProject.title} →
                  </button>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
}
