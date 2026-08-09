import React, { useState, useEffect, useRef } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { LiveWeatherCard } from "./components/LiveWeatherCard";
import { PrayerTimesCard } from "./components/PrayerTimesCard";
import { DiscoverAlula } from "./components/DiscoverAlula";
import { LandmarkCards } from "./components/LandmarkCards";
import { SampleQuestions } from "./components/SampleQuestions";
import { TrustedSources } from "./components/TrustedSources";
import { ChatMessage } from "./components/ChatMessage";
import { VisitorEtiquetteModal } from "./components/VisitorEtiquetteModal";
import { Footer } from "./components/Footer";
import { Language, Message } from "./types";
import {
  Send,
  Trash2,
  RefreshCw,
  ShieldCheck,
  Search,
  BookOpen,
  MessageSquare,
  Compass,
} from "lucide-react";

export default function App() {
  const [language, setLanguage] = useState<Language>("ar");
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputQuery, setInputQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSectionRef = useRef<HTMLDivElement>(null);
  const chatInputRef = useRef<HTMLInputElement>(null);
  const isAr = language === "ar";

  // Handle RTL & LTR HTML element attributes when language changes
  useEffect(() => {
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.documentElement.lang = isAr ? "ar" : "en";
  }, [language, isAr]);

  // Initial welcome message setup
  useEffect(() => {
    const initialWelcomeAr = `أهلاً بك في **دليلك للعُلا**! 🌴🏰

أنا مرشدك التفاعلي الذكي والموثق للتعرف على **محافظة العُلا** وموقع **الحِجر (مدائن صالح)** المدرج في اليونسكو، ومواقع **دادان** و**جبل عكمة** و**البلدة القديمة**.

**كيف يمكنني مساعدتك؟**
- إجابات موثوقة ومثبتة تاريخياً وجغرافياً (مع الالتزام بعدم اختلاق الحقائق).
- البحث المباشر في **الهيئة الملكية لمحافظة العُلا (RCU)** ومصادر **اليونسكو**.
- إرشادات التذاكر وأوقات الزيارة وآداب التصوير والحفاظ على الآثار.

*انقر على أحد الأسئلة المقترحة أو حدد اهتمامك المفضل للبدء فوراً!*`;

    const initialWelcomeEn = `Welcome to **Your Guide to AlUla**! 🌴🏰

I am your verified AI tourist guide to exploring **AlUla Governorate**, **Hegra (Madain Salih)** UNESCO site, **Dadan**, **Jabal Ikmah**, and **AlUla Old Town**.

**How can I assist your journey?**
- Verified historical & factual information.
- Live search grounding with the **Royal Commission for AlUla (RCU)** & **UNESCO**.
- Ticket booking rules, visiting hours, and heritage protection guidelines.

*Click a suggested question below or select your interest to start!*`;

    setMessages([
      {
        id: "welcome-msg",
        role: "assistant",
        content: isAr ? initialWelcomeAr : initialWelcomeEn,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  }, [language]);

  // Scroll to bottom on new messages inside chat container
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const scrollToChat = () => {
    chatSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      chatInputRef.current?.focus();
    }, 200);
  };

  const scrollToLandmarks = () => {
    const el = document.getElementById("landmarks-section");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query) return;

    if (isLoading) {
      setInputQuery(query);
      scrollToChat();
      return;
    }

    const userMsgId = Date.now().toString();
    const userMessage: Message = {
      id: userMsgId,
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputQuery("");
    setIsLoading(true);
    scrollToChat();

    try {
      // Build history excluding welcome message
      const chatHistory = messages
        .filter((m) => m.id !== "welcome-msg" && !m.isError)
        .map((m) => ({
          role: m.role,
          content: m.content,
        }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          history: chatHistory,
          language,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "فشل الاتصال بالدليل");
      }

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.reply,
        sources: data.sources || [],
        searchQueries: data.searchQueries || [],
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err: any) {
      console.error("Chat Error:", err);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: isAr
          ? "⚠️ عذراً، تعذر جلب الإجابة من الدليل المباشر حالياً. يرجى إعادة المحاولة أو التحقق من الموقع الرسمي لهيئة العُلا (rcu.gov.sa)."
          : "⚠️ Sorry, failed to fetch response from guide. Please try again or visit official RCU site (rcu.gov.sa).",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setInputQuery("");
    setIsLoading(false);

    const initialWelcomeAr = `أهلاً بك في **دليلك للعُلا**! 🌴🏰

أنا مرشدك التفاعلي الذكي والموثق للتعرف على **محافظة العُلا** وموقع **الحِجر (مدائن صالح)** المدرج في اليونسكو، ومواقع **دادان** و**جبل عكمة** و**البلدة القديمة**.

**كيف يمكنني مساعدتك؟**
- إجابات موثوقة ومثبتة تاريخياً وجغرافياً.
- البحث المباشر في **الهيئة الملكية لمحافظة العُلا (RCU)** ومصادر **اليونسكو**.
- إرشادات التذاكر وأوقات الزيارة وآداب التصوير والحفاظ على الآثار.

*انقر على أحد الأسئلة المقترحة أو حدد اهتمامك المفضل للبدء فوراً!*`;

    const initialWelcomeEn = `Welcome to **Your Guide to AlUla**! 🌴🏰

I am your verified AI tourist guide to exploring **AlUla Governorate**, **Hegra (Madain Salih)** UNESCO site, **Dadan**, **Jabal Ikmah**, and **AlUla Old Town**.

**How can I assist your journey?**
- Verified historical & factual information.
- Live search grounding with the **Royal Commission for AlUla (RCU)** & **UNESCO**.
- Ticket booking rules, visiting hours, and heritage protection guidelines.

*Click a suggested question below or select your interest to start!*`;

    setMessages([
      {
        id: "welcome-msg-" + Date.now(),
        role: "assistant",
        content: isAr ? initialWelcomeAr : initialWelcomeEn,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] flex flex-col font-sans text-[#4A3F35] antialiased selection:bg-[#EBDDCB]">
      {/* Section 1: Header */}
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onOpenInfo={() => setIsInfoModalOpen(true)}
        onResetChat={handleResetChat}
      />

      {/* Section 1: Hero Section with background photo & short intro */}
      <HeroSection
        language={language}
        onExploreClick={scrollToLandmarks}
        onChatClick={scrollToChat}
      />

      {/* Main Content Sections Container */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10 flex-1">
        {/* Section 5: Discover AlUla Categories */}
        <DiscoverAlula language={language} />

        {/* Section 6 & 7: Heritage Landmarks Cards with Preservation Guidelines & Dynamic Crowd Lock */}
        <LandmarkCards
          language={language}
          onSelectSitePrompt={(prompt) => {
            scrollToChat();
            handleSendMessage(prompt);
          }}
        />

        {/* Section 4 & 8: Smart AI Chatbot Section */}
        <div
          ref={chatSectionRef}
          id="chat-section"
          className="bg-white rounded-3xl p-5 sm:p-8 border border-[#E8DFD1] shadow-sm space-y-6 scroll-mt-24"
        >
          {/* Chat Title Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#E8DFD1] gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#5D4037] rounded-2xl text-white shadow-xs">
                <MessageSquare className="w-6 h-6 text-[#C49A6C]" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-[#5D4037]">
                  {isAr ? "الدليل الذكي المباشر" : "Interactive Smart AI Guide"}
                </h2>
                <p className="text-xs sm:text-sm text-[#7D6B5D]">
                  {isAr
                    ? "اسأل الدليل عن أي تفصيل في العُلا مع توثيق مباشر من الهيئة الملكية لمحافظة العُلا"
                    : "Ask the AI guide with live grounding from official RCU records"}
                </p>
              </div>
            </div>

            <button
              onClick={handleResetChat}
              className="px-3.5 py-2 rounded-xl bg-[#F3EDE4] hover:bg-[#EBDDCB] text-[#5D4037] text-xs font-bold border border-[#E8DFD1] flex items-center gap-1.5 transition-colors self-start sm:self-auto"
            >
              <Trash2 className="w-4 h-4 text-[#C49A6C]" />
              <span>{isAr ? "مسح المحادثة" : "Reset Chat"}</span>
            </button>
          </div>

          {/* Section 8: Proactive AI Interest Chips */}
          <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-[#E8DFD1] space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-[#5D4037]">
              <span>
                {isAr
                  ? "وش يهمك أكثر في رحلتك؟ (اقتراحات استباقية):"
                  : "What interests you most? (Proactive AI suggestions):"}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                {
                  labelAr: "🏛️ التاريخ والآثار",
                  labelEn: "🏛️ History & Heritage",
                  queryAr: "أنصحني بأبرز المواقع التاريخية والآثار التراثية التي يجب إدراجها في خطتي بالعُلا.",
                  queryEn: "Recommend the top must-see historical and heritage sites for my AlUla itinerary.",
                },
                {
                  labelAr: "🏜️ الطبيعة والمغامرة",
                  labelEn: "🏜️ Nature & Adventure",
                  queryAr: "ما هي أجمل مغامرات الطبيعة ومراقبة النجوم والمنطاد والهايكنج في العُلا؟",
                  queryEn: "What are the best natural adventures, stargazing, hot air ballooning & hikes in AlUla?",
                },
                {
                  labelAr: "🍽️ المطاعم والتذوق",
                  labelEn: "🍽️ Dining & Culinary",
                  queryAr: "اقترح لي أرقى المطاعم والمقاهي في العُلا مع تجارب المطبخ السعودي والعالمي.",
                  queryEn: "Suggest fine dining and top local cafes in AlUla for Saudi and international cuisine.",
                },
                {
                  labelAr: "🪞 المعالم الحديثة والفعاليات",
                  labelEn: "🪞 Modern Icons & Events",
                  queryAr: "حدثني عن قاعة مسرح مرايا وأبرز الفعاليات والمواسم الموسيقية الحالية في العُلا.",
                  queryEn: "Tell me about Maraya Concert Hall and current musical seasons & festivals in AlUla.",
                },
              ].map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSendMessage(isAr ? chip.queryAr : chip.queryEn)}
                  className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#F3EDE4] text-[#5D4037] hover:text-[#C49A6C] text-xs font-semibold border border-[#E8DFD1] hover:border-[#C49A6C] transition-all shadow-2xs"
                >
                  {isAr ? chip.labelAr : chip.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Section 4: 5-6 Clickable Sample Question Chips */}
          <SampleQuestions
            language={language}
            onSelectQuestion={(q) => handleSendMessage(q)}
          />

          {/* Chat Messages List */}
          <div className="min-h-[380px] bg-[#FAF7F2] rounded-2xl p-3 sm:p-5 border border-[#E8DFD1] space-y-4">
            {messages.map((msg) => (
              <ChatMessage key={msg.id} message={msg} language={language} />
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="p-4 rounded-2xl bg-white border border-[#E8DFD1] shadow-xs my-3 max-w-[85%] flex items-center gap-3 text-[#5D4037]">
                <div className="w-8 h-8 rounded-xl bg-[#C49A6C]/20 flex items-center justify-center shrink-0">
                  <RefreshCw className="w-4 h-4 animate-spin text-[#C49A6C]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#5D4037] flex items-center gap-1.5">
                    <Search className="w-3.5 h-3.5 text-[#C49A6C]" />
                    <span>
                      {isAr
                        ? "جاري التحقق والبحث في المصادر المعتمدة..."
                        : "Verifying facts with official sources..."}
                    </span>
                  </p>
                  <p className="text-[11px] text-[#7D6B5D]">
                    {isAr
                      ? "الهيئة الملكية لمحافظة العُلا (RCU) ومنظمة اليونسكو"
                      : "Royal Commission for AlUla (RCU) & UNESCO"}
                  </p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="bg-white rounded-2xl p-2 border-2 border-[#E8DFD1] focus-within:border-[#C49A6C] shadow-sm flex items-center gap-2 transition-colors"
          >
            <input
              ref={chatInputRef}
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder={
                isAr
                  ? "اكتب سؤالك عن الحِجر، التذاكر، الفنادق، أو المطاعم..."
                  : "Type your query about Hegra, tickets, hotels, or restaurants..."
              }
              className="flex-1 px-3 py-2 text-sm text-[#4A3F35] placeholder-[#A68F7B] bg-transparent focus:outline-none"
              disabled={isLoading}
            />

            <div className="flex items-center gap-1.5">
              <button
                type="submit"
                disabled={!inputQuery.trim() || isLoading}
                className="px-5 py-2.5 rounded-xl bg-[#5D4037] hover:bg-[#4A3F35] disabled:opacity-50 text-white font-bold text-xs flex items-center gap-2 transition-colors shadow-xs shrink-0"
              >
                <span>{isAr ? "إرسال" : "Send"}</span>
                <Send className="w-3.5 h-3.5 text-[#C49A6C]" />
              </button>
            </div>
          </form>
        </div>

        {/* Section: Live Weather in AlUla Today */}
        <LiveWeatherCard language={language} />

        {/* Section: Prayer Times in AlUla (Umm Al-Qura) */}
        <PrayerTimesCard language={language} />

        {/* Section 3: Trusted Sources */}
        <TrustedSources language={language} />
      </main>

      {/* Visitor Etiquette Modal */}
      <VisitorEtiquetteModal
        isOpen={isInfoModalOpen}
        language={language}
        onClose={() => setIsInfoModalOpen(false)}
      />

      {/* Footer */}
      <Footer language={language} />
    </div>
  );
}
