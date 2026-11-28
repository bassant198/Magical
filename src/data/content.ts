export type Lang = 'ar' | 'en';
export type GenderFilter = 'all' | 'boys' | 'girls';
export type PackageTypeId = 1 | 2 | 3;

export interface PackageInfo {
  id: string;
  packageType: PackageTypeId;
  variant: 'digital' | 'print' | 'full';
  badge?: { ar: string; en: string };
  name: { ar: string; en: string };
  description: { ar: string; en: string };
  features: { text: { ar: string; en: string }; included: boolean }[];
  priceEgp: number;
  originalPriceEgp: number;
  currency: { ar: string; en: string };
  ctaLabel: { ar: string; en: string };
  /** Purchase route — opens the story catalog/personalization flow pre-selected with this package */
  purchaseHref: string;
}

export const PACKAGES: PackageInfo[] = [
  {
    id: 'digital',
    packageType: 2,
    variant: 'digital',
    name: {
      ar: 'الباقة الرقمية',
      en: 'Digital Package',
    },
    description: {
      ar: 'فيديو شخصي ناطق يحكي مغامرة طفلكم مع استلام فوري إلكترونيًا عبر رابط تحميل، بدون نسخة مطبوعة.',
      en: 'A personalized narrated video telling your child’s adventure with instant digital delivery, no printed copy.',
    },
    features: [
      {
        text: { ar: 'فيديو شخصي ناطق يحكي مغامرة طفلكم', en: 'Personalized narrated video of your child’s adventure' },
        included: true,
      },
      {
        text: { ar: 'استلام فوري إلكترونيًا (رابط تحميل)', en: 'Instant digital delivery (download link)' },
        included: true,
      },
      {
        text: { ar: 'بدون نسخة مطبوعة', en: 'No printed book included' },
        included: false,
      },
    ],
    priceEgp: 499,
    originalPriceEgp: 699,
    currency: { ar: 'ج.م', en: 'EGP' },
    ctaLabel: { ar: 'شراء', en: 'شراء' },
    purchaseHref: '#/stories?package=2',
  },
  {
    id: 'print',
    packageType: 1,
    variant: 'print',
    name: {
      ar: 'باقة الطباعة',
      en: 'Print Package',
    },
    description: {
      ar: 'كتاب ملوّن مطبوع بجودة عالية مع كتاب التلوين الخاص بنفس القصة ونسخة إلكترونية PDF متضمنة، بدون فيديو.',
      en: 'High-quality printed color storybook + matching coloring book + digital PDF copy included, without video.',
    },
    features: [
      {
        text: { ar: 'كتاب ملوّن مطبوع بجودة عالية', en: 'High-quality printed color book' },
        included: true,
      },
      {
        text: { ar: 'كتاب التلوين الخاص بنفس القصة', en: 'Matching story coloring book' },
        included: true,
      },
      {
        text: { ar: 'نسخة إلكترونية PDF متضمنة', en: 'Digital PDF copy included' },
        included: true,
      },
      {
        text: { ar: 'بدون فيديو', en: 'No video included' },
        included: false,
      },
    ],
    priceEgp: 799,
    originalPriceEgp: 999,
    currency: { ar: 'ج.م', en: 'EGP' },
    ctaLabel: { ar: 'شراء', en: 'شراء' },
    purchaseHref: '#/stories?package=1',
  },
  {
    id: 'full',
    packageType: 3,
    variant: 'full',
    badge: { ar: 'الأشمل', en: 'Most Complete' },
    name: {
      ar: 'الباقة الكاملة',
      en: 'Ultimate Package',
    },
    description: {
      ar: 'التجربة الكاملة: كتاب ملوّن مطبوع بجودة عالية + كتاب التلوين + فيديو شخصي ناطق + نسخة إلكترونية PDF.',
      en: 'The complete experience: high-quality printed color book + coloring book + personalized video + PDF copy.',
    },
    features: [
      {
        text: { ar: 'كتاب ملوّن مطبوع بجودة عالية', en: 'High-quality printed color book' },
        included: true,
      },
      {
        text: { ar: 'كتاب التلوين الخاص بنفس القصة', en: 'Matching story coloring book' },
        included: true,
      },
      {
        text: { ar: 'فيديو شخصي ناطق يحكي مغامرة طفلكم', en: 'Personalized narrated video of your child’s adventure' },
        included: true,
      },
      {
        text: { ar: 'نسخة إلكترونية PDF متضمنة', en: 'Digital PDF copy included' },
        included: true,
      },
    ],
    priceEgp: 1099,
    originalPriceEgp: 1699,
    currency: { ar: 'ج.م', en: 'EGP' },
    ctaLabel: { ar: 'شراء', en: 'شراء' },
    purchaseHref: '#/stories?package=3',
  },
];

export interface FaqItem {
  id: string;
  question: { ar: string; en: string };
  answer: { ar: string[]; en: string[] };
}

export const FAQS: FaqItem[] = [
  {
    id: 'ship-location',
    question: { ar: 'هل تقومون بالشحن إلى موقعي؟', en: 'Do you ship to my location?' },
    answer: {
      ar: ['نعم! نوفر خدمة الشحن لجميع أنحاء مصر وقريبًا إلى جميع أنحاء العالم، لذا أينما كنت، سنضمن وصول طلبك إليك. ما عليك سوى إدخال بيانات الشحن عند الدفع، وسنتولى الباقي.'],
      en: ['Yes! We ship across all of Egypt and soon worldwide. Simply enter your shipping details at checkout and we will handle the rest.'],
    },
  },
  {
    id: 'shipping-time',
    question: { ar: 'كم من الوقت يستغرق الشحن؟', en: 'How long does shipping take?' },
    answer: {
      ar: [
        'تعتمد مدة الشحن على موقعك. عادةً ما يستغرق الشحن من يومين إلى 5 أيام عمل.',
        'يرجى الأخذ في الاعتبار أن أوقات التسليم تشمل أيام العمل فقط، لذا فإن العطلات الرسمية أو عطلات نهاية الأسبوع قد تتسبب في حدوث تأخيرات طفيفة.',
      ],
      en: [
        'Shipping depends on your location and usually takes 2 to 5 business days.',
        'Please note delivery times include business days only, so public holidays or weekends may cause slight delays.',
      ],
    },
  },
  {
    id: 'order-how',
    question: { ar: 'كيف أقوم بتقديم الطلب؟', en: 'How do I place an order?' },
    answer: {
      ar: ['الأمر سهل! اختر الكتاب الذي ترغب بتخصيصه، ثم حمّل صورة طفلك (تأكد من أنها مطابقة لتوصياتنا)، وأدخل اسمه، ثم اضغط على شراء لإكمال طلبك.'],
      en: ['It is easy! Choose the book you want to personalize, upload a clear front-facing photo of your child, enter their name, and click buy to complete your order.'],
    },
  },
  {
    id: 'refund',
    question: { ar: 'هل يمكنني الحصول على استرداد المبلغ لطلبي؟', en: 'Can I get a refund for my order?' },
    answer: {
      ar: ['نعم، يمكنك استرداد كامل المبلغ المدفوع إذا لم يُطبع كتابك بعد، أو استرداد جزئي إذا طُبع ولم يُشحن بعد. بعد طباعة الكتاب وشحنه، لن نتمكن من استرداد المبلغ. لطلب استرداد المبلغ، تواصل معنا عبر الواتساب 00201270427777 أو عبر البريد الإلكتروني support@magic-eg.com.'],
      en: ['Yes, full refund before printing, or partial refund if printed but not yet shipped. Contact us on WhatsApp 00201270427777 or support@magic-eg.com.'],
    },
  },
  {
    id: 'support',
    question: { ar: 'كيف يمكنني الوصول إلى دعم العملاء؟', en: 'How can I reach customer support?' },
    answer: {
      ar: ['تواصل معنا عبر الواتساب 00201270427777 أو عبر البريد الإلكتروني support@magic-eg.com.'],
      en: ['Reach us via WhatsApp at 00201270427777 or email support@magic-eg.com.'],
    },
  },
  {
    id: 'languages',
    question: { ar: 'ما هي اللغات المتوفرة في كتبك؟', en: 'What languages are available?' },
    answer: {
      ar: ['كتبنا متوفرة حاليًا باللغتين العربية والإنجليزية، والفرنسية والتركية والإيطالية والألمانية، ونعمل جاهدين على إضافة لغات أخرى قريبًا.'],
      en: ['Our books are available in Arabic, English, French, Turkish, Italian, and German, with more languages coming soon.'],
    },
  },
  {
    id: 'shipping-cost',
    question: { ar: 'كم تكلفة الشحن؟', en: 'How much does shipping cost?' },
    answer: {
      ar: ['تختلف تكاليف الشحن باختلاف موقعك عند إتمام عملية الشراء. ستتمكن من الاطلاع على رسوم الشحن بدقة قبل إتمام طلبك.'],
      en: ['Shipping costs vary by location at checkout. You will see the exact shipping fee before completing your order.'],
    },
  },
];

export const SITE_COPY = {
  brandName: 'Magical Story',
  brandNameAr: 'قصتي السحرية',
  liveUrl: 'https://magic-eg.net',
  whatsappUrl: 'https://wa.me/201270427777',
  whatsappDisplay: '00201270427777',
  email: 'support@magic-eg.com',
  facebookUrl: 'https://www.facebook.com/people/Magical-Story/61594363192469',
  tiktokUrl: 'https://www.tiktok.com/@magical_story_ai',
  instagramUrl: 'https://www.instagram.com/magical.story.ai',
  nav: {
    home: { ar: 'الرئيسية', en: 'Home' },
    stories: { ar: 'القصص', en: 'Stories' },
    packages: { ar: 'الباقات', en: 'Packages' },
    contact: { ar: 'تواصل معنا', en: 'Contact Us' },
  },
  hero: {
    badge: { ar: 'أضفِ الحيوية إلى كتاب قصصك الفريد!', en: 'Bring your unique storybook to life!' },
    title: {
      ar: 'قصتي السحرية: ابتكر قصة مخصصة لطفلك يكون فيها هو البطل',
      en: 'Magical Story: Create a personalized story where your child is the hero',
    },
    boys: { ar: 'أولاد', en: 'Boys' },
    girls: { ar: 'بنات', en: 'Girls' },
    all: { ar: 'الكل', en: 'All' },
    playVideo: { ar: 'شاهد الفيديو التعريفي', en: 'Watch intro video' },
  },
  bestSellers: {
    eyebrow: { ar: 'الأكثر مبيعًا', en: 'Best Sellers' },
    title: { ar: 'قسم الكتب الأكثر مبيعًا', en: 'Most Popular Stories' },
    buy: { ar: 'شراء', en: 'Buy' },
    forGirls: { ar: '(للبنات)', en: '(For Girls)' },
    forBoys: { ar: '(للأولاد)', en: '(For Boys)' },
    exploreTitle: { ar: 'استكشف جميع القصص', en: 'Explore All Stories' },
    exploreSub: { ar: 'مغامرات لا حصر لها بانتظارك', en: 'Endless adventures await' },
    exploreBtn: { ar: 'استكشف القصص', en: 'Explore Stories' },
  },
  feature: {
    badge: { ar: 'تخصيص الوجوه والتعبيرات والزوايا', en: 'Custom Faces, Expressions & Angles' },
    title: {
      ar: 'اجعلهم أبطالًا لمغامرتهم السحرية الخاصة من خلال كتاب قصصي شخصي!',
      en: 'Make them the heroes of their own magical adventure with a personalized storybook!',
    },
    cta: { ar: 'استكشف', en: 'Explore' },
  },
  packagesHeader: {
    eyebrow: { ar: 'باقاتنا', en: 'Our Packages' },
    title: { ar: 'اختر الباقة التي تناسب طفلكم', en: 'Choose the right package for your child' },
    subtitle: {
      ar: 'من فيديو شخصي بسيط إلى تجربة كاملة تجمع الكتاب المطبوع وكتاب التلوين والفيديو معًا',
      en: 'From a personal video to a complete bundle combining the printed book, coloring book, and video',
    },
    footnote: {
      ar: 'كل باقة مصممة لتجربة مختلفة — اختاروا ما يناسب طفلكم عند تخصيص القصة',
      en: 'Every package is crafted for a different experience — pick what suits your child best',
    },
  },
  about: {
    badge: { ar: 'أول مصمم قصص باللغة العربية في الوطن العربي', en: 'First Arabic Personalized Storybook Studio' },
    title: {
      ar: 'من المغامرات السحرية للأطفال الحالمين إلى القراءات المؤثرة للأمهات والأباء وحتى الجدات - هناك ما يناسب الجميع.',
      en: 'From magical adventures for dreaming kids to heartwarming reads for parents and grandparents — there is something for everyone.',
    },
    cta: { ar: 'استكشف', en: 'Explore' },
  },
  talkingVideo: {
    chip: { ar: 'متاح الآن', en: 'Available Now' },
    eyebrow: { ar: 'تقنية جديدة متاحة الآن', en: 'New Technology Available' },
    titleLine1: { ar: 'وقصتك الآن', en: 'Your Story Now' },
    titleLine2: { ar: 'تتحول إلى فيديو ناطق', en: 'Becomes a Talking Video' },
    description: {
      ar: 'أطلقنا تقنية جديدة تُحوّل قصة طفلك المصوَّرة إلى فيديو متحرك بصوت وسرد كامل، ليعيش أبطال القصة أمام عينيه بدلًا من الاكتفاء بقراءتها فقط. اختر هذه الخدمة عند تخصيص قصتك الآن!',
      en: 'We launched a new technology that turns your child’s illustrated story into an animated narrated video so the characters come alive right before their eyes.',
    },
    playCta: { ar: 'تشغيل نموذج الفيديو', en: 'Play sample video' },
  },
  faqTitle: { ar: 'الأسئلة الشائعة', en: 'Frequently Asked Questions' },
  footer: {
    description: {
      ar: 'حيث يصبح كل طفل بطل حكايته، مع إمكانية التخصيص السريع والتسليم السريع',
      en: 'Where every child becomes the hero of their own story, with fast customization and delivery.',
    },
    policies: { ar: 'السياسات', en: 'Policies' },
    privacyPolicy: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' },
    termsOfUse: { ar: 'شروط الاستخدام', en: 'Terms of Use' },
    refundPolicy: { ar: 'سياسة الاستبدال والاسترجاع', en: 'Exchange & Refund Policy' },
    contactUs: { ar: 'تواصل معنا', en: 'Contact Us' },
    copyright: {
      ar: 'جميع الحقوق محفوظة Magic-eg — © 2026',
      en: 'Magic-eg — © 2026 All rights reserved',
    },
  },
} as const;
