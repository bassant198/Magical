export interface StoryPackagePricing {
  packageType: 1 | 2 | 3; // 1 = Print, 2 = Digital Video, 3 = Full
  isEnabled: boolean;
  priceEgp: number;
  discountedPriceEgp: number;
  priceUsd: number;
  discountedPriceUsd: number;
}

export interface Story {
  id: string;
  title: string;
  englishTitle: string;
  fullDescription: string;
  englishFullDescription: string;
  genderTarget: 0 | 1; // 0 = boys, 1 = girls
  targetAgeFrom: number;
  targetAgeTo: number;
  pageCount: number;
  showOnHomePage: boolean;
  coverImage: string;
  coverImageMd: string;
  highlights: string[];
  englishHighlights: string[];
  packagePricing: StoryPackagePricing[];
}

export const STORIES: Story[] = [
  {
    "id": "5675a58f-fb85-441a-fc35-08df4316b586",
    "title": "برق بنزين وسر المدينة المفقودة",
    "englishTitle": "McQueen and the Secret of the Lost City",
    "fullDescription": "انضمّ طفلك إلى برق بنزين في مغامرة صحراوية مشوّقة! يتبعان معًا خريطة كنز قديمة من مدينة رادياتور سبرينغز، ويعبران نفقًا مظلمًا وطريقًا مكسورًا، ويقابلان صديقيهما ماطم وسالي، ويكتشفان سرّ مدينة مفقودة ويعودان بكأس سباق ذهبي. قصة عن الصداقة والشجاعة والفضول، وبطلها طفلك.",
    "englishFullDescription": "Join your child on a thrilling desert adventure with Lightning McQueen! Together they follow an old treasure map from Radiator Springs, drive through a dark tunnel and across a broken road, meet their friends Mater and Sally, uncover the secret of a lost city, and bring home a golden racing trophy. A story about friendship, courage, and curiosity, with your child as the hero.",
    "genderTarget": 0,
    "targetAgeFrom": 2,
    "targetAgeTo": 8,
    "pageCount": 33,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/5675a58f-fb85-441a-fc35-08df4316b586.webp",
    "coverImageMd": "/assets/covers/5675a58f-fb85-441a-fc35-08df4316b586-md.webp",
    "highlights": [
      "طفلك بطل القصة مع برق بنزين وماطم وسالي",
      "مغامرة بحث عن كنز تعلّم الصداقة والشجاعة والفضول"
    ],
    "englishHighlights": [
      "Your child stars alongside Lightning McQueen, Mater, and Sally",
      "A treasure-hunt adventure about friendship, courage, and curiosity"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799.0,
        "priceUsd": 11.0,
        "discountedPriceUsd": 11.0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 11.0,
        "discountedPriceUsd": 11.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 11.03,
        "discountedPriceUsd": 11.03
      }
    ]
  },
  {
    "id": "3b988771-7378-466d-91e7-08df275a13cf",
    "title": "حورية البحر",
    "englishTitle": "Mermaid",
    "fullDescription": "في يوم مشمس تجد الأميره الصغيره صَدَفة سحريه لامعة تكون هي بداية مغامرتها مع عروسة البحر لتواجها معاً ساحر البحار الشرير قبل ان يسيطر علي عالم البحار في مغامرة شيّقة و تستعيدا حجر المملكة السحري بقوته العظيمه و في نهاية المغامرة تجد الأميرتان خريطة سحريه فتدرك الأميره الصغيره ان هذه المغامرة قد لا تكون الأخيره",
    "englishFullDescription": "On a sunny day, a young princess discovers a shimmering, magical seashell that marks the beginning of an adventure alongside a mermaid. Together, they must confront an evil sea sorcerer before he seizes control of the ocean realm and reclaim the kingdom’s magical stone—an artifact of immense power. At the journey's end, the two princesses find a magical map, leading the young princess to realize that this adventure might not be her last.",
    "genderTarget": 1,
    "targetAgeFrom": 2,
    "targetAgeTo": 10,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/3b988771-7378-466d-91e7-08df275a13cf.webp",
    "coverImageMd": "/assets/covers/3b988771-7378-466d-91e7-08df275a13cf-md.webp",
    "highlights": [
      "تلهم الطفل الشجاعة رغم الصعاب وروح المغامرة والتعاون"
    ],
    "englishHighlights": [
      "It inspires courage and spirit of adventure in the child."
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      }
    ]
  },
  {
    "id": "9f040b5a-1f05-485e-91e6-08df275a13cf",
    "title": "سندريلا",
    "englishTitle": "Cinderella",
    "fullDescription": "في ليلة هادئه تلقت الأميرة الصغيره دعوة في ظرف سحري لامع لقصر سندريلا حيث تنتظر سندريلا المساعده من الأميرة الصغيرة لتجد حذائها المفقود و تنجحا من التغلب علي فخ زوجة الأب بفضل التعاون و الحب و تعودان إلي القصر مع الكثير من الذكريات السعيده",
    "englishFullDescription": "On a quiet night, the little princess received an invitation—delivered in a magical, shimmering envelope—to Cinderella’s palace. There, Cinderella was waiting for the little princess’s help to find her lost shoe. Together, through cooperation and love, they succeeded in overcoming the wicked stepmother's trap and returned to the palace with many happy memories.",
    "genderTarget": 1,
    "targetAgeFrom": 2,
    "targetAgeTo": 10,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/9f040b5a-1f05-485e-91e6-08df275a13cf.webp",
    "coverImageMd": "/assets/covers/9f040b5a-1f05-485e-91e6-08df275a13cf-md.webp",
    "highlights": [
      "تلهم الطفل تتبع الأدله و حسن التفكير و الحب والتعاون"
    ],
    "englishHighlights": [
      "Following the clues inspires love and cooperation."
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      }
    ]
  },
  {
    "id": "5d8f0133-d47f-4f65-91e5-08df275a13cf",
    "title": "أنّا",
    "englishTitle": "ANNA",
    "fullDescription": "في ليلة شتاء تنتظر الأميره الصغيره مغامره عبر بوابة سحرية لتجد نفسها في قصر اراندل و تطلب منها الاميره أنّا المساعده لتجد اختها الأكبر ملكة الثلج إلسا و معاً تعبران الغابه البعيده و بوابات الثلج حتي تتمكنا من اتمام المهمة بسلام",
    "englishFullDescription": "On a winter night, a young princess embarks on an adventure through a magical portal, finding herself at the palace of Arendelle. There, Princess Anna asks for her help in finding her older sister, Elsa—the Snow Queen. Together, they journey through a distant forest and past gates of ice to successfully complete their mission.",
    "genderTarget": 1,
    "targetAgeFrom": 2,
    "targetAgeTo": 10,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/5d8f0133-d47f-4f65-91e5-08df275a13cf.webp",
    "coverImageMd": "/assets/covers/5d8f0133-d47f-4f65-91e5-08df275a13cf-md.webp",
    "highlights": [
      "تنمي روح التعاون و المثابره و تعزز قيمة الأخوه والحب"
    ],
    "englishHighlights": [
      "It fosters a spirit of cooperation and perseverance."
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      }
    ]
  },
  {
    "id": "0e157b25-3463-4883-91e4-08df275a13cf",
    "title": "سوبر مان",
    "englishTitle": "Superman",
    "fullDescription": "في ليلة هادئه برق ف السماء كان هو نداء للبطل ليستعد لمغامرته مع سوبرمان و يستعيدا حجر الكريبتونايت قبل ان يستخدمه الشرير لتنفيذ خطته و لكن بالشجاعه و العمل الجماعي و الكثير من المغامرات يتمكن البطلان من السيطرة علي زمام الأمور و اعادة الأمان و السلام",
    "englishFullDescription": "On a quiet night, a flash of lightning across the sky signaled the hero to prepare for an adventure alongside Superman. Their mission was to recover the Kryptonite before the villain could use it to execute his scheme. Yet, through courage, teamwork, and a series of thrilling adventures, the two heroes managed to take control of the situation and restore safety and peace.",
    "genderTarget": 0,
    "targetAgeFrom": 2,
    "targetAgeTo": 10,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/0e157b25-3463-4883-91e4-08df275a13cf.webp",
    "coverImageMd": "/assets/covers/0e157b25-3463-4883-91e4-08df275a13cf-md.webp",
    "highlights": [
      "تعزز روح التعاون و العمل الجماعي و سرعة انتهاز الفرص"
    ],
    "englishHighlights": [
      "It fosters a spirit of cooperation and teamwork."
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      }
    ]
  },
  {
    "id": "4afc4fd4-1cf3-49c5-91e3-08df275a13cf",
    "title": "سبايدر مان",
    "englishTitle": "Spider Man",
    "fullDescription": "مغامره خاطفه للأنفاس في انتظار البطل مع سبايدر مان لإنقاذ المدينه بعدما اخذ العالِم بلورة الطاقه و خرجت الأمور عن السيطره لكن مع شجاعة و اصرار البطل و سبايدر مان تمكنا من انقاذ المدينة قبل فوات الأمان",
    "englishFullDescription": "A breathtaking adventure awaits the hero alongside Spider-Man to save the city after a scientist seized the energy crystal and things spiraled out of control; yet, through the hero's and Spider-Man's courage and determination, they managed to save the city before it was too late.",
    "genderTarget": 0,
    "targetAgeFrom": 2,
    "targetAgeTo": 10,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/4afc4fd4-1cf3-49c5-91e3-08df275a13cf.webp",
    "coverImageMd": "/assets/covers/4afc4fd4-1cf3-49c5-91e3-08df275a13cf-md.webp",
    "highlights": [
      "تعلم المثابره و الشجاعه و التغلب علي المخاوف"
    ],
    "englishHighlights": [
      "Learn perseverance, courage, and how to overcome fears."
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      }
    ]
  },
  {
    "id": "e0babf33-4f7d-43dc-91e2-08df275a13cf",
    "title": "سونيك",
    "englishTitle": "Sonic",
    "fullDescription": "تنتظر البطل مغامره شديدة التشويق و محفوفة بالأحداث المثيرة حين يقاتل البطل بسرعة و ذكاء لمحاولة مساعدة سونيك علي انقاذ المدينه من الشرير قبل ان يستولي علي البلورات كلها و يسيطر علي طاقة المدينه بالكامل في مغامرة مليئة بالشجاعة و السرعة",
    "englishFullDescription": "A thrilling, action-packed adventure awaits the hero as he fights with speed and wit to help Sonic save the city from the villain—who seeks to seize all the crystals and take complete control of the city's energy—in a journey filled with courage and speed.",
    "genderTarget": 0,
    "targetAgeFrom": 2,
    "targetAgeTo": 10,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/e0babf33-4f7d-43dc-91e2-08df275a13cf.webp",
    "coverImageMd": "/assets/covers/e0babf33-4f7d-43dc-91e2-08df275a13cf-md.webp",
    "highlights": [
      "إيجاد حلول بطريقه إبداعيه غير الحلول المعتاده",
      "تعلم الشجاعة و سرعة التفكير"
    ],
    "englishHighlights": [
      "Finding creative solutions that go beyond the conventional",
      "Developing courage and quick thinking"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      }
    ]
  },
  {
    "id": "53b76751-35e1-4dcf-91e1-08df275a13cf",
    "title": "روبانزل",
    "englishTitle": "Rapunzel",
    "fullDescription": "تكتشف البطله ممراً سحريا مليئا بالأنوار لتجد قصر روبانزل و تنطلقا معا لأكتشاف لغز الرساله في مغامرة مليئة بالأنوار و المصابيح و الاسرار حتي تتمكن البطله برفقة روبانزل من حل اللغز بشجاعة و العوده للقصر و السيطره علي سلام احتفال المدينة",
    "englishFullDescription": "The heroine discovers a magical passage full of lights to find Rapunzel's palace. They set out together to discover the mystery of the message on an adventure full of lights, lamps and secrets until the heroine, accompanied by Rapunzel, can solve the mystery with courage, return to the palace, and control the peace of the city's celebration.",
    "genderTarget": 1,
    "targetAgeFrom": 2,
    "targetAgeTo": 10,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/53b76751-35e1-4dcf-91e1-08df275a13cf.webp",
    "coverImageMd": "/assets/covers/53b76751-35e1-4dcf-91e1-08df275a13cf-md.webp",
    "highlights": [
      "توسع مدارك الخيال لدي الطفل و التفكير الإبداعي",
      "روح المغامره و الاستكشاف"
    ],
    "englishHighlights": [
      "Expands the child's imaginative horizons and creative thinking",
      "Fosters a spirit of adventure and exploration"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      }
    ]
  },
  {
    "id": "f6781dc2-7e65-4cbe-91e0-08df275a13cf",
    "title": "موانا",
    "englishTitle": "Moana",
    "fullDescription": "علي شاطئ جميل تنتظر البطله الصغيره مغامرة مع موانا لاستكشاف سر الجزيرة القديمة و البحث عن اللؤلؤة السحرية المفقودة و اعادتها لقلب الجزيرة قبل ان يسود الظلام و الحزن و تتمكن البطله من مساعدة موانا و تعيدا معاً النور و الحياه السعادة قبل ان يفوت الموعد.",
    "englishFullDescription": "On a beautiful beach, a young heroine awaits an adventure with Moana to uncover the secret of the ancient island, search for the lost magic pearl, and return it to the island's heart before darkness and sorrow take over. Together, the heroine and Moana succeed in restoring light, life, and happiness before time runs out.",
    "genderTarget": 1,
    "targetAgeFrom": 2,
    "targetAgeTo": 10,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/f6781dc2-7e65-4cbe-91e0-08df275a13cf.webp",
    "coverImageMd": "/assets/covers/f6781dc2-7e65-4cbe-91e0-08df275a13cf-md.webp",
    "highlights": [
      "تلهم الطفله اهمية الصداقه و تعزز الشجاعة و الثقه بالنفس"
    ],
    "englishHighlights": [
      "instills in the child a love for teamwork and self-confidence."
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      }
    ]
  },
  {
    "id": "bedc7187-6c0d-48d4-91df-08df275a13cf",
    "title": "باتمان",
    "englishTitle": "Batman",
    "fullDescription": "ليلة هادئه تتحول لمغامرة مثيره عندنا يستعين باتمان بالبطل للمساعده في اكتشاف لغز ما يحدث في طاقة كهرباء المدينه ليكتشف البطل سر الشرير و يتمكن من مساعدة باتمان في ايقاف خطة الشرير بسرقة قطع ثمينه من المتحف و استرداد السيطره علي مصادر الطاقه",
    "englishFullDescription": "A quiet night turns into an exciting adventure when Batman enlists the hero's help to solve a mystery involving the city's power supply. The hero uncovers the villain's secret, helping Batman thwart a plot to steal precious artifacts from the museum and regain control over the energy sources.",
    "genderTarget": 0,
    "targetAgeFrom": 2,
    "targetAgeTo": 10,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/bedc7187-6c0d-48d4-91df-08df275a13cf.webp",
    "coverImageMd": "/assets/covers/bedc7187-6c0d-48d4-91df-08df275a13cf-md.webp",
    "highlights": [
      "تعلم الطفل سرعة التفكير و المبادره لحل المشكلات"
    ],
    "englishHighlights": [
      "learn quick thinking and the initiative to solve problems."
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 0.0,
        "discountedPriceUsd": 0
      }
    ]
  },
  {
    "id": "4d6c8aa5-e02c-4530-91de-08df275a13cf",
    "title": "ايلسا",
    "englishTitle": "Elsa",
    "fullDescription": "ينادي الأميره الصغيره نوراً من السماء ف ليلة ممطره بالثلج فتكتشف ان هناك نداءاً لمساعدة أميرة الثلج إلسا و اصدقاؤها لإكتشاف سر الغابة الجليديه و اعادة الالوان و الحياه للمملكة بروح العمل الجماعي و التعاون و الحب",
    "englishFullDescription": "On a snowy, rainy night, a call from the heavens reaches the young Princess Nour. She discovers a plea to help the Snow Princess, Elsa, and her friends uncover the secret of the icy forest and restore color and life to the kingdom—all through teamwork, cooperation, and love.",
    "genderTarget": 1,
    "targetAgeFrom": 2,
    "targetAgeTo": 8,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/4d6c8aa5-e02c-4530-91de-08df275a13cf.webp",
    "coverImageMd": "/assets/covers/4d6c8aa5-e02c-4530-91de-08df275a13cf-md.webp",
    "highlights": [
      "يلهم الطفل حب العمل كفريق و التعاون و الثقه بالنفس"
    ],
    "englishHighlights": [
      "instills in the child a love for teamwork and self-confidence."
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      }
    ]
  },
  {
    "id": "af4efa29-b6d5-43cc-71e9-08dea6a82f2d",
    "title": "عندما التقت الفتاة بجنية الأسنان",
    "englishTitle": "When the girl met the tooth fairy",
    "fullDescription": "عندما تبدأ سن صغيرة بالتحرك، تبدأ مغامرة عظيمة! ما يبدأ كمفاجأة صغيرة يتحول إلى رحلة سحرية مليئة بضوء النجوم والشجاعة، وزيارة من جنية الأسنان نفسها. عبر سماء حالمة وحديقة متوهجة من الابتسامات الشجاعة، تُذكّر هذه الحكاية الرقيقة كل طفل بأن النمو يمكن أن يكون مليئًا بالعجائب، وأن حتى أصغر اللحظات يمكن أن تتألق بأبهى صورة.",
    "englishFullDescription": "When a little tooth starts to move, a great adventure begins! What starts as a small surprise turns into a magical journey filled with starlight, courage, and a visit from the Tooth Fairy herself. Through a dreamy sky and a glowing garden of brave smiles, this sweet tale reminds every child that growing up can be full of wonders, and that even the smallest moments can shine brightly.",
    "genderTarget": 1,
    "targetAgeFrom": 4,
    "targetAgeTo": 7,
    "pageCount": 20,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/af4efa29-b6d5-43cc-71e9-08dea6a82f2d.webp",
    "coverImageMd": "/assets/covers/af4efa29-b6d5-43cc-71e9-08dea6a82f2d-md.webp",
    "highlights": [
      "مثالي للأطفال من سن 4 إلى 7 سنوات",
      "يشجع على الشجاعة والثقة واكتشاف الذات",
      "20 صفحة برسوم توضيحية رائعة"
    ],
    "englishHighlights": [
      "Perfect for kids ages 4 to 7 years old",
      "Encourages bravery, confidence, self-discovery",
      "20 Beautifully illustrated pages"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "c49d03b9-ba81-4574-71e8-08dea6a82f2d",
    "title": "الأميرة الصغيرة، التي كنا جميعًا بحاجة إليها",
    "englishTitle": "The little princess, the one we all needed",
    "fullDescription": "عندما ينادي اللطف، حتى أصغر الأفعال قادرة على تغيير كل شيء. في هذه الحكاية الساحرة والشخصية، تتبع أميرة دليلاً متوهجاً عبر الحدائق والبحيرات والسماء العاصفة، لتساعد أصدقاء جدد على اكتشاف قوتهم الحقيقية. وعلى طول الطريق، تتعلم أن الشجاعة والرحمة هما أروع أنواع السحر.",
    "englishFullDescription": "When kindness calls, even the smallest acts can change everything. In this enchanting and personal tale, a princess follows a glowing guide through gardens, lakes, and stormy skies, helping new friends discover their true strength. Along the way, she learns that courage and compassion are the most wonderful forms of magic.",
    "genderTarget": 1,
    "targetAgeFrom": 4,
    "targetAgeTo": 10,
    "pageCount": 32,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/c49d03b9-ba81-4574-71e8-08dea6a82f2d.webp",
    "coverImageMd": "/assets/covers/c49d03b9-ba81-4574-71e8-08dea6a82f2d-md.webp",
    "highlights": [
      "مثالي للأطفال من سن 4 إلى 10 سنوات",
      "يُلهم التعاطف والشجاعة والثقة بالنفس​",
      "32 صفحة برسوم توضيحية رائعة"
    ],
    "englishHighlights": [
      "Perfect for kids ages 4 to 10 years old",
      "Inspires empathy, courage, and self-belief",
      "32 Beautifully illustrated pages"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "9c7db0d2-dea3-42e9-71e7-08dea6a82f2d",
    "title": "الأميرة والزهرة المتوهجة",
    "englishTitle": "The Princess and the Glowing Flower",
    "fullDescription": "عندما تجد أميرة صغيرة زهرة متوهجة في حديقتها، يُطلب منها مساعدة المخلوقات من حولها بلطف ومحبة وشجاعة. من إرشاد طائر تائه إلى منزله إلى تعليم طاووس متعة المشاركة، تدرك سريعًا أن أعظم سحر ينبع من مساعدة الآخرين.",
    "englishFullDescription": "When a little princess finds a glowing flower in her garden, she is called upon to help the creatures around her with kindness, love, and courage. From guiding a lost bird home to teaching a peacock the joy of sharing, she quickly learns that the greatest magic comes from helping others.",
    "genderTarget": 1,
    "targetAgeFrom": 4,
    "targetAgeTo": 10,
    "pageCount": 42,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/9c7db0d2-dea3-42e9-71e7-08dea6a82f2d.webp",
    "coverImageMd": "/assets/covers/9c7db0d2-dea3-42e9-71e7-08dea6a82f2d-md.webp",
    "highlights": [
      "مثالي للأطفال من سن 4 إلى 10 سنوات",
      "يعلّم اللطف والشجاعة والرحمة",
      "42 صفحة برسوم توضيحية رائعة"
    ],
    "englishHighlights": [
      "Perfect for kids ages 4 to 10 years old",
      "Teaches kindness, courage, and compassion",
      "42 Beautifully illustrated pages"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "7d487655-9ce5-455e-71e6-08dea6a82f2d",
    "title": "شقيقة جديدة لفتاة",
    "englishTitle": "A new sister for a girl",
    "fullDescription": "خبر رائع! فرد جديد ينضم للعائلة. هل ستشاركنا ألعابها المفضلة؟ وماذا عن حفلات الرقص؟ هذه القصة الساحرة والشخصية تُجسّد كل لحظات الفرح والتحديات التي تواجهها الأخت الكبرى. مثالية لمساعدة الصغار على فهم التغيير والاحتفاء بالرابطة المميزة التي تنمو بين الأشقاء.",
    "englishFullDescription": "Wonderful news! A new member has joined the family. Will she share her favorite games? And what about dance parties? This charming and personal story captures all the joys and challenges of being a big sister. It's perfect for helping younger children understand change and celebrate the special bond that grows between siblings.",
    "genderTarget": 1,
    "targetAgeFrom": 2,
    "targetAgeTo": 6,
    "pageCount": 30,
    "showOnHomePage": true,
    "coverImage": "/assets/covers/7d487655-9ce5-455e-71e6-08dea6a82f2d.webp",
    "coverImageMd": "/assets/covers/7d487655-9ce5-455e-71e6-08dea6a82f2d-md.webp",
    "highlights": [
      "للأطفال من عمر سنتين إلى ست سنوات",
      "يدعم الأطفال خلال التغيرات الأسرية"
    ],
    "englishHighlights": [
      "For kids ages: 2–6 years",
      "Supports children through family changes"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "1f358eec-b91e-4bff-71e5-08dea6a82f2d",
    "title": "فتاة في بلاد العجائب",
    "englishTitle": "Girl in Wonderland",
    "fullDescription": "اعبر البوابة الذهبية وادخل عالمًا تتألق فيه الخيالات أكثر من سماء الحلوى! من نوافير الشوكولاتة وجبال الآيس كريم بألوان قوس قزح إلى رحلات السحاب والقلاع الملكية، تأخذ هذه القصة الساحرة طفلك الحالم في مغامرة سحرية عبر أرض العجائب. كل صفحة تنبض بالألوان والضحكات والدهشة الدافئة، ملاذٌ حالم سيرغب في العودة إليه مرارًا وتكرارًا.",
    "englishFullDescription": "Step through the golden gate and enter a world where dreams sparkle brighter than a candy sky! From chocolate fountains and rainbow-hued ice cream mountains to cloud flights and royal castles, this enchanting story takes your dreamy child on a magical adventure through Wonderland. Every page bursts with color, laughter, and warm wonder—a dreamy haven they'll want to return to again and again.",
    "genderTarget": 1,
    "targetAgeFrom": 4,
    "targetAgeTo": 7,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/1f358eec-b91e-4bff-71e5-08dea6a82f2d.webp",
    "coverImageMd": "/assets/covers/1f358eec-b91e-4bff-71e5-08dea6a82f2d-md.webp",
    "highlights": [
      "للأطفال من عمر 4 إلى 7 سنوات",
      "يشجع الخيال والإبداع"
    ],
    "englishHighlights": [
      "For kids ages: 4–7 years",
      "Encourages imagination & creativity"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "7b0bd95d-d73c-4faa-71e4-08dea6a82f2d",
    "title": "فتاة تستكشف حديقة الحيوان",
    "englishTitle": "A girl explores the zoo",
    "fullDescription": "انطلق في رحلة إلى عالمٍ ساحر، حيث يحكي كل زئيرٍ ورذاذٍ ورفرفةٍ قصةً! من القرود المرحة التي تتأرجح بين الأشجار إلى الأفيال المهيبة التي تلوّح بخراطيمها، تأخذ هذه المغامرة المصممة خصيصًا طفلك المستكشف في يومٍ ساحرٍ في حديقة الحيوان. على طول الطريق، سيكتشف حقائق مذهلة، ويضحك مع أصدقاء جدد من الحيوانات، ويتعلم مدى روعة وتنوع عالم الحيوان.",
    "englishFullDescription": "Embark on a journey to a magical world where every roar, spray, and flutter tells a story! From playful monkeys swinging through the trees to majestic elephants swishing their trunks, this specially designed adventure takes your little explorer on a magical day at the zoo. Along the way, they'll discover amazing facts, laugh with new animal friends, and learn just how wonderful and diverse the animal kingdom is.",
    "genderTarget": 1,
    "targetAgeFrom": 4,
    "targetAgeTo": 10,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/7b0bd95d-d73c-4faa-71e4-08dea6a82f2d.webp",
    "coverImageMd": "/assets/covers/7b0bd95d-d73c-4faa-71e4-08dea6a82f2d-md.webp",
    "highlights": [
      "للأطفال من عمر 4 إلى 10 سنوات",
      "يعلّم حقائق ممتعة عن الحيوانات ويغرس حب الطبيعة"
    ],
    "englishHighlights": [
      "For kids ages: 4–10 years",
      "Teaches fun animal facts & love for nature"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "d60e9ae0-ace4-4bc5-71e3-08dea6a82f2d",
    "title": "مغامرة الصبي والنجمة الضائعة",
    "englishTitle": "The Adventure of the Boy and the Lost Star",
    "fullDescription": "في هذه المغامرة الساحرة، يساعد طفلك نجمًا تائهًا على العودة إلى السماء، ويتعلم دروسًا قيّمة عن الشجاعة واللطف والصداقة خلال رحلته. تضع هذه القصة الشخصية طفلك في قلب المغامرة، ليصبح نجم رحلته الخاصة.",
    "englishFullDescription": "In this enchanting adventure, your child helps a lost star return to the sky, learning valuable lessons about courage, kindness, and friendship along the way. This personal story puts your child at the heart of the adventure, making them the star of their own journey.",
    "genderTarget": 0,
    "targetAgeFrom": 2,
    "targetAgeTo": 6,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/d60e9ae0-ace4-4bc5-71e3-08dea6a82f2d.webp",
    "coverImageMd": "/assets/covers/d60e9ae0-ace4-4bc5-71e3-08dea6a82f2d-md.webp",
    "highlights": [
      "للأطفال من عمر 2-6 سنوات",
      "يعلّم عن الصداقة والشجاعة"
    ],
    "englishHighlights": [
      "For kids ages: 2-6 years",
      "Teaches about friendship and bravery"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "f842294f-e22e-4500-7cbe-08dea6812a18",
    "title": "الولد الخارق والتنين",
    "englishTitle": "Superboy and the Dragon",
    "fullDescription": "عندما يطير تنين إلى قرية هادئة، ينتاب الجميع الخوف ويختبئون. لكن طفلاً شجاعاً يلاحظ أن شيئاً ما قد تغير. لم يكن التنين غريباً أو خطيراً، بل كان وحيداً فحسب. من خلال الإصغاء والمساعدة واللطف، يتحول الخوف إلى ابتسامات وألعاب وصداقة جديدة ثمينة. تُظهر هذه القصة المؤثرة للأطفال أن البطولة لا تعني بالضرورة القتال، بل قد تعني الفهم والرعاية وفعل الصواب.",
    "englishFullDescription": "When a dragon flies into a quiet village, everyone is terrified and hides. But a brave child notices that something has changed. The dragon isn't strange or dangerous; it's simply lonely. Through listening, helping, and kindness, fear transforms into smiles, games, and precious new friendships. This touching story for children shows that heroism doesn't necessarily mean fighting; it can also mean understanding, caring, and doing the right thing.",
    "genderTarget": 0,
    "targetAgeFrom": 6,
    "targetAgeTo": 12,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/f842294f-e22e-4500-7cbe-08dea6812a18.webp",
    "coverImageMd": "/assets/covers/f842294f-e22e-4500-7cbe-08dea6812a18-md.webp",
    "highlights": [
      "مثالي للأطفال من سن 6 إلى 12 سنة",
      "يعلّم الشجاعة والصداقة​",
      "30 صفحة برسوم توضيحية رائعة"
    ],
    "englishHighlights": [
      "Perfect for kids ages 6 to 12 years old",
      "Teaches courage & friendship",
      "30 Beautifully illustrated pages"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "acaf87c8-d8c3-4469-7cbd-08dea6812a18",
    "title": "يا فتى، الديناصورات بحاجة إليك",
    "englishTitle": "Hey kid, the dinosaurs need you",
    "fullDescription": "تخيّل أن تستيقظ لتجد أثر قدم ديناصور متوهج ينقل طفلك إلى وادي الديناصورات، وهو مكان ساحر حيث تحتاج الديناصورات الناطقة إلى المساعدة بعد عاصفة عاتية! هذه المغامرة الشخصية تُضفي على طفلك الإثارة والشجاعة والصداقة بطريقة لم يسبق لها مثيل.",
    "englishFullDescription": "Imagine waking up to find a glowing dinosaur footprint transporting your child to Dinosaur Valley, a magical place where talking dinosaurs need help after a violent storm! This personal adventure will instill excitement, courage, and friendship in your child like never before.",
    "genderTarget": 0,
    "targetAgeFrom": 3,
    "targetAgeTo": 6,
    "pageCount": 39,
    "showOnHomePage": true,
    "coverImage": "/assets/covers/acaf87c8-d8c3-4469-7cbd-08dea6812a18.webp",
    "coverImageMd": "/assets/covers/acaf87c8-d8c3-4469-7cbd-08dea6812a18-md.webp",
    "highlights": [
      "مثالي للأطفال من سن 3 إلى 6 سنوات",
      "يُعلّم العمل الجماعي وحل المشكلات",
      "40 صفحة برسوم توضيحية رائعة"
    ],
    "englishHighlights": [
      "Perfect for kids ages 3 to 6 years old",
      "Teaches teamwork and problem-solving",
      "40 Beautifully illustrated pages"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "633ca78e-327a-4b59-7cbc-08dea6812a18",
    "title": "الصبي الذي يستطيع التحدث مع الحيوانات",
    "englishTitle": "The boy who can talk to animals",
    "fullDescription": "تخيّل أن تمتلك قوة خارقة سرية: التحدث مع الحيوانات. برفقة الكلب كيدي، ينطلق هذا البطل الصغير في مغامرة لمساعدة جميع حيوانات الحديقة. عندما بدأ الطعام يختفي بشكل غامض، انتاب الحيوانات القلق وعزموا على معرفة ما يحدث. خلال رحلتهم، يتعلمون درسًا مؤثرًا عن العائلة واللطف والمشاركة. هذه القصة الساحرة مليئة بالمرح والمغامرة وقليل من الغموض.",
    "englishFullDescription": "Imagine having a secret superpower: talking to animals. Accompanied by his dog, Kiddy, this little hero embarks on an adventure to help all the animals in the park. When food mysteriously starts disappearing, the animals become worried and determined to find out what's going on. Along their journey, they learn a touching lesson about family, kindness, and sharing. This enchanting story is full of fun, adventure, and a touch of mystery.",
    "genderTarget": 0,
    "targetAgeFrom": 4,
    "targetAgeTo": 8,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/633ca78e-327a-4b59-7cbc-08dea6812a18.webp",
    "coverImageMd": "/assets/covers/633ca78e-327a-4b59-7cbc-08dea6812a18-md.webp",
    "highlights": [
      "للأطفال من عمر 4 إلى 8 سنوات",
      "يعلّم اللطف والمشاركة"
    ],
    "englishHighlights": [
      "For kids ages: 4-8 years",
      "Teaches kindness and sharing"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "e3325323-596b-460f-7cbb-08dea6812a18",
    "title": "ابتسامة صبي",
    "englishTitle": "boy's smile",
    "fullDescription": "بعض الابتسامات هي أشعة شمس مُقنّعة. في هذه القصة اللطيفة والشخصية، تُنير ابتسامة طفلكِ المشرقة العالم، مُشجّعةً الأزهار على التفتح، والحيوانات على اللعب، وحتى البرك على التألق! حكاية دافئة عن اللطف والفرح، وكيف يُمكن لابتسامة صغيرة أن تُنير كل يوم.",
    "englishFullDescription": "Some smiles are sunshine in disguise. In this sweet and personal story, your child's bright smile lights up the world, encouraging flowers to bloom, animals to play, and even ponds to sparkle! A heartwarming tale of kindness and joy, and how a little smile can brighten every day.",
    "genderTarget": 0,
    "targetAgeFrom": 2,
    "targetAgeTo": 6,
    "pageCount": 29,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/e3325323-596b-460f-7cbb-08dea6812a18.webp",
    "coverImageMd": "/assets/covers/e3325323-596b-460f-7cbb-08dea6812a18-md.webp",
    "highlights": [
      "للأطفال من عمر 2-6 سنوات",
      "يحتفي باللطف والإيجابية"
    ],
    "englishHighlights": [
      "For kids ages: 2–6 years",
      "Celebrates kindness and positivity"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "2ed57900-ee54-475f-7cba-08dea6812a18",
    "title": "شقيق جديد للولد",
    "englishTitle": "New brother for the boy",
    "fullDescription": "أن تصبح أخًا أو أختًا أكبر مغامرة رائعة! في هذه القصة الشخصية، يتساءل طفل صغير عما إذا كان المولود الجديد سيشاركه ألعابه، أو يأكل كعكاته، أو يأخذ مكانه في السرير. ولكن سرعان ما تُظهر الضحكات والأغاني والأحضان أن كونك أخًا أو أختًا أكبر هو أروع وظيفة على الإطلاق.",
    "englishFullDescription": "Becoming a big brother or sister is a wonderful adventure! In this personal story, a little boy wonders if the new baby will share his toys, eat his cakes, or take his place in bed. But laughter, songs, and hugs soon show that being a big brother or sister is the most amazing job ever.",
    "genderTarget": 0,
    "targetAgeFrom": 2,
    "targetAgeTo": 6,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/2ed57900-ee54-475f-7cba-08dea6812a18.webp",
    "coverImageMd": "/assets/covers/2ed57900-ee54-475f-7cba-08dea6812a18-md.webp",
    "highlights": [
      "للأطفال من عمر سنتين إلى ست سنوات",
      "يساعد الأطفال على التكيف مع التغيرات الأسرية الجديدة"
    ],
    "englishHighlights": [
      "For kids ages: 2–6 years",
      "Helps children adjust to new family changes"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "05541500-2635-434d-7cb9-08dea6812a18",
    "title": "بيت الأشباح السعيد للأولاد",
    "englishTitle": "Happy Haunted House for Boys",
    "fullDescription": "ادخلوا عالم هالوين مليء بالضحكات والحلوى والأشباح الودودة! منزلٌ غريبٌ ومُضحكٌ في نهاية الشارع يُخفي فقاعاتٍ تنفجر كالسحر، وقرعاً يغمز، وأشباحاً ترقص وتلعب وتقدم أشهى الوجبات الخفيفة المخيفة. قصة هالوين غير مخيفة تُحتفي بالخيال والضحك ومتعة المغامرة.",
    "englishFullDescription": "Enter a Halloween world filled with laughter, candy, and friendly ghosts! A quirky and funny house at the end of the street hides magically bursting bubbles, winking pumpkins, and dancing, playing ghosts serving up the most delicious spooky snacks. A non-scary Halloween story that celebrates imagination, laughter, and the joy of adventure.",
    "genderTarget": 0,
    "targetAgeFrom": 3,
    "targetAgeTo": 6,
    "pageCount": 29,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/05541500-2635-434d-7cb9-08dea6812a18.webp",
    "coverImageMd": "/assets/covers/05541500-2635-434d-7cb9-08dea6812a18-md.webp",
    "highlights": [
      "للأطفال من عمر 3 إلى 6 سنوات",
      "نظرة مرحة وخفيفة على عيد الهالوين"
    ],
    "englishHighlights": [
      "For kids ages: 3–6 years",
      "A playful, lighthearted take on Halloween"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "40866908-f2e5-413b-7cb8-08dea6812a18",
    "title": "اليوم الأول للولد في الروضة",
    "englishTitle": "The boy's first day at kindergarten",
    "fullDescription": "اليوم الأول في الروضة مليء بمشاعر جياشة ومغامرات أروع. من بناء الصواريخ مع الأصدقاء الجدد إلى رسم قوس قزح وترديد الأغاني، تُجسّد هذه القصة الشخصية روعة بدء الدراسة. احتفالٌ دافئ بالشجاعة والتعلم وفرحة البدايات الجديدة.",
    "englishFullDescription": "The first day of kindergarten is filled with exciting emotions and wonderful adventures. From building rockets with new friends to drawing rainbows and singing songs, this personal story captures the wonder of starting school. A heartwarming celebration of courage, learning, and the joy of new beginnings.",
    "genderTarget": 0,
    "targetAgeFrom": 3,
    "targetAgeTo": 6,
    "pageCount": 20,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/40866908-f2e5-413b-7cb8-08dea6812a18.webp",
    "coverImageMd": "/assets/covers/40866908-f2e5-413b-7cb8-08dea6812a18-md.webp",
    "highlights": [
      "للأطفال من عمر 3 إلى 6 سنوات",
      "يدعم الأطفال في مراحل انتقالهم بين المدارس"
    ],
    "englishHighlights": [
      "For kids ages: 3–6 years",
      "Supports children with school transitions"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "f311eaeb-f0db-4da7-7cb7-08dea6812a18",
    "title": "صبي يستكشف عالم الوظائف",
    "englishTitle": "A boy explores the world of jobs",
    "fullDescription": "ماذا يفعل الناس عندما يكبرون؟ من الأطباء والمزارعين إلى حراس حديقة الحيوان ورجال الإطفاء، هذا الطفل الصغير مصمم على اكتشاف الأدوار المهمة التي يلعبها الناس في هذا العالم الواسع.\r\n\r\nمع كل وظيفة جديدة، يجربون أدوارًا جديدة، ويختبرون مهارات جديدة. وفي خضم ذلك، يكتشف الطفل أن الكبار يقومون بأكثر بكثير مما كانوا يتصورون.",
    "englishFullDescription": "What do people do when they grow up? From doctors and farmers to zookeepers and firefighters, this little boy is determined to discover the important roles people play in this vast world.\r\n\r\nWith each new job, they try new roles and test new skills. And in the process, the boy discovers that adults do so much more than they ever imagined.",
    "genderTarget": 0,
    "targetAgeFrom": 4,
    "targetAgeTo": 8,
    "pageCount": 20,
    "showOnHomePage": true,
    "coverImage": "/assets/covers/f311eaeb-f0db-4da7-7cb7-08dea6812a18.webp",
    "coverImageMd": "/assets/covers/f311eaeb-f0db-4da7-7cb7-08dea6812a18-md.webp",
    "highlights": [
      "للأطفال من عمر 4 إلى 8 سنوات",
      "يشجع على التعلم والفضول"
    ],
    "englishHighlights": [
      "For kids ages: 4-8 years",
      "Encourages learning and curiosity"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "271a9d2d-1171-435e-7cb6-08dea6812a18",
    "title": "روح البطل الصبي",
    "englishTitle": "The spirit of the boy hero",
    "fullDescription": "لا تسير الأحلام دائمًا كما هو مخطط لها، لكن الأبطال الحقيقيين لا يستسلمون أبدًا. في هذه القصة المؤثرة، يتدرب لاعب كرة قدم شاب لنهائي كأس العالم، ليواجه إصابة غير متوقعة قد تنهي كل شيء. بالصبر والشجاعة والعزيمة الراسخة، لا يُنقذ الحلم فحسب، بل يزداد تألقًا من أي وقت مضى.",
    "englishFullDescription": "Dreams don't always go according to plan, but true heroes never give up. In this heartwarming story, a young footballer trains for the World Cup final, only to face an unexpected injury that could end everything. With patience, courage, and unwavering determination, he not only saves his dream but shines brighter than ever.",
    "genderTarget": 0,
    "targetAgeFrom": 5,
    "targetAgeTo": 9,
    "pageCount": 30,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/271a9d2d-1171-435e-7cb6-08dea6812a18.webp",
    "coverImageMd": "/assets/covers/271a9d2d-1171-435e-7cb6-08dea6812a18-md.webp",
    "highlights": [
      "مثالي للأطفال من سن 5 إلى 9 سنوات",
      "يعلّم المرونة والصبر والعمل الجماعي",
      "30 صفحة برسوم توضيحية رائعة"
    ],
    "englishHighlights": [
      "Perfect for kids ages 5 to 9 years old",
      "Teaches resilience, patience, and teamwork",
      "30 Beautifully illustrated pages"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "642a9dfe-7a8c-4e7e-7cb5-08dea6812a18",
    "title": "الصبي والروبوت المنسي",
    "englishTitle": "The Boy and the Forgotten Robot",
    "fullDescription": "يوم عادي في الغابة يتحول إلى اكتشاف استثنائي: روبوت منسي يحمل أسرارًا من الماضي. ينطلق الاثنان معًا في مهمة جريئة مليئة بالأنفاق المتوهجة والأبواب الخفية ومحطة فضائية تنتظر إعادة إحيائها. مغامرة فريدة من نوعها عن الشجاعة والفضول وسحر الصداقة.",
    "englishFullDescription": "An ordinary day in the woods turns into an extraordinary discovery: a forgotten robot carrying secrets from the past. Together, the two embark on a daring mission filled with glowing tunnels, hidden doors, and a space station awaiting revival. A unique adventure about courage, curiosity, and the magic of friendship.",
    "genderTarget": 0,
    "targetAgeFrom": 4,
    "targetAgeTo": 10,
    "pageCount": 28,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/642a9dfe-7a8c-4e7e-7cb5-08dea6812a18.webp",
    "coverImageMd": "/assets/covers/642a9dfe-7a8c-4e7e-7cb5-08dea6812a18-md.webp",
    "highlights": [
      "مثالي للأطفال من سن 4 إلى 7 سنوات",
      "يثير الفضول حول العلوم والفضاء",
      "​30 صفحة برسوم توضيحية رائعة"
    ],
    "englishHighlights": [
      "Perfect for kids ages 4 to 7 years old",
      "Sparks curiosity about science and space",
      "30 Beautifully illustrated pages"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "1ddf2ee3-d222-426b-36f0-08de8d6f399d",
    "title": "الفتاة وأجنحة الجنية الضائعة",
    "englishTitle": "The Girl and the Lost Fairy Wings",
    "fullDescription": "عندما يسود الصمت أرض الجنيات وتختفي الرياح السحرية، تنطلق جنية صغيرة شجاعة في رحلة لإعادتها. برفقة صديقتها بوكي المرحة والودودة، وجرس لا يرن إلا بالإيمان الحقيقي، تواجه الجنيةُ المُظلم الغامض لتحرير روح الرياح وإيقاظ شجرة الجناح النائمة. تحتفي هذه المغامرة الرائعة، المُصممة بأسلوبٍ شخصي، بالشجاعة والصداقة وقوة الإيمان بالسحر، حتى في أحلك الظروف.",
    "englishFullDescription": "When silence falls over the land of the fairies and the magical winds disappear, a brave little fairy embarks on a journey to bring them back. Accompanied by her cheerful and friendly friend, Pooky, and a bell that only rings with true faith, the fairy faces the mysterious darkness to free the spirit of the winds and awaken the sleeping wing tree. This wonderful adventure, designed with personal flair, celebrates courage, friendship, and the power of faith in magic, even in the darkest of times.",
    "genderTarget": 1,
    "targetAgeFrom": 4,
    "targetAgeTo": 10,
    "pageCount": 18,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/1ddf2ee3-d222-426b-36f0-08de8d6f399d.webp",
    "coverImageMd": "/assets/covers/1ddf2ee3-d222-426b-36f0-08de8d6f399d-md.webp",
    "highlights": [
      "للأطفال من عمر 4 إلى 8 سنوات",
      "يعلّم الشجاعة والإيمان والصداقة"
    ],
    "englishHighlights": [
      "For kids ages: 4–8 years",
      "Teaches courage, belief & friendship"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 1.0,
        "discountedPriceUsd": 0
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "62e87ba3-4674-41fc-ba9a-08de647cc83c",
    "title": "يا أميرة! لقد كنا ننتظرك",
    "englishTitle": "Oh Princess! We have been waiting for you",
    "fullDescription": "تستمر المغامرة في الجزء الثاني من \"الأميرة والزهرة المتوهجة\"! بعد أن استدعتها الغابة المسحورة بنفسها، يجب على الأميرة أن تثبت طيبة قلبها وشجاعتها لتصبح الحامية الحقيقية للغابة. حكاية رائعة تُجسّد الشجاعة واللطف والإيمان بقدراتك السحرية.",
    "englishFullDescription": "The adventure continues in the second part of \"The Princess and the Glowing Flower\"! Summoned by the enchanted forest itself, the princess must prove her kindness and courage to become its true protector. A wonderful tale that embodies bravery, kindness, and faith in your magical abilities.",
    "genderTarget": 1,
    "targetAgeFrom": 4,
    "targetAgeTo": 10,
    "pageCount": 20,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/62e87ba3-4674-41fc-ba9a-08de647cc83c.webp",
    "coverImageMd": "/assets/covers/62e87ba3-4674-41fc-ba9a-08de647cc83c-md.webp",
    "highlights": [
      "للأطفال من عمر 4 إلى 10 سنوات",
      "يشجع على الشجاعة والثقة بالنفس",
      "تتضمن صفحة تفاعلية"
    ],
    "englishHighlights": [
      "For kids ages: 4–10 years",
      "Encourages bravery and self-confidence",
      "Features an interactive page"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  },
  {
    "id": "cd821069-ad2b-40ab-123c-08de63d6ed0c",
    "title": "الصبي وملوك القمر",
    "englishTitle": "The Boy and the Moon Kings",
    "fullDescription": "انضموا إلى طفلكم في رحلة ساحرة إلى القمر! بعد اكتشاف قصة قديمة عن إلهة القمر سيليني، يبني طفلكم بشجاعة صاروخًا ويواجه تحديات مثيرة ليكشف عن أعظم سحر على الإطلاق. خلال رحلته، يحل الألغاز، ويقابل مخلوقات القمر، ويكتشف أنه بالشجاعة والأحلام، كل شيء ممكن.",
    "englishFullDescription": "Join your child on a magical journey to the moon! After discovering an ancient tale about the moon goddess Selene, your child bravely builds a rocket and faces exciting challenges to unlock the greatest magic of all. Along the way, they solve mysteries, meet lunar creatures, and discover that with courage and dreams, anything is possible.",
    "genderTarget": 0,
    "targetAgeFrom": 5,
    "targetAgeTo": 10,
    "pageCount": 20,
    "showOnHomePage": false,
    "coverImage": "/assets/covers/cd821069-ad2b-40ab-123c-08de63d6ed0c.webp",
    "coverImageMd": "/assets/covers/cd821069-ad2b-40ab-123c-08de63d6ed0c-md.webp",
    "highlights": [
      "للأطفال من عمر 5 إلى 10 سنوات",
      "32 صفحة برسوم توضيحية رائعة"
    ],
    "englishHighlights": [
      "For kids ages: 5-10 years",
      "32 Beautifully illustrated pages"
    ],
    "packagePricing": [
      {
        "packageType": 1,
        "isEnabled": true,
        "priceEgp": 999.0,
        "discountedPriceEgp": 799,
        "priceUsd": 10.0,
        "discountedPriceUsd": 8
      },
      {
        "packageType": 2,
        "isEnabled": true,
        "priceEgp": 699.0,
        "discountedPriceEgp": 499.0,
        "priceUsd": 10.0,
        "discountedPriceUsd": 10.0
      },
      {
        "packageType": 3,
        "isEnabled": true,
        "priceEgp": 1699.0,
        "discountedPriceEgp": 1099.0,
        "priceUsd": 30.0,
        "discountedPriceUsd": 30.0
      }
    ]
  }
];
