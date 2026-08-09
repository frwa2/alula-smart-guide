import React, { useState } from "react";
import { Compass, Sparkles, ExternalLink, Utensils, ShoppingBag, Landmark, Calendar, MapPin, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Language } from "../types";

interface DiscoverAlulaProps {
  language: Language;
}

export interface DiscoverCategory {
  id: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  bgImage: string;
  icon: React.ReactNode;
  items: DiscoverItem[];
}

export interface DiscoverItem {
  id: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  image: string;
  bookingUrl: string;
  tagAr: string;
  tagEn: string;
}

export const DISCOVER_CATEGORIES: DiscoverCategory[] = [
  {
    id: "history-culture",
    titleAr: "التاريخ والثقافة",
    titleEn: "History & Culture",
    subtitleAr: "استكشف الحضارات العربية القديمة، ومدافن النبطيين في الحِجر، ونقوش جبل عكمة والدادانيين.",
    subtitleEn: "Discover ancient kingdoms, Nabataean tombs at Hegra, and Jabal Ikmah inscriptions.",
    bgImage: "https://www.crooked-compass.com/wp-content/uploads/2021/04/Ikmah-7-2048x1365.jpg",
    icon: <Landmark className="w-5 h-5 text-amber-400" />,
    items: [
      {
        id: "hegra-tour",
        titleAr: "جولة الحِجر التراثية الرسمية",
        titleEn: "Official Hegra Heritage Tour",
        descAr: "جولة حافلات فاخرة برفقة الراوي التراثي لزيارة قصر الفريد، الديوان، وجبل إثلب ومحطة سكة حديد الحجاز.",
        descEn: "Guided bus tour with official Rawi to Qasr al-Farid, Al-Diwan, Jabal Ithlib and Hejaz Railway station.",
        image: "https://images.pexels.com/photos/11215342/pexels-photo-11215342.jpeg",
        bookingUrl: "https://www.experiencealula.com/ar/activity/hegra-tour",
        tagAr: "يونسكو للتراث العالمي",
        tagEn: "UNESCO World Heritage",
      },
      {
        id: "dadan-ikmah-tour",
        titleAr: "جولة دادان وجبل عكمة",
        titleEn: "Dadan & Jabal Ikmah Tour",
        descAr: "رحلة استكشافية لعاصمة مملكتي دادان ولحيان التاريخية مع زيارة المكتبة الصخرية المفتوحة للنقوش.",
        descEn: "Exploratory tour of ancient Dadanite capital & Lion Tombs plus Jabal Ikmah open-air inscription library.",
        image: "https://www.crooked-compass.com/wp-content/uploads/2021/04/Ikmah-7-2048x1365.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/activity/dadan-jabal-ikmah-tour",
        tagAr: "مكتبة صخرية قديمة",
        tagEn: "Ancient Rock Inscriptions",
      },
      {
        id: "old-town-guided-tour",
        titleAr: "جولة البلدة القديمة مع الراوي",
        titleEn: "Old Town Tour with Local Rawi",
        descAr: "تجول عبر المباني الطينية الأثرية والسراديب المظللة حتى الوصول لقلعة موسى بن نصير والتاريخ اللحياني.",
        descEn: "Walk through historic mudbrick alleyways, shaded corridors to Musa bin Nusayr Citadel.",
        image: "https://images.pexels.com/photos/15612133/pexels-photo-15612133.jpeg",
        bookingUrl: "https://www.experiencealula.com/ar/activity/old-town-tour",
        tagAr: "قرية سياحية عالمية",
        tagEn: "UN Tourism Village",
      },
    ],
  },
  {
    id: "restaurants-cafes",
    titleAr: "المطاعم والمقاهي",
    titleEn: "Restaurants & Cafes",
    subtitleAr: "ارتقِ بذوقك مع أفخم تجارب الطهي من المطبخ السعودي الأصيل إلى المطاعم العالمية الفاخرة بين الصخور.",
    subtitleEn: "Savor fine dining from authentic Saudi cuisine to international concepts amidst sandstone cliffs.",
    bgImage: "https://www.experiencealula.com/content/dam/rcudxp/global/food-and-drink/somewhere-done/hero/somewhere-restaurant-hero-01.jpg",
    icon: <Utensils className="w-5 h-5 text-amber-400" />,
    items: [
      {
        id: "somewhere-alula",
        titleAr: "مطعم سموير (Somewhere)",
        titleEn: "Somewhere Restaurant",
        descAr: "تجربة طهي استثنائية وأطباق معاصرة مستوحاة من المطبخ الشرقي في أجواء واحة العُلا الساحرة بين النخيل.",
        descEn: "Delightful Mediterranean & Middle Eastern fusion dining set amid the lush AlUla Oasis.",
        image: "https://www.experiencealula.com/content/dam/rcudxp/global/food-and-drink/somewhere-done/hero/somewhere-restaurant-hero-01.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/eat-drink/somewhere",
        tagAr: "واحة العُلا",
        tagEn: "AlUla Oasis Dining",
      },
      {
        id: "tama-habitas",
        titleAr: "مطعم تاما في هابيتاس (Tama at Habitas)",
        titleEn: "Tama Restaurant at Habitas",
        descAr: "أطباق شرقية ومحلية مستدامة ومكونات عضوية طازجة في قلب منتجع هابيتاس الصحراوي.",
        descEn: "Sustainable Middle Eastern dining with fresh organic ingredients in Ashar Valley.",
        image: "https://static.arrajol.com/users/user181506/Tama%20Restaurant%20.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/eat-drink/tama-at-habitas",
        tagAr: "منتجع هابيتاس",
        tagEn: "Habitas Valley",
      },
      {
        id: "entrecote-alula",
        titleAr: "مطعم إنتروكوت (Le Relais de l'Entrecôte)",
        titleEn: "Le Relais de l'Entrecôte",
        descAr: "تجربة ستيك هاوس فرنسية عالمية فاخرة تُقدم أشهر شرائح اللحم مع الصلصة السرية الخاصة.",
        descEn: "Famous French steakhouse serving signature tenderloin cuts with iconic secret sauce.",
        image: "https://ar.timeoutriyadh.com/cloud/artimeoutriyadh/2022/12/14/entrecote-1.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/eat-drink/entrecote",
        tagAr: "ستيك هاوس فرنسي",
        tagEn: "French Steakhouse",
      },
      {
        id: "villa-fayrouz-alula",
        titleAr: "مطعم ڤيلا فيروز (Villa Fayrouz)",
        titleEn: "Villa Fayrouz Restaurant",
        descAr: "أرقى المأكولات والمقبلات اللبنانية الشامية بأجواء ساحرة وتصميم فاخر في العُلا.",
        descEn: "Authentic luxury Lebanese cuisine and mezze in an exquisite setting.",
        image: "https://evolveinteriors.com/wp-content/uploads/2022/12/Al-Qasr-4.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/eat-drink/villa-fayrouz",
        tagAr: "مطبخ لبناني فاخر",
        tagEn: "Luxury Lebanese",
      },
      {
        id: "elephant-rock-lounge",
        titleAr: "مقهى وجلسات جبل الفيل",
        titleEn: "Elephant Rock Desert Lounge",
        descAr: "جلسات صحراوية غائرة ومشروبات دافئة ومأكولات خفيفة أمام تكوين جبل الفيل المذهل عند الغروب.",
        descEn: "Sunken sand lounges, hot beverages, and snacks right under Elephant Rock at sunset.",
        image: "https://sa-fe.org/wp-content/uploads/2025/10/elephant-rock-alula.jpeg",
        bookingUrl: "https://www.experiencealula.com/ar/eat-drink/elephant-rock-cafe",
        tagAr: "جلسات غروب صحراوية",
        tagEn: "Sunset Desert Lounge",
      },
    ],
  },
  {
    id: "shopping-heritage",
    titleAr: "التسوق والتراث",
    titleEn: "Shopping & Souks",
    subtitleAr: "اقتنِ أجمل المشغولات الحرفية التقليدية، الفخار، البخور، والمنتجات المحلية في سوق البلدة القديمة.",
    subtitleEn: "Shop hand-crafted ceramics, incense, textiles, and local souvenirs at historic souks.",
    bgImage: "https://static.hiamag.com/inline-images/old_market_hero.jpg",
    icon: <ShoppingBag className="w-5 h-5 text-amber-400" />,
    items: [
      {
        id: "old-town-souk",
        titleAr: "سوق البلدة القديمة الحرفي",
        titleEn: "AlUla Old Town Souk",
        descAr: "متاجر تراثية تعرض الفخار النبطي، المنسوجات اليدوية، والفضيات القديمة على امتداد الشارع التاريخي.",
        descEn: "Traditional shops selling Nabataean pottery, woven fabrics, silver crafts & dates.",
        image: "https://static.hiamag.com/inline-images/old_market_hero.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/shopping/old-town-souk",
        tagAr: "حرف يدوية وتراثية",
        tagEn: "Traditional Handicrafts",
      },
      {
        id: "organic-oasis-farm",
        titleAr: "مزرعة واحة النخيل",
        titleEn: "AlUla Palm Oasis Farm",
        descAr: "تجربة جولة زراعية ساحرة بين أشجار النخيل والحمضيات وتذوق أحدث جني لتمور العُلا العضوية الفاخرة.",
        descEn: "Tour lush date palm & citrus groves and taste freshly harvested organic AlUla dates.",
        image: "https://blog.bayut.sa/uploads/2025/11/%D8%B4%D8%AC%D8%B1-%D8%A7%D9%84%D9%86%D8%AE%D9%8A%D9%84-%D9%81%D9%8A-%D8%A7%D9%84%D8%B9%D9%84%D8%A7_AR11232025.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/about",
        tagAr: "مزرعة نخل عضوية",
        tagEn: "Organic Palm Farm",
      },
      {
        id: "farmers-market",
        titleAr: "سوق المزارعين",
        titleEn: "AlUla Farmers Market",
        descAr: "سوق محلي حيوي يُعرض فيه المزارعون المحليون أفضل محاصيل العُلا الموسمية، الفواكه الطازجة، الزيوت، والعسل البري.",
        descEn: "Vibrant local market offering fresh seasonal harvests, organic produce, citrus oils & wild honey.",
        image: "https://portalcdn.spa.gov.sa/backend/original/202504/fIqU9r2A4qp9y4JMOGeJ3G7mhhZQmHbbqT8H0ulB.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/about",
        tagAr: "محاصيل العُلا الطازجة",
        tagEn: "Fresh Local Produce",
      },
    ],
  },
  {
    id: "tours-adventures",
    titleAr: "الجولات والمغامرات",
    titleEn: "Tours & Adventures",
    subtitleAr: "انطلق في مغامرات استثنائية: مراقبة النجوم في الغراميل، منطاد العُلا، وتجربة الانزلاق الحر.",
    subtitleEn: "Embrace desert adventures: Gharameel stargazing, hot air balloons, and zipline flights.",
    bgImage: "https://www.experiencealula.com/content/dam/rcudxp/global/experiences/alula-hot-air-balloons/hero/hot-air-balloon-hero-02.jpg",
    icon: <Compass className="w-5 h-5 text-amber-400" />,
    items: [
      {
        id: "gharameel-stargazing",
        titleAr: "تجربة مراقبة النجوم في الغراميل",
        titleEn: "Gharameel Stargazing Experience",
        descAr: "عشاء بدوي تقليدي وتأمل النجوم والمجرات عبر تلسكوبات متطورة تحت سماء صحراء الغراميل الصافية.",
        descEn: "Traditional Bedouin dinner & astronomical stargazing under pitch-black desert skies.",
        image: "https://cdn1.matadornetwork.com/blogs/1/2023/09/stargazing-alula-3-1.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/activity/stargazing-gharameel",
        tagAr: "تأمل النجوم بالصحراء",
        tagEn: "Desert Astronomy",
      },
      {
        id: "hot-air-balloon",
        titleAr: "جولة منطاد العُلا الصحراوي",
        titleEn: "AlUla Hot Air Balloon Ride",
        descAr: "تحليق هادئ مع شروق الشمس فوق التشكيلات الصخرية والواحة ومواقع اليونسكو من ارتفاع شاهق.",
        descEn: "Peaceful sunrise balloon flight over UNESCO sites, sandstone canyons & date palms.",
        image: "https://www.experiencealula.com/content/dam/rcudxp/global/experiences/alula-hot-air-balloons/hero/hot-air-balloon-hero-02.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/activity/hot-air-balloon",
        tagAr: "تحليق عند الشروق",
        tagEn: "Sunrise Aerial Ride",
      },
      {
        id: "alula-zipline",
        titleAr: "تجربة الانزلاق الحر بالعُلا (Zipline)",
        titleEn: "AlUla Adventure Zipline",
        descAr: "طيران مغامر وممتع وسريع لمسافة أكثر من 1.5 كم بسرعة تصل إلى 120 كم/س فوق جبال ووادي العُلا الصخري.",
        descEn: "High-speed dual zipline flying over 1.5 km across breathtaking canyon cliffs at up to 120 km/h.",
        image: "https://www.constructionweekonline.com/cloud/2024/06/21/AlUla-Zipline.png",
        bookingUrl: "https://www.experiencealula.com/ar/activity/alula-zipline",
        tagAr: "مغامرة الانزلاق الحر",
        tagEn: "High Speed Zipline",
      },
    ],
  },
  {
    id: "events-seasons",
    titleAr: "الفعاليات والمواسم",
    titleEn: "Events & Seasons",
    subtitleAr: "عش لحظات استثنائية في مواسم العُلا، مهرجان طنطورة، الحفلات الموسيقية في مسرح مرايا والمعارض الفنية.",
    subtitleEn: "Experience AlUla Moments, Winter at Tantora, Maraya concerts & art exhibitions.",
    bgImage: "https://property.constructionweekonline.com/cloud/2024/08/12/Maraya-AlUla.jpeg",
    icon: <Calendar className="w-5 h-5 text-amber-400" />,
    items: [
      {
        id: "winter-tantora",
        titleAr: "مهرجان شتاء طنطورة",
        titleEn: "Winter at Tantora Festival",
        descAr: "المهرجان التراثي والثقافي الأبرز المليء بالعروض الموسيقية، تجارب الموضة، والأسواق الاحتفالية.",
        descEn: "Flagship cultural festival featuring music, fine dining, fashion & traditional celebrations.",
        image: "https://www.balichwonderstudio.com/wp-content/uploads/2022/05/balich-wonder-studio-alula-dolce-gabbana-fashion-cavalry-show-purple-dress-top-view.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/alula-moments/winter-at-tantora",
        tagAr: "مهرجان الشتاء الشامل",
        tagEn: "Flagship Winter Festival",
      },
      {
        id: "maraya-concerts",
        titleAr: "حفلات مسرح مرايا الموسيقية",
        titleEn: "Maraya Live Concert Series",
        descAr: "عروض غنائية وموسيقية عالمية لنخبة من النجوم العرب والعالميين في أحدث مسرح مرآتي في العالم.",
        descEn: "World-class musical performances inside the Guinness Record mirrored auditorium.",
        image: "https://property.constructionweekonline.com/cloud/2024/08/12/Maraya-AlUla.jpeg",
        bookingUrl: "https://www.experiencealula.com/ar/alula-moments/maraya-concerts",
        tagAr: "نجوم وعروض عالمية",
        tagEn: "Global Artists Live",
      },
      {
        id: "alula-wellness-arts",
        titleAr: "مهرجان العُلا للاسترخاء والفنون",
        titleEn: "AlUla Wellness & Arts Season",
        descAr: "أنشطة اليوجا والاسترخاء بين الصخور، ومعارض الفنون المعاصرة في صحراء الوادي النبطي.",
        descEn: "Yoga retreats, meditation sanctuaries & contemporary art installations in Ashar Valley.",
        image: "https://scenenow.com/Content/editor_api/images/12-70cfcc88-0e01-4b3f-9455-1b0464ac5f77.jpg",
        bookingUrl: "https://www.experiencealula.com/ar/alula-moments/alula-wellness-festival",
        tagAr: "يوجا وفنون صحراوية",
        tagEn: "Yoga & Desert Arts",
      },
    ],
  },
];

export const DiscoverAlula: React.FC<DiscoverAlulaProps> = ({ language }) => {
  const isAr = language === "ar";
  const [selectedCategory, setSelectedCategory] = useState<DiscoverCategory | null>(null);

  return (
    <div id="discover-section" className="w-full my-8 bg-[#FAF7F2] p-5 sm:p-8 rounded-3xl border border-[#E8DFD1] text-[#4A3F35] shadow-xs">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-6 border-b border-[#E8DFD1] gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#C49A6C] rounded-2xl text-white shadow-xs">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#5D4037]">
              {isAr ? "اكتشف العُلا" : "Discover AlUla"}
            </h2>
            <p className="text-xs sm:text-sm text-[#7D6B5D]">
              {isAr
                ? "تصفح تصنيفات العُلا الشاملة واطلع على العروض والتجارب المعتمدة"
                : "Browse comprehensive AlUla categories and verified experiences"}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#F3EDE4] text-[#C49A6C] border border-[#E8DFD1] self-start sm:self-auto">
          <Sparkles className="w-3.5 h-3.5 text-[#C49A6C]" />
          {isAr ? "دليل Experience AlUla الرسمي" : "Official Experience AlUla"}
        </span>
      </div>

      {/* 5 Horizontal/Grid Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {DISCOVER_CATEGORIES.map((cat) => {
          const title = isAr ? cat.titleAr : cat.titleEn;
          const subtitle = isAr ? cat.subtitleAr : cat.subtitleEn;

          return (
            <div
              key={cat.id}
              onClick={() => setSelectedCategory(cat)}
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden cursor-pointer border border-[#E8DFD1] hover:border-[#C49A6C] transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-end p-5"
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${cat.bgImage}')` }}
              />

              {/* Dark Gradient Overlay for Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-900/50 to-transparent transition-opacity group-hover:opacity-95" />

              {/* Card Content */}
              <div className="relative z-10 text-white space-y-2">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg bg-white/20 backdrop-blur-md border border-white/30 text-amber-200 text-xs font-semibold">
                  {cat.icon}
                  <span>{title}</span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-amber-200 transition-colors">
                  {title}
                </h3>

                <p className="text-xs text-stone-200/90 line-clamp-2 leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity">
                  {subtitle}
                </p>

                <div className="pt-2 flex items-center gap-1 text-xs font-bold text-amber-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform">
                  <span>{isAr ? "عرض التجارب والأنشطة" : "Explore Experiences"}</span>
                  {isAr ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Modal for Selected Category Items */}
      {selectedCategory && (
        <div className="fixed inset-0 z-50 bg-[#2C221B]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-3xl max-w-4xl w-full p-6 sm:p-8 text-[#4A3F35] shadow-2xl relative my-auto max-h-[90vh] overflow-y-auto">
            {/* Modal Close Button */}
            <button
              onClick={() => setSelectedCategory(null)}
              className="absolute top-5 left-5 sm:left-auto sm:right-5 p-2 rounded-full bg-[#F3EDE4] text-[#5D4037] hover:bg-[#EBDDCB] border border-[#E8DFD1] transition-colors"
              aria-label={isAr ? "إغلاق" : "Close"}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Title Header */}
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-2xl bg-[#C49A6C] text-white">
                {selectedCategory.icon}
              </div>
              <div>
                <span className="text-xs font-bold text-[#C49A6C] uppercase tracking-wider">
                  {isAr ? "تصنيف معتمد" : "Official Category"}
                </span>
                <h3 className="text-2xl font-black text-[#5D4037]">
                  {isAr ? selectedCategory.titleAr : selectedCategory.titleEn}
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#7D6B5D] mb-6 pb-4 border-b border-[#E8DFD1] leading-relaxed">
              {isAr ? selectedCategory.subtitleAr : selectedCategory.subtitleEn}
            </p>

            {/* Grid of Category Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedCategory.items.map((item) => {
                const itemTitle = isAr ? item.titleAr : item.titleEn;
                const itemDesc = isAr ? item.descAr : item.descEn;
                const itemTag = isAr ? item.tagAr : item.tagEn;

                return (
                  <div
                    key={item.id}
                    className="bg-white rounded-2xl border border-[#E8DFD1] hover:border-[#C49A6C] overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-200"
                  >
                    <div>
                      {/* Image Thumbnail */}
                      <div className="relative h-40 w-full overflow-hidden">
                        <img
                          src={item.image}
                          alt={itemTitle}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FAF7F2]/90 backdrop-blur-md text-[#5D4037] border border-[#E8DFD1] shadow-2xs">
                          {itemTag}
                        </span>
                      </div>

                      {/* Info Text */}
                      <div className="p-4 space-y-2">
                        <h4 className="text-base font-bold text-[#5D4037] leading-snug">
                          {itemTitle}
                        </h4>
                        <p className="text-xs text-[#7D6B5D] leading-relaxed line-clamp-3">
                          {itemDesc}
                        </p>
                      </div>
                    </div>

                    {/* Official Booking Button */}
                    <div className="p-4 pt-0">
                      <a
                        href={item.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 px-4 rounded-xl bg-[#5D4037] hover:bg-[#4A3F35] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
                      >
                        <span>{isAr ? "احجز عبر الموقع الرسمي" : "Book on Official Site"}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#C49A6C]" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Modal Bottom Footer */}
            <div className="mt-8 pt-4 border-t border-[#E8DFD1] flex items-center justify-between text-xs text-[#A68F7B]">
              <span>
                {isAr
                  ? "المعلومات مستقاة من Experience AlUla الرسمي"
                  : "Information sourced from official Experience AlUla portal"}
              </span>

              <button
                onClick={() => setSelectedCategory(null)}
                className="px-5 py-2 rounded-xl bg-[#F3EDE4] hover:bg-[#EBDDCB] text-[#5D4037] font-semibold transition-colors"
              >
                {isAr ? "إغلاق" : "Close"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
