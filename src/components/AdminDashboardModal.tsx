import React, { useState } from 'react';
import {
  Download,
  Lock,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react';
import type {
  CampaignProject,
  CampaignSettings,
  LiveAnnouncement,
  ProjectCategory,
  RegistrationRecord,
  ScheduleProgramme,
} from '../types/campaign';
import { PROJECT_CATEGORIES } from '../config/campaignConfig';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: CampaignSettings;
  onUpdateSettings: (next: CampaignSettings) => void;
  projects: CampaignProject[];
  onToggleProjectRegistration: (projectId: string) => void;
  schedule: ScheduleProgramme[];
  onAddScheduleItem: (item: ScheduleProgramme) => void;
  announcements: LiveAnnouncement[];
  onAddAnnouncement: (item: LiveAnnouncement) => void;
  onDeleteAnnouncement: (id: string) => void;
  registrations: RegistrationRecord[];
  onResetAllData: () => void;
}

const DEMO_PASSKEY = 'TRICENNIUM30';

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  projects,
  onToggleProjectRegistration,
  schedule,
  onAddScheduleItem,
  announcements,
  onAddAnnouncement,
  onDeleteAnnouncement,
  registrations,
  onResetAllData,
}) => {
  const [authenticated, setAuthenticated] = useState(false);
  const [passkeyInput, setPasskeyInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<'overview' | 'registrations' | 'announcements' | 'schedule' | 'settings'>(
    'overview'
  );

  // Settings local draft
  const [draftSettings, setDraftSettings] = useState<CampaignSettings>(settings);
  const [settingsSaved, setSettingsSaved] = useState(false);

  // New Announcement form
  const [annTitle, setAnnTitle] = useState('');
  const [annSummary, setAnnSummary] = useState('');
  const [annCategory, setAnnCategory] = useState<LiveAnnouncement['category']>('Programme Update');
  const [annVenue, setAnnVenue] = useState("Ma'din Campus");

  // New Schedule form
  const [schTitle, setSchTitle] = useState('');
  const [schDay, setSchDay] = useState(15);
  const [schDate, setSchDate] = useState('2027-01-24');
  const [schStart, setSchStart] = useState('10:00');
  const [schEnd, setSchEnd] = useState('12:00');
  const [schVenue, setSchVenue] = useState('Tricennium Academic Atrium');
  const [schCat, setSchCat] = useState<ProjectCategory>('Education and Knowledge');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passkeyInput.trim() === DEMO_PASSKEY) {
      setAuthenticated(true);
      setAuthError('');
      setDraftSettings(settings);
    } else {
      setAuthError('Invalid demo passkey. Use TRICENNIUM30.');
    }
  };

  const handleExportCSV = () => {
    const headers = [
      'Reference Number',
      'Full Name',
      'Mobile',
      'Email',
      'District',
      'Institution',
      'Programme',
      'Participants',
      'Created At',
    ];
    const rows = registrations.map((r) => [
      r.referenceNumber,
      r.fullName,
      r.mobileNumber,
      r.email,
      r.district,
      r.institution,
      r.programmeTitle,
      String(r.participants),
      r.createdAt,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Madin-Tricennium-Registrations-Demo.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annSummary.trim()) return;
    onAddAnnouncement({
      id: `ann-${Date.now()}`,
      title: annTitle.trim(),
      summary: annSummary.trim(),
      category: annCategory,
      programmeStatus: 'Ongoing',
      timestamp: `${new Date().toISOString().slice(0, 10)} · Demo Admin`,
      venue: annVenue.trim() || "Ma'din Campus",
      isDemo: true,
    });
    setAnnTitle('');
    setAnnSummary('');
  };

  const handleCreateSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schTitle.trim()) return;
    onAddScheduleItem({
      id: `sch-${Date.now()}`,
      dayNumber: Number(schDay),
      weekNumber: Math.min(5, Math.ceil(Number(schDay) / 7)),
      date: schDate,
      startTime: schStart,
      endTime: schEnd,
      title: schTitle.trim(),
      category: schCat,
      venue: schVenue.trim() || "Ma'din Campus",
      description: 'Added via Campaign Admin Console (Demo).',
      registrationOpen: true,
      projectId: projects[0]?.id || 'proj-edu',
      isDemo: true,
    });
    setSchTitle('');
  };

  const totalParticipants = registrations.reduce((sum, r) => sum + (r.participants || 1), 0);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0D4C]/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-[#171064]/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#171064] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4 text-[#FFBC00]" />
            <div>
              <h2 className="font-bold text-base">Campaign Admin Console (Local Demo)</h2>
              <p className="text-[11px] text-sky-200">
                Manage settings, announcements, schedule &amp; local registrations
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            aria-label="Close admin console"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!authenticated ? (
          <form onSubmit={handleLogin} className="p-8 max-w-md mx-auto w-full space-y-4 my-8">
            <h3 className="font-editorial font-bold text-3xl text-[#171064]">Coordinator Sign-In</h3>
            <p className="text-sm text-[#475069]">
              Enter the demonstration passkey to unlock local campaign management. Demo passkey:{' '}
              <code className="px-1.5 py-0.5 rounded bg-[#FAF9F5] border border-[#171064]/15 font-mono-code text-[#171064] font-bold">
                TRICENNIUM30
              </code>
            </p>
            <input
              type="password"
              value={passkeyInput}
              onChange={(e) => setPasskeyInput(e.target.value)}
              placeholder="Enter demo passkey..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#171064]/20 bg-[#FAF9F5] text-sm"
            />
            {authError && <p className="text-xs text-red-600 font-medium">{authError}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-[#171064] hover:bg-[#009DE0] text-white text-sm font-bold cursor-pointer"
            >
              Unlock Console
            </button>
          </form>
        ) : (
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#FAF9F5]">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-[#171064]/12 pb-3">
              {[
                ['overview', 'Overview'],
                ['registrations', `Registrations (${registrations.length})`],
                ['announcements', `Announcements (${announcements.length})`],
                ['schedule', `Schedule & Projects (${schedule.length})`],
                ['settings', 'Campaign Settings'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key as typeof tab)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold cursor-pointer ${
                    tab === key
                      ? 'bg-[#171064] text-white'
                      : 'bg-white text-[#475069] border border-[#171064]/12'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {tab === 'overview' && (
              <div className="space-y-5">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Local Registrations', val: registrations.length },
                    { label: 'Registered Delegates', val: totalParticipants },
                    { label: 'Active Projects', val: projects.filter((p) => p.registrationOpen).length },
                    { label: 'Schedule Sessions', val: schedule.length },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white p-4 rounded-xl border border-[#171064]/12">
                      <span className="text-xs text-[#475069] block">{stat.label}</span>
                      <strong className="font-mono-code text-2xl text-[#171064]">{stat.val}</strong>
                    </div>
                  ))}
                </div>

                <div className="bg-white p-5 rounded-xl border border-[#171064]/12 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h4 className="font-bold text-sm text-[#171064]">Reset Local Demonstration Data</h4>
                    <p className="text-xs text-[#475069]">
                      Restore default campaign configuration, schedule, and announcements.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onResetAllData();
                      setDraftSettings(settings);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-red-300 text-red-700 text-xs font-bold hover:bg-red-50 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Defaults</span>
                  </button>
                </div>
              </div>
            )}

            {tab === 'registrations' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-[#171064]">Local Registration Entries</h4>
                  <button
                    type="button"
                    onClick={handleExportCSV}
                    disabled={registrations.length === 0}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#00ADA9] text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>

                {registrations.length === 0 ? (
                  <p className="text-sm text-[#475069] bg-white p-6 rounded-xl border border-[#171064]/12">
                    No registrations submitted yet in this browser session. Submit the Registration form to test CSV
                    export.
                  </p>
                ) : (
                  <div className="bg-white rounded-xl border border-[#171064]/12 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#FAF9F5] border-b border-[#171064]/10 text-[#171064]">
                        <tr>
                          <th className="p-3">Ref #</th>
                          <th className="p-3">Name</th>
                          <th className="p-3">District</th>
                          <th className="p-3">Institution</th>
                          <th className="p-3">Programme</th>
                          <th className="p-3">Count</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#171064]/8">
                        {registrations.map((r) => (
                          <tr key={r.referenceNumber}>
                            <td className="p-3 font-mono-code font-bold text-[#009DE0]">{r.referenceNumber}</td>
                            <td className="p-3 font-semibold">{r.fullName}</td>
                            <td className="p-3">{r.district}</td>
                            <td className="p-3">{r.institution}</td>
                            <td className="p-3">{r.programmeTitle}</td>
                            <td className="p-3">{r.participants}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {tab === 'announcements' && (
              <div className="space-y-5">
                <form
                  onSubmit={handleCreateAnnouncement}
                  className="bg-white p-5 rounded-xl border border-[#171064]/12 space-y-3"
                >
                  <h4 className="font-bold text-sm text-[#171064]">Publish New Update (Demo)</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={annTitle}
                      onChange={(e) => setAnnTitle(e.target.value)}
                      placeholder="Announcement headline..."
                      className="px-3 py-2 rounded-lg border border-[#171064]/15 text-sm"
                    />
                    <div className="flex gap-2">
                      <select
                        value={annCategory}
                        onChange={(e) => setAnnCategory(e.target.value as LiveAnnouncement['category'])}
                        className="px-3 py-2 rounded-lg border border-[#171064]/15 text-sm flex-1"
                      >
                        <option value="Programme Update">Programme Update</option>
                        <option value="Notice">Notice</option>
                        <option value="Reminder">Reminder</option>
                        <option value="Milestone">Milestone</option>
                      </select>
                      <input
                        type="text"
                        value={annVenue}
                        onChange={(e) => setAnnVenue(e.target.value)}
                        placeholder="Venue"
                        className="px-3 py-2 rounded-lg border border-[#171064]/15 text-sm flex-1"
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    value={annSummary}
                    onChange={(e) => setAnnSummary(e.target.value)}
                    placeholder="Announcement details..."
                    className="w-full px-3 py-2 rounded-lg border border-[#171064]/15 text-sm"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171064] text-white text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Publish to Live Updates</span>
                  </button>
                </form>

                <div className="space-y-2">
                  {announcements.map((a) => (
                    <div
                      key={a.id}
                      className="bg-white p-4 rounded-xl border border-[#171064]/12 flex items-center justify-between gap-4"
                    >
                      <div>
                        <span className="text-[11px] font-mono-code text-[#009DE0]">{a.category}</span>
                        <p className="font-bold text-sm text-[#171064]">{a.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onDeleteAnnouncement(a.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        aria-label="Delete announcement"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'schedule' && (
              <div className="space-y-5">
                <form
                  onSubmit={handleCreateSchedule}
                  className="bg-white p-5 rounded-xl border border-[#171064]/12 space-y-3"
                >
                  <h4 className="font-bold text-sm text-[#171064]">Add Programme to 30-Day Schedule</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <input
                      type="text"
                      value={schTitle}
                      onChange={(e) => setSchTitle(e.target.value)}
                      placeholder="Session title..."
                      className="sm:col-span-2 px-3 py-2 rounded-lg border border-[#171064]/15 text-sm"
                    />
                    <select
                      value={schCat}
                      onChange={(e) => setSchCat(e.target.value as ProjectCategory)}
                      className="px-3 py-2 rounded-lg border border-[#171064]/15 text-sm"
                    >
                      {PROJECT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={schDay}
                      onChange={(e) => setSchDay(Number(e.target.value))}
                      placeholder="Day (1-30)"
                      className="px-3 py-2 rounded-lg border border-[#171064]/15 text-sm"
                    />
                    <input
                      type="date"
                      value={schDate}
                      onChange={(e) => setSchDate(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-[#171064]/15 text-sm"
                    />
                    <input
                      type="text"
                      value={schVenue}
                      onChange={(e) => setSchVenue(e.target.value)}
                      placeholder="Venue"
                      className="px-3 py-2 rounded-lg border border-[#171064]/15 text-sm"
                    />
                    <input
                      type="time"
                      value={schStart}
                      onChange={(e) => setSchStart(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-[#171064]/15 text-sm"
                    />
                    <input
                      type="time"
                      value={schEnd}
                      onChange={(e) => setSchEnd(e.target.value)}
                      className="px-3 py-2 rounded-lg border border-[#171064]/15 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171064] text-white text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Schedule Session</span>
                  </button>
                </form>

                <div className="bg-white p-5 rounded-xl border border-[#171064]/12 space-y-2.5">
                  <h4 className="font-bold text-sm text-[#171064]">Toggle Project Registration Availability</h4>
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between py-2 border-b border-[#171064]/8 last:border-b-0 text-xs"
                    >
                      <span className="font-semibold text-[#171064]">
                        {p.code} — {p.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleProjectRegistration(p.id)}
                        className={`px-3 py-1 rounded font-bold cursor-pointer ${
                          p.registrationOpen
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {p.registrationOpen ? 'Open' : 'Closed'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'settings' && (
              <div className="bg-white p-5 rounded-xl border border-[#171064]/12 space-y-4">
                <h4 className="font-bold text-sm text-[#171064]">
                  Central Campaign Identity Settings (Updates Website, Posters &amp; PDF Brochure)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-bold text-[#171064] mb-1">Campaign Name</label>
                    <input
                      type="text"
                      value={draftSettings.campaignName}
                      onChange={(e) => setDraftSettings({ ...draftSettings, campaignName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#171064]/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#171064] mb-1">Campaign Subtitle</label>
                    <input
                      type="text"
                      value={draftSettings.campaignSubtitle}
                      onChange={(e) => setDraftSettings({ ...draftSettings, campaignSubtitle: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#171064]/15"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-[#171064] mb-1">Tagline</label>
                    <input
                      type="text"
                      value={draftSettings.tagline}
                      onChange={(e) => setDraftSettings({ ...draftSettings, tagline: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#171064]/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#171064] mb-1">Campaign Start Date</label>
                    <input
                      type="date"
                      value={draftSettings.campaignStartDate}
                      onChange={(e) => setDraftSettings({ ...draftSettings, campaignStartDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#171064]/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#171064] mb-1">Campaign End Date</label>
                    <input
                      type="date"
                      value={draftSettings.campaignEndDate}
                      onChange={(e) => setDraftSettings({ ...draftSettings, campaignEndDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-[#171064]/15"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateSettings(draftSettings);
                      setSettingsSaved(true);
                      setTimeout(() => setSettingsSaved(false), 2000);
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#171064] text-white text-xs font-bold cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Campaign Settings</span>
                  </button>
                  {settingsSaved && (
                    <span className="text-xs font-bold text-emerald-700">Saved &amp; Applied!</span>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
