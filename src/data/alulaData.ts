import { HeritageSite, VisitorTip } from "../types";

export const HERITAGE_SITES: HeritageSite[] = [
  {
    id: "hegra",
    nameAr: "الحِجر (مدائن صالح)",
    nameEn: "Hegra (Madain Salih)",
    titleTagAr: "أول موقع يونسكو في السعودية",
    titleTagEn: "1st UNESCO Site in Saudi Arabia",
    descriptionAr: "المدينة الجنوبية الرئيسية للمملكة النبطية وتضم أكثر من 110 مدافن أثرية منحوتة في الواجهات الصخرية الرملية الفريدة.",
    descriptionEn: "The principal southern city of the Nabataean Kingdom, featuring over 110 monumental tombs carved into sandstone outcrops.",
    locationAr: "شمال محافظة العُلا (22 كم)",
    locationEn: "North of AlUla Governorate (22 km)",
    unescoStatus: true,
    imageBg: "from-amber-700 to-amber-900",
    image: "https://images.pexels.com/photos/11215342/pexels-photo-11215342.jpeg",
    highlightsAr: [
      "قصر الفريد (مدفن لحيان بن كوزا)",
      "منطقة الديوان وجبل إثلب",
      "قصر الصانع ومدافن الخريمات",
      "القطار التاريخي ومحطة سكة حديد الحجاز"
    ],
    highlightsEn: [
      "Qasr al-Farid (Tomb of Lihyan son of Kuza)",
      "Al-Diwan and Jabal Ithlib",
      "Qasr al-Sani & Al-Khuraymat tombs",
      "Historic Hejaz Railway Station"
    ],
    quickPromptAr: "ما هو موقع الحِجر (مدائن صالح) وما أهم الآثار النبطية الموجودة فيه؟",
    quickPromptEn: "What is Hegra (Madain Salih) and what are its key Nabataean monuments?"
  },
  {
    id: "dadan",
    nameAr: "دادان (مملكة دادان ولحيان)",
    nameEn: "Dadan (Dadan & Lihyan)",
    titleTagAr: "عاصمة الممالك العربية القديمة",
    titleTagEn: "Ancient Arabian Kingdoms Capital",
    descriptionAr: "مقر عاصمة مملكتي دادان ولحيان التاريخيتين (القرن التاسع إلى الأول قبل الميلاد)، وتشتهر بـ 'مدافن الأسود' المرتفعة على الجرف الصخري.",
    descriptionEn: "The ancient capital of Dadanite and Lihyanite kingdoms (9th-1st century BCE), famed for the Lion Tombs carved into cliff faces.",
    locationAr: "واحة العُلا الوسطى",
    locationEn: "Central AlUla Oasis",
    unescoStatus: false,
    imageBg: "from-amber-800 to-yellow-900",
    image: "https://static.arrajol.com/users/user181506/%D9%85%D9%82%D8%A7%D8%A8%D8%B1%20%D8%A7%D9%84%D8%A3%D8%B3%D9%88%D8%AF.jpg",
    highlightsAr: [
      "مدافن الأسود المنحوتة في الصخر",
      "حفريات العاصمة الدادانية والقبور الصندوقية",
      "حوض المعبد التاريخي الضخم"
    ],
    highlightsEn: [
      "Rock-cut Lion Tombs",
      "Dadanite capital excavations & box graves",
      "Monumental temple basin"
    ],
    quickPromptAr: "حدثني عن موقع دادان التاريخي ومدافن الأسود وعاصمة مملكة لحيان.",
    quickPromptEn: "Tell me about Dadan historic site, Lion Tombs, and the Lihyanite Kingdom."
  },
  {
    id: "jabal-ikmah",
    nameAr: "جبل عكمة",
    nameEn: "Jabal Ikmah",
    titleTagAr: "المكتبة المفتوحة للنقوش الصخرية",
    titleTagEn: "Open-Air Inscription Library",
    descriptionAr: "وادي صخري خلاب يحتوي على أكبر تجمع للنقوش واللوحات الصخرية القديمة بلغات دادانية ولحيانية وثمودية ومعينية تؤرخ لطقوس وقوانين الحياة القديمة.",
    descriptionEn: "A dramatic canyon holding Saudi Arabia's largest concentration of ancient inscriptions in Dadanitic, Lihyanitic, Thamudic & Minaean.",
    locationAr: "قريب من دادان - العُلا",
    locationEn: "Near Dadan - AlUla",
    unescoStatus: true,
    imageBg: "from-amber-900 to-stone-900",
    image: "https://www.crooked-compass.com/wp-content/uploads/2021/04/Ikmah-7-2048x1365.jpg",
    highlightsAr: [
      "مئات النقوش الدادانية واللحيانية المفصلة",
      "توثيق النذور والقرابين والتجارة والطقوس",
      "ملاحظات رحالة الجغرافيين القدامى"
    ],
    highlightsEn: [
      "Hundreds of detailed Dadanitic inscriptions",
      "Documentation of offerings, trade & rituals",
      "Ancient travelers' records"
    ],
    quickPromptAr: "ما الذي يميز جبل عكمة ولماذا يُطلق عليه اسم المكتبة المفتوحة؟",
    quickPromptEn: "What makes Jabal Ikmah unique and why is it called the open-air library?"
  },
  {
    id: "old-town",
    nameAr: "البلدة القديمة بالعُلا",
    nameEn: "AlUla Old Town",
    titleTagAr: "التراث المعماري الطيني الحي",
    titleTagEn: "Living Mudbrick Heritage",
    descriptionAr: "متاهة زاهية تضم أكثر من 900 منزل طيني ومئات المتاجر التراثية وقلعة موسى بن نصير التاريخية المطلة على الواحة.",
    descriptionEn: "A historic labyrinth of over 900 mudbrick houses, vibrant traditional market streets, and the Musa bin Nusayr Fort.",
    locationAr: "قلب الواحة التاريخية",
    locationEn: "Heart of the Historic Oasis",
    unescoStatus: false,
    imageBg: "from-orange-800 to-amber-950",
    image: "https://images.pexels.com/photos/15612133/pexels-photo-15612133.jpeg",
    highlightsAr: [
      "قلعة موسى بن نصير الأثرية",
      "سوق البلدة القديمة الحرفي والمطاعم",
      "منازل الطين والسراديب المظللة",
      "طريق البخور القديم"
    ],
    highlightsEn: [
      "Musa bin Nusayr Castle",
      "Old Town Souk & traditional crafts",
      "Shaded mudbrick passageways",
      "Ancient Incense Road trail"
    ],
    quickPromptAr: "ما هي القصة التاريخية للبلدة القديمة بالعُلا وما أفضل الأنشطة فيها؟",
    quickPromptEn: "What is the story of AlUla Old Town and what are the top activities there?"
  },
  {
    id: "alula-oasis",
    nameAr: "واحة العُلا الثقافية",
    nameEn: "AlUla Cultural Oasis",
    titleTagAr: "قلب الخضرة والزراعة التراثية",
    titleTagEn: "Lush Historic Cultural Oasis",
    descriptionAr: "واحة غنّاء تاريخية تضم أكثر من 200,000 نخلة ومزارع حمضيات ومسارات مشي ظليلة تدعو للاسترخاء والتعرف على نظام الري القديم.",
    descriptionEn: "A lush ancient oasis featuring over 200,000 date palms, citrus groves, and shaded walking trails connecting heritage sites.",
    locationAr: "قلب وادي العُلا",
    locationEn: "Heart of AlUla Valley",
    unescoStatus: false,
    imageBg: "from-emerald-800 to-amber-950",
    image: "https://blog.umrahme.com/wp-content/uploads/2023/12/AlUla-Oasis-1.jpg",
    highlightsAr: [
      "أكثر من 200,000 نخلة ومزارع حمضيات عُلاية",
      "عين تدعل ومسارات المشي المظللة بالنخيل",
      "نظام الفلج والري التراثي القديم"
    ],
    highlightsEn: [
      "Over 200,000 date palms & citrus orchards",
      "Historic Ain Tad'al spring & shaded walking paths",
      "Traditional irrigation canal network"
    ],
    quickPromptAr: "حدثني عن واحة العُلا وأبرز مميزاتها ومزارع النخل ومسارات المشي فيها.",
    quickPromptEn: "Tell me about AlUla Cultural Oasis, its date palm groves, and walking trails."
  },
  {
    id: "maraya",
    nameAr: "قاعة مسرح مرايا",
    nameEn: "Maraya Concert Hall",
    titleTagAr: "أكبر مبنى مغطى بالمرايا في العالم",
    titleTagEn: "World's Largest Mirror Building",
    descriptionAr: "تحفة معمارية عصرية مغطاة بـ 9,740 متراً مربعاً من المرايا المقاومة التي تعكس جمال جبال وادي عشار وتستضيف الحفلات الفنية العالمية.",
    descriptionEn: "An architectural masterpiece covered in 9,740 sqm of mirrors reflecting Ashar Valley's sandstone cliffs, hosting global cultural events.",
    locationAr: "وادي عشار - العُلا",
    locationEn: "Ashar Valley - AlUla",
    unescoStatus: false,
    imageBg: "from-stone-700 to-amber-900",
    image: "https://property.constructionweekonline.com/cloud/2024/08/12/Maraya-AlUla.jpeg",
    highlightsAr: [
      "مسجلة في موسوعة جينيس للأرقام القياسية",
      "مسرح يتسع لـ 500 مقعد وعروض عالمية",
      "مطعم مارفيشيو العالمي على السطح"
    ],
    highlightsEn: [
      "Guinness World Records holder",
      "500-seat state-of-the-art concert theater",
      "Marchesi rooftop fine dining restaurant"
    ],
    quickPromptAr: "ما هو مسرح مرايا وفي أي منطقة يقع وما أساليب زيارته والحجز فيه؟",
    quickPromptEn: "What is Maraya Hall, where is it located, and how can I visit or attend events there?"
  }
];

export const VISITOR_TIPS: VisitorTip[] = [
  {
    icon: "Ticket",
    titleAr: "الحجز المسبق والتذاكر",
    titleEn: "Advance Ticket Booking",
    descAr: "جميع الجولات السياحية للمواقع التاريخية (الحِجر، دادان، جبل عكمة) تتطلب حجزاً مسبقاً عبر الموقع الرسمي experiencealula.com أو تطبيق العُلا.",
    descEn: "All historical site tours (Hegra, Dadan, Jabal Ikmah) require advance booking via official website experiencealula.com or AlUla app."
  },
  {
    icon: "ShieldAlert",
    titleAr: "حماية الآثار والتراث",
    titleEn: "Heritage Protection",
    descAr: "يمنع منعاً باتاً لمس الواجهات الصخرية أو النقوش، تسلق الجبال الأثرية، أو الكتابة عليها حفاظاً على التراث العالمي والإنساني.",
    descEn: "Strictly forbidden to touch carved rock facades or inscriptions, climb archaeological ruins, or deface any heritage stone."
  },
  {
    icon: "Camera",
    titleAr: "إرشادات التصوير والدرون",
    titleEn: "Photography & Drones",
    descAr: "التصوير الشخصي مسموح به، ولكن يمنع استخدام الطائرات المسيرة (الدرون) إلا بتصريح رسمي مسبق من الهيئة الملكية لمحافظة العُلا.",
    descEn: "Personal photography is welcomed; drone operation is strictly prohibited without prior official permit from RCU."
  },
  {
    icon: "Sun",
    titleAr: "الطقس والملابس المناسبة",
    titleEn: "Climate & Attire",
    descAr: "ينصح بارتداء ملابس مريحة وأحذية مشي مناسبة للرمال والصخور، مع إحضار سترات دافئة للأمسيات الصحراوية في فصل الشتاء.",
    descEn: "Wear comfortable walking shoes suitable for sand & gravel. Bring warm clothing for cold winter desert nights."
  }
];

export const SAMPLE_QUESTIONS_AR = [
  {
    title: "مواعيد الصلاة اليوم",
    subtitle: "أوقات الصلوات الخمس ومواقيت الأذان بمحافظة العُلا",
    query: "ما هي مواعيد الصلاة اليوم في محافظة العُلا؟"
  },
  {
    title: "ما هو الحِجر؟",
    subtitle: "تاريخ أول موقع يونسكو في السعودية وأبرز المدافن النبطية",
    query: "ما هو موقع الحِجر (مدائن صالح) وما سبب تسجيله في اليونسكو وأهم معالمه النبطية؟"
  },
  {
    title: "كيف أحجز جولة؟",
    subtitle: "طريقة حجز التذاكر عبر البوابة الرسمية",
    query: "كيف أحجز جولة لزيارة المواقع التاريخية في العُلا وما هي المواعيد والمنصات الرسمية؟"
  },
  {
    title: "متى أفضل وقت للزيارة؟",
    subtitle: "المواسم المعتدلة والأوقات الهادئة لزيارة المعالم",
    query: "متى أفضل وقت لزيارة محافظة العُلا طوال العام وما هي الأوقات المناسبة للزيارة؟"
  },
  {
    title: "ما المطاعم والمقاهي الموصى بها؟",
    subtitle: "تجارب الطهي في سموير، تاما، وسهيل بالبلدة القديمة",
    query: "ما هي أفضل المطاعم والمقاهي الموصى بها في العُلا وموقع كل منها؟"
  },
  {
    title: "هل يلزم حجز الفنادق مسبقاً؟",
    subtitle: "خيارات الإقامة والمنتجعات والتوصيات",
    query: "هل يلزم حجز الفنادق والمنتجعات مسبقاً في العُلا وما أبرز أماكن الإقامة المتوفرة؟"
  }
];

export const SAMPLE_QUESTIONS_EN = [
  {
    title: "Today's Prayer Times",
    subtitle: "Five daily prayer timings for AlUla Governorate",
    query: "What are today's prayer times in AlUla Governorate?"
  },
  {
    title: "What is Hegra?",
    subtitle: "History of Saudi Arabia's 1st UNESCO World Heritage site",
    query: "What is Hegra (Madain Salih), why is it UNESCO listed, and what are its main Nabataean tombs?"
  },
  {
    title: "How do I book a tour?",
    subtitle: "Official ticketing and tour reservation channels",
    query: "How do I book tour tickets to heritage sites in AlUla and what are the official platforms?"
  },
  {
    title: "When is the best time to visit?",
    subtitle: "Mild weather seasons and best visiting hours",
    query: "When is the best time of year to visit AlUla and what are the recommended visiting hours?"
  },
  {
    title: "What is visitor etiquette?",
    subtitle: "Rules & preservation practices for archaeological sites",
    query: "What are the visitor etiquette guidelines and rules for protecting heritage sites in AlUla?"
  },
  {
    title: "Top Recommended Dining & Cafes",
    subtitle: "Marchesi at Maraya, Tama at Habitas, Suheil & local spots",
    query: "What are the top recommended restaurants and cafes in AlUla and where are they located?"
  },
  {
    title: "Should I book hotels in advance?",
    subtitle: "Accommodation options, luxury resorts & tips",
    query: "Should I book hotels and resorts in advance in AlUla and what are the top stays available?"
  }
];
