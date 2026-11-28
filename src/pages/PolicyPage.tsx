import { useState } from 'react';
import { SITE_COPY } from '../data/content';
import { useApp } from '../context/AppContext';

type PolicyTab = 'privacy' | 'terms' | 'returns';

interface PolicyPageProps {
  initialTab?: PolicyTab;
}

export default function PolicyPage({ initialTab = 'privacy' }: PolicyPageProps) {
  const { lang } = useApp();
  const [tab, setTab] = useState<PolicyTab>(initialTab);

  return (
    <main className="bg-[#faf5ff] pb-16">
      <div className="bg-[linear-gradient(160deg,#2b0a45,#4a1172_55%,#661399)] text-white py-12 px-4 text-center">
        <h1 className="text-2xl sm:text-4xl font-black">
          {tab === 'privacy'
            ? SITE_COPY.footer.privacyPolicy[lang]
            : tab === 'terms'
            ? SITE_COPY.footer.termsOfUse[lang]
            : SITE_COPY.footer.refundPolicy[lang]}
        </h1>
      </div>

      <div className="max-w-[900px] mx-auto px-4 -mt-6">
        <div className="flex flex-wrap justify-center gap-2.5 mb-6">
          {(
            [
              { key: 'privacy', label: SITE_COPY.footer.privacyPolicy[lang] },
              { key: 'terms', label: SITE_COPY.footer.termsOfUse[lang] },
              { key: 'returns', label: SITE_COPY.footer.refundPolicy[lang] },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`min-h-[42px] px-5 rounded-full font-bold text-sm transition-all cursor-pointer ${
                tab === item.key
                  ? 'bg-[linear-gradient(135deg,#661399,#a855f7)] text-white shadow-md'
                  : 'bg-white text-[#6b6478] border border-[#661399]/15 hover:text-[#661399]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm space-y-5 text-[#443b52] leading-[1.85]">
          {tab === 'privacy' && (
            <>
              <p>
                نحن في <strong className="text-[#661399]">Magical Story</strong> نحترم خصوصيتك
                ونلتزم بحماية البيانات الشخصية التي تشاركها معنا. تهدف هذه السياسة إلى توضيح
                كيفية جمعنا واستخدامنا وحمايتنا لمعلوماتك.
              </p>
              <h2 className="text-xl font-extrabold text-[#661399]">1. حماية صور الأطفال والبيانات</h2>
              <p>
                يتم رفع صور طفلك مؤقتًا لاستخدامها في تخصيص القصة فقط، وتظل صورك ومعلوماتك
                محمية ولا يتم مشاركتها مع أي طرف ثالث.
              </p>
              <h2 className="text-xl font-extrabold text-[#661399]">2. التواصل</h2>
              <p>
                لأي استفسار تواصل معنا عبر البريد الإلكتروني{' '}
                <strong dir="ltr" className="text-[#661399]">{SITE_COPY.email}</strong> أو واتساب{' '}
                <strong dir="ltr" className="text-[#661399]">{SITE_COPY.whatsappDisplay}</strong>.
              </p>
            </>
          )}

          {tab === 'terms' && (
            <>
              <p>
                باستخدامك موقع <strong className="text-[#661399]">Magical Story</strong> فإنك توافق
                على استخدام الموقع للأغراض الشخصية المشروعة فقط واحترام حقوق الملكية الفكرية
                الخاصة بالقصص والتصميمات.
              </p>
              <h2 className="text-xl font-extrabold text-[#661399]">الدفع والتنفيذ</h2>
              <p>
                في حال احتوت السلة على إحدى القصص من «الباقة الرقمية» (فيديو فقط دون نسخة مطبوعة)،
                يكون الدفع الإلكتروني هو الوسيلة المتاحة لإتمام الطلب.
              </p>
            </>
          )}

          {tab === 'returns' && (
            <>
              <h2 className="text-xl font-extrabold text-[#661399]">1. سياسة الاستبدال والاسترجاع</h2>
              <p>
                نظرًا لأن منتجات Magical Story يتم تصميمها وتنفيذها خصيصًا لكل طفل، فإن
                المنتجات المخصصة (Personalized) لا يمكن إرجاعها أو استرداد قيمتها بعد بدء
                تنفيذ الطلب أو طباعته وشحنه.
              </p>
              <p>
                نضمن لك وصول منتج مطابق للبيانات التي تم اعتمادها، وفي حال وجود أي خطأ من
                جانبنا أو عيب في التصنيع أو الطباعة، سنقوم بإعادة تنفيذ المنتج أو استبداله
                مجانًا عند التواصل خلال 24 ساعة من الاستلام.
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
