import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Printer,
  ShieldAlert,
  Ticket,
  UserPlus,
} from 'lucide-react';
import type {
  CampaignProject,
  CampaignSettings,
  LanguageCode,
  RegistrationRecord,
} from '../types/campaign';
import { KERALA_DISTRICTS } from '../config/campaignConfig';

interface RegistrationSectionProps {
  settings: CampaignSettings;
  projects: CampaignProject[];
  preselectedProjectId: string;
  language: LanguageCode;
  onSubmitRegistration: (record: RegistrationRecord) => void;
}

interface FormState {
  fullName: string;
  mobileNumber: string;
  email: string;
  district: string;
  institution: string;
  programmeId: string;
  participants: number;
  additionalInfo: string;
  consentAccepted: boolean;
}

export const RegistrationSection: React.FC<RegistrationSectionProps> = ({
  settings,
  projects,
  preselectedProjectId,
  language,
  onSubmitRegistration,
}) => {
  const openProjects = projects.filter((p) => p.registrationOpen);

  const [form, setForm] = useState<FormState>({
    fullName: '',
    mobileNumber: '',
    email: '',
    district: 'Malappuram',
    institution: '',
    programmeId: preselectedProjectId || openProjects[0]?.id || '',
    participants: 1,
    additionalInfo: '',
    consentAccepted: false,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [confirmedPass, setConfirmedPass] = useState<RegistrationRecord | null>(null);

  useEffect(() => {
    if (preselectedProjectId) {
      setForm((prev) => ({ ...prev, programmeId: preselectedProjectId }));
    }
  }, [preselectedProjectId]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digits = form.mobileNumber.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.mobileNumber = 'Enter a valid 10–15 digit mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!form.district) {
      nextErrors.district = 'Please select your district.';
    }
    if (form.institution.trim().length < 2) {
      nextErrors.institution = 'Enter your institution or organization.';
    }
    if (!form.programmeId) {
      nextErrors.programmeId = 'Please select a campaign programme.';
    }
    if (!form.participants || form.participants < 1 || form.participants > 50) {
      nextErrors.participants = 'Participants must be between 1 and 50.';
    }
    if (!form.consentAccepted) {
      nextErrors.consentAccepted = 'Please accept the demonstration registration consent box.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const generateRefNumber = () => {
    const num = Math.floor(1000 + Math.random() * 9000);
    const suffix = Date.now().toString(36).slice(-3).toUpperCase();
    return `MT30-2027-${num}${suffix}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedProject = projects.find((p) => p.id === form.programmeId);
    const record: RegistrationRecord = {
      referenceNumber: generateRefNumber(),
      fullName: form.fullName.trim(),
      mobileNumber: form.mobileNumber.trim(),
      email: form.email.trim(),
      district: form.district,
      institution: form.institution.trim(),
      programmeId: form.programmeId,
      programmeTitle: selectedProject ? selectedProject.name : form.programmeId,
      participants: Number(form.participants),
      additionalInfo: form.additionalInfo.trim(),
      consentAccepted: form.consentAccepted,
      createdAt: new Date().toISOString(),
      storageMode: 'local-demo',
    };

    onSubmitRegistration(record);
    setConfirmedPass(record);
  };

  const handleDownloadPassText = (pass: RegistrationRecord) => {
    const content = [
      `====================================================`,
      `${settings.parentBrand} — ${settings.campaignName}`,
      `${settings.anniversaryLabel} (${settings.anniversaryYears})`,
      `"${settings.tagline}"`,
      `====================================================`,
      `REGISTRATION CONFIRMATION PASS (LOCAL DEMO)`,
      `Reference No : ${pass.referenceNumber}`,
      `Full Name    : ${pass.fullName}`,
      `Mobile       : ${pass.mobileNumber}`,
      `Email        : ${pass.email}`,
      `District     : ${pass.district}`,
      `Institution  : ${pass.institution}`,
      `Programme    : ${pass.programmeTitle}`,
      `Participants : ${pass.participants}`,
      `Notes        : ${pass.additionalInfo || 'None'}`,
      `Timestamp    : ${new Date(pass.createdAt).toLocaleString()}`,
      `----------------------------------------------------`,
      `Notice: Stored locally in browser demonstration mode.`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pass.referenceNumber}-Confirmation.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="register" className="py-16 sm:py-24 bg-[#FAF9F5] border-b border-[#171064]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Editorial Column */}
          <div data-reveal className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[11px] font-mono-code uppercase tracking-[0.22em] text-[#009DE0] font-semibold">
                {language === 'en' ? '04 / Online Registration' : '04 / ഓൺലൈൻ രജിസ്ട്രേഷൻ'}
              </span>
              <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#171064] mt-2 leading-tight">
                Reserve Your Place in {settings.campaignName}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475069] leading-relaxed">
                Register individually or on behalf of an institution for any of the nine thematic projects
                culminating in the 30th Anniversary Conference.
              </p>
            </div>

            {/* Clear Local Demo Storage Notice */}
            <div className="bg-amber-50 border border-amber-300/70 rounded-xl p-4 flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-950 leading-relaxed">
                <strong className="block font-bold mb-0.5">Local Demonstration Mode</strong>
                Registrations submitted here are validated and saved locally in your browser&apos;s storage for
                competition demonstration and Admin CSV export. They are not transmitted to an external
                institutional server.
              </div>
            </div>

            <div className="bg-white border border-[#171064]/12 rounded-2xl p-6 space-y-4">
              <h3 className="text-xs font-mono-code uppercase tracking-wider font-bold text-[#171064]">
                What You Receive Upon Submission
              </h3>
              <ul className="space-y-2.5 text-sm text-[#475069]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00ADA9] shrink-0 mt-0.5" />
                  <span>Instant unique reference ID (e.g., MT30-2027-XXXX)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00ADA9] shrink-0 mt-0.5" />
                  <span>Printable digital confirmation card with pass summary</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00ADA9] shrink-0 mt-0.5" />
                  <span>Downloadable confirmation receipt &amp; Admin console sync</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Registration Form OR Confirmation Pass */}
          <div className="lg:col-span-7">
            {confirmedPass ? (
              <div
                id="registration-pass-printable"
                data-reveal
                className="bg-white border-2 border-[#171064] rounded-2xl overflow-hidden shadow-xl"
              >
                <div className="bg-[#171064] px-6 py-5 text-white flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-white rounded-md p-1.5">
                      <img
                        src="./assets/madin-tricennium-logo.png"
                        alt="Ma'din Tricennium Logo"
                        className="h-9 w-auto object-contain"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] font-mono-code uppercase tracking-widest text-[#FFBC00]">
                        {settings.campaignName} · Delegate Pass
                      </p>
                      <h3 className="font-editorial text-2xl font-bold leading-none mt-0.5">
                        Registration Confirmed
                      </h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono-code uppercase text-sky-200 block">
                      Reference Number
                    </span>
                    <span className="font-mono-code text-lg font-bold text-[#FFBC00]">
                      {confirmedPass.referenceNumber}
                    </span>
                  </div>
                </div>

                <div className="h-1.5 bg-tricennium-spectrum" />

                <div className="p-6 sm:p-8 space-y-6">
                  <div className="flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5 text-xs font-semibold">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Saved locally in demonstration registry. Present this reference number at the venue desk.
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#171064]/10">
                      <span className="text-[11px] font-mono-code uppercase text-[#475069] block">
                        Participant Name
                      </span>
                      <strong className="text-[#171064] text-base">{confirmedPass.fullName}</strong>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#171064]/10">
                      <span className="text-[11px] font-mono-code uppercase text-[#475069] block">
                        Selected Programme
                      </span>
                      <strong className="text-[#171064]">{confirmedPass.programmeTitle}</strong>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#171064]/10">
                      <span className="text-[11px] font-mono-code uppercase text-[#475069] block">
                        Institution / Organization
                      </span>
                      <strong className="text-[#15182B]">{confirmedPass.institution}</strong>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#171064]/10">
                      <span className="text-[11px] font-mono-code uppercase text-[#475069] block">
                        District &amp; Group Size
                      </span>
                      <strong className="text-[#15182B]">
                        {confirmedPass.district} · {confirmedPass.participants} Participant(s)
                      </strong>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#171064]/10">
                      <span className="text-[11px] font-mono-code uppercase text-[#475069] block">
                        Contact Mobile
                      </span>
                      <strong className="text-[#15182B]">{confirmedPass.mobileNumber}</strong>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#FAF9F5] border border-[#171064]/10">
                      <span className="text-[11px] font-mono-code uppercase text-[#475069] block">
                        Email Address
                      </span>
                      <strong className="text-[#15182B] break-all">{confirmedPass.email}</strong>
                    </div>
                  </div>

                  {confirmedPass.additionalInfo && (
                    <div className="text-xs text-[#475069] bg-[#FAF9F5] p-3.5 rounded-xl border border-[#171064]/10">
                      <strong className="text-[#171064]">Additional Note:</strong> {confirmedPass.additionalInfo}
                    </div>
                  )}

                  <div className="pt-4 border-t border-[#171064]/12 flex flex-wrap items-center justify-between gap-3 print:hidden">
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#171064] text-white text-xs font-bold hover:bg-[#009DE0] transition-colors cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                        <span>Print / Save Pass PDF</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadPassText(confirmedPass)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#171064]/20 text-[#171064] text-xs font-bold hover:bg-[#FAF9F5] transition-colors cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download Receipt</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedPass(null);
                        setForm((prev) => ({
                          ...prev,
                          fullName: '',
                          mobileNumber: '',
                          email: '',
                          institution: '',
                          additionalInfo: '',
                          consentAccepted: false,
                        }));
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#009DE0] hover:underline cursor-pointer"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Register Another Participant</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                data-reveal
                noValidate
                className="bg-white border border-[#171064]/12 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
              >
                <div className="flex items-center justify-between border-b border-[#171064]/10 pb-4">
                  <div className="flex items-center gap-2">
                    <Ticket className="w-5 h-5 text-[#009DE0]" />
                    <h3 className="font-bold text-lg text-[#171064]">Delegate Registration Form</h3>
                  </div>
                  <span className="text-[11px] font-mono-code text-[#475069]">* Required Fields</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#171064] mb-1.5" htmlFor="reg-fullname">
                      Full Name *
                    </label>
                    <input
                      id="reg-fullname"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="e.g., Muhammed Shafi K"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#171064]/18 bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#009DE0] focus:bg-white"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171064] mb-1.5" htmlFor="reg-mobile">
                      Mobile Number *
                    </label>
                    <input
                      id="reg-mobile"
                      type="tel"
                      value={form.mobileNumber}
                      onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                      placeholder="e.g., 9876543210"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#171064]/18 bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#009DE0] focus:bg-white"
                    />
                    {errors.mobileNumber && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.mobileNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171064] mb-1.5" htmlFor="reg-email">
                      Email Address *
                    </label>
                    <input
                      id="reg-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#171064]/18 bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#009DE0] focus:bg-white"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171064] mb-1.5" htmlFor="reg-district">
                      District *
                    </label>
                    <select
                      id="reg-district"
                      value={form.district}
                      onChange={(e) => setForm({ ...form, district: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#171064]/18 bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#009DE0] focus:bg-white"
                    >
                      {KERALA_DISTRICTS.map((dist) => (
                        <option key={dist} value={dist}>
                          {dist}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171064] mb-1.5" htmlFor="reg-inst">
                      Institution or Organization *
                    </label>
                    <input
                      id="reg-inst"
                      type="text"
                      value={form.institution}
                      onChange={(e) => setForm({ ...form, institution: e.target.value })}
                      placeholder="School, College, or Community Chapter"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#171064]/18 bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#009DE0] focus:bg-white"
                    />
                    {errors.institution && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.institution}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#171064] mb-1.5" htmlFor="reg-count">
                      Number of Participants *
                    </label>
                    <input
                      id="reg-count"
                      type="number"
                      min={1}
                      max={50}
                      value={form.participants}
                      onChange={(e) => setForm({ ...form, participants: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#171064]/18 bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#009DE0] focus:bg-white"
                    />
                    {errors.participants && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {errors.participants}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#171064] mb-1.5" htmlFor="reg-programme">
                    Select Programme *
                  </label>
                  <select
                    id="reg-programme"
                    value={form.programmeId}
                    onChange={(e) => setForm({ ...form, programmeId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#171064]/18 bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#009DE0] focus:bg-white"
                  >
                    {openProjects.map((proj) => (
                      <option key={proj.id} value={proj.id}>
                        {proj.code} — {proj.name} ({proj.dateRange})
                      </option>
                    ))}
                  </select>
                  {errors.programmeId && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.programmeId}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#171064] mb-1.5" htmlFor="reg-notes">
                    Additional Information (Optional)
                  </label>
                  <textarea
                    id="reg-notes"
                    rows={3}
                    value={form.additionalInfo}
                    onChange={(e) => setForm({ ...form, additionalInfo: e.target.value })}
                    placeholder="Accessibility requests, session focus, or delegation notes..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#171064]/18 bg-[#FAF9F5] text-sm focus:outline-none focus:border-[#009DE0] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="flex items-start gap-2.5 text-xs text-[#475069] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.consentAccepted}
                      onChange={(e) => setForm({ ...form, consentAccepted: e.target.checked })}
                      className="mt-0.5 rounded border-[#171064]/30 text-[#171064] focus:ring-[#009DE0]"
                    />
                    <span>
                      I acknowledge that this registration form operates as a local demonstration prototype for the{' '}
                      {settings.parentBrand} campaign website and agree to store this entry in local browser
                      storage.
                    </span>
                  </label>
                  {errors.consentAccepted && (
                    <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.consentAccepted}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-lg bg-[#171064] hover:bg-[#009DE0] text-white font-bold text-sm tracking-wide shadow-md transition-colors cursor-pointer border-b-2 border-[#FFBC00]"
                >
                  Complete Demonstration Registration
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
