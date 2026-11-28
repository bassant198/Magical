import { lazy, Suspense, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BestSellersSection } from './components/BestSellersSection';
import { FeatureBannerSection } from './components/FeatureBannerSection';
import { PackagesSection } from './components/PackagesSection';
import { AboutSection } from './components/AboutSection';
import { TalkingVideoSection } from './components/TalkingVideoSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { SITE_COPY, type GenderFilter, type PackageTypeId } from './data/content';

const StoriesPage = lazy(() => import('./pages/StoriesPage'));
const BuyStoryPage = lazy(() => import('./pages/BuyStoryPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const PolicyPage = lazy(() => import('./pages/PolicyPage'));

function parseHashRoute(rawHash: string) {
  const cleaned = rawHash.replace(/^#/, '') || '/';
  const [pathPart, queryPart = ''] = cleaned.split('?');
  const params = new URLSearchParams(queryPart);
  return { path: pathPart || '/', params };
}

function AppContent() {
  const { lang, toastMessage } = useApp();
  const [route, setRoute] = useState(() => parseHashRoute(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (hashPath: string) => {
    const normalized = hashPath.startsWith('/') ? hashPath : `/${hashPath}`;
    window.location.hash = `#${normalized}`;
    setRoute(parseHashRoute(`#${normalized}`));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    if (route.path === '/stories') {
      const genderParam = route.params.get('gender');
      const initialGender: GenderFilter | undefined =
        genderParam === 'boys' || genderParam === 'girls' || genderParam === 'all'
          ? genderParam
          : undefined;
      const pkgParam = Number(route.params.get('package'));
      const initialPackage: PackageTypeId | null =
        pkgParam === 1 || pkgParam === 2 || pkgParam === 3 ? pkgParam : null;

      return (
        <StoriesPage
          initialGender={initialGender}
          initialPackage={initialPackage}
          onNavigate={navigate}
        />
      );
    }

    if (route.path.startsWith('/buy/')) {
      const storyId = route.path.replace('/buy/', '');
      const pkgParam = Number(route.params.get('package'));
      const initialPackage: PackageTypeId | null =
        pkgParam === 1 || pkgParam === 2 || pkgParam === 3 ? pkgParam : null;
      return (
        <BuyStoryPage
          storyId={storyId}
          initialPackage={initialPackage}
          onNavigate={navigate}
        />
      );
    }

    if (route.path === '/cart') {
      return <CartPage onNavigate={navigate} />;
    }

    if (route.path === '/privacyPolicy') {
      const tabParam = route.params.get('tab');
      const initialTab =
        tabParam === 'terms' || tabParam === 'returns' ? tabParam : 'privacy';
      return <PolicyPage initialTab={initialTab} />;
    }

    return (
      <main>
        <HeroSection onNavigate={navigate} />
        <BestSellersSection onNavigate={navigate} />
        <FeatureBannerSection onNavigate={navigate} />
        <PackagesSection onNavigate={navigate} />
        <AboutSection onNavigate={navigate} />
        <FaqSection />
        <TalkingVideoSection />
      </main>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#241338]">
      <Navbar currentPath={route.path} onNavigate={navigate} />

      <div className="flex-1">
        <Suspense
          fallback={
            <div className="py-24 text-center font-bold text-[#661399]">
              {lang === 'ar' ? 'جاري التحميل...' : 'Loading...'}
            </div>
          }
        >
          {renderPage()}
        </Suspense>
      </div>

      <Footer onNavigate={navigate} />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-[#241338] text-white text-sm font-bold shadow-lg"
        >
          {toastMessage}
        </div>
      )}

      <a
        href={SITE_COPY.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-4 inset-inline-end-4 z-40 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[linear-gradient(135deg,#25d366,#128c7e)] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-6 h-6" aria-hidden="true" />
      </a>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
