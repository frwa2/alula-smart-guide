import React, { useState, useEffect } from "react";
import { Globe, Info, ShieldCheck, Sparkles, MapPin } from "lucide-react";
import { AlulaLogo } from "./AlulaLogo";
import { Language } from "../types";

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenInfo: () => void;
  onResetChat?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  onOpenInfo,
  onResetChat,
}) => {
  const isAr = language === "ar";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8DFD1] text-[#4A3F35] shadow-sm py-3"
          : "bg-gradient-to-b from-black/80 via-black/40 to-transparent text-white py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand & Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer group"
          onClick={onResetChat}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shrink-0 ${
              isScrolled
                ? "bg-[#5D4037] text-white shadow-xs"
                : "bg-white/20 backdrop-blur-md text-white ring-1 ring-white/30"
            }`}
          >
            <AlulaLogo className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1
                className={`text-lg sm:text-xl font-black tracking-tight transition-colors ${
                  isScrolled ? "text-[#5D4037]" : "text-white"
                }`}
              >
                {isAr ? "دليلك للعُلا" : "Your Guide to AlUla"}
              </h1>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border transition-colors ${
                  isScrolled
                    ? "bg-[#F3EDE4] text-[#C49A6C] border-[#E8DFD1]"
                    : "bg-white/20 text-amber-200 border-white/30 backdrop-blur-xs"
                }`}
              >
                <Sparkles className="w-3 h-3 text-[#C49A6C]" />
                {isAr ? "دليل ذكي" : "AI Smart"}
              </span>
            </div>
            <p
              className={`text-xs hidden sm:flex items-center gap-1 transition-colors ${
                isScrolled ? "text-[#A68F7B]" : "text-amber-100/90"
              }`}
            >
              <MapPin className="w-3 h-3 text-[#C49A6C]" />
              {isAr
                ? "دليلك التراثي والسياحي الموثوق لمحافظة العُلا"
                : "Your verified heritage and travel guide for AlUla"}
            </p>
          </div>
        </div>

        {/* Verification badge & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Official Sources Indicator */}
          <button
            onClick={onOpenInfo}
            className={`hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              isScrolled
                ? "bg-[#F3EDE4] hover:bg-[#EBDDCB] text-[#5D4037] border-[#E8DFD1]"
                : "bg-white/20 hover:bg-white/30 text-white border-white/30 backdrop-blur-md"
            }`}
            title={isAr ? "المصادر الرسمية المعتمدة" : "Verified Official Sources"}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>{isAr ? "مصادر موثوقة (RCU)" : "Official RCU Data"}</span>
          </button>

          {/* Info Button for Mobile */}
          <button
            onClick={onOpenInfo}
            className={`md:hidden p-2 rounded-xl border transition-colors ${
              isScrolled
                ? "bg-[#F3EDE4] text-[#5D4037] border-[#E8DFD1]"
                : "bg-white/20 text-white border-white/30 backdrop-blur-md"
            }`}
            aria-label={isAr ? "دليل الزائر والمصادر" : "Visitor Guide & Info"}
          >
            <Info className="w-4 h-4 text-[#C49A6C]" />
          </button>

          {/* Language Switcher */}
          <div
            className={`flex items-center rounded-full p-1 border backdrop-blur-md transition-colors ${
              isScrolled
                ? "bg-[#F3EDE4] border-[#E8DFD1]"
                : "bg-black/30 border-white/20"
            }`}
          >
            <button
              onClick={() => onLanguageChange("ar")}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${
                isAr
                  ? "bg-[#C49A6C] text-white shadow-xs"
                  : isScrolled
                  ? "text-[#7D6B5D] hover:text-[#5D4037]"
                  : "text-amber-100 hover:text-white"
              }`}
            >
              عربي
            </button>
            <button
              onClick={() => onLanguageChange("en")}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all ${
                !isAr
                  ? "bg-[#C49A6C] text-white shadow-xs"
                  : isScrolled
                  ? "text-[#7D6B5D] hover:text-[#5D4037]"
                  : "text-amber-100 hover:text-white"
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
