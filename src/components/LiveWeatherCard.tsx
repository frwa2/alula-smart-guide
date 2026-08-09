import React, { useState, useEffect, useRef } from "react";
import {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  CloudRain,
  Sunrise,
  Sunset,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Wind,
  Umbrella,
  CheckCircle2,
} from "lucide-react";
import { Language } from "../types";

interface LiveWeatherCardProps {
  language: Language;
}

interface ForecastDay {
  dayNameAr: string;
  dayNameEn: string;
  dateStrAr: string;
  dateStrEn: string;
  isToday: boolean;
  iconType: string;
  conditionAr: string;
  conditionEn: string;
  maxTemp: number;
  minTemp: number;
  rainProbability: number;
  windSpeed: number;
  humidity: number;
}

interface WeatherData {
  cityAr: string;
  cityEn: string;
  temperature: number;
  isDay: boolean;
  conditionAr: string;
  conditionEn: string;
  iconType: string;
  sunrise: string;
  sunset: string;
  humidity: number;
  windSpeed: number;
  updatedAt: string;
  updatedAtEn: string;
  forecast7Days: ForecastDay[];
  isRealData: boolean;
}

export const LiveWeatherCard: React.FC<LiveWeatherCardProps> = ({ language }) => {
  const isAr = language === "ar";
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [canScrollLeft, setCanScrollLeft] = useState<boolean>(true);
  const [canScrollRight, setCanScrollRight] = useState<boolean>(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const maxScroll = scrollWidth - clientWidth;

    if (maxScroll <= 5) {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      return;
    }

    if (isAr) {
      // In RTL Arabic: "Today" is at rightmost position, Future days expand to the left.
      // Scrolling Left (negative / towards left) moves to Future Days.
      // Scrolling Right (towards 0 / positive max) moves back to Today.
      if (scrollLeft < 0) {
        // Chrome/Firefox RTL
        const absLeft = Math.abs(scrollLeft);
        setCanScrollRight(absLeft > 10);
        setCanScrollLeft(absLeft < maxScroll - 10);
      } else if (scrollLeft > 0) {
        // Safari RTL
        setCanScrollLeft(scrollLeft > 10);
        setCanScrollRight(scrollLeft < maxScroll - 10);
      } else {
        // scrollLeft === 0 (Today at far right in Chrome RTL)
        setCanScrollRight(false);
        setCanScrollLeft(true);
      }
    } else {
      // LTR English: "Today" is at leftmost (scrollLeft = 0), Future days expand to right.
      const currentScroll = Math.abs(scrollLeft);
      setCanScrollLeft(currentScroll > 10);
      setCanScrollRight(currentScroll < maxScroll - 10);
    }
  };

  const fetchWeather = async () => {
    try {
      setRefreshing(true);
      const res = await fetch("/api/weather");
      if (res.ok) {
        const data = await res.json();
        setWeather(data);
      }
    } catch (e) {
      console.error("Error fetching live weather component:", e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  useEffect(() => {
    if (weather) {
      const timer = setTimeout(() => {
        updateScrollButtons();
      }, 100);
      window.addEventListener("resize", updateScrollButtons);
      return () => {
        clearTimeout(timer);
        window.removeEventListener("resize", updateScrollButtons);
      };
    }
  }, [weather, language]);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -280 : 280;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      setTimeout(updateScrollButtons, 350);
    }
  };

  const renderIcon = (type: string, isNight = false, className = "w-10 h-10 text-amber-500") => {
    if (type === "moon" || (isNight && type === "sun")) {
      return <Moon className={className.replace("text-amber-500", "text-[#C49A6C]")} />;
    }
    if (type === "cloud-moon") {
      return <CloudMoon className={className.replace("text-amber-500", "text-[#C49A6C]")} />;
    }
    if (type === "cloud-sun") {
      return <CloudSun className={className.replace("text-amber-500", "text-amber-600")} />;
    }
    if (type === "cloud") {
      return <Cloud className={className.replace("text-amber-500", "text-stone-500")} />;
    }
    if (type === "rain") {
      return <CloudRain className={className.replace("text-amber-500", "text-blue-500")} />;
    }
    return <Sun className={className} />;
  };

  return (
    <div className="w-full my-6 bg-[#FAF8F5] border border-[#E8DFD1] rounded-3xl p-5 sm:p-8 text-[#4A3F35] shadow-sm transition-all duration-300">
      {/* Section Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD1]/80 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-[#EFEAE2] text-[#5D4037] border border-[#E0D5C5]">
            {weather?.isDay ? (
              <Sun className="w-5 h-5 text-amber-600" />
            ) : (
              <Moon className="w-5 h-5 text-[#8C6D46]" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg sm:text-xl font-bold text-[#5D4037]">
                {isAr ? "الطقس في العُلا اليوم" : "AlUla Weather Today"}
              </h3>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                {weather?.isDay
                  ? isAr
                    ? "وقت نهار ☀️"
                    : "Daytime ☀️"
                  : isAr
                  ? "وقت ليل 🌙"
                  : "Nighttime 🌙"}
              </span>
            </div>
            <p className="text-xs text-[#7D6B5D] mt-0.5">
              {isAr
                ? "توقعات طقس دقيقة ومحدثة من الهيئة العامة للأرصاد"
                : "Accurate real-time meteorological forecasts for AlUla"}
            </p>
          </div>
        </div>

        <button
          onClick={fetchWeather}
          disabled={refreshing}
          className="p-2.5 rounded-xl bg-white hover:bg-[#F5EFE6] text-[#5D4037] border border-[#E8DFD1] transition-all text-xs font-bold flex items-center gap-2 shadow-2xs cursor-pointer active:scale-95"
          title={isAr ? "تحديث بيانات الطقس" : "Refresh Weather"}
        >
          <RefreshCw className={`w-4 h-4 text-[#8C6D46] ${refreshing ? "animate-spin" : ""}`} />
          <span className="hidden sm:inline">{isAr ? "تحديث الآن" : "Refresh"}</span>
        </button>
      </div>

      {loading ? (
        <div className="py-12 flex flex-col items-center justify-center gap-3 text-sm text-[#7D6B5D]">
          <RefreshCw className="w-7 h-7 text-[#8C6D46] animate-spin" />
          <span>{isAr ? "جاري جلب حالة الطقس الفعلية للعُلا..." : "Fetching live AlUla weather..."}</span>
        </div>
      ) : weather ? (
        <div className="space-y-8">
          {/* Top Row: Left Sunrise/Sunset & Right Current Temperature + Weather Condition */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-[#E8DFD1]/60 pb-6">
            {/* Sunrise & Sunset (Positioned according to RTL layout in picture) */}
            <div className="space-y-2 text-sm font-semibold text-[#5D4037] order-2 md:order-1">
              <div className="flex items-center gap-2">
                <Sunrise className="w-4 h-4 text-[#8C6D46]" />
                <span>
                  {isAr ? "شروق الشمس:" : "Sunrise:"}{" "}
                  <span className="font-mono text-base dir-ltr inline-block">{weather.sunrise}</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Sunset className="w-4 h-4 text-[#8C6D46]" />
                <span>
                  {isAr ? "غروب الشمس:" : "Sunset:"}{" "}
                  <span className="font-mono text-base dir-ltr inline-block">{weather.sunset}</span>
                </span>
              </div>
            </div>

            {/* Current Temperature & Big Weather Condition */}
            <div className="text-right space-y-1 w-full md:w-auto order-1 md:order-2 flex flex-col items-end">
              <div className="flex items-center gap-3">
                <span className="text-5xl sm:text-6xl font-light text-[#3D2C24]">
                  {weather.temperature}°C
                </span>
                {renderIcon(weather.iconType, !weather.isDay, "w-12 h-12 text-amber-500")}
              </div>
              <p className="text-xl font-bold text-[#5D4037]">
                {isAr ? weather.conditionAr : weather.conditionEn}
              </p>
              <p className="text-xs text-[#8C6D46] font-medium">
                {isAr ? weather.updatedAt : weather.updatedAtEn}
              </p>
            </div>
          </div>

          {/* 7 Days Forecast Horizontal Scroll Container */}
          <div className="relative">
            <div
              ref={scrollRef}
              onScroll={updateScrollButtons}
              className="flex items-stretch gap-3 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-[#D8CBB7] scrollbar-track-transparent snap-x"
            >
              {weather.forecast7Days.map((day, idx) => (
                <div
                  key={idx}
                  className={`flex-none w-[130px] sm:w-[150px] p-4 rounded-2xl border transition-all flex flex-col items-center text-center justify-between snap-start ${
                    day.isToday
                      ? "bg-[#EFEAE2] border-[#D8CBB7] shadow-sm ring-1 ring-[#D8CBB7]"
                      : "bg-white/60 border-[#E8DFD1] hover:bg-white/90"
                  }`}
                >
                  {/* Day Name & Date */}
                  <div className="space-y-0.5">
                    <h4 className="text-base font-bold text-[#3D2C24]">
                      {isAr ? day.dayNameAr : day.dayNameEn}
                    </h4>
                    <p className="text-xs font-semibold text-[#8C6D46]">
                      {day.isToday ? (isAr ? "اليوم" : "Today") : isAr ? day.dateStrAr : day.dateStrEn}
                    </p>
                  </div>

                  {/* Icon */}
                  <div className="my-3 flex items-center justify-center h-10">
                    {renderIcon(day.iconType, false, "w-8 h-8 text-amber-500")}
                  </div>

                  {/* Day Weather Details Table */}
                  <div className="w-full space-y-1.5 text-xs text-[#5D4037] pt-2 border-t border-[#E8DFD1]/60">
                    <div className="flex justify-between items-center">
                      <span className="text-[#8C6D46]">{isAr ? "العظمى:" : "High:"}</span>
                      <span className="font-bold">{day.maxTemp}°C</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8C6D46]">{isAr ? "الصغرى:" : "Low:"}</span>
                      <span className="font-bold">{day.minTemp}°C</span>
                    </div>
                    <div className="flex justify-between items-center pt-1 border-t border-[#E8DFD1]/40">
                      <span className="text-[#8C6D46] flex items-center gap-1">
                        <Umbrella className="w-3 h-3 text-blue-500" />
                        {isAr ? "الأمطار:" : "Rain:"}
                      </span>
                      <span className="font-bold">{day.rainProbability}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8C6D46] flex items-center gap-1">
                        <Wind className="w-3 h-3 text-stone-500" />
                        {isAr ? "الرياح:" : "Wind:"}
                      </span>
                      <span className="font-bold">{day.windSpeed}{isAr ? "كم/بالساعة" : "km/h"}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#8C6D46] flex items-center gap-1">
                        <Droplets className="w-3 h-3 text-blue-400" />
                        {isAr ? "الرطوبة:" : "Humidity:"}
                      </span>
                      <span className="font-bold">{day.humidity}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Arrows (Matching position in image - Bottom Left) */}
            <div className="flex items-center gap-2 mt-4 pt-2">
              <button
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className={`p-2.5 rounded-full border transition-all ${
                  canScrollLeft
                    ? "bg-white hover:bg-[#EFEAE2] text-[#5D4037] border-[#D8CBB7] shadow-2xs active:scale-90 cursor-pointer opacity-100"
                    : "bg-[#F3EFEA] text-[#A8988A] border-[#E8DFD1] opacity-40 cursor-not-allowed"
                }`}
                aria-label={isAr ? "الأيام القادمة" : "Scroll left"}
                title={isAr ? "التنقل للأيام القادمة (المستقبل)" : "Next days"}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                className={`p-2.5 rounded-full border transition-all ${
                  canScrollRight
                    ? "bg-white hover:bg-[#EFEAE2] text-[#5D4037] border-[#D8CBB7] shadow-2xs active:scale-90 cursor-pointer opacity-100"
                    : "bg-[#F3EFEA] text-[#A8988A] border-[#E8DFD1] opacity-40 cursor-not-allowed"
                }`}
                aria-label={isAr ? "الرجوع لليوم" : "Scroll right"}
                title={isAr ? "الرجوع للأيام السابقة" : "Previous days"}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
