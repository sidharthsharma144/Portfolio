import { CONTACT, PROFILE } from '../data/portfolioData';
import {
  ArrowDownIcon,
  ContactIcon,
  GitHubIcon,
  GlobeBadgeIcon,
  ShortArrowRight,
  SparkleIcon,
} from '../components/Icons';

export default function HeroPage({ onOpenInquiry, onOpenResume }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="page-hero"
      className="relative w-full min-h-screen crimson-noir-glow overflow-hidden flex flex-col justify-between"
    >
      <div className="grain-overlay absolute inset-0 pointer-events-none opacity-45" />

      <div className="relative z-10 w-full max-w-[1220px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 pb-5 sm:pb-6 flex-1 flex flex-col justify-between">
        {/* Top Editorial Bar */}
        <header className="flex items-start justify-between gap-4">
          <div className="leading-[1.4]">
            <p className="text-[11.5px] sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#d91e24]">
              {PROFILE.topRolePrimary}
            </p>
            <p className="text-[11.5px] sm:text-[13px] font-medium uppercase tracking-[0.18em] text-[#b3b3b3]">
              {PROFILE.topRoleSecondary}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenInquiry}
            className="group inline-flex items-center gap-2 text-[11.5px] sm:text-[13px] font-medium uppercase tracking-[0.18em] text-[#b8b8b8] hover:text-white transition-colors cursor-pointer"
          >
            <span>{PROFILE.statusBadge}</span>
            <SparkleIcon className="w-3 h-3 text-[#d91e24] group-hover:rotate-45 transition-transform duration-300" />
          </button>
        </header>

        {/* Main Center Editorial Stage */}
        <div className="relative flex-1 flex flex-col justify-end mt-3 sm:mt-4 min-h-[580px] sm:min-h-[625px] lg:min-h-[650px] xl:min-h-[680px]">
          {/* Giant Background PORTFOLIO Typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none w-full flex justify-center items-start md:absolute md:inset-x-0 md:top-0 pt-1"
          >
            <h1 className="portfolio-wordmark font-display text-[21.5vw] sm:text-[20vw] md:text-[18.5vw] lg:text-[205px] xl:text-[245px] leading-[0.82] tracking-[0.025em] scale-y-[1.28] origin-top uppercase text-center w-full">
              PORTFOLIO
            </h1>
          </div>

          {/* Center Cutout Portrait Layer (sits IN FRONT of PORTFOLIO) */}
          <div className="relative md:absolute md:inset-x-0 md:bottom-0 z-20 flex justify-center pointer-events-none -mt-10 md:mt-0">
            <div className="relative w-[290px] sm:w-[360px] md:w-[410px] lg:w-[465px] xl:w-[495px] aspect-[3/4] flex items-end justify-center">
              <img
                src="/images/portrait.png"
                alt="Sidharth Sharma — Software Developer, SDET and System Engineer"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, black 0%, black 72%, rgba(0,0,0,0.45) 88%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 0%, black 72%, rgba(0,0,0,0.45) 88%, transparent 100%)',
                }}
              />
              {/* Bottom seamless blend gradient into obsidian floor */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090909] via-[#090909]/65 to-transparent"
              />
            </div>
          </div>

          {/* Foreground Left & Right Editorial Overlay Content */}
          <div className="relative z-30 md:mt-auto grid grid-cols-1 md:grid-cols-12 items-end gap-8 md:gap-4 pt-2 pb-1">
            {/* Left Identity & Bio */}
            <div className="md:col-span-5 lg:col-span-4">
              <p className="font-script text-[28px] sm:text-[34px] lg:text-[38px] leading-none text-[#f2f2f2] -mb-1 sm:-mb-2 ml-0.5 select-none">
                {PROFILE.greeting}
              </p>

              <h2 className="font-display text-[58px] sm:text-[68px] lg:text-[78px] leading-[0.86] tracking-[0.015em] uppercase text-[#f7f7f7]">
                {PROFILE.firstName}
                <br />
                {PROFILE.lastName}
              </h2>

              <p className="mt-3 sm:mt-4 text-[14px] sm:text-[16px] lg:text-[17px] font-semibold uppercase leading-[1.22] tracking-[0.03em] text-[#d91e24]">
                {PROFILE.subtitleLine1}
                <br />
                {PROFILE.subtitleLine2}
              </p>

              <p className="mt-3.5 text-[13px] sm:text-[14.5px] leading-[1.6] text-[#a3a3a3] max-w-[36ch]">
                {PROFILE.bio}
              </p>

              {/* Muted Core Stack Keywords */}
              <p className="mt-3 text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-[#7e7e7e] max-w-[38ch]">
                {PROFILE.coreStack.join(' · ')}
              </p>

              {/* Primary Hero CTAs */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('page-projects')}
                  className="group inline-flex items-center gap-2 px-4 py-2 bg-[#d91e24] hover:bg-[#b8161b] text-white text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.15em] transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
                >
                  <span>VIEW PROJECTS</span>
                  <ShortArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center px-4 py-2 border border-[#2f2f2f] hover:border-white/70 bg-black/55 backdrop-blur-sm text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.15em] text-[#d9d9d9] hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d91e24]"
                >
                  VIEW RESUME
                </button>
              </div>

              {/* Location & Direct Profiles */}
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.15em] text-[#b0b0b0]">
                <span className="inline-flex items-center gap-1.5">
                  <GlobeBadgeIcon className="w-3.5 h-3.5 text-[#d91e24]" />
                  <span>{PROFILE.availability}</span>
                </span>

                <span aria-hidden="true" className="text-[#4a4a4a]">
                  ·
                </span>

                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Sidharth Sharma on GitHub"
                  className="inline-flex items-center gap-1.5 text-[#b0b0b0] hover:text-white transition-colors"
                >
                  <GitHubIcon className="w-3.5 h-3.5 text-[#d91e24]" />
                  <span>GITHUB</span>
                </a>

                <span aria-hidden="true" className="text-[#4a4a4a]">
                  ·
                </span>

                <a
                  href={`mailto:${CONTACT.email}`}
                  aria-label="Email Sidharth Sharma"
                  className="inline-flex items-center gap-1.5 text-[#b0b0b0] hover:text-white transition-colors"
                >
                  <ContactIcon type="email" className="w-3.5 h-3.5 text-[#d91e24]" />
                  <span>EMAIL</span>
                </a>
              </div>
            </div>

            {/* Center Spacer on Desktop */}
            <div className="hidden md:block md:col-span-3 lg:col-span-5" />

            {/* Right Floating Note + Metrics */}
            <div className="md:col-span-4 lg:col-span-3 flex flex-row md:flex-col items-end justify-between md:items-end gap-6 md:gap-12 self-stretch">
              {/* Turning Ideas Note */}
              <div className="hidden sm:flex items-center gap-3 self-start md:self-end md:mr-2 md:mt-14">
                <span className="w-8 h-8 rounded-full border border-white/15 bg-black/55 backdrop-blur-sm flex items-center justify-center text-white shrink-0">
                  <SparkleIcon className="w-3 h-3 text-white" />
                </span>
                <p className="text-[12px] sm:text-[13px] leading-[1.4] text-[#c7c7c7] max-w-[20ch]">
                  {PROFILE.floatingNote}
                </p>
              </div>

              {/* Metrics */}
              <div className="w-full md:w-auto grid grid-cols-3 md:grid-cols-1 gap-4 md:gap-4.5">
                {PROFILE.stats.map((stat) => (
                  <button
                    key={stat.labelLine1}
                    type="button"
                    onClick={() => scrollToSection(stat.target)}
                    className="group flex flex-col md:flex-row items-start md:items-center gap-1 md:gap-3.5 text-left cursor-pointer focus:outline-none"
                  >
                    <span className="font-display text-[38px] sm:text-[42px] lg:text-[46px] leading-[0.85] text-[#d91e24] group-hover:text-white transition-colors md:w-24">
                      {stat.value}
                    </span>
                    <span className="text-[10.5px] sm:text-[12px] uppercase tracking-[0.13em] leading-[1.35] text-[#a6a6a6] group-hover:text-[#e0e0e0] transition-colors">
                      {stat.labelLine1}
                      <br />
                      {stat.labelLine2}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Prompt */}
        <div className="relative z-30 mt-5 sm:mt-6 flex justify-center">
          <button
            type="button"
            onClick={() => scrollToSection('page-projects')}
            className="group inline-flex items-center gap-2 text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#858585] hover:text-white transition-colors cursor-pointer focus:outline-none"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDownIcon className="w-3.5 h-3.5 text-[#d91e24] group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
