import { useState } from 'react';
import { Layers, Play, User, Volume2, VolumeX } from 'lucide-react';
import { SITE_COPY, type GenderFilter } from '../data/content';
import { useApp } from '../context/AppContext';

interface HeroSectionProps {
  onNavigate: (hashPath: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const { lang, genderFilter, setGenderFilter } = useApp();
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const handleGenderSelect = (next: GenderFilter) => {
    setGenderFilter(next);
    const target = document.getElementById('best-sellers');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const genderButtons: {
    key: GenderFilter;
    label: string;
    icon: typeof User;
    iconBg: string;
    activeClass: string;
  }[] = [
    {
      key: 'boys',
      label: SITE_COPY.hero.boys[lang],
      icon: User,
      iconBg: 'bg-[linear-gradient(135deg,#661399,#a855f7)]',
      activeClass:
        'bg-[linear-gradient(135deg,#661399,#a855f7)] text-white border-transparent shadow-md',
    },
    {
      key: 'girls',
      label: SITE_COPY.hero.girls[lang],
      icon: User,
      iconBg: 'bg-[linear-gradient(135deg,#e06bb0,#a855f7)]',
      activeClass:
        'bg-[linear-gradient(135deg,#c2419a,#a855f7)] text-white border-transparent shadow-md',
    },
    {
      key: 'all',
      label: SITE_COPY.hero.all[lang],
      icon: Layers,
      iconBg: 'bg-[linear-gradient(135deg,#44b9ee,#661399)]',
      activeClass:
        'bg-[linear-gradient(135deg,#2a9bd6,#661399)] text-white border-transparent shadow-md',
    },
  ];

  return (
    <section className="relative w-full bg-[#dbb6f2] mb-6 sm:mb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[520px]">
        {/* Media Column (Lazy Click-to-Play Video — No Auto-Download / No Popup) */}
        <div className="lg:col-span-7 relative bg-[#1a0a2e] aspect-video lg:aspect-auto lg:min-h-[520px]">
          {!videoPlaying ? (
            <div className="relative w-full h-full">
              <img
                src="/assets/hero-poster.webp"
                alt={SITE_COPY.hero.title[lang]}
                width={1280}
                height={720}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover block"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/20 to-black/10"
              />
              <button
                type="button"
                onClick={() => setVideoPlaying(true)}
                className="absolute inset-0 m-auto w-fit h-fit min-h-[48px] inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/95 hover:bg-white text-[#661399] font-extrabold text-sm sm:text-base shadow-lg transition-transform hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
              >
                <span className="w-9 h-9 rounded-full bg-[#661399] text-white flex items-center justify-center shrink-0">
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                </span>
                <span className="whitespace-nowrap">{SITE_COPY.hero.playVideo[lang]}</span>
              </button>
            </div>
          ) : (
            <div className="relative w-full h-full bg-black">
              <video
                src="/assets/story-video.mp4"
                poster="/assets/hero-poster.webp"
                controls
                autoPlay
                loop
                muted={muted}
                playsInline
                className="w-full h-full object-cover block"
              />
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? (lang === 'ar' ? 'تشغيل الصوت' : 'Unmute') : (lang === 'ar' ? 'كتم الصوت' : 'Mute')}
                className="absolute top-3 inset-inline-end-3 z-20 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>
          )}
        </div>

        {/* Content Column — Unclipped, Auto Height on Mobile so Gender Buttons Never Overflow or Hide */}
        <div className="lg:col-span-5 relative bg-[#dbb6f2] text-[#661399] flex items-center px-4 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div className="relative z-10 w-full max-w-xl mx-auto lg:mx-0">
            <p className="text-sm sm:text-base font-extrabold text-[#661399]/90 mb-2">
              {SITE_COPY.hero.badge[lang]}
            </p>
            <h1 className="text-[26px] sm:text-3xl lg:text-[34px] font-black leading-[1.3] text-[#241338] text-balance mb-6">
              {SITE_COPY.hero.title[lang]}
            </h1>

            {/* Gender Selection Filter Buttons — Always Visible, >= 44px Touch Target, Fits 320px+ */}
            <div
              role="group"
              aria-label={lang === 'ar' ? 'تصفية القصص حسب النوع' : 'Filter stories by gender'}
              className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3 w-full"
            >
              {genderButtons.map((btn) => {
                const Icon = btn.icon;
                const active = genderFilter === btn.key;
                return (
                  <button
                    key={btn.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleGenderSelect(btn.key)}
                    className={`min-h-[46px] px-2.5 sm:px-5 py-2.5 rounded-full border font-extrabold text-[13px] sm:text-[15px] inline-flex items-center justify-center gap-1.5 sm:gap-2.5 whitespace-nowrap transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#661399] ${
                      active
                        ? btn.activeClass
                        : 'bg-white/90 text-[#661399] border-white shadow-sm hover:bg-white hover:-translate-y-0.5'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-white shrink-0 ${
                        active ? 'bg-white/25' : btn.iconBg
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="truncate">{btn.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onNavigate(genderFilter === 'all' ? '/stories' : `/stories?gender=${genderFilter}`)
                }
                className="text-sm font-extrabold text-[#661399] underline underline-offset-4 hover:text-[#241338] cursor-pointer"
              >
                {lang === 'ar' ? 'تصفح كل القصص (31 قصة)' : 'Browse all 31 stories'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
