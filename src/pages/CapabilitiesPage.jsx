import { CAPABILITIES } from '../data/portfolioData';
import { LongArrowRight, SparkleIcon } from '../components/Icons';

export default function CapabilitiesPage({ onSelectService }) {
  return (
    <section
      id="page-capabilities"
      className="relative w-full border-t border-[#222222] bg-[#090909] min-h-[78vh] flex flex-col justify-center"
    >
      <div className="w-full max-w-[1220px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="inline-flex items-center gap-2 text-[11.5px] sm:text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#d91e24] mb-2">
              <SparkleIcon className="w-3 h-3" />
              <span>CORE CAPABILITIES</span>
            </p>
            <h2 className="text-[18px] sm:text-[22px] font-semibold uppercase tracking-[0.04em] text-[#f2f2f2]">
              WHAT I ENGINEER &amp; DELIVER
            </h2>
          </div>

          <p className="text-[13.5px] sm:text-[14.5px] leading-[1.55] text-[#969696] max-w-[40ch]">
            Bridging application development, automated quality verification, and production reliability.
          </p>
        </div>

        {/* 3-Column Architectural Capabilities Grid */}
        <div className="border border-[#222222] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#222222] bg-[#0b0b0b]">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.num}
              className="p-7 sm:p-8 flex flex-col justify-between group hover:bg-[#0f0f0f] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="font-display text-[38px] leading-none text-[#d91e24]">
                    {cap.num}
                  </span>
                  <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-[#858585]">
                    {cap.subtitle}
                  </span>
                </div>

                <h3 className="text-[15px] sm:text-[16px] font-semibold uppercase tracking-[0.06em] text-white mb-3">
                  {cap.title}
                </h3>

                <p className="text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#a6a6a6] mb-6">
                  {cap.description}
                </p>

                <ul className="space-y-2.5 border-t border-[#1c1c1c] pt-5">
                  {cap.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[13px] sm:text-[13.5px] leading-[1.5] text-[#cccccc]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d91e24] mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectService(cap.serviceTag)}
                className="mt-8 pt-4 border-t border-[#1b1b1b] flex items-center justify-between text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.16em] text-[#a6a6a6] group-hover:text-white transition-colors cursor-pointer"
              >
                <span>DISCUSS {cap.serviceTag.toUpperCase()}</span>
                <LongArrowRight className="w-6 h-3 text-[#d91e24] group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
