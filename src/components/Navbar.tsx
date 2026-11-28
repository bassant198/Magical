import { useState } from 'react';
import { ChevronDown, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { SITE_COPY } from '../data/content';
import { useApp } from '../context/AppContext';

interface NavbarProps {
  currentPath: string;
  onNavigate: (hashPath: string) => void;
}

function EgyptFlagIcon() {
  return (
    <svg
      width="22"
      height="15"
      viewBox="0 0 22 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="rounded-[3px] shrink-0 border border-black/10"
    >
      <rect width="22" height="5" fill="#CE1126" />
      <rect y="5" width="22" height="5" fill="#FFFFFF" />
      <rect y="10" width="22" height="5" fill="#000000" />
      <circle cx="11" cy="7.5" r="1.4" fill="#C09300" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const { lang, setLang, cart } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setLangMenuOpen(false);
    if (target.startsWith('#section:')) {
      const sectionId = target.replace('#section:', '');
      if (currentPath !== '/' && currentPath !== '/home') {
        onNavigate('/');
        window.setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    onNavigate(target);
  };

  const isActive = (route: string) => {
    if (route === '/' && (currentPath === '/' || currentPath === '/home')) return true;
    return currentPath.startsWith(route) && route !== '/';
  };

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 px-4 py-2 rounded-full text-[14px] font-medium transition-colors ${
      active
        ? 'bg-[#F3E8FA] text-[#7B19B5] ring-2 ring-[#93C5FD]/65'
        : 'text-[#171717] hover:bg-[#F3E8FA]/70 hover:text-[#7B19B5]'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-[#7B19B5]/[0.08]">
      <div className="max-w-[1320px] mx-auto px-3 sm:px-6 lg:px-10 h-[68px] lg:h-[82px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Start Zone (Right in RTL): Logo + Search + Shopping Bag */}
        <div className="flex items-center gap-1 sm:gap-3 lg:gap-5 shrink-0">
          <a
            href="#/"
            onClick={(e) => handleNav(e, '/')}
            className="flex items-center shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B19B5]"
            aria-label="Magical Story — قصتي السحرية"
          >
            <img
              src={lang === 'ar' ? '/assets/logo-ar.webp' : '/assets/logo-en.webp'}
              alt="Magical Story — قصتي السحرية"
              width={136}
              height={44}
              className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
            />
          </a>

          <div className="flex items-center gap-0.5 sm:gap-1.5 lg:ms-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('/stories');
              }}
              aria-label={lang === 'ar' ? 'ابحث في القصص' : 'Search stories'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#171717] hover:bg-[#F3E8FA] hover:text-[#7B19B5] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]" strokeWidth={2} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('/cart');
              }}
              aria-label={lang === 'ar' ? 'سلة التسوق' : 'Shopping Bag'}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#171717] hover:bg-[#F3E8FA] hover:text-[#7B19B5] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]" strokeWidth={2} aria-hidden="true" />
              {cart.length > 0 && (
                <span className="absolute top-1 inset-inline-end-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#f43f5e] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Center Zone (Desktop): الرئيسية + القصص + تواصل معنا + EG Flag Selector */}
        <nav
          aria-label={lang === 'ar' ? 'القائمة الرئيسية' : 'Main Navigation'}
          className="hidden lg:flex items-center gap-3 xl:gap-5"
        >
          <a
            href="#/"
            onClick={(e) => handleNav(e, '/')}
            aria-current={isActive('/') ? 'page' : undefined}
            className={navLinkClass(isActive('/'))}
          >
            {SITE_COPY.nav.home[lang]}
          </a>
          <a
            href="#/stories"
            onClick={(e) => handleNav(e, '/stories')}
            aria-current={isActive('/stories') ? 'page' : undefined}
            className={navLinkClass(isActive('/stories'))}
          >
            {SITE_COPY.nav.stories[lang]}
          </a>
          <a
            href="#section:footer-contact"
            onClick={(e) => handleNav(e, '#section:footer-contact')}
            className={navLinkClass(false)}
          >
            {SITE_COPY.nav.contact[lang]}
          </a>

          <div
            className="ms-2 inline-flex items-center gap-2 px-3 h-9 rounded-full border border-[#7B19B5]/15 bg-[#7B19B5]/[0.04] text-[#171717] text-sm font-semibold select-none shrink-0"
            aria-label={lang === 'ar' ? 'الدولة: مصر' : 'Country: Egypt'}
          >
            <span className="tracking-wide">EG</span>
            <EgyptFlagIcon />
          </div>
        </nav>

        {/* End Zone (Left in RTL): Social Icons | Language Selector + Mobile Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {/* Desktop Social Icons */}
          <div className="hidden lg:flex items-center gap-1 pe-3 border-inline-end border-[#7B19B5]/15">
            <a
              href={SITE_COPY.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#171717] hover:text-[#7B19B5] hover:bg-[#F3E8FA]/60 transition-colors"
            >
              <FacebookIcon />
            </a>
            <a
              href={SITE_COPY.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#171717] hover:text-[#7B19B5] hover:bg-[#F3E8FA]/60 transition-colors"
            >
              <TikTokIcon />
            </a>
            <a
              href={SITE_COPY.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#171717] hover:text-[#7B19B5] hover:bg-[#F3E8FA]/60 transition-colors"
            >
              <InstagramIcon />
            </a>
          </div>

          {/* Language Selector Dropdown Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              className="min-h-[38px] lg:min-h-[40px] px-2.5 sm:px-4 rounded-full bg-[#F3E8FA] border border-[#DDB5F3]/80 text-[#7B19B5] text-xs sm:text-sm font-medium inline-flex items-center gap-1 sm:gap-1.5 whitespace-nowrap hover:bg-[#ead8f7] transition-colors cursor-pointer"
            >
              <span>{lang === 'ar' ? 'العربية' : 'English'}</span>
              <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label={lang === 'ar' ? 'اختر اللغة' : 'Select language'}
                className="absolute top-[calc(100%+6px)] inset-inline-end-0 min-w-[128px] rounded-xl bg-white border border-[#DDB5F3]/70 shadow-md p-1.5 z-50 flex flex-col gap-0.5"
              >
                <button
                  type="button"
                  role="option"
                  aria-selected={lang === 'ar'}
                  onClick={() => {
                    setLang('ar');
                    setLangMenuOpen(false);
                  }}
                  className={`w-full text-start px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    lang === 'ar'
                      ? 'bg-[#F3E8FA] text-[#7B19B5]'
                      : 'text-[#171717] hover:bg-[#F3E8FA]/60'
                  }`}
                >
                  العربية
                </button>
                <button
                  type="button"
                  role="option"
                  aria-selected={lang === 'en'}
                  onClick={() => {
                    setLang('en');
                    setLangMenuOpen(false);
                  }}
                  className={`w-full text-start px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    lang === 'en'
                      ? 'bg-[#F3E8FA] text-[#7B19B5]'
                      : 'text-[#171717] hover:bg-[#F3E8FA]/60'
                  }`}
                >
                  English
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#7B19B5]/15 text-[#7B19B5] hover:bg-[#F3E8FA]/70 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={lang === 'ar' ? 'القائمة على الموبايل' : 'Mobile Navigation'}
          className="lg:hidden border-t border-[#7B19B5]/10 bg-white px-4 py-3 flex flex-col gap-1.5"
        >
          <a
            href="#/"
            onClick={(e) => handleNav(e, '/')}
            className={`min-h-[44px] flex items-center px-4 rounded-full font-medium text-[15px] ${
              isActive('/')
                ? 'bg-[#F3E8FA] text-[#7B19B5] ring-2 ring-[#93C5FD]/65'
                : 'text-[#171717] hover:bg-[#F3E8FA]/60'
            }`}
          >
            {SITE_COPY.nav.home[lang]}
          </a>
          <a
            href="#/stories"
            onClick={(e) => handleNav(e, '/stories')}
            className={`min-h-[44px] flex items-center px-4 rounded-full font-medium text-[15px] ${
              isActive('/stories')
                ? 'bg-[#F3E8FA] text-[#7B19B5] ring-2 ring-[#93C5FD]/65'
                : 'text-[#171717] hover:bg-[#F3E8FA]/60'
            }`}
          >
            {SITE_COPY.nav.stories[lang]}
          </a>
          <a
            href="#section:footer-contact"
            onClick={(e) => handleNav(e, '#section:footer-contact')}
            className="min-h-[44px] flex items-center px-4 rounded-full font-medium text-[15px] text-[#171717] hover:bg-[#F3E8FA]/60"
          >
            {SITE_COPY.nav.contact[lang]}
          </a>

          <div className="mt-2 pt-3 border-t border-[#7B19B5]/10 flex items-center justify-between px-2">
            <div className="inline-flex items-center gap-2 px-3 h-9 rounded-full border border-[#7B19B5]/15 bg-[#7B19B5]/[0.04] text-[#171717] text-sm font-semibold">
              <span>EG</span>
              <EgyptFlagIcon />
            </div>

            <div className="flex items-center gap-1">
              <a
                href={SITE_COPY.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#171717] hover:text-[#7B19B5]"
              >
                <FacebookIcon />
              </a>
              <a
                href={SITE_COPY.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#171717] hover:text-[#7B19B5]"
              >
                <TikTokIcon />
              </a>
              <a
                href={SITE_COPY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full flex items-center justify-center text-[#171717] hover:text-[#7B19B5]"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
