import React, { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import type { CampaignSettings, LanguageCode } from '../types/campaign';
import { CampaignWordmark } from './CampaignWordmark';

interface NavbarProps {
  settings: CampaignSettings;
  language: LanguageCode;
  onToggleLanguage: () => void;
  onOpenAdmin: () => void;
}

const NAV_ITEMS = [
  { id: 'home', en: 'Home', compactEn: 'Home', ml: 'ഹോം', compactMl: 'ഹോം' },
  { id: 'about', en: 'About', compactEn: 'About', ml: 'ആമുഖം', compactMl: 'ആമുഖം' },
  {
    id: 'projects',
    en: 'Campaign Projects',
    compactEn: 'Projects',
    ml: 'പദ്ധതികൾ',
    compactMl: 'പദ്ധതികൾ',
  },
  {
    id: 'schedule',
    en: 'Programme Schedule',
    compactEn: 'Schedule',
    ml: 'ഷെഡ്യൂൾ',
    compactMl: 'ഷെഡ്യൂൾ',
  },
  {
    id: 'register',
    en: 'Registration',
    compactEn: 'Register',
    ml: 'രജിസ്ട്രേഷൻ',
    compactMl: 'രജിസ്റ്റർ',
  },
  {
    id: 'updates',
    en: 'Live Updates',
    compactEn: 'Updates',
    ml: 'അപ്ഡേറ്റുകൾ',
    compactMl: 'അപ്ഡേറ്റുകൾ',
  },
  { id: 'gallery', en: 'Gallery', compactEn: 'Gallery', ml: 'ഗാലറി', compactMl: 'ഗാലറി' },
  { id: 'media', en: 'Media Centre', compactEn: 'Media', ml: 'മീഡിയ', compactMl: 'മീഡിയ' },
];

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  language,
  onToggleLanguage,
  onOpenAdmin,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#171064]/10'
          : 'bg-[#FAF9F5]/95 backdrop-blur-sm border-b border-[#171064]/8'
      }`}
    >
      {/* Top 3px Tricennium Spectrum Rule + Live Reading Progress Indicator */}
      <div className="relative h-[3px] w-full bg-[#171064]/10 overflow-hidden">
        <div className="h-full w-full bg-tricennium-spectrum opacity-45" />
        <div
          className="absolute inset-y-0 left-0 bg-tricennium-spectrum transition-[width] duration-150 ease-out"
          style={{ width: `${Math.max(12, scrollProgress)}%` }}
        />
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between transition-all ${scrolled ? 'h-16' : 'h-20'}`}>
          {/* Left: Official Ma'din Tricennium Logo + Original Campaign Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="flex items-center gap-3 sm:gap-4 shrink-0 group"
            aria-label={`${settings.parentBrand} — ${settings.campaignName}`}
          >
            <div className="bg-white rounded-lg px-2 py-1 border border-[#171064]/10 shadow-2xs flex items-center">
              <img
                src="./assets/madin-tricennium-logo.png"
                alt="Ma'din Tricennium 30th Anniversary Official Logo (1997–2027)"
                className={`${scrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-12'} w-auto object-contain transition-all`}
              />
            </div>

            <div className="hidden sm:block h-8 w-px bg-[#171064]/15" />

            <div className="hidden sm:block">
              <CampaignWordmark campaignName={settings.campaignName} compact={scrolled} />
            </div>
          </a>

          {/* Center: Institutional Navigation Links */}
          <nav className="hidden xl:flex items-center gap-px 2xl:gap-0.5" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-label={language === 'en' ? item.en : item.ml}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="px-1 py-2 text-[11px] font-semibold text-[#15182B]/80 hover:text-[#171064] transition-colors relative group whitespace-nowrap 2xl:px-2 2xl:text-[12.5px]"
              >
                <span className="2xl:hidden">
                  {language === 'en' ? item.compactEn : item.compactMl ?? item.ml}
                </span>
                <span className="hidden 2xl:inline">{language === 'en' ? item.en : item.ml}</span>
                <span className="absolute inset-x-1 bottom-1 h-[2px] bg-[#009DE0] scale-x-0 group-hover:scale-x-100 transition-transform origin-left 2xl:inset-x-2" />
              </a>
            ))}
          </nav>

          {/* Right: Language Switcher + Register CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#171064]/15 bg-white text-xs font-semibold text-[#171064] hover:border-[#009DE0] transition-colors whitespace-nowrap shrink-0"
              title="Switch Display Language (English / Malayalam)"
            >
              <Globe className="w-3.5 h-3.5 text-[#009DE0]" />
              <span>{language === 'en' ? 'EN / മല' : 'മല / EN'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="hidden md:inline-flex items-center px-2 py-1.5 rounded-md text-xs font-semibold text-[#475069] hover:text-[#171064] hover:bg-[#171064]/5 transition-colors whitespace-nowrap shrink-0"
            >
              Admin
            </button>

            <a
              href="#register"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('register');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg bg-[#171064] hover:bg-[#0e0a45] text-white text-xs sm:text-[13px] font-bold tracking-wide shadow-sm transition-all border-b-2 border-[#FFBC00] whitespace-nowrap shrink-0"
            >
              <span>{language === 'en' ? 'Register Now' : 'രജിസ്റ്റർ ചെയ്യുക'}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center p-2 rounded-lg border border-[#171064]/15 text-[#171064] bg-white"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="menu-panel xl:hidden border-t border-[#171064]/10 bg-white px-4 py-4 shadow-lg">
          <div className="mb-3 pb-3 border-b border-[#171064]/10 flex items-center justify-between">
            <CampaignWordmark campaignName={settings.campaignName} compact />
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="text-xs font-semibold px-3 py-1.5 rounded border border-[#171064]/15 text-[#171064]"
            >
              Admin Console
            </button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#15182B] hover:bg-[#FAF9F5] hover:text-[#171064] border border-transparent hover:border-[#171064]/10"
              >
                {language === 'en' ? item.en : item.ml}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
