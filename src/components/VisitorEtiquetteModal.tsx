import React from "react";
import {
  ShieldCheck,
  Ticket,
  Camera,
  Sun,
  ShieldAlert,
  ExternalLink,
  BookOpen,
  MapPin,
} from "lucide-react";
import { VISITOR_TIPS } from "../data/alulaData";
import { Language } from "../types";

interface VisitorEtiquetteModalProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
}

export const VisitorEtiquetteModal: React.FC<VisitorEtiquetteModalProps> = ({
  isOpen,
  language,
  onClose,
}) => {
  if (!isOpen) return null;

  const isAr = language === "ar";

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Ticket":
        return <Ticket className="w-5 h-5 text-[#C49A6C]" />;
      case "ShieldAlert":
        return <ShieldAlert className="w-5 h-5 text-[#5D4037]" />;
      case "Camera":
        return <Camera className="w-5 h-5 text-[#C49A6C]" />;
      case "Sun":
        return <Sun className="w-5 h-5 text-[#C49A6C]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#C49A6C]" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#4A3F35]/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF7F2] border border-[#E8DFD1] rounded-2xl max-w-2xl w-full p-6 text-[#4A3F35] shadow-2xl relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 sm:left-auto sm:right-4 p-2 rounded-xl bg-[#F3EDE4] text-[#5D4037] hover:bg-[#EBDDCB]"
        >
          ✕
        </button>

        <div className="flex items-center gap-3 mb-4 pb-3 border-b border-[#E8DFD1]">
          <div className="p-2.5 bg-[#C49A6C]/20 rounded-xl text-[#C49A6C] border border-[#C49A6C]/30">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#5D4037]">
              {isAr
                ? "دليل الزائر وإرشادات التراث المعتمدة"
                : "Visitor Guidelines & Official Regulations"}
            </h2>
            <p className="text-xs text-[#7D6B5D]">
              {isAr
                ? "الهيئة الملكية لمحافظة العُلا (RCU) واليونسكو"
                : "Royal Commission for AlUla (RCU) & UNESCO World Heritage"}
            </p>
          </div>
        </div>

        {/* Official Data Sources List */}
        <div className="mb-6 bg-white p-4 rounded-xl border border-[#E8DFD1]">
          <h3 className="text-sm font-bold text-[#5D4037] mb-2 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>
              {isAr
                ? "المصادر الرسمية المعتمدة للمعلومات:"
                : "Official Verified Sources:"}
            </span>
          </h3>
          <ul className="space-y-2 text-xs text-[#4A3F35]">
            <li className="flex items-center justify-between p-2 rounded bg-[#FAF7F2] border border-[#E8DFD1]/60">
              <span className="font-semibold">
                {isAr
                  ? "1. الهيئة الملكية لمحافظة العُلا (RCU)"
                  : "1. Royal Commission for AlUla (RCU)"}
              </span>
              <a
                href="https://www.rcu.gov.sa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C49A6C] hover:underline flex items-center gap-1 font-semibold"
              >
                rcu.gov.sa <ExternalLink className="w-3 h-3" />
              </a>
            </li>

            <li className="flex items-center justify-between p-2 rounded bg-[#FAF7F2] border border-[#E8DFD1]/60">
              <span className="font-semibold">
                {isAr
                  ? "2. منصة حجز وتجارب العُلا (Experience AlUla)"
                  : "2. Experience AlUla Official Booking"}
              </span>
              <a
                href="https://www.experiencealula.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C49A6C] hover:underline flex items-center gap-1 font-semibold"
              >
                experiencealula.com <ExternalLink className="w-3 h-3" />
              </a>
            </li>

            <li className="flex items-center justify-between p-2 rounded bg-[#FAF7F2] border border-[#E8DFD1]/60">
              <span className="font-semibold">
                {isAr
                  ? "3. موقع الحِجر بمركز التراث العالمي (UNESCO)"
                  : "3. UNESCO Hegra World Heritage Center"}
              </span>
              <a
                href="https://whc.unesco.org/en/list/1293/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C49A6C] hover:underline flex items-center gap-1 font-semibold"
              >
                unesco.org <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>

        {/* Tips & Etiquette Grid */}
        <h3 className="text-sm font-bold text-[#5D4037] mb-3">
          {isAr ? "إرشادات وآداب زيارة المعالم:" : "Key Visitor Guidelines:"}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {VISITOR_TIPS.map((tip, idx) => (
            <div
              key={idx}
              className="bg-white p-3.5 rounded-xl border border-[#E8DFD1] flex items-start gap-3"
            >
              <div className="p-2 rounded-lg bg-[#F3EDE4] shrink-0">
                {getIcon(tip.icon)}
              </div>
              <div>
                <h4 className="text-xs font-bold text-[#5D4037] mb-1">
                  {isAr ? tip.titleAr : tip.titleEn}
                </h4>
                <p className="text-[11px] text-[#7D6B5D] leading-relaxed">
                  {isAr ? tip.descAr : tip.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#E8DFD1] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-[#5D4037] hover:bg-[#4A3F35] text-white font-bold text-xs shadow-xs"
          >
            {isAr ? "فهمت الإرشادات" : "I Understand"}
          </button>
        </div>
      </div>
    </div>
  );
};
