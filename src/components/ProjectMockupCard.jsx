import { LongArrowRight } from './Icons';

export function ProjectScreenPreview({ project }) {
  if (project.slug === 'kinfolk-decor') {
    return (
      <div className="relative w-full aspect-[16/10] bg-[#9fb1c4] overflow-hidden border border-[#222222] text-[#17212b]">
        <img
          src={project.image}
          alt="Kinfolk Home Decor curated ceramics storefront preview"
          className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#a6b8ca]/92 via-[#a6b8ca]/55 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5">
          <div className="flex items-center justify-between text-[7px] sm:text-[8px] tracking-[0.18em] text-[#283645] uppercase">
            <span
              className="font-semibold text-[#18222d] tracking-[0.2em]"
              style={{ fontFamily: 'var(--font-serif-editorial)' }}
            >
              KINFOLK
            </span>
            <div className="hidden sm:flex items-center gap-3 opacity-80">
              <span>SHOP</span>
              <span>STORY</span>
              <span>CART (2)</span>
            </div>
          </div>

          <div className="my-auto max-w-[54%]">
            <p className="text-[6.5px] tracking-[0.18em] uppercase text-[#475868] mb-1">
              TIMELESS LIVING
            </p>
            <p
              className="text-[17px] sm:text-[20px] lg:text-[19px] font-medium leading-[0.98] text-[#16202b]"
              style={{ fontFamily: 'var(--font-serif-editorial)' }}
            >
              Elevate Your
            </p>
            <p
              className="text-[17px] sm:text-[20px] lg:text-[19px] font-medium leading-[0.98] text-[#64121b]"
              style={{ fontFamily: 'var(--font-serif-editorial)' }}
            >
              Space
            </p>
            <span className="mt-2 inline-block px-2 py-0.5 rounded-full bg-[#64121b] text-white text-[6.5px] tracking-[0.12em]">
              Shop the Collection →
            </span>
          </div>

          <div className="flex items-center gap-2 text-[6.5px] tracking-[0.16em] text-[#3c4d5e]">
            <span>01 — 03</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === 'woodcraft') {
    return (
      <div className="relative w-full aspect-[16/10] bg-[#ebe7e0] overflow-hidden border border-[#222222]">
        <img
          src={project.image}
          alt="Woodcraft minimalist furniture storefront preview"
          className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#ebe7e0]/90 via-[#ebe7e0]/35 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5 text-[#181818]">
          <div className="flex items-center justify-between text-[7px] sm:text-[8px] tracking-[0.16em] uppercase">
            <span className="font-bold tracking-[0.18em]">WOODCRAFT</span>
            <div className="hidden sm:flex items-center gap-3 text-[#5c5852]">
              <span>SHOP</span>
              <span>CRAFT</span>
              <span>ABOUT</span>
            </div>
          </div>

          <div className="my-auto max-w-[48%]">
            <h4 className="text-[16px] sm:text-[19px] lg:text-[18px] font-medium leading-[1.08] tracking-[-0.02em] text-[#171717]">
              Timeless
              <br />
              Crafted
              <br />
              Furniture
            </h4>
          </div>

          <div className="text-[7px] tracking-[0.18em] uppercase text-[#6d6860]">
            EXPLORE COLLECTION →
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === 'gazu') {
    return (
      <div className="relative w-full aspect-[16/10] bg-[#e6e4de] overflow-hidden border border-[#222222] text-[#0c0c0c]">
        {/* Giant Background GAZU Typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        >
          <span className="text-[64px] sm:text-[74px] font-bold tracking-[0.06em] text-[#0c0c0c] leading-none">
            GAZU
          </span>
        </div>

        {/* Transparent Walking Model Cutout Layered in Front */}
        <img
          src="/images/gazu/hero-model.png"
          alt="GAZU streetwear editorial storefront preview"
          className="absolute inset-y-2 left-1/2 -translate-x-1/2 h-[92%] w-auto object-contain z-10 transition-transform duration-700 group-hover:scale-105"
        />

        {/* Mockup Mini Site Chrome */}
        <div className="relative z-20 h-full flex flex-col justify-between p-4 sm:p-5">
          <div className="flex items-center justify-between text-[7px] sm:text-[8px] tracking-[0.16em] uppercase text-[#4a4842]">
            <div className="hidden sm:flex items-center gap-2.5">
              <span>MEN</span>
              <span>WOMEN</span>
              <span>OUTERWEAR</span>
            </div>
            <span className="font-bold text-[#0c0c0c] tracking-[0.22em]">GAZU</span>
            <span>CART (0)</span>
          </div>

          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-[7px] tracking-[0.15em] uppercase leading-[1.3] text-[#3a3832] max-w-[14ch]">
                FASHION THAT MOVES WITH YOU.
              </p>
              <span className="mt-1.5 inline-block px-2 py-0.5 bg-[#0c0c0c] text-[#f2f0eb] text-[6.5px] uppercase tracking-[0.14em]">
                SHOP NOW
              </span>
            </div>
            <div className="text-right text-[6.5px] tracking-[0.14em] uppercase leading-[1.3] text-[#4a4842]">
              NEW
              <br />
              COLLECTION
              <br />
              2025
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === 'sentinel-qa') {
    return (
      <div className="relative w-full aspect-[16/10] bg-[#0b0b0b] overflow-hidden border border-[#222222]">
        <img
          src={project.image}
          alt="Sentinel QA test automation monitor preview"
          className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/70 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5">
          <div className="flex items-center justify-between text-[7px] sm:text-[8px] tracking-[0.18em] text-[#b3b3b3] uppercase">
            <span className="font-semibold text-white tracking-[0.2em]">SENTINEL QA</span>
            <span className="text-emerald-400">8x SHARDED</span>
          </div>

          <div className="my-auto max-w-[56%]">
            <p className="text-[16px] sm:text-[19px] lg:text-[18px] font-semibold leading-[1.05] tracking-[0.02em] uppercase text-white">
              PARALLEL
              <br />
              TEST
              <br />
              RUNNER
            </p>
            <p className="mt-2 text-[7px] sm:text-[8px] tracking-[0.14em] uppercase text-[#a6a6a6]">
              PLAYWRIGHT · API
            </p>
          </div>

          <div className="flex items-center gap-2 text-[7px] tracking-[0.16em] uppercase text-[#a0a0a0]">
            <span className="inline-block w-2.5 h-[2px] bg-[#d91e24]" />
            <span>48 / 48 SPECS PASSED</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === 'pulseops-monitor') {
    return (
      <div className="relative w-full aspect-[16/10] bg-[#0b0b0b] overflow-hidden border border-[#222222]">
        <img
          src={project.image}
          alt="PulseOps server infrastructure telemetry preview"
          className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/70 to-transparent" />
        <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5">
          <div className="flex items-center justify-between text-[7px] sm:text-[8px] tracking-[0.18em] text-[#b3b3b3] uppercase">
            <span className="font-semibold text-white tracking-[0.2em]">PULSEOPS</span>
            <span className="text-[#d91e24]">99.9% SLA</span>
          </div>

          <div className="my-auto max-w-[56%]">
            <p className="text-[16px] sm:text-[19px] lg:text-[18px] font-semibold leading-[1.05] tracking-[0.02em] uppercase text-white">
              SYSTEM
              <br />
              HEALTH &amp;
              <br />
              TELEMETRY
            </p>
            <p className="mt-2 text-[7px] sm:text-[8px] tracking-[0.14em] uppercase text-[#a6a6a6]">
              SYSTEMD · JOURNALD
            </p>
          </div>

          <div className="flex items-center gap-2 text-[7px] tracking-[0.16em] uppercase text-[#a0a0a0]">
            <span className="inline-block w-2.5 h-[2px] bg-[#d91e24]" />
            <span>MTTR -45% · AUTO-TRIAGE</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[16/10] bg-[#0b0b0b] overflow-hidden border border-[#222222]">
      <img
        src={project.image}
        alt="ApiForge backend service architecture preview"
        className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#090909] via-[#090909]/70 to-transparent" />
      <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5">
        <div className="flex items-center justify-between text-[7px] sm:text-[8px] tracking-[0.18em] text-[#b3b3b3] uppercase">
          <span className="font-semibold text-white tracking-[0.2em]">APIFORGE</span>
          <span className="text-emerald-400">38MS P95</span>
        </div>

        <div className="my-auto max-w-[56%]">
          <p className="text-[16px] sm:text-[19px] lg:text-[18px] font-semibold leading-[1.05] tracking-[0.02em] uppercase text-white">
            MODULAR
            <br />
            API &amp;
            <br />
            CONTRACTS
          </p>
          <p className="mt-2 text-[7px] sm:text-[8px] tracking-[0.14em] uppercase text-[#a6a6a6]">
            NODE.JS · DOCKER
          </p>
        </div>

        <div className="flex items-center gap-2 text-[7px] tracking-[0.16em] uppercase text-[#a0a0a0]">
          <span className="inline-block w-2.5 h-[2px] bg-[#d91e24]" />
          <span>60+ CONTRACT TESTS</span>
        </div>
      </div>
    </div>
  );
}

export default function ProjectMockupCard({ project, onSelect }) {
  return (
    <article
      onClick={() => onSelect(project)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      role="button"
      tabIndex={0}
      className="group cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#d91e24]"
    >
      <ProjectScreenPreview project={project} />

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <span className="font-display text-[32px] sm:text-[36px] leading-none text-[#d91e24] tracking-wide shrink-0">
            {project.id}
          </span>
          <div className="min-w-0">
            <h3 className="text-[13px] sm:text-[14px] font-semibold uppercase tracking-[0.06em] text-[#f2f2f2] group-hover:text-white transition-colors truncate">
              {project.title}
            </h3>
            <p className="text-[11.5px] sm:text-[12.5px] uppercase tracking-[0.12em] text-[#8a8a8a] mt-0.5 truncate">
              {project.category}
            </p>
          </div>
        </div>

        <span className="text-[#8d8d8d] group-hover:text-[#d91e24] group-hover:translate-x-1 transition-all duration-300 shrink-0">
          <LongArrowRight className="w-6 h-3" />
        </span>
      </div>
    </article>
  );
}
