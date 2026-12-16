import React, { useEffect, useState } from 'react';
import { Download, Eye, FileText, Loader2, Sparkles, X } from 'lucide-react';
import type {
  CampaignProject,
  CampaignSettings,
  LanguageCode,
  ScheduleProgramme,
} from '../types/campaign';
import { POSTER_SPECS, generatePosterDataUrl, type PosterId } from '../utils/posterGenerator';
import { downloadCampaignBrochurePDF } from '../utils/brochureGenerator';

interface MediaCentreSectionProps {
  settings: CampaignSettings;
  projects: CampaignProject[];
  schedule: ScheduleProgramme[];
  language: LanguageCode;
}

export const MediaCentreSection: React.FC<MediaCentreSectionProps> = ({
  settings,
  projects,
  schedule,
  language,
}) => {
  const [posterUrls, setPosterUrls] = useState<Partial<Record<PosterId, string>>>({});
  const [loadingPosters, setLoadingPosters] = useState(true);
  const [previewPosterId, setPreviewPosterId] = useState<PosterId | null>(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  useEffect(() => {
    let active = true;
    setLoadingPosters(true);
    Promise.all(
      POSTER_SPECS.map(async (spec) => {
        const url = await generatePosterDataUrl(spec.id, settings, projects);
        return [spec.id, url] as const;
      })
    )
      .then((entries) => {
        if (!active) return;
        setPosterUrls(Object.fromEntries(entries));
        setLoadingPosters(false);
      })
      .catch(() => {
        if (active) setLoadingPosters(false);
      });

    return () => {
      active = false;
    };
  }, [settings, projects]);

  const handleDownloadPoster = (id: PosterId, filename: string) => {
    const url = posterUrls[id];
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleDownloadBrochure = async () => {
    setDownloadingPdf(true);
    try {
      await downloadCampaignBrochurePDF(settings, projects, schedule);
    } finally {
      setDownloadingPdf(false);
    }
  };

  const previewSpec = POSTER_SPECS.find((p) => p.id === previewPosterId);

  return (
    <section id="media" className="py-16 sm:py-24 bg-white border-b border-[#171064]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-[11px] font-mono-code uppercase tracking-[0.22em] text-[#009DE0] font-semibold">
              {language === 'en' ? '07 / Posters & Media Centre' : '07 / പോസ്റ്ററുകളും ബ്രോഷറും'}
            </span>
            <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#171064] mt-2">
              Original Campaign Posters &amp; Brochure
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#475069] max-w-2xl">
              Three bespoke promotional posters and a multi-page PDF campaign brochure rendered dynamically with
              the official Ma&apos;din Tricennium crest, campus photography, and current campaign settings.
            </p>
          </div>
        </div>

        {/* Three Original Campaign Posters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-14">
          {POSTER_SPECS.map((spec) => {
            const url = posterUrls[spec.id];
            return (
              <article
                key={spec.id}
                className="bg-[#FAF9F5] border border-[#171064]/12 rounded-2xl overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md transition-all"
              >
                <div>
                  <div className="relative aspect-[5/7] bg-[#0E115E]/5 border-b border-[#171064]/10 overflow-hidden group">
                    {loadingPosters || !url ? (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#475069]">
                        <Loader2 className="w-6 h-6 animate-spin text-[#009DE0]" />
                        <span className="text-xs font-mono-code">Rendering {spec.number}...</span>
                      </div>
                    ) : (
                      <>
                        <img
                          src={url}
                          alt={`${spec.number} — ${spec.title}`}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                        <button
                          type="button"
                          onClick={() => setPreviewPosterId(spec.id)}
                          className="absolute inset-0 bg-[#171064]/0 hover:bg-[#171064]/35 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer"
                          aria-label={`Preview ${spec.title}`}
                        >
                          <span className="px-4 py-2 rounded-full bg-white text-[#171064] text-xs font-bold shadow-lg inline-flex items-center gap-1.5">
                            <Eye className="w-4 h-4" />
                            <span>Full Preview</span>
                          </span>
                        </button>
                      </>
                    )}
                  </div>

                  <div className="p-5 sm:p-6">
                    <span className="text-[11px] font-mono-code uppercase tracking-widest text-[#00ADA9] font-bold">
                      {spec.number}
                    </span>
                    <h3 className="font-editorial font-bold text-2xl text-[#171064] mt-1">{spec.title}</h3>
                    <p className="text-xs font-semibold text-[#009DE0] mt-0.5">{spec.subtitle}</p>
                    <p className="mt-2.5 text-sm text-[#475069] leading-relaxed">{spec.description}</p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    disabled={!url}
                    onClick={() => setPreviewPosterId(spec.id)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#171064]/18 bg-white hover:bg-[#171064]/5 text-xs font-bold text-[#171064] disabled:opacity-50 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>
                  <button
                    type="button"
                    disabled={!url}
                    onClick={() => handleDownloadPoster(spec.id, spec.filename)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#171064] hover:bg-[#009DE0] text-white text-xs font-bold disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PNG</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Multi-Page Downloadable Campaign Brochure (Real PDF) */}
        <div
          id="brochure"
          className="rounded-2xl bg-[#171064] text-white overflow-hidden border border-[#171064] shadow-xl grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#FFBC00] text-[11px] font-mono-code uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>5-Page A4 Digital Brochure · Real PDF</span>
              </div>

              <h3 className="font-editorial font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight">
                Download the Official {settings.campaignName} Campaign Brochure
              </h3>

              <p className="text-sm sm:text-base text-sky-100 leading-relaxed max-w-xl">
                A structured 5-page publication generated directly in high-resolution vector PDF format—combining
                the official Ma&apos;din Tricennium crest, aerial campus photograph, campaign pillars, all nine
                featured projects, proposed 30-day schedule, and delegate registration guide.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2 text-xs">
                {[
                  '01. Cover & Campus Vista',
                  '02. Introduction & 7 Pillars',
                  '03. Featured Projects',
                  '04. 30-Day Schedule',
                  '05. Registration Guide',
                ].map((pg) => (
                  <div
                    key={pg}
                    className="px-3 py-2 rounded-lg bg-white/8 border border-white/12 text-sky-100 font-medium"
                  >
                    {pg}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleDownloadBrochure}
                disabled={downloadingPdf}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#FFBC00] hover:bg-[#f0b000] text-[#171064] font-extrabold text-sm shadow-lg transition-all cursor-pointer disabled:opacity-60"
              >
                {downloadingPdf ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Compiling 5-Page PDF...</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4" />
                    <span>Download Brochure (PDF)</span>
                  </>
                )}
              </button>
              <span className="text-xs font-mono-code text-sky-200">
                Format: A4 Portrait · Multi-Page Vector PDF
              </span>
            </div>
          </div>

          {/* Right Brochure Visual Spread Preview */}
          <div className="lg:col-span-5 bg-[#0E115E] p-7 sm:p-10 flex items-center justify-center relative overflow-hidden">
            <div className="bg-[#FAF9F5] text-[#171064] w-full max-w-[300px] aspect-[1/1.414] rounded-lg shadow-2xl p-5 flex flex-col justify-between border-t-4 border-[#FFBC00] transform rotate-1">
              <div>
                <div className="bg-white rounded p-2 border border-[#171064]/10 inline-block mb-3">
                  <img
                    src="./assets/madin-tricennium-logo.png"
                    alt="Brochure Cover Logo"
                    className="h-10 w-auto object-contain"
                  />
                </div>
                <div className="rounded overflow-hidden h-28 border border-[#171064]/15 mb-3">
                  <img
                    src="./assets/campus-aerial.webp"
                    alt="Brochure Cover Campus"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[9px] font-mono-code uppercase tracking-widest text-[#00ADA9] font-bold">
                  {settings.parentBrand}
                </span>
                <h4 className="font-editorial font-bold text-2xl leading-none mt-1">{settings.campaignName}</h4>
                <p className="font-editorial italic text-xs text-[#009DE0] mt-1.5">
                  &ldquo;{settings.tagline}&rdquo;
                </p>
              </div>
              <div className="bg-[#171064] text-white p-2.5 rounded text-[9px] font-mono-code flex justify-between">
                <span>1997–2027</span>
                <span className="text-[#FFBC00]">5 PAGES · PDF</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Poster Fullscreen Preview Modal */}
      {previewPosterId && previewSpec && posterUrls[previewPosterId] && (
        <div
          className="fixed inset-0 z-50 bg-[#080A36]/90 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewPosterId(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#171064]/10 flex items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-mono-code text-[#009DE0] font-bold uppercase">
                  {previewSpec.number}
                </span>
                <h3 className="font-editorial font-bold text-2xl text-[#171064]">{previewSpec.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadPoster(previewSpec.id, previewSpec.filename)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#171064] text-white text-xs font-bold hover:bg-[#009DE0] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PNG</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewPosterId(null)}
                  className="p-2 rounded-lg border border-[#171064]/15 text-[#171064] hover:bg-[#FAF9F5] cursor-pointer"
                  aria-label="Close poster preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 bg-[#FAF9F5] overflow-y-auto flex justify-center">
              <img
                src={posterUrls[previewPosterId]}
                alt={previewSpec.title}
                className="max-h-[72vh] w-auto rounded-lg shadow-lg border border-[#171064]/12"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
