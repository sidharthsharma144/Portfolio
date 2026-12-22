import { EXPERIENCE, SKILLS, WORK_PROCESS, QUOTE } from '../data/portfolioData';
import { ProcessIcon, SidharthSignature, SparkleIcon } from '../components/Icons';

const SKILL_CATEGORY_MAP = {
  'JAVA / PYTHON': 'DEVELOPMENT',
  JAVASCRIPT: 'DEVELOPMENT',
  REACT: 'DEVELOPMENT',
  'NODE.JS': 'DEVELOPMENT',
  SQL: 'DEVELOPMENT',
  SELENIUM: 'SDET & QA',
  PLAYWRIGHT: 'SDET & QA',
  'API TESTING': 'SDET & QA',
  'LINUX & SHELL': 'SYSTEMS',
  'DOCKER & CI/CD': 'SYSTEMS',
  'GIT & GITHUB': 'SYSTEMS',
};

export default function AboutProcessPage({ onSelectSkillCategory }) {
  return (
    <section
      id="page-process"
      className="relative w-full border-t border-[#222222] bg-[#090909] min-h-[88vh] flex items-stretch"
    >
      <div className="w-full max-w-[1220px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_1.05fr_0.78fr] h-full divide-y lg:divide-y-0 lg:divide-x divide-[#222222]">
          {/* Column 1: Experience & Skills */}
          <div className="py-14 sm:py-16 lg:py-20 lg:pr-10 flex flex-col justify-center">
            <h2 className="text-[18px] sm:text-[22px] font-semibold uppercase tracking-[0.04em] text-[#f2f2f2] mb-8">
              EXPERIENCE &amp; SKILLS
            </h2>

            {/* Experience Block */}
            <div className="mb-8">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d91e24] mb-5">
                EXPERIENCE
              </h3>

              <div className="space-y-5">
                {EXPERIENCE.map((item) => (
                  <div
                    key={item.role}
                    className="flex items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-[14.5px] sm:text-[15.5px] font-medium text-[#ebebeb] leading-snug">
                        {item.role}
                      </p>
                      <p className="text-[13px] sm:text-[13.5px] text-[#888888] mt-1">
                        {item.organization}
                      </p>
                    </div>
                    <span className="text-[12px] sm:text-[13px] font-medium text-[#d91e24] tabular-nums shrink-0 pt-0.5">
                      {item.period}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle Horizontal Divider */}
            <div className="border-t border-[#1e1e1e] my-7" />

            {/* Skills Block */}
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d91e24] mb-5">
                SKILLS
              </h3>

              <div className="flex flex-wrap gap-2.5">
                {SKILLS.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() =>
                      onSelectSkillCategory?.(SKILL_CATEGORY_MAP[skill] || 'ALL')
                    }
                    className="inline-flex items-center px-3 py-1.5 rounded-[4px] border border-[#2a2a2a] bg-[#0e0e0e] hover:border-[#d91e24]/80 hover:text-white transition-colors text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#c2c2c2] cursor-pointer"
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Work Process */}
          <div className="py-14 sm:py-16 lg:py-20 lg:px-10 flex flex-col justify-center">
            <h2 className="text-[18px] sm:text-[22px] font-semibold uppercase tracking-[0.04em] text-[#f2f2f2] mb-8">
              WORK PROCESS
            </h2>

            <div className="relative space-y-6">
              {/* Vertical connecting timeline line behind icons */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute left-[43px] top-5 bottom-5 w-px bg-[#262626]"
              />

              {WORK_PROCESS.map((item) => (
                <div
                  key={item.step}
                  className="relative flex items-start gap-3.5 sm:gap-4 group"
                >
                  <span className="font-display text-[20px] sm:text-[22px] leading-none text-[#d91e24] w-6 pt-2 shrink-0">
                    {item.step}
                  </span>

                  <div className="relative z-10 w-9 h-9 rounded-full border border-[#303030] group-hover:border-[#d91e24] bg-[#0d0d0d] flex items-center justify-center text-[#bdbdbd] group-hover:text-white transition-colors shrink-0">
                    <ProcessIcon type={item.icon} className="w-4 h-4" />
                  </div>

                  <div className="pt-0.5">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#d91e24]">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] sm:text-[14.5px] leading-[1.5] text-[#a3a3a3] mt-1 max-w-[30ch]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Crimson Editorial Quote Card */}
          <div className="quote-card-surface relative overflow-hidden p-8 sm:p-10 lg:px-9 lg:py-16 flex flex-col justify-between min-h-[380px]">
            <div className="grain-overlay absolute inset-0 pointer-events-none opacity-60" />

            <div className="relative z-10 my-auto">
              {/* Large Crimson Quotation Mark */}
              <div
                aria-hidden="true"
                className="font-serif text-[52px] leading-none text-[#d91e24] select-none mb-2"
              >
                &ldquo;
              </div>

              <blockquote className="text-[18px] sm:text-[20px] leading-[1.45] font-normal text-[#f2f2f2] max-w-[20ch]">
                {QUOTE.text}
              </blockquote>

              <div className="mt-7 text-[#e0e0e0]">
                <SidharthSignature />
              </div>
            </div>

            <div className="relative z-10 mt-10 pt-4">
              <p className="text-[11.5px] sm:text-[13px] uppercase tracking-[0.13em] leading-[1.6] text-[#d6c2c2] max-w-[24ch]">
                {QUOTE.cta}
              </p>
              <SparkleIcon className="w-3 h-3 text-[#d91e24] mt-3" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
