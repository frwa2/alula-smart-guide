import React, { useState, useEffect } from "react";
import {
  Clock,
  Sunrise,
  Sunset,
  Sun,
  Moon,
  CloudSun,
  RefreshCw,
  MapPin,
  Sparkles,
  CheckCircle2,
  Bell,
} from "lucide-react";
import { Language } from "../types";

interface PrayerTimesCardProps {
  language: Language;
}

interface PrayerData {
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
  dateHijri: string;
  dateGregorian: string;
}

interface PrayerItem {
  id: string;
  titleAr: string;
  titleEn: string;
  time: string;
  icon: React.ReactNode;
  isPrayer: boolean;
}

export const PrayerTimesCard: React.FC<PrayerTimesCardProps> = ({ language }) => {
  const isAr = language === "ar";
  const [data, setData] = useState<PrayerData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");
  const [nextPrayerId, setNextPrayerId] = useState<string>("");
  const [minutesToNext, setMinutesToNext] = useState<number | null>(null);

  const fetchPrayerTimes = async () => {
    try {
      setRefreshing(true);
      const res = await fetch("/api/prayer-times");
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          setData({
            fajr: json.fajr || "04:31",
            sunrise: json.sunrise || "05:57",
            dhuhr: json.dhuhr || "12:34",
            asr: json.asr || "16:04",
            maghrib: json.maghrib || "19:10",
            isha: json.isha || "20:40",
            dateHijri: json.dateHijri || "",
            dateGregorian: json.dateGregorian || "",
          });
        }
      }
    } catch (e) {
      console.error("Error fetching prayer times:", e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPrayerTimes();
  }, []);

  // Update real-time clock & calculate next prayer
  useEffect(() => {
    const updateTimeAndNextPrayer = () => {
      const now = new Date();
      
      // Get current time in Asia/Riyadh
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Riyadh",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setCurrentTimeStr(formatter.format(now));

      if (!data) return;

      // Extract current hours and minutes in Riyadh
      const riyadhNow = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Riyadh" }));
      const currentMinutes = riyadhNow.getHours() * 60 + riyadhNow.getMinutes();

      const parseTimeToMinutes = (tStr: string) => {
        if (!tStr) return 0;
        const [h, m] = tStr.split(":").map(Number);
        return h * 60 + (m || 0);
      };

      const prayers = [
        { id: "fajr", mins: parseTimeToMinutes(data.fajr) },
        { id: "sunrise", mins: parseTimeToMinutes(data.sunrise) },
        { id: "dhuhr", mins: parseTimeToMinutes(data.dhuhr) },
        { id: "asr", mins: parseTimeToMinutes(data.asr) },
        { id: "maghrib", mins: parseTimeToMinutes(data.maghrib) },
        { id: "isha", mins: parseTimeToMinutes(data.isha) },
      ];

      // Find the first prayer today after current time
      let nextP = prayers.find((p) => p.mins > currentMinutes);

      if (nextP) {
        setNextPrayerId(nextP.id);
        setMinutesToNext(nextP.mins - currentMinutes);
      } else {
        // Next prayer is Fajr tomorrow
        setNextPrayerId("fajr");
        const minsUntilMidnight = 24 * 60 - currentMinutes;
        setMinutesToNext(minsUntilMidnight + prayers[0].mins);
      }
    };

    updateTimeAndNextPrayer();
    const interval = setInterval(updateTimeAndNextPrayer, 1000);
    return () => clearInterval(interval);
  }, [data]);

  // Convert "14:30" string into "2:30 م" or "2:30 PM"
  const format12H = (time24: string) => {
    if (!time24) return "--:--";
    const [hStr, mStr] = time24.split(":");
    let h = parseInt(hStr, 10);
    const m = mStr || "00";
    const ampmAr = h >= 12 ? "م" : "ص";
    const ampmEn = h >= 12 ? "PM" : "AM";

    h = h % 12;
    if (h === 0) h = 12;

    return isAr ? `${h}:${m} ${ampmAr}` : `${h}:${m} ${ampmEn}`;
  };

  const prayerItems: PrayerItem[] = [
    {
      id: "fajr",
      titleAr: "الفجر",
      titleEn: "Fajr",
      time: data ? format12H(data.fajr) : "04:31 ص",
      icon: <Sunrise className="w-5 h-5 text-amber-500" />,
      isPrayer: true,
    },
    {
      id: "sunrise",
      titleAr: "الشروق",
      titleEn: "Sunrise",
      time: data ? format12H(data.sunrise) : "05:57 ص",
      icon: <Sun className="w-5 h-5 text-amber-400" />,
      isPrayer: false,
    },
    {
      id: "dhuhr",
      titleAr: "الظهر",
      titleEn: "Dhuhr",
      time: data ? format12H(data.dhuhr) : "12:34 م",
      icon: <Sun className="w-5 h-5 text-amber-500" />,
      isPrayer: true,
    },
    {
      id: "asr",
      titleAr: "العصر",
      titleEn: "Asr",
      time: data ? format12H(data.asr) : "04:04 م",
      icon: <CloudSun className="w-5 h-5 text-amber-600" />,
      isPrayer: true,
    },
    {
      id: "maghrib",
      titleAr: "المغرب",
      titleEn: "Maghrib",
      time: data ? format12H(data.maghrib) : "07:10 م",
      icon: <Sunset className="w-5 h-5 text-orange-500" />,
      isPrayer: true,
    },
    {
      id: "isha",
      titleAr: "العشاء",
      titleEn: "Isha",
      time: data ? format12H(data.isha) : "08:40 م",
      icon: <Moon className="w-5 h-5 text-[#C49A6C]" />,
      isPrayer: true,
    },
  ];

  const formatMinutesRemaining = (mins: number | null) => {
    if (mins === null) return "";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h > 0) {
      return isAr
        ? `متبقي ${h} ساعة و ${m} دقيقة`
        : `in ${h}h ${m}m`;
    }
    return isAr ? `متبقي ${m} دقيقة` : `in ${m} mins`;
  };

  const getNextPrayerTitle = () => {
    const item = prayerItems.find((p) => p.id === nextPrayerId);
    if (!item) return "";
    return isAr ? item.titleAr : item.titleEn;
  };

  return (
    <div
      id="prayer-times-section"
      className="bg-white rounded-3xl p-5 sm:p-7 border border-[#E8DFD1] shadow-sm space-y-6 scroll-mt-24 transition-all"
    >
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E8DFD1]">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-[#5D4037] rounded-2xl text-white shadow-xs shrink-0">
            <Clock className="w-6 h-6 text-[#C49A6C]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl sm:text-2xl font-black text-[#5D4037]">
                {isAr ? "أوقات الصلاة في العلا" : "Prayer Times in AlUla"}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F3EDE4] text-[#8C6D4F] text-[11px] font-bold border border-[#E8DFD1] flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#C49A6C]" />
                {isAr ? "تقويم أم القرى الرسمي" : "Official Umm Al-Qura"}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#7D6B5D] mt-0.5 flex items-center gap-2">
              <span>
                {data?.dateGregorian ||
                  new Date().toLocaleDateString(isAr ? "ar-SA" : "en-US")}
              </span>
              {data?.dateHijri && (
                <>
                  <span className="text-[#C49A6C]">•</span>
                  <span className="font-semibold text-[#8C6D4F]">{data.dateHijri}</span>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Live Clock & Refresh Button */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          {nextPrayerId && (
            <div className="px-3.5 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#C49A6C]/40 text-xs font-bold text-[#5D4037] flex items-center gap-2 shadow-2xs">
              <Bell className="w-4 h-4 text-[#C49A6C] animate-pulse" />
              <div>
                <span className="text-[#8C6D4F]">
                  {isAr ? "الصلاة القادمة: " : "Next: "}
                </span>
                <span className="text-[#5D4037] font-black">{getNextPrayerTitle()}</span>
                {minutesToNext !== null && (
                  <span className="text-xs font-normal text-[#7D6B5D] ms-1.5">
                    ({formatMinutesRemaining(minutesToNext)})
                  </span>
                )}
              </div>
            </div>
          )}

          <button
            onClick={fetchPrayerTimes}
            disabled={refreshing}
            className="p-2.5 rounded-xl bg-[#F3EDE4] hover:bg-[#EBDDCB] text-[#5D4037] text-xs font-bold border border-[#E8DFD1] transition-colors flex items-center justify-center shrink-0"
            title={isAr ? "تحديث المواقيت" : "Refresh Prayer Times"}
          >
            <RefreshCw
              className={`w-4 h-4 text-[#C49A6C] ${refreshing ? "animate-spin" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Grid of Prayer Cards */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="h-28 bg-[#FAF7F2] rounded-2xl border border-[#E8DFD1]"
            ></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {prayerItems.map((item) => {
            const isNext = item.id === nextPrayerId;
            return (
              <div
                key={item.id}
                className={`relative p-4 rounded-2xl border transition-all flex flex-col items-center text-center justify-between min-h-[115px] ${
                  isNext
                    ? "bg-[#5D4037] text-white border-[#C49A6C] ring-2 ring-[#C49A6C]/50 shadow-md transform -translate-y-0.5"
                    : "bg-[#FAF7F2] hover:bg-white text-[#4A3F35] border-[#E8DFD1] hover:border-[#C49A6C]"
                }`}
              >
                {/* Next Badge */}
                {isNext && (
                  <span className="absolute -top-2.5 px-2 py-0.5 rounded-full bg-[#C49A6C] text-white text-[10px] font-black shadow-xs tracking-tight flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" />
                    {isAr ? "الصلاة القادمة" : "Next Prayer"}
                  </span>
                )}

                <div className="flex flex-col items-center gap-1 mt-1">
                  <div
                    className={`p-2 rounded-xl ${
                      isNext ? "bg-white/10 text-white" : "bg-white text-[#5D4037] shadow-2xs"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <span
                    className={`text-xs font-bold ${
                      isNext ? "text-[#EBDDCB]" : "text-[#7D6B5D]"
                    }`}
                  >
                    {isAr ? item.titleAr : item.titleEn}
                  </span>
                </div>

                <div className="mt-2">
                  <span
                    className={`text-base sm:text-lg font-black tracking-tight ${
                      isNext ? "text-white" : "text-[#5D4037]"
                    }`}
                  >
                    {item.time}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Mandatory Footnote as requested by user */}
      <div className="pt-2 border-t border-[#E8DFD1]/60 flex items-center gap-2 text-xs text-[#8C6D4F]">
        <CheckCircle2 className="w-4 h-4 text-[#C49A6C] shrink-0" />
        <p className="leading-relaxed">
          {isAr
            ? "الأوقات معتمدة على تقويم أم القرى الرسمي، وقد تختلف بدقائق بسيطة حسب موقعك داخل المحافظة."
            : "Times are based on the official Umm Al-Qura calendar, and may vary by a few minutes depending on your exact location in the governorate."}
        </p>
      </div>
    </div>
  );
};
