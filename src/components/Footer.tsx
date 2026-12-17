import React from 'react';
import { Download, ExternalLink, Lock } from 'lucide-react';
import type { CampaignProject, CampaignSettings } from '../types/campaign';
import { CampaignWordmark } from './CampaignWordmark';
import { downloadCampaignBrochurePDF } from '../utils/brochureGenerator';
import type { ScheduleProgramme } from '../types/campaign';

interface FooterProps {
  settings: CampaignSettings;
  projects: CampaignProject[];
  schedule: ScheduleProgramme[];
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, projects, schedule, onOpenAdmin }) => {
  return (
    <footer className="bg-[#0E115E] text-white pt-14 pb-8">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand Column */}
          <div data-reveal="card" className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="bg-white rounded-xl p-2.5 inline-flex items-center">
                <img
                  src="./assets/madin-tricennium-logo.png"
                  alt="Ma'din Tricennium Official 30th Anniversary Logo"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <CampaignWordmark campaignName={settings.campaignName} dark />
            </div>

            <p className="font-editorial italic text-2xl text-[#FFBC00]">
              &ldquo;{settings.tagline}&rdquo;
            </p>

            <p className="text-sm text-sky-100/80 leading-relaxed max-w-md">
              Month-long mega campaign concept preceding the 30th Anniversary Conference of{' '}
              {settings.organizationName} ({settings.anniversaryYears}), uniting learning, humanitarian outreach,
              cultural heritage, and spiritual reflection.
            </p>

            <div className="pt-1 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => downloadCampaignBrochurePDF(settings, projects, schedule)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FFBC00] hover:bg-[#e6aa00] text-[#171064] text-xs font-extrabold cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Brochure (PDF)</span>
              </button>
              <a
                href={settings.officialWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/20 hover:border-[#009DE0] text-xs font-semibold text-sky-100"
              >
                <span>Ma&apos;din Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div data-reveal="card" className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono-code uppercase tracking-widest text-[#FFBC00] font-bold">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm text-sky-100/80">
              {[
                ['#home', 'Home'],
                ['#about', 'About Campaign'],
                ['#projects', 'Campaign Projects'],
                ['#schedule', 'Programme Schedule'],
                ['#register', 'Online Registration'],
                ['#updates', 'Live Updates'],
                ['#gallery', 'Photo Gallery'],
                ['#media', 'Media Centre'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:text-[#FFBC00] transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Programmes */}
          <div data-reveal="card" className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-mono-code uppercase tracking-widest text-[#FFBC00] font-bold">
              Key Initiatives (Demo)
            </h3>
            <ul className="space-y-2 text-sm text-sky-100/80">
              {projects.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <a href="#projects" className="hover:text-white transition-colors line-clamp-1">
                    {p.code} · {p.category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Governance & Demo Notice */}
          <div data-reveal="card" className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-mono-code uppercase tracking-widest text-[#FFBC00] font-bold">
              Prototype Notice
            </h3>
            <p className="text-xs text-sky-100/75 leading-relaxed">
              Dates, venues, programme lists, and updates are demonstration content prepared for the Ma&apos;din
              Tricennium Event Web Creation competition. No unverified institutional claims or contact numbers are
              fabricated.
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#009DE0] hover:text-[#FFBC00] cursor-pointer pt-1"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Campaign Admin Console</span>
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sky-200/70">
          <p>
            © {settings.anniversaryYears} {settings.parentBrand} — {settings.campaignName}. Original Competition
            Submission.
          </p>
          <p className="font-mono-code">Built with React · TypeScript · Custom Editorial Design</p>
        </div>
      </div>
    </footer>
  );
};
