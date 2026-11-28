import { useMemo, useState } from 'react';
import { Layers, Search, User } from 'lucide-react';
import { STORIES } from '../data/stories';
import { PACKAGES, SITE_COPY, type GenderFilter, type PackageTypeId } from '../data/content';
import { useApp } from '../context/AppContext';
import { getCheapestPackage } from '../components/BestSellersSection';

interface StoriesPageProps {
  initialGender?: GenderFilter;
  initialPackage?: PackageTypeId | null;
  onNavigate: (hashPath: string) => void;
}

export default function StoriesPage({
  initialGender,
  initialPackage,
  onNavigate,
}: StoriesPageProps) {
  const { lang, genderFilter, setGenderFilter } = useApp();
  const [search, setSearch] = useState('');
  const [activeGender, setActiveGender] = useState<GenderFilter>(initialGender ?? genderFilter);

  const selectedPackageInfo = initialPackage
    ? PACKAGES.find((p) => p.packageType === initialPackage)
    : null;

  const filteredStories = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STORIES.filter((story) => {
      if (activeGender === 'boys' && story.genderTarget !== 0) return false;
      if (activeGender === 'girls' && story.genderTarget !== 1) return false;
      if (!q) return true;
      return (
        story.title.toLowerCase().includes(q) ||
        story.englishTitle.toLowerCase().includes(q)
      );
    });
  }, [activeGender, search]);

  const handleGenderClick = (next: GenderFilter) => {
    setActiveGender(next);
    setGenderFilter(next);
  };

  return (
    <main className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h1 className="text-2xl sm:text-4xl font-black text-[#241338] mb-3">
          {lang === 'ar' ? 'جميع القصص المتاحة لدينا' : 'All Available Stories'}
        </h1>

        {selectedPackageInfo && (
          <p className="inline-block px-4 py-2 rounded-xl bg-[#faf5ff] border border-[#661399]/20 text-sm font-bold text-[#661399] mb-4">
            {lang === 'ar'
              ? `تم اختيار ${selectedPackageInfo.name.ar} (${selectedPackageInfo.priceEgp} ج.م) — اختر القصة لتخصيصها`
              : `Selected ${selectedPackageInfo.name.en} (${selectedPackageInfo.priceEgp} EGP) — choose a story to personalize`}
          </p>
        )}

        {/* Search & Gender Filter */}
        <div className="flex flex-col gap-4 mt-2">
          <div className="relative">
            <Search
              className="w-5 h-5 text-[#7a4aa3] absolute top-1/2 -translate-y-1/2 inset-inline-start-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'ar' ? 'ابحث باسم القصة...' : 'Search stories...'}
              className="w-full min-h-[46px] ps-11 pe-4 rounded-full border border-[#661399]/20 bg-white text-[#241338] placeholder:text-[#8c8599] focus:outline-none focus:border-[#661399] focus:ring-2 focus:ring-[#661399]/20"
            />
          </div>

          <div
            role="group"
            aria-label={lang === 'ar' ? 'تصفية القصص حسب النوع' : 'Filter stories by gender'}
            className="grid grid-cols-3 gap-2 sm:flex sm:justify-center sm:gap-3"
          >
            {(
              [
                { key: 'all', label: SITE_COPY.hero.all[lang], Icon: Layers },
                { key: 'boys', label: SITE_COPY.hero.boys[lang], Icon: User },
                { key: 'girls', label: SITE_COPY.hero.girls[lang], Icon: User },
              ] as const
            ).map(({ key, label, Icon }) => {
              const active = activeGender === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleGenderClick(key)}
                  className={`min-h-[44px] px-3 sm:px-6 rounded-full font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#661399] text-white shadow-sm'
                      : 'bg-[#faf5ff] text-[#661399] border border-[#661399]/20 hover:bg-[#f3e8ff]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {filteredStories.length === 0 ? (
        <div className="text-center py-16 text-[#6b5c82]">
          <p className="text-lg font-bold">
            {lang === 'ar' ? 'لا توجد قصص مطابقة لبحثك.' : 'No stories match your search.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 items-stretch">
          {filteredStories.map((story) => {
            const cheapest = getCheapestPackage(story);
            const title = lang === 'ar' ? story.title : story.englishTitle || story.title;
            const buyTarget = initialPackage
              ? `/buy/${story.id}?package=${initialPackage}`
              : `/buy/${story.id}`;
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
                    href={`#${buyTarget}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(buyTarget);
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
                    alt=""
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white p-1 shadow-sm border border-[#dbb6f2]/70 absolute top-2.5 inset-inline-end-2.5 object-contain pointer-events-none"
                  />
                </div>

                <div className="p-3 sm:p-4 flex flex-col flex-1">
                  <a
                    href={`#${buyTarget}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(buyTarget);
                    }}
                    className="text-sm sm:text-base font-extrabold text-[#241338] hover:text-[#7a4aa3] transition-colors line-clamp-2"
                  >
                    {title}
                  </a>
                  <p className="mt-1 text-xs text-[#6b5c82]">
                    {story.targetAgeFrom}–{story.targetAgeTo} {lang === 'ar' ? 'سنوات' : 'yrs'} ·{' '}
                    {story.pageCount} {lang === 'ar' ? 'صفحة' : 'pages'}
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
                      onClick={() => onNavigate(buyTarget)}
                      className="w-full min-h-[42px] rounded-full bg-[linear-gradient(135deg,#9d63c9,#661399)] hover:brightness-110 text-white font-extrabold text-sm transition-all cursor-pointer"
                    >
                      {SITE_COPY.bestSellers.buy[lang]}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
