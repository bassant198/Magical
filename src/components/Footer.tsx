import { Mail, MessageCircle } from 'lucide-react';
import { SITE_COPY } from '../data/content';
import { useApp } from '../context/AppContext';

interface FooterProps {
  onNavigate: (hashPath: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { lang } = useApp();

  const goPolicy = (e: React.MouseEvent, tab: string) => {
    e.preventDefault();
    onNavigate(`/privacyPolicy?tab=${tab}`);
  };

  return (
    <footer
      id="footer-contact"
      className="relative overflow-hidden bg-[linear-gradient(160deg,#2b0a45,#4a1172_55%,#661399)] text-white pt-14 pb-8"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/15">
          {/* Column 1: Brand & Description */}
          <div>
            <img
              src={lang === 'ar' ? '/assets/logo-ar.webp' : '/assets/logo-en.webp'}
              alt="Magical Story"
              width={160}
              height={52}
              loading="lazy"
              className="h-12 w-auto object-contain brightness-0 invert"
            />
            <p className="mt-4 text-[15px] leading-7 text-white/75 max-w-xs">
              {SITE_COPY.footer.description[lang]}
            </p>
          </div>

          {/* Column 2: Policies */}
          <div>
            <h4 className="text-lg font-extrabold text-white pb-3 mb-4 relative">
              {SITE_COPY.footer.policies[lang]}
              <span
                aria-hidden="true"
                className="block w-10 h-[3px] mt-2 rounded-full bg-[linear-gradient(90deg,#a855f7,#44b9ee)]"
              />
            </h4>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <a
                  href="#/privacyPolicy?tab=privacy"
                  onClick={(e) => goPolicy(e, 'privacy')}
                  className="inline-block py-1 text-white/80 hover:text-white transition-colors"
                >
                  {SITE_COPY.footer.privacyPolicy[lang]}
                </a>
              </li>
              <li>
                <a
                  href="#/privacyPolicy?tab=terms"
                  onClick={(e) => goPolicy(e, 'terms')}
                  className="inline-block py-1 text-white/80 hover:text-white transition-colors"
                >
                  {SITE_COPY.footer.termsOfUse[lang]}
                </a>
              </li>
              <li>
                <a
                  href="#/privacyPolicy?tab=returns"
                  onClick={(e) => goPolicy(e, 'returns')}
                  className="inline-block py-1 text-white/80 hover:text-white transition-colors"
                >
                  {SITE_COPY.footer.refundPolicy[lang]}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Social */}
          <div>
            <h4 className="text-lg font-extrabold text-white pb-3 mb-4 relative">
              {SITE_COPY.footer.contactUs[lang]}
              <span
                aria-hidden="true"
                className="block w-10 h-[3px] mt-2 rounded-full bg-[linear-gradient(90deg,#a855f7,#44b9ee)]"
              />
            </h4>
            <div className="space-y-3 text-[15px]">
              <a
                href={`mailto:${SITE_COPY.email}`}
                className="flex items-center gap-3 text-white/85 hover:text-white transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <span dir="ltr">{SITE_COPY.email}</span>
              </a>
              <a
                href={SITE_COPY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/85 hover:text-white transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </span>
                <span dir="ltr">{SITE_COPY.whatsappDisplay}</span>
              </a>
            </div>

            <div className="flex items-center gap-3 mt-5">
              <a
                href={SITE_COPY.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/12 hover:bg-white/25 flex items-center justify-center text-white text-sm font-bold transition-colors"
              >
                FB
              </a>
              <a
                href={SITE_COPY.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-10 h-10 rounded-full bg-white/12 hover:bg-white/25 flex items-center justify-center text-white text-sm font-bold transition-colors"
              >
                TT
              </a>
              <a
                href={SITE_COPY.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/12 hover:bg-white/25 flex items-center justify-center text-white text-sm font-bold transition-colors"
              >
                IG
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-sm text-white/70">
          {SITE_COPY.footer.copyright[lang]}
        </div>
      </div>
    </footer>
  );
}
