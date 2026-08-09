import React, { useState } from "react";
import { Landmark, MapPin, Award, ShieldAlert, Clock, AlertTriangle, ExternalLink, Calendar, Lock } from "lucide-react";
import { HERITAGE_SITES } from "../data/alulaData";
import { HeritageSite, Language } from "../types";

interface LandmarkCardsProps {
  language: Language;
  onSelectSitePrompt: (prompt: string) => void;
}

export interface CrowdDensityInfo {
  level: "low" | "moderate" | "high";
  labelAr: string;
  labelEn: string;
  badgeClass: string;
  isHighLocked: boolean;
  lockReasonAr?: string;
  lockReasonEn?: string;
  suggestionAr?: string;
  suggestionEn?: string;
}

export function getDynamicCrowdDensity(siteId: string): CrowdDensityInfo {
  const now = new Date();
  const hour = now.getHours(); // 0 - 23
  const day = now.getDay(); // 0 = Sun, 4 = Thu, 5 = Fri, 6 = Sat
  const month = now.getMonth(); // 0 = Jan, 9 = Oct ...

  const isPeakMonth = month >= 9 || month <= 3; // Oct - April high tourism
  const isWeekend = day === 4 || day === 5 || day === 6; // Thu, Fri, Sat
  const isPeakHour = hour >= 11 && hour <= 17; // 11 AM - 5 PM

  const isMajorSite = siteId === "hegra" || siteId === "elephant-rock" || siteId === "old-town";

  let score = 0;
  if (isPeakMonth) score += 1;
  if (isWeekend) score += 1;
  if (isPeakHour) score += 1;
  if (isMajorSite && isPeakHour) score += 1;

  if (score >= 3) {
    return {
      level: "high",
      labelAr: "مرتفع (مزدحم)",
      labelEn: "High (Busy)",
      badgeClass: "bg-red-100 text-red-800 border-red-300",
      isHighLocked: true,
      lockReasonAr:
        "هذا الموقع مزدحم حالياً، ونغلق الحجز مؤقتاً للحفاظ على الموقع الأثري من الضغط الزائد وحمايته من التآكل نظراً لطاقته الاستيعابية المحدودة.",
      lockReasonEn:
        "This site is currently busy. Booking is temporarily locked to protect the historic site from heavy foot traffic and wear due to limited carrying capacity.",
      suggestionAr:
        "💡 اقتراح فوري: ننصح بالزيارة في أوقات الهدوء (8:00 - 10:00 صباحاً) أو حجز موقع مجاور هادئ مثل دادان أو جبل عكمة.",
      suggestionEn:
        "💡 Instant suggestion: Recommended quiet time (8:00 - 10:00 AM) or visit nearby quiet sites like Dadan or Jabal Ikmah.",
    };
  } else if (score === 2) {
    return {
      level: "moderate",
      labelAr: "متوسط (إقبال معتدل)",
      labelEn: "Moderate (Normal Traffic)",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-300",
      isHighLocked: false,
    };
  } else {
    return {
      level: "low",
      labelAr: "منخفض (أوقات هادئة)",
      labelEn: "Low (Quiet Times)",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
      isHighLocked: false,
    };
  }
}

export const LandmarkCards: React.FC<LandmarkCardsProps> = ({
  language,
  onSelectSitePrompt,
}) => {
  const isAr = language === "ar";
  const [selectedSite, setSelectedSite] = useState<HeritageSite | null>(null);

  return (
    <div id="landmarks-section" className="w-full my-6 bg-[#FAF7F2] p-5 sm:p-7 rounded-3xl border border-[#E8DFD1] text-[#4A3F35] shadow-xs">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 pb-4 border-b border-[#E8DFD1] gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-[#C49A6C] rounded-2xl text-white shadow-xs">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#5D4037]">
              {isAr ? "معالم العُلا التراثية والتاريخية" : "AlUla Heritage Landmarks"}
            </h2>
            <p className="text-xs sm:text-sm text-[#7D6B5D]">
              {isAr
                ? "انقر على أي معلم للاستفسار فوراً أو الاطلاع على التفاصيل ومؤشر الازدحام"
                : "Click any landmark to inquire immediately or inspect crowd density"}
            </p>
          </div>
        </div>

        <div className="text-[11px] text-[#A68F7B] bg-[#F3EDE4] px-3 py-1.5 rounded-xl border border-[#E8DFD1] self-start sm:self-auto">
          {isAr
            ? "* مؤشر الازدحام مؤشر تقديري وليس بيانات حجوزات حية فعلية"
            : "* Crowd index is an estimated calculation, not live booking logs"}
        </div>
      </div>

      {/* Grid of Heritage Site Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {HERITAGE_SITES.map((site) => {
          const name = isAr ? site.nameAr : site.nameEn;
          const tag = isAr ? site.titleTagAr : site.titleTagEn;
          const desc = isAr ? site.descriptionAr : site.descriptionEn;
          const loc = isAr ? site.locationAr : site.locationEn;
          const prompt = isAr ? site.quickPromptAr : site.quickPromptEn;
          const crowd = getDynamicCrowdDensity(site.id);

          return (
            <div
              key={site.id}
              className="group relative bg-white hover:bg-[#FDF9F3] rounded-2xl border border-[#E8DFD1] hover:border-[#C49A6C] transition-all duration-200 flex flex-col justify-between shadow-xs hover:shadow-md overflow-hidden"
            >
              <div>
                {/* Main Card Image Header */}
                {site.image && (
                  <div className="relative h-44 w-full overflow-hidden bg-[#F3EDE4]">
                    <img
                      src={site.image}
                      alt={name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent" />
                    <span className="absolute top-3 right-3 text-[11px] px-2.5 py-1 rounded-full bg-[#FAF7F2]/90 backdrop-blur-md text-[#5D4037] font-bold border border-[#E8DFD1] shadow-2xs">
                      {tag}
                    </span>
                  </div>
                )}

                <div className="p-5">
                  {/* Badges */}
                  <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                    {site.unescoStatus ? (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#EBDDCB] text-[#5D4037] font-bold border border-[#D6C7B5] flex items-center gap-1">
                        <Award className="w-3 h-3 text-[#C49A6C]" />
                        UNESCO
                      </span>
                    ) : (
                      <span />
                    )}

                    {/* Crowd Density Badge */}
                    <span
                      className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold border ${crowd.badgeClass}`}
                    >
                      {isAr ? crowd.labelAr : crowd.labelEn}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#5D4037] group-hover:text-[#C49A6C] transition-colors mb-1.5">
                    {name}
                  </h3>

                  <p className="text-xs text-[#7D6B5D] line-clamp-2 mb-3 leading-relaxed">
                    {desc}
                  </p>

                  <div className="flex items-center gap-1.5 text-xs text-[#A68F7B]">
                    <MapPin className="w-3.5 h-3.5 text-[#C49A6C] shrink-0" />
                    <span className="truncate">{loc}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-[#E8DFD1] flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSite(site);
                    }}
                    className="text-xs font-bold text-[#5D4037] hover:text-[#C49A6C] underline decoration-[#C49A6C]/50 underline-offset-4"
                  >
                    {isAr ? "التفاصيل والتذاكر" : "Details & Tickets"}
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSitePrompt(prompt);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#5D4037] hover:bg-[#4A3F35] text-white font-bold text-xs transition-colors flex items-center gap-1.5 shadow-xs"
                  >
                    <span>{isAr ? "اسأل عنه" : "Ask Guide"}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal for Site Details, Preservation Guidelines & Booking Lock */}
      {selectedSite && (() => {
        const crowd = getDynamicCrowdDensity(selectedSite.id);
        const name = isAr ? selectedSite.nameAr : selectedSite.nameEn;
        const desc = isAr ? selectedSite.descriptionAr : selectedSite.descriptionEn;
        const highlights = isAr ? selectedSite.highlightsAr : selectedSite.highlightsEn;

        return (
          <div className="fixed inset-0 z-50 bg-[#2C221B]/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-3xl max-w-xl w-full p-6 sm:p-8 text-[#4A3F35] shadow-2xl relative my-auto max-h-[92vh] overflow-y-auto space-y-5">
              {/* Close Button */}
              <button
                onClick={() => setSelectedSite(null)}
                className="absolute top-4 left-4 sm:left-auto sm:right-4 z-10 p-2 rounded-full bg-[#F3EDE4] text-[#5D4037] hover:bg-[#EBDDCB] border border-[#E8DFD1] transition-colors"
                aria-label={isAr ? "إغلاق" : "Close"}
              >
                ✕
              </button>

              {/* Site Hero Image */}
              {selectedSite.image && (
                <div className="relative h-48 sm:h-56 w-full rounded-2xl overflow-hidden border border-[#E8DFD1] shadow-xs">
                  <img
                    src={selectedSite.image}
                    alt={name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 right-3 text-white text-xs font-bold px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/20">
                    {isAr ? selectedSite.locationAr : selectedSite.locationEn}
                  </div>
                </div>
              )}

              {/* Site Header */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#F3EDE4] text-[#C49A6C] border border-[#E8DFD1]">
                    {isAr ? selectedSite.titleTagAr : selectedSite.titleTagEn}
                  </span>
                  {selectedSite.unescoStatus && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EBDDCB] text-[#5D4037] border border-[#D6C7B5]">
                      UNESCO World Heritage
                    </span>
                  )}
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${crowd.badgeClass}`}>
                    {isAr ? crowd.labelAr : crowd.labelEn}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-[#5D4037]">{name}</h3>
                <p className="text-xs text-[#A68F7B]">
                  * {isAr ? "مؤشر الازدحام مؤشر تقديري وليس بيانات حجوزات حية فعلية" : "Estimated crowd index"}
                </p>
              </div>

              <p className="text-sm text-[#7D6B5D] leading-relaxed">{desc}</p>

              {/* Highlights */}
              <div>
                <h4 className="text-xs font-bold text-[#C49A6C] uppercase tracking-wider mb-2">
                  {isAr ? "أبرز المعالم:" : "Highlights:"}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#5D4037]">
                  {highlights.map((hl, i) => (
                    <li key={i} className="flex items-center gap-2 bg-white p-2 rounded-xl border border-[#E8DFD1]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C49A6C] shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Section 6: Preservation Guidelines Box ("حافظ على هذا الموقع") */}
              <div className="bg-amber-50/80 border border-amber-200 rounded-2xl p-4 space-y-2">
                <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                  <ShieldAlert className="w-4 h-4 text-amber-700" />
                  <span>{isAr ? "حافظ على هذا الموقع الأثري" : "Preserve This Heritage Site"}</span>
                </div>
                <ul className="space-y-1.5 text-xs text-amber-950 leading-relaxed">
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-700 font-bold">•</span>
                    <span>
                      {isAr
                        ? "تجنب لمس النقوش الصخرية والواجهات المنحوتة نهائياً، لأن الاحتكاك باليدين يسرّع تآكل الصخور."
                        : "Avoid touching rock inscriptions and carved facades; skin friction accelerates stone erosion."}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-700 font-bold">•</span>
                    <span>
                      {isAr
                        ? "لا تترك أي نفايات وحافظ على النظافة التامة لتبقى العُلا إرثاً ناصعاً للأجيال."
                        : "Leave no trace; preserve the pristine condition of the archaeological grounds."}
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-amber-700 font-bold">•</span>
                    <span>
                      {isAr
                        ? "احترم أوقات الهدوء والخصوصية في الواحات والمناطق السكنية القريبة."
                        : "Respect quiet hours and local privacy in nearby oasis communities."}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Section 7: Crowd Density Auto Booking Lock logic */}
              {crowd.isHighLocked ? (
                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 space-y-2">
                  <div className="flex items-center gap-2 text-red-800 font-bold text-sm">
                    <Lock className="w-4 h-4 text-red-600" />
                    <span>{isAr ? "تم إغلاق تفاصيل الحجز مؤقتاً" : "Booking Locked Temporarily"}</span>
                  </div>
                  <p className="text-xs text-red-900 leading-relaxed">
                    {isAr ? crowd.lockReasonAr : crowd.lockReasonEn}
                  </p>
                  <div className="pt-2 border-t border-red-200/60 text-xs font-semibold text-red-950">
                    {isAr ? crowd.suggestionAr : crowd.suggestionEn}
                  </div>
                </div>
              ) : (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-emerald-900">
                      {isAr ? "الحجز متاح الآن عبر البوابة الرسمية" : "Booking Available Now"}
                    </p>
                    <p className="text-[11px] text-emerald-800">
                      {isAr ? "معدل الازدحام مناسب للزيارة المباشرة" : "Traffic is suitable for booking"}
                    </p>
                  </div>
                  <a
                    href="https://www.experiencealula.com/ar/about"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs shrink-0"
                  >
                    <span>{isAr ? "احجز تذكرتك" : "Book Ticket"}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {/* Modal Actions */}
              <div className="pt-4 border-t border-[#E8DFD1] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSite(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#F3EDE4] hover:bg-[#EBDDCB] text-[#5D4037] text-xs font-semibold"
                >
                  {isAr ? "إغلاق" : "Close"}
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const prompt = isAr ? selectedSite.quickPromptAr : selectedSite.quickPromptEn;
                    setSelectedSite(null);
                    onSelectSitePrompt(prompt);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#5D4037] hover:bg-[#4A3F35] text-white text-xs font-bold flex items-center gap-2 shadow-xs"
                >
                  <span>{isAr ? "استفسر من الدليل الذكي" : "Ask Smart Guide"}</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
