import React, { useState } from "react";
import Markdown from "react-markdown";
import {
  Compass,
  User,
  Copy,
  Check,
  Volume2,
  VolumeX,
  ExternalLink,
  ShieldCheck,
  Search,
  BookOpen,
} from "lucide-react";
import { Language, Message } from "../types";

interface ChatMessageProps {
  message: Message;
  language: Language;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  language,
}) => {
  const isAr = language === "ar";
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /**
   * Converts markdown text into clean, fluent plain text optimized for Text-to-Speech.
   */
  const cleanTextForSpeech = (text: string, isAr: boolean): string => {
    if (!text) return "";

    const linkNotice = isAr
      ? "المصدر متوفر في الرد النصي"
      : "Source available in text response";

    let cleaned = text;

    // 1. Replace Markdown links [Title](URL) with "Title. المصدر متوفر في الرد النصي"
    cleaned = cleaned.replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/g,
      (_match, anchorText) => {
        const cleanAnchor = anchorText.trim();
        return cleanAnchor ? `${cleanAnchor}. ${linkNotice}` : linkNotice;
      }
    );

    // 2. Replace standalone URLs
    cleaned = cleaned.replace(/(https?:\/\/[^\s]+|www\.[^\s]+)/gi, linkNotice);

    // 3. Remove Heading hashes (#, ##, ###)
    cleaned = cleaned.replace(/^#{1,6}\s+/gm, "");

    // 4. Remove bold, italic, strikethrough delimiters (*, **, ***, _, __, ~~)
    cleaned = cleaned.replace(/(\*{1,3}|_{1,3}|~~)(.*?)\1/g, "$2");

    // 5. Remove list item markers (-, *, +, •, 1., 2.) from start of lines
    cleaned = cleaned.replace(/^[\s]*[-*+•]\s+/gm, "");
    cleaned = cleaned.replace(/^[\s]*\d+\.\s+/gm, "");

    // 6. Remove remaining Markdown formatting characters
    cleaned = cleaned.replace(/[`#*_~>|\[\]()]/g, " ");

    // 7. Join non-empty lines into connected natural sentences with pauses
    const lines = cleaned
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    let result = lines.join(". ");

    // 8. Clean up extra spaces and repeated punctuation
    result = result
      .replace(/\s+/g, " ")
      .replace(/\.\s*\./g, ".")
      .replace(/\s+([.,!؟?])/g, "$1")
      .trim();

    return result;
  };

  const handleSpeech = () => {
    if (!("speechSynthesis" in window)) return;

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    window.speechSynthesis.cancel();

    const spokenText = cleanTextForSpeech(message.content, isAr);
    if (!spokenText) return;

    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = isAr ? "ar-SA" : "en-US";
    utterance.rate = 0.95;

    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    setIsPlayingAudio(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div
      className={`py-4 px-3 sm:px-4 rounded-2xl transition-all ${
        isUser
          ? "bg-[#C49A6C] text-white border border-[#C49A6C] my-2 ms-auto max-w-[88%] sm:max-w-[80%] shadow-xs"
          : "bg-white border border-[#E8DFD1] shadow-xs my-3 max-w-[98%] sm:max-w-[95%]"
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 shadow-xs font-bold text-xs ${
            isUser
              ? "bg-[#5D4037] text-white"
              : "bg-[#5D4037] text-white ring-2 ring-[#E8DFD1]"
          }`}
        >
          {isUser ? (
            <User className="w-5 h-5" />
          ) : (
            <Compass className="w-5 h-5 text-[#C49A6C]" />
          )}
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          {/* Header Role Label */}
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <span
                className={`text-xs font-bold ${
                  isUser ? "text-white" : "text-[#5D4037]"
                }`}
              >
                {isUser
                  ? isAr
                    ? "السائل"
                    : "You"
                  : isAr
                  ? "دليل العُلا الذكي"
                  : "AlUla Smart Guide"}
              </span>
              {!isUser && (
                <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-[#F3EDE4] text-[#5D4037] border border-[#E8DFD1] font-medium">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  {isAr ? "بيانات موثوقة" : "Verified"}
                </span>
              )}
            </div>
            <span
              className={`text-[10px] ${
                isUser ? "text-amber-100" : "text-[#A68F7B]"
              } font-mono`}
            >
              {message.timestamp}
            </span>
          </div>

          {/* Message Body */}
          <div
            className={`text-sm leading-relaxed overflow-x-auto ${
              isUser ? "text-white font-medium" : "text-[#4A3F35]"
            }`}
          >
            {isUser ? (
              <p className="whitespace-pre-wrap">{message.content}</p>
            ) : (
              <div className="prose prose-sm max-w-none text-[#4A3F35] prose-headings:text-[#5D4037] prose-strong:text-[#5D4037] prose-a:text-[#C49A6C] prose-a:underline">
                <Markdown>{message.content}</Markdown>
              </div>
            )}
          </div>

          {/* Search Queries Executed Badge (Bot only) */}
          {!isUser &&
            message.searchQueries &&
            message.searchQueries.length > 0 && (
              <div className="mt-3 pt-2 border-t border-[#E8DFD1] flex items-center gap-2 text-xs text-[#7D6B5D] bg-[#FAF7F2] p-2 rounded-lg">
                <Search className="w-3.5 h-3.5 text-[#C49A6C] shrink-0" />
                <span className="font-semibold text-[11px]">
                  {isAr ? "تم التحقق بالبحث المباشر:" : "Grounding Queries:"}
                </span>
                <div className="flex flex-wrap gap-1">
                  {message.searchQueries.map((q, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-[#F3EDE4] text-[#5D4037] px-2 py-0.5 rounded-md border border-[#E8DFD1]"
                    >
                      {q}
                    </span>
                  ))}
                </div>
              </div>
            )}

          {/* Official Grounding Sources / Citations */}
          {!isUser && message.sources && message.sources.length > 0 && (
            <div className="mt-3 pt-2.5 border-t border-[#E8DFD1]">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#5D4037] mb-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#C49A6C]" />
                <span>
                  {isAr
                    ? "المصادر المعتمدة الموثقة:"
                    : "Verified Official Sources:"}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {message.sources.map((src, i) => (
                  <a
                    key={i}
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF7F2] hover:bg-[#F3EDE4] text-[#C49A6C] border border-[#E8DFD1] text-xs font-medium transition-colors group"
                  >
                    <span className="truncate max-w-[200px] sm:max-w-[260px] underline">
                      {src.title}
                    </span>
                    <ExternalLink className="w-3 h-3 text-[#C49A6C] group-hover:translate-x-0.5 transition-transform" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Message Action Toolbar (Bot only) */}
          {!isUser && (
            <div className="mt-3 pt-2 border-t border-[#E8DFD1] flex items-center justify-between gap-2 text-xs text-[#7D6B5D]">
              <div className="flex items-center gap-2">
                {/* Audio Listen */}
                <button
                  onClick={handleSpeech}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors ${
                    isPlayingAudio
                      ? "bg-[#5D4037] text-white border-[#5D4037]"
                      : "bg-[#F3EDE4] hover:bg-[#EBDDCB] text-[#5D4037] border-[#E8DFD1]"
                  }`}
                  title={
                    isAr ? "استمع للنص بصوت واضح" : "Listen to audio answer"
                  }
                >
                  {isPlayingAudio ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 animate-pulse" />
                      <span>{isAr ? "إيقاف القراءة" : "Stop Audio"}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{isAr ? "استمع للإجابة" : "Listen"}</span>
                    </>
                  )}
                </button>

                {/* Copy Button */}
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F3EDE4] hover:bg-[#EBDDCB] text-[#5D4037] border border-[#E8DFD1] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700 font-medium">
                        {isAr ? "تم النسخ" : "Copied"}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isAr ? "نسخ" : "Copy"}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Official RCU Link */}
              <a
                href="https://www.rcu.gov.sa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-[#A68F7B] hover:text-[#5D4037] hover:underline flex items-center gap-1 font-medium"
              >
                <span>{isAr ? "موقع الهيئة الملكية (RCU)" : "Official RCU Site"}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
