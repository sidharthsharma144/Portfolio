const PAGES = [
  { id: 'page-hero', num: '01', label: 'Overview' },
  { id: 'page-projects', num: '02', label: 'Projects' },
  { id: 'page-capabilities', num: '03', label: 'Capabilities' },
  { id: 'page-process', num: '04', label: 'Skills & Process' },
  { id: 'page-experience', num: '05', label: 'Experience & Stack' },
  { id: 'page-contact', num: '06', label: 'Contact' },
];

export default function PageNavRail({ activePage }) {
  const scrollTo = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Portfolio sections"
      className="no-print fixed right-3.5 xl:right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-3"
    >
      {PAGES.map((page) => {
        const isActive = activePage === page.id;
        return (
          <button
            key={page.id}
            type="button"
            onClick={() => scrollTo(page.id)}
            title={`${page.num} — ${page.label}`}
            aria-label={`Jump to ${page.label}`}
            aria-current={isActive ? 'location' : undefined}
            className="group flex items-center gap-2 py-0.5 cursor-pointer focus:outline-none"
          >
            <span
              className={`text-[10.5px] font-semibold tabular-nums uppercase tracking-[0.14em] transition-all duration-200 ${
                isActive
                  ? 'opacity-100 text-[#d91e24]'
                  : 'opacity-0 group-hover:opacity-100 text-[#9b9b9b]'
              }`}
            >
              {page.num}
            </span>
            <span
              className={`block transition-all duration-300 ${
                isActive
                  ? 'w-5 h-[2px] bg-[#d91e24]'
                  : 'w-2.5 h-[1.5px] bg-[#3a3a3a] group-hover:w-4 group-hover:bg-[#999]'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
