import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ExternalLink, ShoppingBag, Upload } from 'lucide-react';
import { STORIES } from '../data/stories';
import { PACKAGES, SITE_COPY, type PackageTypeId } from '../data/content';
import { useApp } from '../context/AppContext';

interface BuyStoryPageProps {
  storyId: string;
  initialPackage?: PackageTypeId | null;
  onNavigate: (hashPath: string) => void;
}

export default function BuyStoryPage({
  storyId,
  initialPackage,
  onNavigate,
}: BuyStoryPageProps) {
  const { lang, addToCart, showToast } = useApp();
  const story = STORIES.find((s) => s.id === storyId) ?? STORIES[0];

  const [selectedPkg, setSelectedPkg] = useState<PackageTypeId>(initialPackage ?? 3);
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [storyLang, setStoryLang] = useState(lang === 'ar' ? 'العربية' : 'English');
  const [photoName, setPhotoName] = useState<string>('');
  const [sliderPos, setSliderPos] = useState(50);

  const title = lang === 'ar' ? story.title : story.englishTitle || story.title;
  const desc = lang === 'ar' ? story.fullDescription : story.englishFullDescription || story.fullDescription;
  const activePricing =
    story.packagePricing.find((p) => p.packageType === selectedPkg) ??
    story.packagePricing[0];

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = childName.trim();
    if (!trimmed) {
      showToast(lang === 'ar' ? 'الرجاء إدخال اسم الطفل أولًا' : 'Please enter the child’s name');
      return;
    }
    addToCart({
      storyId: story.id,
      storyTitle: title,
      coverImage: story.coverImageMd,
      childName: trimmed,
      childAge: childAge.trim() || undefined,
      storyLanguage: storyLang,
      packageType: selectedPkg,
      priceEgp: activePricing?.discountedPriceEgp ?? 499,
      originalPriceEgp: activePricing?.priceEgp ?? 699,
      photoPreviewName: photoName || undefined,
    });
    showToast(lang === 'ar' ? 'تمت إضافة القصة إلى السلة!' : 'Story added to cart!');
    onNavigate('/cart');
  };

  return (
    <main className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-[1200px] mx-auto">
      <button
        type="button"
        onClick={() => onNavigate('/stories')}
        className="inline-flex items-center gap-2 text-sm font-extrabold text-[#661399] hover:underline mb-6 cursor-pointer"
      >
        <BackIcon className="w-4 h-4" aria-hidden="true" />
        <span>{lang === 'ar' ? 'العودة إلى القصص' : 'Back to stories'}</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left / Cover + Before & After Comparison */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl overflow-hidden border border-[#dbb6f2]/60 shadow-sm bg-[#faf5ff]">
            <img
              src={story.coverImage}
              alt={title}
              width={1400}
              height={1400}
              className="w-full aspect-square object-cover block"
            />
          </div>

          {/* Before -> Story Comparison */}
          <div className="bg-[#faf5ff] rounded-2xl p-4 border border-[#dbb6f2]/50">
            <p className="text-xs font-extrabold text-[#7a4aa3] mb-1">
              {lang === 'ar' ? 'قبل ← القصة' : 'Before → Story'}
            </p>
            <h3 className="text-base font-black text-[#241338] mb-3">
              {lang === 'ar'
                ? 'شاهد كيف تتحول صورة بسيطة إلى قصة جميلة'
                : 'See How a Simple Photo Becomes a Beautiful Story'}
            </h3>
            <div className="relative aspect-square rounded-xl overflow-hidden select-none bg-white">
              <img
                src="/assets/boy-after.webp"
                alt={lang === 'ar' ? 'بعد التخصيص في القصة' : 'After story personalization'}
                width={1110}
                height={1110}
                loading="lazy"
                className="w-full h-full object-cover block"
              />
              <div
                className="absolute inset-y-0 left-0 overflow-hidden"
                style={{ width: `${sliderPos}%` }}
              >
                <img
                  src="/assets/boy-before.webp"
                  alt={lang === 'ar' ? 'الصورة الأصلية' : 'Original photo'}
                  width={1110}
                  height={1110}
                  loading="lazy"
                  className="w-full h-full object-cover max-w-none block"
                />
              </div>
              <input
                type="range"
                min={10}
                max={90}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label={lang === 'ar' ? 'مقارنة قبل وبعد' : 'Before and after comparison'}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
              />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 w-0.5 bg-white shadow-md pointer-events-none"
                style={{ left: `${sliderPos}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right / Story Info + Personalization + Purchase */}
        <div className="lg:col-span-7">
          <p className="text-xs sm:text-sm font-extrabold text-[#7a4aa3] mb-2">
            {story.genderTarget === 0
              ? lang === 'ar'
                ? 'مخصصة للأولاد'
                : 'For Boys'
              : lang === 'ar'
              ? 'مخصصة للبنات'
              : 'For Girls'}{' '}
            · {lang === 'ar' ? 'العمر' : 'Age'} {story.targetAgeFrom}–{story.targetAgeTo} ·{' '}
            {story.pageCount} {lang === 'ar' ? 'صفحة' : 'pages'}
          </p>

          <h1 className="text-2xl sm:text-3xl font-black text-[#241338] mb-3">{title}</h1>
          <p className="text-sm sm:text-base text-[#5a5068] leading-[1.8] mb-6">{desc}</p>

          <form onSubmit={handleAdd} className="space-y-6 bg-[#faf5ff]/70 rounded-2xl p-5 sm:p-6 border border-[#dbb6f2]/50">
            <div>
              <label className="block text-sm font-extrabold text-[#241338] mb-2">
                {lang === 'ar' ? 'اختر الباقة:' : 'Choose Package:'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PACKAGES.map((pkg) => {
                  const pricing = story.packagePricing.find(
                    (p) => p.packageType === pkg.packageType
                  );
                  const active = selectedPkg === pkg.packageType;
                  const price = pricing?.discountedPriceEgp ?? pkg.priceEgp;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPkg(pkg.packageType)}
                      className={`p-3.5 rounded-xl border-2 text-start transition-all cursor-pointer ${
                        active
                          ? 'border-[#661399] bg-white shadow-sm'
                          : 'border-transparent bg-white/70 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-extrabold text-sm text-[#241338]">
                          {pkg.name[lang]}
                        </span>
                        {active && <Check className="w-4 h-4 text-[#661399]" aria-hidden="true" />}
                      </div>
                      <p className="text-base font-black text-[#ea580c] tabular-nums">
                        {price} {lang === 'ar' ? 'ج.م' : 'EGP'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="child-name" className="block text-sm font-extrabold text-[#241338] mb-1.5">
                  {lang === 'ar' ? 'اسم الطفل:' : 'Child’s Name:'}
                </label>
                <input
                  id="child-name"
                  type="text"
                  required
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder={lang === 'ar' ? 'اكتب الاسم الأول للطفل' : 'Enter child’s first name'}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#661399]/20 bg-white text-[#241338] focus:outline-none focus:border-[#661399]"
                />
              </div>

              <div>
                <label htmlFor="child-age" className="block text-sm font-extrabold text-[#241338] mb-1.5">
                  {lang === 'ar' ? 'عمر الطفل (اختياري):' : 'Child’s Age (optional):'}
                </label>
                <input
                  id="child-age"
                  type="number"
                  min={1}
                  max={20}
                  value={childAge}
                  onChange={(e) => setChildAge(e.target.value)}
                  placeholder={lang === 'ar' ? 'مثال: 6' : 'e.g. 6'}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#661399]/20 bg-white text-[#241338] focus:outline-none focus:border-[#661399]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="story-lang" className="block text-sm font-extrabold text-[#241338] mb-1.5">
                  {lang === 'ar' ? 'لغة القصة:' : 'Story Language:'}
                </label>
                <select
                  id="story-lang"
                  value={storyLang}
                  onChange={(e) => setStoryLang(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-[#661399]/20 bg-white text-[#241338] focus:outline-none focus:border-[#661399]"
                >
                  <option value="العربية">{lang === 'ar' ? 'العربية' : 'Arabic'}</option>
                  <option value="English">English</option>
                  <option value="Français">Français</option>
                  <option value="Türkçe">Türkçe</option>
                  <option value="Italiano">Italiano</option>
                  <option value="Deutsch">Deutsch</option>
                </select>
              </div>

              <div>
                <label htmlFor="child-photo" className="block text-sm font-extrabold text-[#241338] mb-1.5">
                  {lang === 'ar' ? 'صورة الطفل:' : 'Child’s Photo:'}
                </label>
                <label
                  htmlFor="child-photo"
                  className="min-h-[44px] px-3.5 rounded-xl border border-dashed border-[#661399]/40 bg-white flex items-center gap-2 text-sm font-bold text-[#661399] cursor-pointer hover:bg-[#faf5ff]"
                >
                  <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    {photoName || (lang === 'ar' ? 'اختر صورة واضحة للوجه' : 'Choose clear face photo')}
                  </span>
                </label>
                <input
                  id="child-photo"
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => setPhotoName(e.target.files?.[0]?.name || '')}
                />
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="flex-1 min-h-[48px] px-6 rounded-full bg-[linear-gradient(135deg,#9d63c9,#661399)] hover:brightness-110 text-white font-black text-base inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                <span>
                  {lang === 'ar' ? 'شراء وإضافة إلى السلة' : 'Buy & Add to Cart'} —{' '}
                  {activePricing?.discountedPriceEgp ?? 499} {lang === 'ar' ? 'ج.م' : 'EGP'}
                </span>
              </button>

              <a
                href={`${SITE_COPY.liveUrl}/buy/${story.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-5 rounded-full border border-[#661399]/25 bg-white hover:bg-[#faf5ff] text-[#661399] font-extrabold text-sm inline-flex items-center justify-center gap-2"
              >
                <span>{lang === 'ar' ? 'الرابط الرسمي المباشر' : 'Live Official Checkout'}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
