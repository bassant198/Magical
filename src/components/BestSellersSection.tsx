import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { STORIES, type Story } from '../data/stories';
import { SITE_COPY } from '../data/content';
import { useApp } from '../context/AppContext';

interface BestSellersSectionProps {
  onNavigate: (hashPath: string) => void;
}

export function getCheapestPackage(story: Story) {
  const enabled = story.packagePricing.filter((p) => p.isEnabled);
  if (!enabled.length) return null;
  return enabled.reduce((min, cur) =>
    cur.discountedPriceEgp < min.discountedPriceEgp ? cur : min
  );
}

export function BestSellersSection({ onNavigate }: BestSellersSectionProps) {
  const { lang, genderFilter, setGenderFilter } = useApp();

  const displayedStories = (() => {
    if (genderFilter === 'all') {
      const homeOnes = STORIES.filter((s) => s.showOnHomePage);
      return homeOnes.length >= 3 ? homeOnes.slice(0, 3) : STORIES.slice(0, 3);
    }
    const targetCode = genderFilter === 'boys' ? 0 : 1;
    const filtered = STORIES.filter((s) => s.genderTarget === targetCode);
    const featured = filtered.filter((s) => s.showOnHomePage);
    const rest = filtered.filter((s) => !s.showOnHomePage);
    return [...featured, ...rest].slice(0, 3);
  })();

  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <section id="best-sellers" className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto">
      <div className="text-center mb-8">
        <p className="text-sm font-extrabold text-[#7a4aa3] mb-1">
          {SITE_COPY.bestSellers.eyebrow[lang]}
        </p>
        <h2 className="text-2xl sm:text-3xl font-black text-[#241338] text-balance">
          {SITE_COPY.bestSellers.title[lang]}
        </h2>

        {/* Active filter indicator / quick switcher */}
        <div className="mt-4 inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#faf5ff] border border-[#661399]/15">
          {(['all', 'boys', 'girls'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGenderFilter(g)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                genderFilter === g
                  ? 'bg-[#661399] text-white shadow-xs'
                  : 'text-[#661399] hover:bg-white'
              }`}
            >
              {SITE_COPY.hero[g][lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
        {displayedStories.map((story) => {
          const cheapest = getCheapestPackage(story);
          const title = lang === 'ar' ? story.title : story.englishTitle || story.title;
          const genderLabel =
            story.genderTarget === 1
              ? SITE_COPY.bestSellers.forGirls[lang]
              : SITE_COPY.bestSellers.forBoys[lang];
          const badgeImg =
            story.genderTarget === 0
              ? lang === 'ar'
                ? '/assets/boys-ar.webp'
                : '/assets/boys-en.webp'
              : lang === 'ar'
              ? '/assets/girls-ar.webp'
              : '/assets/girls-en.webp';

          return (
            <article
              key={story.id}
              className="flex flex-col bg-white rounded-2xl border border-[#dbb6f2]/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all overflow-hidden"
            >
              <div className="relative aspect-square bg-[#faf5ff] overflow-hidden">
                <a
                  href={`#/buy/${story.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/buy/${story.id}`);
                  }}
                  className="block w-full h-full"
                >
                  <img
                    src={story.coverImage}
                    srcSet={`${story.coverImageMd} 700w, ${story.coverImage} 1400w`}
                    sizes="(max-width: 640px) 48vw, (max-width: 1024px) 32vw, 300px"
                    alt={title}
                    width={1400}
                    height={1400}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </a>
                <img
                  src={badgeImg}
                  alt={story.genderTarget === 0 ? SITE_COPY.hero.boys[lang] : SITE_COPY.hero.girls[lang]}
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white p-1 shadow-sm border border-[#dbb6f2]/70 absolute top-2.5 inset-inline-end-2.5 object-contain pointer-events-none"
                />
              </div>

              <div className="p-3 sm:p-4 flex flex-col flex-1">
                <a
                  href={`#/buy/${story.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/buy/${story.id}`);
                  }}
                  className="text-sm sm:text-base font-extrabold text-[#241338] hover:text-[#7a4aa3] transition-colors line-clamp-2"
                >
                  {title}
                </a>
                <p className="mt-1 text-xs text-[#6b5c82]">
                  {genderLabel} · {story.pageCount} {lang === 'ar' ? 'صفحة' : 'pages'}
                </p>

                <div className="mt-auto pt-3">
                  {cheapest && (
                    <div className="flex items-baseline gap-2 mb-2.5 tabular-nums">
                      <span className="text-base sm:text-lg font-black text-[#ea580c]">
                        {cheapest.discountedPriceEgp} {lang === 'ar' ? 'ج.م' : 'EGP'}
                      </span>
                      {cheapest.discountedPriceEgp !== cheapest.priceEgp && (
                        <span className="text-xs text-[#6b5c82] line-through">
                          {cheapest.priceEgp}
                        </span>
                      )}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => onNavigate(`/buy/${story.id}`)}
                    className="w-full min-h-[42px] rounded-full bg-[linear-gradient(135deg,#9d63c9,#661399)] hover:brightness-110 text-white font-extrabold text-sm transition-all cursor-pointer"
                  >
                    {SITE_COPY.bestSellers.buy[lang]}
                  </button>
                </div>
              </div>
            </article>
          );
        })}

        {/* Explore All Stories Card */}
        <article
          onClick={() =>
            onNavigate(genderFilter === 'all' ? '/stories' : `/stories?gender=${genderFilter}`)
          }
          className="flex flex-col bg-white rounded-2xl border border-[#dbb6f2]/50 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all overflow-hidden cursor-pointer"
        >
          <div className="relative aspect-square bg-[linear-gradient(160deg,#fff9f0,#fdeaf7_45%,#eae6fb)] flex flex-col items-center justify-center p-4 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/80 shadow-sm flex items-center justify-center text-[#661399] mb-2">
              <Sparkles className="w-8 h-8 sm:w-10 sm:h-10" aria-hidden="true" />
            </div>
            <span className="text-xs font-bold text-[#7a4aa3]">
              {lang === 'ar' ? '31 قصة متاحة' : '31 Stories Available'}
            </span>
          </div>

          <div className="p-3 sm:p-4 flex flex-col flex-1">
            <h3 className="text-sm sm:text-base font-extrabold text-[#241338]">
              {SITE_COPY.bestSellers.exploreTitle[lang]}
            </h3>
            <p className="mt-1 text-xs text-[#6b5c82]">
              {SITE_COPY.bestSellers.exploreSub[lang]}
            </p>
            <div className="mt-auto pt-3">
              <button
                type="button"
                className="w-full min-h-[42px] rounded-full bg-[linear-gradient(135deg,#dbb6f2,#9d63c9)] hover:bg-[linear-gradient(135deg,#9d63c9,#661399)] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <span>{SITE_COPY.bestSellers.exploreBtn[lang]}</span>
                <ArrowIcon className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
