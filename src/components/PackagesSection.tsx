import { BookOpen, Check, Clapperboard, Star, X } from 'lucide-react';
import { PACKAGES, SITE_COPY } from '../data/content';
import { useApp } from '../context/AppContext';

interface PackagesSectionProps {
  onNavigate: (hashPath: string) => void;
}

export function PackagesSection({ onNavigate }: PackagesSectionProps) {
  const { lang } = useApp();

  const iconMap = {
    digital: {
      Icon: Clapperboard,
      circleBg: 'bg-[linear-gradient(135deg,#44b9ee,#2fa9dd)]',
    },
    print: {
      Icon: BookOpen,
      circleBg: 'bg-[linear-gradient(135deg,#661399,#a855f7)]',
    },
    full: {
      Icon: Star,
      circleBg: 'bg-[linear-gradient(135deg,#ea8022,#f9a03f)]',
    },
  };

  return (
    <section
      id="packages"
      className="py-14 sm:py-16 bg-[linear-gradient(180deg,#ffffff,#faf5ff)]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#661399]/[0.08] text-[#661399] font-extrabold text-xs sm:text-sm mb-3">
            {SITE_COPY.packagesHeader.eyebrow[lang]}
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#241338] mb-3 text-balance">
            {SITE_COPY.packagesHeader.title[lang]}
          </h2>
          <p className="text-sm sm:text-base text-[#6b6478] leading-relaxed">
            {SITE_COPY.packagesHeader.subtitle[lang]}
          </p>
        </div>

        {/* 3 Package Cards: Name -> Description -> Price -> [ شراء ] */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PACKAGES.map((pkg) => {
            const { Icon, circleBg } = iconMap[pkg.variant];
            const isHighlighted = pkg.variant === 'full';

            return (
              <article
                key={pkg.id}
                className={`relative bg-white rounded-[22px] p-6 sm:p-7 flex flex-col text-center shadow-[0_10px_30px_rgba(102,19,153,0.08)] border-2 transition-transform hover:-translate-y-1 ${
                  isHighlighted
                    ? 'border-[#ea8022] shadow-[0_16px_40px_rgba(234,128,34,0.18)]'
                    : 'border-[#dbb6f2]/40'
                }`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#ea8022] text-white text-xs font-black whitespace-nowrap shadow-xs">
                    {pkg.badge[lang]}
                  </span>
                )}

                <div
                  className={`w-16 h-16 rounded-full ${circleBg} text-white flex items-center justify-center mx-auto mb-4 shadow-md shrink-0`}
                >
                  <Icon className="w-7 h-7" aria-hidden="true" />
                </div>

                {/* 1. Package Name */}
                <h3 className="text-xl font-black text-[#241338] mb-2">
                  {pkg.name[lang]}
                </h3>

                {/* 2. Package Description & Details */}
                <p className="text-sm text-[#6b6478] leading-relaxed mb-4">
                  {pkg.description[lang]}
                </p>

                <ul className="space-y-2.5 text-start mb-6">
                  {pkg.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start gap-2.5 text-sm leading-snug ${
                        feat.included ? 'text-[#3f384c]' : 'text-[#8c8599]'
                      }`}
                    >
                      {feat.included ? (
                        <Check
                          className="w-4 h-4 text-[#16a34a] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <X
                          className="w-4 h-4 text-[#d1477a] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span>{feat.text[lang]}</span>
                    </li>
                  ))}
                </ul>

                {/* 3. Package Price (Directly below description) + 4. [ شراء ] Button */}
                <div className="mt-auto pt-4 border-t border-[#661399]/10">
                  <div className="flex items-baseline justify-center gap-2.5 mb-4 tabular-nums">
                    <span
                      className={`text-2xl sm:text-[28px] font-black ${
                        isHighlighted ? 'text-[#ea580c]' : 'text-[#661399]'
                      }`}
                    >
                      {pkg.priceEgp} {pkg.currency[lang]}
                    </span>
                    <span className="text-sm font-bold text-[#8c8599] line-through">
                      {pkg.originalPriceEgp} {pkg.currency[lang]}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(`/stories?package=${pkg.packageType}`)}
                    className={`w-full min-h-[46px] rounded-full font-black text-base text-white transition-all cursor-pointer shadow-sm hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#661399] ${
                      isHighlighted
                        ? 'bg-[linear-gradient(135deg,#ea8022,#f9a03f)]'
                        : pkg.variant === 'digital'
                        ? 'bg-[linear-gradient(135deg,#44b9ee,#2a9bd6)]'
                        : 'bg-[linear-gradient(135deg,#9d63c9,#661399)]'
                    }`}
                  >
                    {pkg.ctaLabel[lang]}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm sm:text-[15px] font-bold text-[#661399]">
          {SITE_COPY.packagesHeader.footnote[lang]}
        </p>
      </div>
    </section>
  );
}
