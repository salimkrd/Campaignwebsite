import React, { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'home', label: '00 · Overview' },
  { id: 'about', label: '01 · Manifesto' },
  { id: 'projects', label: '02 · Projects' },
  { id: 'schedule', label: '03 · Schedule' },
  { id: 'register', label: '04 · Register' },
  { id: 'updates', label: '05 · Updates' },
  { id: 'gallery', label: '06 · Gallery' },
  { id: 'media', label: '07 · Media' },
];

export const SectionProgressRail: React.FC = () => {
  const [activeId, setActiveId] = useState('home');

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

  return (
    <aside
      aria-label="Section Progress Navigation"
      className="hidden 2xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="group flex items-center gap-2.5 py-0.5"
            title={sec.label}
          >
            <span
              className={`text-[10px] font-mono-code uppercase tracking-wider px-2 py-0.5 rounded bg-white/95 border border-[#171064]/12 shadow-2xs transition-all ${
                isActive
                  ? 'opacity-100 text-[#171064] font-bold translate-x-0'
                  : 'opacity-0 group-hover:opacity-100 text-[#475069] translate-x-1 group-hover:translate-x-0'
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block h-[2.5px] rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-[#FFBC00] shadow-xs'
                  : 'w-3 bg-[#171064]/25 group-hover:w-5 group-hover:bg-[#009DE0]'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
};
