import React from "react";
import { ShieldCheck, ExternalLink } from "lucide-react";
import { Language } from "../types";

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  const isAr = language === "ar";

  return (
    <footer className="mt-8 py-6 bg-[#F3EDE4] text-[#7D6B5D] border-t border-[#E8DFD1] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <p className="text-center md:text-start leading-relaxed text-[11px] text-[#5D4037]">
            {isAr
              ? "دليل العُلا الذكي | جميع المعلومات مستندة حصراً إلى الهيئة الملكية لمحافظة العُلا (RCU) ومنظمة اليونسكو العالمية."
              : "AlUla Smart Guide | Information strictly based on Royal Commission for AlUla (RCU) and UNESCO."}
          </p>
        </div>

        <div className="flex items-center gap-4 text-[11px]">
          <a
            href="https://www.rcu.gov.sa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C49A6C] hover:text-[#5D4037] hover:underline flex items-center gap-1 font-semibold"
          >
            <span>{isAr ? "الموقع الرسمي RCU" : "Official RCU Portal"}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="https://www.experiencealula.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C49A6C] hover:text-[#5D4037] hover:underline flex items-center gap-1 font-semibold"
          >
            <span>{isAr ? "حجز التجربة والتذاكر" : "Experience AlUla"}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
};
