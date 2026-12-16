import React, { useEffect, useState } from 'react';
import { ArrowUp, Menu, X } from 'lucide-react';

const SECTIONS = [
  { id: 'home', label: 'Overview', code: '00' },
  { id: 'about', label: 'Manifesto', code: '01' },
  { id: 'projects', label: 'Projects', code: '02' },
  { id: 'schedule', label: 'Schedule', code: '03' },
  { id: 'register', label: 'Register', code: '04' },
  { id: 'updates', label: 'Updates', code: '05' },
  { id: 'gallery', label: 'Gallery', code: '06' },
  { id: 'media', label: 'Media', code: '07' },
];

export const SectionProgressRail: React.FC = () => {
  const [activeId, setActiveId] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.4] }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    setDrawerOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Slim Fixed Editorial Right Rail (inspired by reference vertical navigation rail) */}
      <aside
        aria-label="Section Progress Navigation"
        className="hidden xl:flex fixed right-0 top-20 bottom-0 w-11 z-40 flex-col items-center justify-between py-6 bg-[#171064]/92 backdrop-blur-md border-l border-white/10 text-white"
      >
        {/* Top Vertical M E N U Trigger */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex flex-col items-center gap-1.5 text-[10px] font-mono-code tracking-[0.28em] text-[#FFBC00] hover:text-white transition-colors cursor-pointer"
          aria-label="Open quick chapter menu"
        >
          <Menu className="w-4 h-4" />
          <span style={{ writingMode: 'vertical-rl' }} className="uppercase font-bold">
            MENU
          </span>
        </button>

        {/* Centered Horizontal-Dash Section Indicators */}
        <div className="flex flex-col items-end gap-3.5 w-full pr-2.5">
          {SECTIONS.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  jumpTo(sec.id);
                }}
                className="group relative flex items-center justify-end py-0.5"
                title={`${sec.code} · ${sec.label}`}
              >
                <span className="pointer-events-none absolute right-8 whitespace-nowrap px-2.5 py-1 rounded bg-[#0E115E] border border-white/15 text-[10px] font-mono-code uppercase tracking-wider text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                  {sec.code} · {sec.label}
                </span>
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-6 bg-[#FFBC00]'
                      : 'w-2.5 bg-white/35 group-hover:w-4 group-hover:bg-[#009DE0]'
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Bottom Back-to-Top Chevron */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-2 text-white/70 hover:text-[#FFBC00] transition-colors cursor-pointer"
          aria-label="Scroll back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </aside>

      {/* Editorial Dark Slide-Out Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#080A36]/55 backdrop-blur-xs flex justify-end"
          onClick={() => setDrawerOpen(false)}
        >
          <nav
            className="w-80 max-w-[85vw] h-full bg-[#11144D] text-white p-8 flex flex-col justify-between shadow-2xl border-l border-white/10"
            onClick={(e) => e.stopPropagation()}
            aria-label="Chapter Index Drawer"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/12">
                <span className="text-[11px] font-mono-code uppercase tracking-[0.24em] text-[#FFBC00] font-bold">
                  Legacy 30 · Index
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white cursor-pointer"
                  aria-label="Close chapter drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ul className="mt-6 space-y-1">
                {SECTIONS.map((sec) => {
                  const isActive = activeId === sec.id;
                  return (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          jumpTo(sec.id);
                        }}
                        className={`flex items-center justify-between py-3 px-3 rounded-lg transition-colors ${
                          isActive
                            ? 'bg-white/10 text-[#FFBC00]'
                            : 'text-white/85 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <span className="font-editorial text-2xl font-semibold">{sec.label}</span>
                        <span className="font-mono-code text-xs opacity-70">{sec.code}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="pt-6 border-t border-white/12 text-xs text-sky-200/80 space-y-1">
              <p className="font-bold text-white">MA&apos;DIN TRICENNIUM</p>
              <p>30th Anniversary · 1997–2027</p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
