import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Calendar, CheckCircle2, MapPin, Users, X } from 'lucide-react';
import type { CampaignProject, LanguageCode, ProjectCategory } from '../types/campaign';
import { PROJECT_CATEGORIES } from '../config/campaignConfig';

interface ProjectsSectionProps {
  projects: CampaignProject[];
  language: LanguageCode;
  onSelectForRegistration: (projectId: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
  language,
  onSelectForRegistration,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<CampaignProject | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  const renderProjectVisual = (project: CampaignProject) => {
    if (project.id === 'proj-edu') {
      return (
        <img
          src="./assets/gallery/edupark-campus.jpg"
          alt={`${project.name} — Ma'din Edupark Campus`}
          className="w-full h-full object-cover object-center"
        />
      );
    }
    if (project.id === 'proj-health') {
      return (
        <img
          src="./assets/gallery/she-campus.jpg"
          alt={`${project.name} — Ma'din Campus Wellness`}
          className="w-full h-full object-cover object-center"
        />
      );
    }
    if (project.id === 'proj-humanitarian') {
      return (
        <img
          src="./assets/gallery/ableworld.jpg"
          alt={`${project.name} — Ma'din Able World`}
          className="w-full h-full object-cover object-center"
        />
      );
    }
    if (project.id === 'proj-heritage') {
      return (
        <img
          src="./assets/gallery/capturing-madin-1.jpg"
          alt={`${project.name} — Malabar Heritage & Architecture`}
          className="w-full h-full object-cover object-center"
        />
      );
    }
    if (project.id === 'proj-youth') {
      return (
        <img
          src="./assets/gallery/technorium-campus.jpg"
          alt={`${project.name} — Ma'din Technorium`}
          className="w-full h-full object-cover object-center"
        />
      );
    }
    if (project.id === 'proj-community') {
      return (
        <img
          src="./assets/gallery/national-harmony.jpg"
          alt={`${project.name} — Community Conclave`}
          className="w-full h-full object-cover object-center"
        />
      );
    }
    if (project.visualType === 'campus-full') {
      return (
        <img
          src="./assets/campus-aerial.webp"
          alt={`${project.name} — Ma'din Academy Campus`}
          className="w-full h-full object-cover object-center"
        />
      );
    }
    if (project.visualType === 'campus-mosque') {
      return (
        <img
          src="./assets/campus-aerial.webp"
          alt={`${project.name} — Ma'din Grand Mosque View`}
          className="w-full h-full object-cover object-[82%_80%]"
        />
      );
    }
    if (project.visualType === 'campus-academic') {
      return (
        <img
          src="./assets/campus-aerial.webp"
          alt={`${project.name} — Ma'din Academic Complex`}
          className="w-full h-full object-cover object-[22%_58%]"
        />
      );
    }
    return (
      <img
        src="./assets/gallery/chairman-students.jpg"
        alt={project.name}
        className="w-full h-full object-cover object-center"
      />
    );
  };

  return (
    <section id="projects" className="py-16 sm:py-24 bg-[#FAF9F5] border-b border-[#171064]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-[11px] font-mono-code uppercase tracking-[0.22em] text-[#009DE0] font-semibold">
              {language === 'en' ? '02 / Campaign Projects' : '02 / കാമ്പെയ്ൻ പദ്ധതികൾ'}
            </span>
            <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#171064] mt-2">
              Nine Thematic Initiatives Across 30 Days
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-amber-50 border border-amber-300/60 text-xs text-amber-950 font-medium self-start lg:self-end">
            <span className="w-2 h-2 rounded-full bg-[#FFBC00]" />
            <span>Demonstration Content — Proposed programme concepts pending official confirmation</span>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap gap-2 pb-8">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#171064] text-white shadow-xs'
                : 'bg-white text-[#475069] border border-[#171064]/12 hover:border-[#009DE0] hover:text-[#171064]'
            }`}
          >
            All Projects ({projects.length})
          </button>
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#009DE0] text-white shadow-xs'
                  : 'bg-white text-[#475069] border border-[#171064]/12 hover:border-[#009DE0] hover:text-[#171064]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Overlapping Flagship Conference Editorial Showcase (when All selected) */}
        {selectedCategory === 'All' && projects[8] && (
          <div data-reveal className="mb-12 relative grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-start-1 lg:col-end-8 lg:row-start-1 h-72 sm:h-96 rounded-2xl overflow-hidden border border-[#171064]/15 shadow-md">
              <img
                src="./assets/campus-aerial.webp"
                alt={projects[8].name}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="lg:col-start-7 lg:col-end-13 lg:row-start-1 mt-[-2.5rem] lg:mt-0 mx-3 sm:mx-6 lg:mx-0 relative z-10 bg-white border border-[#171064]/15 rounded-2xl p-6 sm:p-9 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-[#FFBC00] text-[#171064] font-mono-code text-[11px] font-bold uppercase tracking-wider">
                  Flagship Finale · {projects[8].code}
                </span>
                <span className="font-mono-code text-xs text-[#009DE0] font-semibold">
                  {projects[8].dateRange}
                </span>
              </div>

              <h3 className="font-editorial font-bold text-3xl sm:text-4xl text-[#171064] leading-tight">
                {language === 'ml' && projects[8].nameMl ? projects[8].nameMl : projects[8].name}
              </h3>
              <p className="mt-2 font-editorial italic text-lg text-[#475069]">
                {projects[8].shortTagline}
              </p>
              <p className="mt-3 text-sm text-[#475069] leading-relaxed">{projects[8].description}</p>

              <div className="mt-5 pt-4 border-t border-[#171064]/10 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171064]">
                  <MapPin className="w-4 h-4 text-[#00ADA9]" />
                  {projects[8].venue}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveProject(projects[8])}
                    className="px-4 py-2 rounded-lg border border-[#171064]/18 text-xs font-bold text-[#171064] hover:bg-[#FAF9F5] cursor-pointer"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectForRegistration(projects[8].id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171064] hover:bg-[#009DE0] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <span>Register</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Asymmetric Editorial Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-6">
          {(selectedCategory === 'All' ? filteredProjects.slice(0, 8) : filteredProjects).map((project, index) => {
            const isHeroSpan = selectedCategory === 'All' && (index === 0 || index === 5);
            const colSpan = isHeroSpan ? 'xl:col-span-6' : 'xl:col-span-3';

            return (
              <article
                key={project.id}
                data-reveal="card"
                className={`${colSpan} bg-white border border-[#171064]/12 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-[#009DE0] hover:shadow-md transition-all group`}
              >
                <div>
                  <div className={`relative overflow-hidden ${isHeroSpan ? 'h-56 sm:h-64' : 'h-48'}`}>
                    {renderProjectVisual(project)}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded bg-[#171064]/92 text-white font-mono-code text-[11px] font-semibold shrink-0">
                        {project.code}
                      </span>
                      {project.isDemo && (
                        <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[10px] font-mono-code text-[#FFBC00] shrink-0">
                          DEMO
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <span className="inline-block text-[11px] font-mono-code uppercase tracking-wider font-semibold text-[#009DE0] mb-1.5">
                      {project.category}
                    </span>
                    <h3 className="font-editorial font-bold text-2xl text-[#171064] leading-snug">
                      {language === 'ml' && project.nameMl ? project.nameMl : project.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#475069] leading-relaxed">{project.shortTagline}</p>

                    <div className="mt-4 pt-4 border-t border-[#171064]/8 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#475069]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#009DE0] shrink-0" />
                        <span className="font-semibold text-[#15182B]">{project.dateRange}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#00ADA9] shrink-0" />
                        <span className="truncate">{project.venue}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      project.registrationOpen ? 'text-emerald-700' : 'text-slate-500'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        project.registrationOpen ? 'bg-emerald-500' : 'bg-slate-400'
                      }`}
                    />
                    {project.registrationOpen ? 'Registration Open' : 'Closed'}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="px-3 py-1.5 rounded-lg border border-[#171064]/15 text-xs font-bold text-[#171064] hover:bg-[#FAF9F5] transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                    {project.registrationOpen && (
                      <button
                        type="button"
                        onClick={() => onSelectForRegistration(project.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#171064] hover:bg-[#009DE0] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        <span>Register</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Detailed Programme Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#0B0D4C]/65 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#171064]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 overflow-hidden">
              {renderProjectVisual(activeProject)}
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/95 text-[#171064] shadow-md hover:bg-[#FFBC00] transition-colors cursor-pointer"
                aria-label="Close project details"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-4 flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-[#171064] text-white font-mono-code text-xs font-bold">
                  {activeProject.code}
                </span>
                <span className="px-2.5 py-1 rounded bg-white text-[#171064] text-xs font-bold">
                  {activeProject.category}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <h3 id="project-modal-title" className="font-editorial font-bold text-3xl text-[#171064]">
                  {activeProject.name}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#475069] leading-relaxed">
                  {activeProject.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#FAF9F5] p-4 rounded-xl border border-[#171064]/10 text-xs">
                <div>
                  <span className="text-[#475069] block">Proposed Dates</span>
                  <strong className="text-[#171064] text-sm">{activeProject.dateRange}</strong>
                </div>
                <div>
                  <span className="text-[#475069] block">Venue</span>
                  <strong className="text-[#171064] text-sm">{activeProject.venue}</strong>
                </div>
                <div>
                  <span className="text-[#475069] block">Indicative Capacity</span>
                  <strong className="text-[#171064] text-sm inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#009DE0]" />
                    {activeProject.seatsTotal} Delegates
                  </strong>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-mono-code uppercase tracking-wider font-bold text-[#00ADA9] mb-3">
                  Key Objectives
                </h4>
                <ul className="space-y-2">
                  {activeProject.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#15182B]">
                      <CheckCircle2 className="w-4 h-4 text-[#009DE0] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#171064]/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#475069]">
                  Status: <strong className="text-emerald-700">Demonstration Project — Registration Open</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const id = activeProject.id;
                    setActiveProject(null);
                    onSelectForRegistration(id);
                  }}
                  className="px-5 py-2.5 rounded-lg bg-[#171064] hover:bg-[#009DE0] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  Register for this Project
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
