import { SITE_COPY } from '../data/content';
import { useApp } from '../context/AppContext';

interface FeatureBannerSectionProps {
  onNavigate: (hashPath: string) => void;
}

export function FeatureBannerSection({ onNavigate }: FeatureBannerSectionProps) {
  const { lang } = useApp();

  return (
    <section className="relative w-full bg-[#44b9ee] text-white overflow-hidden">
      {/* Subtle decorative top wave divider */}
      <div
        aria-hidden="true"
        className="w-full h-5 bg-[linear-gradient(135deg,#ffffff_25%,transparent_25%),linear-gradient(225deg,#ffffff_25%,transparent_25%)] bg-[length:28px_28px] opacity-20"
      />

      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 items-center gap-6 px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="md:col-span-6 flex justify-center">
          <img
            src="/assets/transparent-story.webp"
            alt={SITE_COPY.feature.badge[lang]}
            width={800}
            height={800}
            loading="lazy"
            decoding="async"
            className="w-60 sm:w-80 lg:w-96 h-auto object-contain"
          />
        </div>

        <div className="md:col-span-6 text-center md:text-start">
          <p className="text-sm sm:text-base font-extrabold text-white/95 mb-2">
            {SITE_COPY.feature.badge[lang]}
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-[1.35] text-white text-balance mb-6">
            {SITE_COPY.feature.title[lang]}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('/stories')}
            className="min-h-[46px] px-8 py-3 rounded-full bg-white text-[#1f8ec4] hover:bg-white/90 font-black text-base shadow-sm transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            {SITE_COPY.feature.cta[lang]}
          </button>
        </div>
      </div>
    </section>
  );
}
