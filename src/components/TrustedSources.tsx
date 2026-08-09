import React from "react";
import {
  ShieldCheck,
  Award,
  Landmark,
  ExternalLink,
  Compass,
  Palette,
  BookOpen,
  CheckCircle2,
} from "lucide-react";
import { Language } from "../types";

interface TrustedSourcesProps {
  language: Language;
}

export const TrustedSources: React.FC<TrustedSourcesProps> = ({ language }) => {
  const isAr = language === "ar";

  const sourcesList = [
    {
      id: "rcu",
      badge: "RCU",
      badgeClass: "bg-[#F3EDE4] text-[#C49A6C] border-[#E8DFD1]",
      icon: <Landmark className="w-6 h-6 text-[#C49A6C]" />,
      iconBg: "bg-[#F3EDE4] border-[#E8DFD1]",
      titleAr: "الهيئة الملكية لمحافظة العُلا (RCU)",
      titleEn: "Royal Commission for AlUla (RCU)",
      url: "https://www.rcu.gov.sa",
      descAr: "الجهة الرسمية المباشرة المسؤولة عن تطوير وتنمية وحماية الآثار والتراث والأنظمة بمحافظة العُلا.",
      descEn: "The governing authority responsible for heritage protection, development, and official regulations in AlUla.",
    },
    {
      id: "experience-alula",
      badge: "Experience AlUla",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-200",
      icon: <Compass className="w-6 h-6 text-amber-700" />,
      iconBg: "bg-amber-50 border-amber-200",
      titleAr: "منصة \"استكشف العُلا\" الرسمية",
      titleEn: "Official Experience AlUla Portal",
      url: "https://www.experiencealula.com",
      descAr: "المرجع الرسمي للتفاصيل العملية والتشغيلية كالفنادق، المنتجعات، التذاكر، الجولات، ومواسم وفعاليات العُلا.",
      descEn: "The primary source for operational details including hotels, resorts, tickets, tours, and seasonal events.",
    },
    {
      id: "sta",
      badge: "Visit Saudi",
      badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200",
      icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
      iconBg: "bg-emerald-50 border-emerald-200",
      titleAr: "الهيئة السعودية للسياحة (روح السعودية)",
      titleEn: "Saudi Tourism Authority (Visit Saudi)",
      url: "https://www.visitsaudi.com",
      descAr: "المصدر الرسمي للمعلومات السياحية العامة، إرشادات التأشيرات، والمناطق السياحية المجاورة في المملكة.",
      descEn: "Official authority for general Saudi tourism info, visa guidelines, and national travel experiences.",
    },
    {
      id: "moc",
      badge: "Culture.gov.sa",
      badgeClass: "bg-purple-100 text-purple-800 border-purple-200",
      icon: <Palette className="w-6 h-6 text-purple-700" />,
      iconBg: "bg-purple-50 border-purple-200",
      titleAr: "وزارة الثقافة السعودية",
      titleEn: "Saudi Ministry of Culture",
      url: "https://www.moc.gov.sa",
      descAr: "المرجع المعتمد للسياق الثقافي والأثري والفني الأوسع والمشاريع الوطنية لحفظ التراث المادي وغير المادي.",
      descEn: "Official authority for broader cultural context, archaeological research, and heritage preservation.",
    },
    {
      id: "unesco",
      badge: "UNESCO",
      badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
      icon: <Award className="w-6 h-6 text-sky-700" />,
      iconBg: "bg-sky-50 border-sky-200",
      titleAr: "منظمة اليونسكو للتراث العالمي",
      titleEn: "UNESCO World Heritage Centre",
      url: "https://whc.unesco.org/en/list/1293/",
      descAr: "الموثق العلمي العالمي لموقع الحِجر كأول موقع تراث عالمي في السعودية نظراً لأهميته الأثرية المعمارية.",
      descEn: "Global heritage authority that inscribed Hegra as Saudi Arabia's first UNESCO World Heritage site in 2008.",
    },
    {
      id: "academic",
      badge: "Academic & History",
      badgeClass: "bg-stone-200 text-stone-800 border-stone-300",
      icon: <BookOpen className="w-6 h-6 text-stone-700" />,
      iconBg: "bg-stone-100 border-stone-300",
      titleAr: "المصادر الأكاديمية والتاريخية الموثقة",
      titleEn: "Documented Academic & Historical Sources",
      url: "https://www.rcu.gov.sa",
      descAr: "كتب السيرة النبوية المعتبرة، وأبحاث الجهات الرسمية (كهيئة تطوير المدينة المنورة) للمعلومات التاريخية والدينية الحساسة.",
      descEn: "Authoritative Islamic history references, scholarly research, and official regional development authorities.",
    },
  ];

  return (
    <div className="w-full my-8 bg-[#FAF7F2] p-6 sm:p-8 rounded-3xl border border-[#E8DFD1] text-[#4A3F35] shadow-xs space-y-6">
      {/* Section Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-[#E8DFD1]">
        <div className="p-2.5 rounded-2xl bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
          <ShieldCheck className="w-6 h-6 text-emerald-600" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#5D4037]">
            {isAr ? "مصادرنا الموثوقة ومعايير التحقق" : "Our Trusted & Verified Official Sources"}
          </h2>
          <p className="text-xs sm:text-sm text-[#7D6B5D] mt-0.5">
            {isAr
              ? "نلتزم بالتحقق المباشر عبر الجهات الرسمية والأكاديمية المعتمدة لضمان دقة كافة المعلومات"
              : "All history, tourism, and practical data is strictly verified through official government and academic portals"}
          </p>
        </div>
      </div>

      {/* Grid of 6 Sources */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sourcesList.map((src) => (
          <div
            key={src.id}
            className="bg-white rounded-2xl p-5 border border-[#E5D7C5] shadow-2xs hover:border-[#C49A6C] transition-all flex flex-col justify-between gap-3 group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className={`p-2.5 rounded-xl border flex items-center justify-center shrink-0 ${src.iconBg}`}>
                  {src.icon}
                </div>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${src.badgeClass}`}
                >
                  {src.badge}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#5D4037] group-hover:text-[#C49A6C] transition-colors">
                  {isAr ? src.titleAr : src.titleEn}
                </h3>
                <p className="text-xs text-[#7D6B5D] leading-relaxed mt-1">
                  {isAr ? src.descAr : src.descEn}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-[#F3EDE4] flex items-center justify-end">
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#A68F7B] hover:text-[#5D4037] font-semibold flex items-center gap-1 transition-colors"
              >
                <span>{isAr ? "زيارة المصدر" : "Visit Portal"}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Strict Policy Note at Bottom */}
      <div className="p-4 rounded-2xl bg-[#F3EDE4] border border-[#E8DFD1] text-xs text-[#5D4037] flex items-start sm:items-center gap-3">
        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
        <p className="leading-relaxed">
          <strong className="font-bold">{isAr ? "سياسة التحقق الصارمة: " : "Strict Verification Policy: "}</strong>
          {isAr
            ? "لا يعتمد النظام على مدونات السفر العامة، المنتديات، أو المواقع التسويقية غير الرسمية كمصدر أساسي. وعند توفير أي معلومة يتم توضيح وتسمية الجهة المحددة المأخوذ منها النص مباشرة."
            : "The AI system never uses personal travel blogs or marketing forums as primary sources, and explicitly names the specific governing entity for every verified detail."}
        </p>
      </div>
    </div>
  );
};

