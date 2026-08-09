import React from "react";
import { HelpCircle, MessageSquarePlus } from "lucide-react";
import { SAMPLE_QUESTIONS_AR, SAMPLE_QUESTIONS_EN } from "../data/alulaData";
import { Language } from "../types";

interface SampleQuestionsProps {
  language: Language;
  onSelectQuestion: (query: string) => void;
}

export const SampleQuestions: React.FC<SampleQuestionsProps> = ({
  language,
  onSelectQuestion,
}) => {
  const isAr = language === "ar";
  const questions = isAr ? SAMPLE_QUESTIONS_AR : SAMPLE_QUESTIONS_EN;

  return (
    <div className="w-full my-4">
      <div className="flex items-center gap-2 mb-3 px-1 text-[#5D4037] font-medium text-sm">
        <HelpCircle className="w-4 h-4 text-[#C49A6C]" />
        <span>
          {isAr
            ? "أسئلة مقترحة شائعة للبدء فوراً:"
            : "Popular suggested questions to ask:"}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {questions.map((item, idx) => (
          <button
            key={idx}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectQuestion(item.query);
            }}
            className="group text-start p-3.5 rounded-xl bg-white hover:bg-[#FDF9F3] border border-[#E8DFD1] hover:border-[#C49A6C] transition-all duration-200 shadow-xs hover:shadow-md flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="font-semibold text-[#5D4037] text-sm group-hover:text-[#C49A6C] transition-colors">
                  {item.title}
                </span>
                <MessageSquarePlus className="w-4 h-4 text-[#C49A6C] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all" />
              </div>
              <p className="text-xs text-[#7D6B5D] line-clamp-2">
                {item.subtitle}
              </p>
            </div>
            <div className="mt-2.5 pt-2 border-t border-[#E8DFD1]/60 flex items-center gap-1 text-[11px] font-medium text-[#C49A6C]">
              <span>{isAr ? "اسأل الدليل الآن" : "Ask the guide now"}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
