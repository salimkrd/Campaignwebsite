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
    accent: '#171064',
  },
  {
    num: '02',
    title: 'Knowledge and Learning',
    desc: 'Fostering dialogue across classical humanities, contemporary sciences, research symposia, and bilingual publishing.',
    icon: BookOpen,
    accent: '#009DE0',
  },
  {
    num: '03',
    title: 'Social Responsibility',
    desc: 'Cultivating civic accountability through accessible education, public health outreach, and neighbourly solidarity.',
    icon: ShieldCheck,
    accent: '#00ADA9',
  },
  {
    num: '04',
    title: 'Spiritual Development',
    desc: 'Nurturing ethical clarity, inner contemplation, and inter-generational mentorship rooted in moral poise.',
    icon: Compass,
    accent: '#171064',
  },
  {
    num: '05',
    title: 'Humanitarian Initiatives',
    desc: 'Mobilizing volunteers for dignity kitchens, assistive aid distribution, and compassionate healthcare camps.',
    icon: HeartHandshake,
    accent: '#F5820D',
  },
  {
    num: '06',
    title: 'Community Engagement',
    desc: 'Inviting families, educators, artisans, and alumni chapters into participatory neighbourhood roundtables.',
    icon: Users,
    accent: '#009DE0',
  },
  {
    num: '07',
    title: 'Empowering Future Generations',
    desc: 'Mentoring youth in digital craftsmanship, ecological stewardship, and purposeful leadership for decades ahead.',
    icon: Leaf,
    accent: '#00ADA9',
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
    <section id="about" className="py-16 sm:py-24 bg-white border-b border-[#171064]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Asymmetrical Lead featuring Monumental "30" */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="relative bg-[#FAF9F5] border border-[#171064]/12 rounded-2xl p-7 sm:p-9 overflow-hidden">
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-[11px] font-mono-code uppercase tracking-[0.22em] text-[#009DE0] font-semibold">
                  {language === 'en' ? '01 / Campaign Manifesto' : '01 / കാമ്പെയ്ൻ ആമുഖം'}
                </span>
                <span className="text-xs font-mono-code font-bold text-[#171064]">1997—2027</span>
              </div>

              {/* Monumental Numeral 30 Graphic Lockup */}
              <div className="relative flex items-center gap-5 py-4">
                <div
                  className="font-editorial font-bold text-[7.5rem] sm:text-[9rem] leading-[0.8] tracking-tighter select-none bg-clip-text text-transparent"
                  style={{
                    backgroundImage: 'linear-gradient(135deg, #171064 15%, #009DE0 55%, #00ADA9 80%, #FFBC00 100%)',
                  }}
                >
                  30
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-mono-code uppercase tracking-widest text-[#475069]">
                    Years of Legacy
                  </p>
                  <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#171064] leading-tight">
                    One Month.
                    <br />
                    Nine Initiatives.
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-base text-[#475069] leading-relaxed">
                Preceding the 30th Anniversary Conference of {settings.organizationName},{' '}
                <strong className="text-[#171064]">{settings.campaignName}</strong> is conceived as a living
                campus-and-community campaign—translating thirty years of educational purpose into thirty days
                of accessible learning, service, and shared reflection.
              </p>

              {/* Framed Campus Detail Strip */}
              <div className="mt-6 rounded-xl overflow-hidden border border-[#171064]/12 relative h-40">
                <img
                  src="./assets/campus-aerial.webp"
                  alt="Ma'din Academy Grand Mosque and surrounding campus greenery"
                  className="w-full h-full object-cover object-[80%_75%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171064]/75 via-transparent to-transparent flex items-end p-3.5">
                  <span className="text-[11px] font-mono-code text-white tracking-wide">
                    CAMPUS ARCHITECTURAL SANCTUARY · MALAPPURAM
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Seven Focus Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-editorial font-bold text-3xl sm:text-5xl text-[#171064] leading-tight">
                {language === 'en'
                  ? 'A Month-Long Prelude Built Around Seven Enduring Commitments'
                  : 'ഏഴ് അടിസ്ഥാന മൂല്യങ്ങളിൽ അധിഷ്ഠിതമായ മുപ്പതു ദിന മുന്നൊരുക്കം'}
              </h2>
              <p className="mt-3 text-base text-[#475069] max-w-2xl">
                Every session across the proposed 30-day calendar is anchored to holistic human development—uniting
                intellectual rigour, community wellbeing, and ethical stewardship.
              </p>
            </div>

            <div className="divide-y divide-[#171064]/10 border-t border-b border-[#171064]/10">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.num}
                    className="py-5 flex items-start gap-4 sm:gap-6 group hover:bg-[#FAF9F5]/70 px-2 rounded-lg transition-colors"
                  >
                    <span className="font-mono-code text-xs font-bold text-[#009DE0] pt-1 shrink-0">
                      {pillar.num}
                    </span>
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border border-[#171064]/10 bg-white shadow-2xs"
                      style={{ color: pillar.accent }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold text-[#171064]">{pillar.title}</h3>
                      <p className="mt-1 text-sm text-[#475069] leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive 30-Day Campaign Journey Ribbon */}
        <div className="mt-16 pt-12 border-t border-[#171064]/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-mono-code uppercase tracking-[0.2em] text-[#00ADA9] font-semibold">
                30-Day Campaign Arc (Proposed Structure)
              </span>
              <h3 className="font-editorial font-bold text-2xl sm:text-3xl text-[#171064] mt-1">
                From Opening Flag Hoisting to the Grand Convocation
              </h3>
            </div>
            <span className="text-xs text-[#475069]">5 Weekly Movements · 30 Days</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {JOURNEY_STAGES.map((stage, i) => (
              <div
                key={stage.days}
                className={`p-4 rounded-xl border transition-all ${
                  i === 4
                    ? 'bg-[#171064] text-white border-[#171064]'
                    : 'bg-[#FAF9F5] text-[#15182B] border-[#171064]/12 hover:border-[#009DE0]'
                }`}
              >
                <span
                  className={`inline-block font-mono-code text-[11px] font-semibold px-2 py-0.5 rounded mb-2 ${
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
      </div>
    </section>
  );
};
