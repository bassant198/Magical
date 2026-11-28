import { ExternalLink, ShoppingBag, Trash2 } from 'lucide-react';
import { PACKAGES, SITE_COPY } from '../data/content';
import { useApp } from '../context/AppContext';

interface CartPageProps {
  onNavigate: (hashPath: string) => void;
}

export default function CartPage({ onNavigate }: CartPageProps) {
  const { lang, cart, removeFromCart, clearCart } = useApp();

  const totalEgp = cart.reduce((sum, item) => sum + item.priceEgp, 0);

  return (
    <main className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-[960px] mx-auto min-h-[60vh]">
      <h1 className="text-2xl sm:text-3xl font-black text-[#241338] mb-6">
        {lang === 'ar' ? 'سلة المشتريات' : 'Shopping Cart'}
      </h1>

      {cart.length === 0 ? (
        <div className="bg-[#faf5ff] rounded-2xl p-10 text-center border border-[#dbb6f2]/50">
          <ShoppingBag className="w-12 h-12 text-[#661399] mx-auto mb-3" aria-hidden="true" />
          <h2 className="text-xl font-black text-[#241338] mb-2">
            {lang === 'ar' ? 'سلتك فارغة' : 'Your cart is empty'}
          </h2>
          <p className="text-sm text-[#6b5c82] mb-6">
            {lang === 'ar'
              ? 'اختر قصة لطفلك وقم بتخصيصها لتظهر هنا.'
              : 'Pick a story and personalize it for your child.'}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/stories')}
            className="min-h-[46px] px-8 rounded-full bg-[linear-gradient(135deg,#9d63c9,#661399)] text-white font-extrabold cursor-pointer"
          >
            {lang === 'ar' ? 'تسوق الآن' : 'Shop Now'}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-4">
            {cart.map((item) => {
              const pkg = PACKAGES.find((p) => p.packageType === item.packageType);
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl p-4 border border-[#dbb6f2]/60 shadow-xs flex items-center gap-4"
                >
                  <img
                    src={item.coverImage}
                    alt={item.storyTitle}
                    width={84}
                    height={84}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h2 className="font-extrabold text-base text-[#241338] truncate">
                      {item.storyTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6b5c82] mt-0.5">
                      {pkg?.name[lang]} · {lang === 'ar' ? 'اسم الطفل:' : 'Child:'} {item.childName} ·{' '}
                      {item.storyLanguage}
                    </p>
                    <p className="text-base font-black text-[#ea580c] mt-1 tabular-nums">
                      {item.priceEgp} {lang === 'ar' ? 'ج.م' : 'EGP'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={lang === 'ar' ? 'حذف من السلة' : 'Remove item'}
                    className="min-h-[40px] min-w-[40px] rounded-lg text-[#dc2626] hover:bg-red-50 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </article>
              );
            })}
          </div>

          <div className="bg-[#faf5ff] rounded-2xl p-6 border border-[#dbb6f2]/60">
            <div className="flex items-center justify-between text-lg font-black text-[#241338] mb-4 tabular-nums">
              <span>{lang === 'ar' ? 'الإجمالي:' : 'Total:'}</span>
              <span className="text-[#661399]">
                {totalEgp} {lang === 'ar' ? 'ج.م' : 'EGP'}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#5a5068] mb-5 leading-relaxed">
              {lang === 'ar'
                ? 'ملاحظة: لإتمام الدفع الإلكتروني أو الدفع عند الاستلام عبر بوابة الدفع وشحن بوسطة الخاصة بالموقع، يرجى استكمال الطلب عبر بوابة الدفع الرسمية أو التواصل عبر واتساب.'
                : 'Note: Online payment and Bosta shipping checkout are handled by the official live backend.'}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={`${SITE_COPY.liveUrl}/cart`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[46px] px-6 rounded-full bg-[linear-gradient(135deg,#9d63c9,#661399)] text-white font-black text-sm sm:text-base inline-flex items-center justify-center gap-2"
              >
                <span>{lang === 'ar' ? 'إتمام الدفع عبر الموقع الرسمي' : 'Complete Checkout on Live Site'}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={clearCart}
                className="min-h-[46px] px-6 rounded-full border border-[#661399]/25 bg-white text-[#661399] font-bold text-sm cursor-pointer"
              >
                {lang === 'ar' ? 'إفراغ السلة' : 'Clear Cart'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
