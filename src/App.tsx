import { useEffect, useState } from 'react';
import {
  DEFAULT_ANNOUNCEMENTS,
  DEFAULT_CAMPAIGN_SETTINGS,
  DEFAULT_GALLERY,
  DEFAULT_PROJECTS,
  DEFAULT_SCHEDULE,
} from './config/campaignConfig';
import type {
  CampaignProject,
  CampaignSettings,
  GalleryItem,
  LanguageCode,
  LiveAnnouncement,
  RegistrationRecord,
  ScheduleProgramme,
} from './types/campaign';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ScheduleSection } from './components/ScheduleSection';
import { RegistrationSection } from './components/RegistrationSection';
import { LiveUpdatesSection } from './components/LiveUpdatesSection';
import { GallerySection } from './components/GallerySection';
import { MediaCentreSection } from './components/MediaCentreSection';
import { Footer } from './components/Footer';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { SectionProgressRail } from './components/SectionProgressRail';
import { useScrollReveals } from './hooks/useScrollReveals';

const STORAGE_KEYS = {
  settings: 'mt30_settings_v2',
  projects: 'mt30_projects_v2',
  schedule: 'mt30_schedule_v2',
  announcements: 'mt30_announcements_v2',
  registrations: 'mt30_registrations_v2',
};

function readStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function App() {
  const pageRef = useScrollReveals();
  const [settings, setSettings] = useState<CampaignSettings>(() =>
    readStored(STORAGE_KEYS.settings, DEFAULT_CAMPAIGN_SETTINGS)
  );
  const [projects, setProjects] = useState<CampaignProject[]>(() =>
    readStored(STORAGE_KEYS.projects, DEFAULT_PROJECTS)
  );
  const [schedule, setSchedule] = useState<ScheduleProgramme[]>(() =>
    readStored(STORAGE_KEYS.schedule, DEFAULT_SCHEDULE)
  );
  const [announcements, setAnnouncements] = useState<LiveAnnouncement[]>(() =>
    readStored(STORAGE_KEYS.announcements, DEFAULT_ANNOUNCEMENTS)
  );
  const [gallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>(() =>
    readStored(STORAGE_KEYS.registrations, [])
  );

  const [language, setLanguage] = useState<LanguageCode>('en');
  const [preselectedProjectId, setPreselectedProjectId] = useState<string>(DEFAULT_PROJECTS[0].id);
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.schedule, JSON.stringify(schedule));
  }, [schedule]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.announcements, JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.registrations, JSON.stringify(registrations));
  }, [registrations]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const handleSelectForRegistration = (projectId: string) => {
    setPreselectedProjectId(projectId);
    scrollToSection('register');
  };

  const handleResetAll = () => {
    Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    setSettings(DEFAULT_CAMPAIGN_SETTINGS);
    setProjects(DEFAULT_PROJECTS);
    setSchedule(DEFAULT_SCHEDULE);
    setAnnouncements(DEFAULT_ANNOUNCEMENTS);
    setRegistrations([]);
  };

  return (
    <div ref={pageRef} className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#15182B] xl:pr-11">
      <Navbar
        settings={settings}
        language={language}
        onToggleLanguage={() => setLanguage((prev) => (prev === 'en' ? 'ml' : 'en'))}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <SectionProgressRail />

      <main className="flex-1">
        <HeroSection
          settings={settings}
          language={language}
          onExploreCampaign={() => scrollToSection('about')}
          onRegisterNow={() => scrollToSection('register')}
        />

        <AboutSection settings={settings} language={language} />

        <ProjectsSection
          projects={projects}
          language={language}
          onSelectForRegistration={handleSelectForRegistration}
        />

        <ScheduleSection
          settings={settings}
          schedule={schedule}
          language={language}
          onRegisterProgramme={(projectId) => handleSelectForRegistration(projectId)}
        />

        <RegistrationSection
          settings={settings}
          projects={projects}
          preselectedProjectId={preselectedProjectId}
          language={language}
          onSubmitRegistration={(record) => setRegistrations((prev) => [record, ...prev])}
        />

        <LiveUpdatesSection
          announcements={announcements}
          language={language}
          onOpenAdmin={() => setAdminOpen(true)}
        />

        <GallerySection gallery={gallery} language={language} />

        <MediaCentreSection
          settings={settings}
          projects={projects}
          schedule={schedule}
          language={language}
        />
      </main>

      <Footer
        settings={settings}
        projects={projects}
        schedule={schedule}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <AdminDashboardModal
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        settings={settings}
        onUpdateSettings={setSettings}
        projects={projects}
        onToggleProjectRegistration={(id) =>
          setProjects((prev) =>
            prev.map((p) => (p.id === id ? { ...p, registrationOpen: !p.registrationOpen } : p))
          )
        }
        schedule={schedule}
        onAddScheduleItem={(item) => setSchedule((prev) => [...prev, item])}
        announcements={announcements}
        onAddAnnouncement={(item) => setAnnouncements((prev) => [item, ...prev])}
        onDeleteAnnouncement={(id) =>
          setAnnouncements((prev) => prev.filter((a) => a.id !== id))
        }
        registrations={registrations}
        onResetAllData={handleResetAll}
      />
    </div>
  );
}

export default App;
