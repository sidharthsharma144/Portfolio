import { useEffect, useState } from 'react';
import { SparkleIcon } from './Icons';

const NAV_ITEMS = [
  { id: 'page-projects', label: 'Projects' },
  { id: 'page-capabilities', label: 'Capabilities' },
  { id: 'page-process', label: 'Process' },
  { id: 'page-experience', label: 'Experience' },
  { id: 'page-contact', label: 'Contact' },
];

export default function FloatingNav({ activePage, onOpenResume, onOpenInquiry }) {
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`no-print fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-[#090909]/90 backdrop-blur-md border-b border-[#222222]">
        <div className="max-w-[1220px] mx-auto px-6 sm:px-10 lg:px-14 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollTo('page-hero')}
            className="text-left group cursor-pointer focus:outline-none"
          >
            <span className="font-display text-[22px] tracking-[0.04em] text-white group-hover:text-[#d91e24] transition-colors leading-none">
              SIDHARTH SHARMA
            </span>
          </button>

          {/* Desktop Links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                    isActive ? 'text-[#d91e24]' : 'text-[#a3a3a3] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action Buttons + Mobile Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center px-3.5 py-1.5 border border-[#2c2c2c] hover:border-[#d91e24] text-[11px] sm:text-[11.5px] font-medium uppercase tracking-[0.15em] text-[#d4d4d4] hover:text-white transition-colors cursor-pointer"
            >
              RESUME
            </button>
            <button
              type="button"
              onClick={() => onOpenInquiry('General Opportunity')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#d91e24] hover:bg-[#b8161b] text-[11px] sm:text-[11.5px] font-semibold uppercase tracking-[0.15em] text-white transition-colors cursor-pointer"
            >
              <span>HIRE ME</span>
              <SparkleIcon className="w-2.5 h-2.5" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="md:hidden px-2.5 py-1.5 border border-[#2c2c2c] text-[11px] uppercase tracking-[0.14em] text-[#cfcfcf] cursor-pointer"
            >
              {menuOpen ? 'CLOSE' : 'MENU'}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="md:hidden border-t border-[#202020] bg-[#0b0b0b] px-6 py-4 space-y-2.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`block w-full text-left py-1.5 text-xs uppercase tracking-[0.16em] ${
                    isActive ? 'text-[#d91e24]' : 'text-[#b8b8b8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenResume();
              }}
              className="block w-full text-left py-1.5 text-xs uppercase tracking-[0.16em] text-white border-t border-[#1e1e1e] pt-3"
            >
              VIEW RESUME / CV
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
