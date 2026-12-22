import { EXPERIENCE_DETAILS, TECH_STACK } from '../data/portfolioData';
import { LongArrowRight, SparkleIcon } from '../components/Icons';

const STACK_FILTERS = ['ALL', 'DEVELOPMENT', 'SDET & QA', 'SYSTEMS'];

export default function ExperienceStackPage({
  activeFilter,
  onFilterChange,
  onOpenResume,
}) {

  const filteredStack =
    activeFilter === 'ALL'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === activeFilter);

  return (
    <section
      id="page-experience"
      className="relative w-full border-t border-[#222222] bg-[#090909] min-h-[85vh] flex flex-col justify-center"
    >
      <div className="w-full max-w-[1220px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="inline-flex items-center gap-2 text-[11.5px] sm:text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#d91e24] mb-2">
              <SparkleIcon className="w-3 h-3" />
              <span>BACKGROUND &amp; TOOLING</span>
            </p>
            <h2 className="text-[18px] sm:text-[22px] font-semibold uppercase tracking-[0.04em] text-[#f2f2f2]">
              ENGINEERING EXPERIENCE &amp; STACK
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenResume}
            className="group inline-flex items-center gap-3 px-4 py-2 border border-[#2c2c2c] hover:border-[#d91e24] bg-[#0e0e0e] text-[11.5px] sm:text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#e5e5e5] hover:text-white transition-colors self-start sm:self-auto cursor-pointer"
          >
            <span>VIEW / PRINT RESUME</span>
            <LongArrowRight className="w-5 h-3 text-[#d91e24] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Experience Breakdown */}
          <div className="lg:col-span-6 space-y-6">
            {EXPERIENCE_DETAILS.map((exp) => (
              <div
                key={exp.id}
                className="border border-[#222222] bg-[#0c0c0c] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-[28px] leading-none text-[#d91e24]">
                      {exp.id}
                    </span>
                    <h3 className="text-[15px] sm:text-[16px] font-semibold uppercase tracking-[0.05em] text-white">
                      {exp.role}
                    </h3>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d91e24] border border-[#d91e24]/40 bg-[#d91e24]/10 px-2.5 py-1">
                    {exp.period}
                  </span>
                </div>

                <p className="text-[11.5px] uppercase tracking-[0.14em] text-[#8a8a8a] mb-3">
                  {exp.focus}
                </p>

                <p className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#adadad] mb-4">
                  {exp.summary}
                </p>

                <ul className="space-y-2 border-t border-[#1c1c1c] pt-4">
                  {exp.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13px] sm:text-[13.5px] leading-[1.55] text-[#cccccc]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d91e24] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right: Interactive Filterable Technical Arsenal */}
          <div className="lg:col-span-6 border border-[#222222] bg-[#0c0c0c] p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1e1e1e] pb-4 mb-6">
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white">
                  TECHNICAL ARSENAL
                </h3>

                <div className="flex flex-wrap gap-1.5">
                  {STACK_FILTERS.map((tab) => {
                    const active = activeFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => onFilterChange(tab)}
                        className={`px-2.5 py-1 text-[10.5px] sm:text-[11.5px] font-medium uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                          active
                            ? 'border-[#d91e24] bg-[#d91e24] text-white'
                            : 'border-[#272727] bg-[#111111] text-[#9b9b9b] hover:text-white hover:border-[#444]'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredStack.map((tech) => (
                  <div
                    key={tech.name}
                    className="border border-[#202020] bg-[#101010] hover:border-[#d91e24]/60 px-4 py-3 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[13.5px] sm:text-[14.5px] font-semibold text-[#f0f0f0]">
                        {tech.name}
                      </p>
                      <span className="text-[10.5px] uppercase tracking-[0.12em] text-[#d91e24]">
                        {tech.category}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-[#8d8d8d] mt-1">{tech.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#1c1c1c] flex items-center justify-between text-[12px] sm:text-[12.5px] text-[#8a8a8a]">
              <span>Showing {filteredStack.length} core technologies</span>
              <span className="uppercase tracking-[0.14em] text-[#a3a3a3]">
                DEV · QA · SYSTEMS
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
