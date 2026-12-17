import React from 'react';
import { BookOpen, Compass, HeartHandshake, Leaf, ShieldCheck, Sparkles, Users } from 'lucide-react';
import type { CampaignSettings, LanguageCode } from '../types/campaign';

interface AboutSectionProps {
  settings: CampaignSettings;
  language: LanguageCode;
}

const PILLARS = [
  {
    num: '01',
    title: 'Three Decades of Educational Excellence',
    desc: 'Reflecting on thirty formative years (1997–2027) of structured learning, academic discipline, and inclusive institutional growth.',
    icon: Sparkles,
  },
  {
    num: '02',
    title: 'Knowledge and Learning',
    desc: 'Fostering dialogue across classical humanities, contemporary sciences, research symposia, and bilingual publishing.',
    icon: BookOpen,
  },
  {
    num: '03',
    title: 'Social Responsibility',
    desc: 'Cultivating civic accountability through accessible education, public health outreach, and neighbourly solidarity.',
    icon: ShieldCheck,
  },
  {
    num: '04',
    title: 'Spiritual Development',
    desc: 'Nurturing ethical clarity, inner contemplation, and inter-generational mentorship rooted in moral poise.',
    icon: Compass,
  },
  {
    num: '05',
    title: 'Humanitarian Initiatives',
    desc: 'Mobilizing volunteers for dignity kitchens, assistive aid distribution, and compassionate healthcare camps.',
    icon: HeartHandshake,
  },
  {
    num: '06',
    title: 'Community Engagement',
    desc: 'Inviting families, educators, artisans, and alumni chapters into participatory neighbourhood roundtables.',
    icon: Users,
  },
  {
    num: '07',
    title: 'Empowering Future Generations',
    desc: 'Mentoring youth in digital craftsmanship, ecological stewardship, and purposeful leadership for decades ahead.',
    icon: Leaf,
  },
];

const JOURNEY_STAGES = [
  { days: 'Days 01–07', phase: 'Knowledge & Wellness', detail: 'Inauguration, Pedagogy Forum & Preventive Health Camps' },
  { days: 'Days 08–14', phase: 'Humanitarian & Ecology', detail: 'Karunya Grid Service Drives & Haritha 30 Watershed Walk' },
  { days: 'Days 15–21', phase: 'Youth & Heritage', detail: 'Civic Design Sprint, Youth Parliament & Malabar Calligraphy' },
  { days: 'Days 22–28', phase: 'Community & Spirit', detail: 'Neighbourhood Summits & Dawn Contemplative Retreats' },
  { days: 'Days 29–30', phase: 'Tricennium Conference', detail: 'Alumni Homecoming & 30th Anniversary Grand Convocation' },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ settings, language }) => {
  return (
    <section id="about" className="bg-white border-b border-[#171064]/10">
      {/* 50/50 Checkerboard Editorial Split (inspired by luxury editorial composition) */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left 50%: Architectural Campus Split + Monumental Numeral 30 */}
        <div className="lg:col-span-6 relative min-h-[440px] lg:min-h-[760px] bg-[#0E115E] overflow-hidden flex flex-col justify-between p-8 sm:p-12 lg:p-16 text-white">
          <img
            src="./assets/gallery/swalath-nagar-campus.jpg"
            alt="Ma'din Academy Swalath Nagar Campus architecture"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(160deg, rgba(14,17,94,0.88) 0%, rgba(14,17,94,0.55) 55%, rgba(11,13,76,0.92) 100%)',
            }}
          />

          <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4">
            <span className="text-[11px] font-mono-code uppercase tracking-[0.28em] text-[#FFBC00] font-semibold">
              {language === 'en' ? '01 / Campaign Manifesto' : '01 / കാമ്പെയ്ൻ ആമുഖം'}
            </span>
            <span className="text-xs font-mono-code tracking-widest text-sky-200">1997 — 2027</span>
          </div>

          <div data-reveal className="relative z-10 my-auto py-10">
            <div
              className="font-editorial font-bold text-[8.5rem] sm:text-[11rem] leading-[0.78] tracking-tighter select-none bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, #FFFFFF 10%, #009DE0 55%, #00ADA9 78%, #FFBC00 100%)',
              }}
            >
              30
            </div>
            <p className="mt-4 font-editorial italic text-2xl sm:text-3xl text-[#FFBC00]">
              Years of Legacy. Thirty Days of Living Purpose.
            </p>
            <p className="mt-3 text-sm sm:text-base text-sky-100/90 max-w-md leading-relaxed">
              Preceding the 30th Anniversary Conference of {settings.organizationName},{' '}
              <strong className="text-white">{settings.campaignName}</strong> convenes scholars, educators,
              students, and neighbours in thirty days of shared inquiry and service.
            </p>
          </div>

          <div className="relative z-10 pt-4 border-t border-white/15 flex items-center justify-between text-[11px] font-mono-code uppercase tracking-wider text-sky-200">
            <span>Swalath Nagar · Malappuram</span>
            <span className="text-[#FFBC00]">7 Enduring Pillars</span>
          </div>
        </div>

        {/* Right 50%: Generous White Editorial Column with Hairline Pillar Index */}
        <div className="lg:col-span-6 px-6 sm:px-12 lg:px-16 py-14 sm:py-20 flex flex-col justify-center bg-[#FAF9F5]">
          <div className="max-w-xl">
            <span className="text-[11px] font-mono-code uppercase tracking-[0.28em] text-[#009DE0] font-semibold">
              Institutional Purpose
            </span>
            <h2 data-reveal className="font-editorial font-bold text-3xl sm:text-5xl text-[#171064] mt-2 leading-[1.05]">
              {language === 'en'
                ? 'Seven Commitments Guiding the Tricennium Prelude'
                : 'ഏഴ് അടിസ്ഥാന മൂല്യങ്ങളിൽ അധിഷ്ഠിതമായ മുപ്പതു ദിന മുന്നൊരുക്കം'}
            </h2>
            <p data-reveal className="mt-3 font-editorial italic text-xl text-[#475069]">
              Knowledge, social responsibility, spiritual clarity, and community uplift.
            </p>

            <div className="mt-8 divide-y divide-[#171064]/12 border-t border-b border-[#171064]/12">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div data-reveal="card" key={pillar.num} className="py-4 flex items-start gap-4 group">
                    <span className="font-mono-code text-[11px] font-bold text-[#FFBC00] bg-[#171064] px-2 py-0.5 rounded mt-0.5 shrink-0">
                      {pillar.num}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4 text-[#009DE0] shrink-0" strokeWidth={1.6} />
                        <h3 className="text-sm sm:text-base font-bold text-[#171064]">{pillar.title}</h3>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-[#475069] leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 30-Day Campaign Arc Strip */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div data-reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-[11px] font-mono-code uppercase tracking-[0.24em] text-[#00ADA9] font-semibold">
              30-Day Campaign Arc (Proposed Structure)
            </span>
            <h3 className="font-editorial font-bold text-2xl sm:text-3xl text-[#171064] mt-1">
              From Opening Flag Hoisting to the Grand Convocation
            </h3>
          </div>
          <span className="text-xs font-mono-code uppercase tracking-wider text-[#475069]">
            5 Weekly Movements · 30 Days
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {JOURNEY_STAGES.map((stage, i) => (
            <div
              key={stage.days}
              data-reveal="card"
              className={`p-5 rounded-xl border transition-all ${
                i === 4
                  ? 'bg-[#171064] text-white border-[#171064]'
                  : 'bg-[#FAF9F5] text-[#15182B] border-[#171064]/12 hover:border-[#009DE0]'
              }`}
            >
              <span
                className={`inline-block font-mono-code text-[11px] font-semibold px-2 py-0.5 rounded mb-2.5 ${
                  i === 4 ? 'bg-[#FFBC00] text-[#171064]' : 'bg-[#009DE0]/12 text-[#009DE0]'
                }`}
              >
                {stage.days}
              </span>
              <h4 className={`font-bold text-sm ${i === 4 ? 'text-white' : 'text-[#171064]'}`}>
                {stage.phase}
              </h4>
              <p className={`text-xs mt-1.5 leading-relaxed ${i === 4 ? 'text-sky-100' : 'text-[#475069]'}`}>
                {stage.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
