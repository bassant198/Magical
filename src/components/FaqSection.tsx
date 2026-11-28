import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS, SITE_COPY } from '../data/content';
import { useApp } from '../context/AppContext';

export function FaqSection() {
  const { lang } = useApp();
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-[920px] mx-auto">
      <h2 className="text-2xl sm:text-3xl font-black text-center text-[#241338] mb-8">
        {SITE_COPY.faqTitle[lang]}
      </h2>

      <div className="divide-y divide-[#661399]/15 border-t border-b border-[#661399]/15">
        {FAQS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full min-h-[56px] py-4 px-2 flex items-center justify-between gap-4 text-start font-extrabold text-base sm:text-lg text-[#241338] hover:text-[#661399] transition-colors cursor-pointer"
              >
                <span>{item.question[lang]}</span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#661399] transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div className="pb-5 px-2 text-sm sm:text-base text-[#5a5068] leading-[1.8] space-y-2">
                  {item.answer[lang].map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
