import { SITE_COPY } from '../data/content';
import { useApp } from '../context/AppContext';

interface AboutSectionProps {
  onNavigate: (hashPath: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const { lang } = useApp();

  return (
    <section className="w-full bg-[#dbb6f2] text-[#661399]">
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
        <div className="md:col-span-6 relative bg-[#c89be6] min-h-[280px] sm:min-h-[360px]">
          <img
            src="/assets/reading-book.webp"
            alt={SITE_COPY.about.badge[lang]}
            width={1062}
            height={410}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover block"
          />
        </div>

        <div className="md:col-span-6 flex items-center px-5 py-10 sm:px-10 lg:px-14">
          <div className="max-w-xl">
            <p className="text-sm sm:text-base font-extrabold text-[#661399]/90 mb-2">
              {SITE_COPY.about.badge[lang]}
            </p>
            <h2 className="text-2xl sm:text-3xl font-black leading-[1.4] text-[#241338] text-balance mb-6">
              {SITE_COPY.about.title[lang]}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/stories')}
              className="min-h-[46px] px-8 py-3 rounded-full bg-white text-[#661399] hover:bg-white/90 font-black text-base shadow-sm transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              {SITE_COPY.about.cta[lang]}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
