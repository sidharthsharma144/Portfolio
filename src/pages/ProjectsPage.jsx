import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { LongArrowRight } from '../components/Icons';
import ProjectMockupCard from '../components/ProjectMockupCard';

const CATEGORY_FILTERS = ['ALL', 'DEVELOPMENT', 'SDET & QA', 'SYSTEMS'];

export default function ProjectsPage({ onSelectProject }) {
  const [expanded, setExpanded] = useState(true);
  const [activeTag, setActiveTag] = useState('ALL');

  const baseProjects = expanded
    ? PROJECTS
    : PROJECTS.filter((project) => project.featured);

  const visibleProjects =
    expanded && activeTag !== 'ALL'
      ? baseProjects.filter((project) => project.filterTag === activeTag)
      : baseProjects;

  return (
    <section
      id="page-projects"
      className="relative w-full border-t border-[#222222] bg-[#090909] min-h-[82vh] flex flex-col justify-center"
    >
      <div className="w-full max-w-[1220px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-20 lg:py-24">
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-10">
          <h2 className="text-[18px] sm:text-[22px] font-semibold uppercase tracking-[0.04em] text-[#f2f2f2]">
            SELECTED PROJECTS
          </h2>

          <button
            type="button"
            onClick={() => {
              setExpanded((prev) => !prev);
              setActiveTag('ALL');
            }}
            className="group inline-flex items-center gap-3 text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.16em] text-[#a6a6a6] hover:text-white transition-colors cursor-pointer"
          >
            <span>
              {expanded ? 'SHOW TOP 3' : `VIEW ALL PROJECTS (${PROJECTS.length})`}
            </span>
            <LongArrowRight className="w-6 h-3 text-[#8c8c8c] group-hover:text-[#d91e24] group-hover:translate-x-1 transition-all" />
          </button>
        </div>

        {/* Category Filter Tabs (when showing all 6 projects) */}
        {expanded && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {CATEGORY_FILTERS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={`px-3.5 py-1.5 text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  activeTag === tag
                    ? 'border-[#d91e24] bg-[#d91e24] text-white'
                    : 'border-[#252525] bg-[#101010] text-[#9a9a9a] hover:text-white hover:border-[#444]'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {visibleProjects.map((project) => (
            <ProjectMockupCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
