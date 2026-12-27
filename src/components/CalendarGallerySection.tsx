import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";
import { BotanicalZariSprig } from "./ornaments/IslamicOrnaments";

const WEEKDAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

interface CalendarGallerySectionProps {
  onOpenCeremonyPopup: (eventId: "nikah" | "walima") => void;
}

export const CalendarGallerySection: React.FC<CalendarGallerySectionProps> = ({
  onOpenCeremonyPopup,
}) => {
  const [selectedEventId, setSelectedEventId] = useState<"nikah" | "walima">("nikah");
  const shouldReduceMotion = useReducedMotion();

  const { leadingBlanks, daysInMonth } = useMemo(() => {
    const firstDayIndex = new Date(2027, 0, 1).getDay(); // 5 (Friday)
    const totalDays = new Date(2027, 1, 0).getDate(); // 31
    return {
      leadingBlanks: Array.from({ length: firstDayIndex }),
      daysInMonth: Array.from({ length: totalDays }, (_, i) => i + 1),
    };
  }, []);

  const activeEvent: WeddingEvent =
    selectedEventId === "nikah" ? weddingConfig.events.nikah : weddingConfig.events.walima;

  return (
    <section
      aria-label="Save the Date January 2027 Calendar and Ceremony Tabs"
      className="relative min-h-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#0A1323] via-[#0F1E37] to-[#0C182D] silk-grain px-9 sm:px-10 pt-12 pb-20 text-center text-[#FAF7F4]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 84% 18%, rgba(47, 81, 143, 0.28) 0%, transparent 52%), radial-gradient(circle at 16% 82%, rgba(217, 188, 180, 0.14) 0%, transparent 50%)",
        }}
      />
      <div className="pointer-events-none absolute inset-3 rounded-[26px] border border-[#E2CCA5]/28" />

      <div className="pointer-events-none absolute -right-8 -top-5 opacity-35">
        <BotanicalZariSprig className="w-36 h-36" variant="groom" flip />
      </div>

      {/* Header */}
      <div className="relative z-10 mb-2">
        <span className="font-engraved text-[10px] tracking-[0.28em] uppercase text-[#C6A87C]">
          Inshallah · Save The Dates
        </span>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#FAF7F4] leading-none">
          January <span className="italic text-[#E2CCA5]">2027</span>
        </h2>
      </div>

      {/* Spacious January 2027 Calendar Card (Matching Reference Screenshot Proportions) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 my-auto mx-auto w-full max-w-[344px] rounded-[22px] border border-[#C6A87C]/35 bg-[#111927]/92 p-3.5 sm:p-4 shadow-[0_18px_45px_rgba(0,0,0,0.48)] backdrop-blur-sm"
      >
        <div className="grid grid-cols-7 gap-1 pb-2 border-b border-[#CBD2DC]/15 text-center">
          {WEEKDAYS.map((day) => (
            <span
              key={day}
              className="font-engraved text-[9px] tracking-[0.12em] text-[#9AA8B8]"
            >
              {day}
            </span>
          ))}
        </div>

        <div className="mt-2.5 grid grid-cols-7 gap-1.5 text-center">
          {leadingBlanks.map((_, idx) => (
            <div key={`blank-${idx}`} className="h-8" aria-hidden="true" />
          ))}

          {daysInMonth.map((day) => {
            const isNikah = day === weddingConfig.events.nikah.calendarDay;
            const isWalima = day === weddingConfig.events.walima.calendarDay;
            const isSelected =
              (isNikah && selectedEventId === "nikah") ||
              (isWalima && selectedEventId === "walima");

            if (isNikah || isWalima) {
              return (
                <motion.button
                  key={day}
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => setSelectedEventId(isNikah ? "nikah" : "walima")}
                  aria-pressed={isSelected}
                  aria-label={
                    isNikah
                      ? "January 10, 2027 — The Nikah"
                      : "January 11, 2027 — Dawat-e-Walima"
                  }
                  className={`relative flex h-8 flex-col items-center justify-center rounded-lg text-xs font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2CCA5] ${
                    isNikah
                      ? isSelected
                        ? "bg-gradient-to-br from-[#D9BCB4] via-[#E2CCA5] to-[#C6A87C] text-[#0F131B] shadow-[0_0_18px_rgba(226,204,165,0.55)] scale-105"
                        : "border border-[#D9BCB4]/75 bg-[#D9BCB4]/18 text-[#FAF7F4] hover:bg-[#D9BCB4]/30"
                      : isSelected
                        ? "bg-gradient-to-br from-[#3B63B0] via-[#2F518F] to-[#1D3566] text-[#FAF7F4] ring-1 ring-[#CBD2DC]/85 shadow-[0_0_18px_rgba(75,116,194,0.6)] scale-105"
                        : "border border-[#4B74C2]/75 bg-[#2F518F]/25 text-[#CBD2DC] hover:bg-[#2F518F]/40"
                  }`}
                >
                  <span className="leading-none">{day}</span>
                  <span
                    className={`text-[6px] uppercase tracking-wider leading-none mt-0.5 ${
                      isNikah && isSelected ? "text-[#0F131B]/85" : "text-[#E2CCA5]"
                    }`}
                  >
                    {isNikah ? "Nikah" : "Walima"}
                  </span>
                </motion.button>
              );
            }

            return (
              <div
                key={day}
                className="flex h-8 items-center justify-center rounded-lg text-xs text-[#CBD2DC]/75"
              >
                {day}
              </div>
            );
          })}
        </div>

        {/* Selected Day Details Summary Box (Zero Calendar Export Buttons) */}
        <div className="mt-3 rounded-xl border border-[#CBD2DC]/15 bg-[#0A101B]/90 px-3.5 py-2.5 text-center">
          <p className="text-[10px] font-engraved tracking-[0.18em] uppercase text-[#E2CCA5]">
            {activeEvent.label} · {activeEvent.calendarDay} Jan 2027
          </p>
          <p className="mt-0.5 text-xs sm:text-[13px] font-semibold text-[#FAF7F4]">
            {activeEvent.timeDisplay}
          </p>
          <p className="mt-0.5 text-[11px] text-[#A6B9C8] truncate">
            {activeEvent.venueName}
          </p>
        </div>
      </motion.div>

      {/* Sunnah Nikah Dua */}
      <div className="relative z-10 my-2">
        <p dir="rtl" className="font-arabic text-base sm:text-lg text-[#E2CCA5]">
          {weddingConfig.verses.sunnahDuaArabic}
        </p>
        <p className="mt-0.5 mx-auto max-w-[300px] font-display italic text-[12.5px] text-[#CBD2DC]/88 leading-snug">
          &ldquo;{weddingConfig.verses.sunnahDuaTranslation}&rdquo;
        </p>
      </div>

      {/* The Nikah & Dawat-e-Walima Circular Medallion Tabs Below Calendar -> Opens 3D Card PopUp */}
      <div className="relative z-10">
        <div className="grid grid-cols-2 gap-6 max-w-[250px] mx-auto">
          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              setSelectedEventId("nikah");
              onOpenCeremonyPopup("nikah");
            }}
            className="group flex flex-col items-center cursor-pointer focus:outline-none"
          >
            <div className="relative flex h-13 w-13 items-center justify-center rounded-full border border-[#C6A87C]/70 p-1 shadow-[0_8px_22px_rgba(0,0,0,0.45)] group-hover:border-[#E2CCA5] transition-colors">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#D9BCB4] via-[#E2CCA5] to-[#C6A87C] text-[#0F131B]">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>
            <span className="mt-1.5 font-display text-sm font-semibold text-[#FAF7F4] group-hover:text-[#E2CCA5] transition-colors">
              {weddingConfig.events.nikah.label}
            </span>
            <span className="text-[9px] font-engraved tracking-[0.16em] uppercase text-[#9AA8B8]">
              Sun · 10 Jan
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.04 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              setSelectedEventId("walima");
              onOpenCeremonyPopup("walima");
            }}
            className="group flex flex-col items-center cursor-pointer focus:outline-none"
          >
            <div className="relative flex h-13 w-13 items-center justify-center rounded-full border border-[#C6A87C]/70 p-1 shadow-[0_8px_22px_rgba(0,0,0,0.45)] group-hover:border-[#E2CCA5] transition-colors">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#3B63B0] via-[#2F518F] to-[#1D3566] text-[#FAF7F4]">
                <Heart className="w-5 h-5" />
              </div>
            </div>
            <span className="mt-1.5 font-display text-sm font-semibold text-[#FAF7F4] group-hover:text-[#E2CCA5] transition-colors">
              {weddingConfig.events.walima.label}
            </span>
            <span className="text-[9px] font-engraved tracking-[0.16em] uppercase text-[#9AA8B8]">
              Mon · 11 Jan
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
