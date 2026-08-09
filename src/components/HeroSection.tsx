import React from "react";
import { Compass, MapPin, Search } from "lucide-react";
import { Language } from "../types";

interface HeroSectionProps {
  language: Language;
  onExploreClick: () => void;
  onChatClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onExploreClick,
  onChatClick,
}) => {
  const isAr = language === "ar";

  return (
    <div className="relative w-full overflow-hidden">
      {/* Hero Header with Background Image & Dark Overlay */}
      <div className="relative min-h-[480px] sm:min-h-[520px] flex items-center justify-center bg-stone-900 text-white pt-24 pb-16 px-4 sm:px-6">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/18717290/pexels-photo-18717290.jpeg')`,
          }}
        />

        {/* Dark Gradient Overlay for Crisp Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C221B] via-[#2C221B]/70 to-[#1A1410]/80" />

        {/* Hero Text Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-200 text-xs sm:text-sm font-semibold tracking-wide">
            <span>
              {isAr
                ? "عيش رحلة عبر آلاف السنين من الحضارة"
                : "Journey Through Thousands of Years of Civilization"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            {isAr ? "دليلك للعُلا" : "Your Guide to AlUla"}
          </h1>

          <p className="text-base sm:text-xl text-amber-100/90 font-medium max-w-3xl mx-auto leading-relaxed">
            {isAr
              ? "حيث يلتقي التاريخ العريق بالطبيعة الساحرة... اكتشف أول موقع سعودي مسجل في قائمة التراث العالمي لليونسكو (الحِجر)، واستمتع بتجربة سفر فريدة عبر أقدم الحضارات والواحات النبطية والدادانية في قلب شبه الجزيرة العربية."
              : "Where deep history meets breathtaking natural landscapes... Discover Saudi Arabia's first UNESCO World Heritage Site (Hegra), and embark on an extraordinary journey through ancient Nabataean and Dadanite civilizations in the heart of Arabia."}
          </p>

          {/* Quick Action CTA Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExploreClick();
              }}
              className="px-6 py-3.5 rounded-2xl bg-[#C49A6C] hover:bg-[#B3875B] text-white font-bold text-sm sm:text-base transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2.5"
            >
              <Compass className="w-5 h-5" />
              <span>{isAr ? "اكتشف معالم العُلا" : "Explore Landmarks"}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChatClick();
              }}
              className="px-6 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-md font-bold text-sm sm:text-base transition-all shadow-md hover:-translate-y-0.5 flex items-center gap-2.5"
            >
              <Search className="w-5 h-5 text-amber-300" />
              <span>{isAr ? "اسأل الدليل الذكي" : "Ask Smart Guide"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Intro Description Banner Directly Below Hero */}
      <div className="bg-[#FAF7F2] border-b border-[#E8DFD1] py-8 px-4 sm:px-6 text-[#5D4037]">
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-[#C49A6C] text-sm font-bold uppercase tracking-widest">
            <MapPin className="w-4 h-4" />
            <span>{isAr ? "متحف حَي مفتوح عبر التاريخ" : "Living Open-Air Museum"}</span>
          </div>

          <p className="text-base sm:text-lg text-[#5D4037] font-semibold leading-relaxed max-w-3xl mx-auto">
            {isAr
              ? "أربعة مواقع تراثية، حكاية واحدة تمتد لآلاف السنين... من مدافن الحِجر النبطية إلى نقوش جبل عكمة القديمة ومملكة دادان الغامضة والبلدة القديمة، استكشف إرث شبه الجزيرة العربية العريق في مكان واحد."
              : "Four heritage sites, one epic story spanning thousands of years... From the Nabataean tombs of Hegra to the ancient inscriptions of Jabal Ikmah, the mysterious Kingdom of Dadan, and the historic Old Town, explore Arabia's timeless legacy in one place."}
          </p>
        </div>
      </div>
    </div>
  );
};
