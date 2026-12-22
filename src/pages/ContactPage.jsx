import { useState } from 'react';
import { CONTACT } from '../data/portfolioData';
import { ContactIcon, ShortArrowRight, SparkleIcon } from '../components/Icons';

export default function ContactPage({ onOpenInquiry, onOpenResume }) {
  const [copiedType, setCopiedType] = useState(null);

  const handleCopy = async (item) => {
    if (!item.copyValue) return;
    try {
      await navigator.clipboard.writeText(item.copyValue);
      setCopiedType(item.type);
      setTimeout(() => setCopiedType(null), 1800);
    } catch {
      // Allow normal link navigation even if clipboard permission is blocked
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer
      id="page-contact"
      className="relative w-full border-t border-[#222222] bg-[#090909] min-h-[72vh] flex flex-col justify-between overflow-hidden"
    >
      <div className="flex-1 flex items-center">
        <div className="w-full max-w-[1220px] mx-auto px-6 sm:px-10 lg:px-14 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr_1.15fr] gap-10 lg:gap-8 items-center">
            {/* Left Column: Heading + Description + Freelance CTA */}
            <div>
              <h2 className="text-[28px] sm:text-[34px] font-semibold uppercase leading-[1.08] tracking-[0.02em] text-[#f5f5f5]">
                {CONTACT.headingLine1}
                <br />
                <span className="inline-flex items-center gap-2.5">
                  {CONTACT.headingLine2}
                  <SparkleIcon className="w-3.5 h-3.5 text-[#d91e24] -mt-3" />
                </span>
              </h2>

              <p className="mt-4 text-[13.5px] sm:text-[15px] leading-[1.6] text-[#9b9b9b] max-w-[36ch]">
                {CONTACT.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenInquiry('Full-Time Role')}
                  className="group inline-flex items-center gap-3.5 cursor-pointer focus:outline-none"
                >
                  <span className="w-9 h-9 rounded-full border border-[#323232] group-hover:border-[#d91e24] bg-[#0e0e0e] flex items-center justify-center text-[#d91e24] transition-colors">
                    <ShortArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                  <span className="text-[11.5px] sm:text-[12.5px] font-semibold uppercase tracking-[0.16em] text-[#d91e24] group-hover:text-white transition-colors">
                    {CONTACT.ctaLabel}
                  </span>
                </button>
              </div>
            </div>

            {/* Middle Column: Interactive Contact Info List */}
            <div className="space-y-4">
              {CONTACT.items.map((item) => {
                const isExternal = item.href.startsWith('http');
                const isAnchor = item.href.startsWith('#');
                return (
                  <div key={item.type} className="flex items-center justify-between gap-3">
                    <a
                      href={item.href}
                      onClick={(e) => {
                        if (isAnchor) {
                          e.preventDefault();
                          scrollToSection(item.href.slice(1));
                        } else {
                          handleCopy(item);
                        }
                      }}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noreferrer' : undefined}
                      className="group flex items-center gap-4 text-[#bdbdbd] hover:text-white transition-colors min-w-0"
                    >
                      <span className="w-9 h-9 rounded-full border border-[#2c2c2c] group-hover:border-[#d91e24] bg-[#0d0d0d] flex items-center justify-center text-[#b0b0b0] group-hover:text-[#d91e24] transition-colors shrink-0">
                        <ContactIcon type={item.type} className="w-4 h-4" />
                      </span>
                      <span className="text-[13.5px] sm:text-[14.5px] tracking-[0.02em] truncate">
                        {item.label}
                      </span>
                    </a>

                    {item.copyValue && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item)}
                        className="text-[10.5px] uppercase tracking-[0.14em] px-2.5 py-1 border border-[#242424] hover:border-[#d91e24] text-[#888888] hover:text-white transition-colors shrink-0 cursor-pointer"
                      >
                        {copiedType === item.type ? 'COPIED' : 'COPY'}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column: Moody Workspace Laptop + S Mug Visual */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[440px] aspect-[16/9] overflow-hidden bg-[#090909]">
                <img
                  src="/images/workspace-laptop.jpg"
                  alt="Sidharth Sharma dark studio workspace with laptop and coffee mug"
                  className="w-full h-full object-cover object-center opacity-90"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse 84% 82% at 56% 52%, transparent 46%, #090909 98%)',
                  }}
                />
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-[31%] left-[60.8%] w-[14%] pointer-events-none select-none rotate-[2deg]"
                >
                  <p className="text-[6.5px] lg:text-[7.5px] font-semibold leading-[1.15] tracking-[0.04em] uppercase text-white/90">
                    WE
                    <br />
                    BUILD
                    <br />
                    RELIABLE
                    <br />
                    SYSTEMS
                  </p>
                </div>
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute top-[57%] left-[45%] pointer-events-none select-none"
                >
                  <span className="text-[11px] font-semibold text-white/20 tracking-widest">
                    S
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slim Editorial Footer Bar */}
      <div className="border-t border-[#1c1c1c] bg-[#080808]">
        <div className="w-full max-w-[1220px] mx-auto px-6 sm:px-10 lg:px-14 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] sm:text-[11.5px] uppercase tracking-[0.14em] text-[#828282]">
          <p>&copy; 2026 SIDHARTH SHARMA · SOFTWARE DEVELOPER · SDET · SYSTEM ENGINEER</p>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => scrollToSection('page-projects')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              PROJECTS
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('page-capabilities')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              CAPABILITIES
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              className="hover:text-white transition-colors cursor-pointer"
            >
              RESUME
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('page-hero')}
              className="text-[#d91e24] hover:text-white transition-colors cursor-pointer"
            >
              BACK TO TOP ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
