import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";
import { Animated3DText } from "./ornaments/Typography3D";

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
      id="dates-section"
      aria-label="Save the Date January 2027 Calendar and Ceremony Tabs"
      className="scroll-mt-8 relative px-5 sm:px-7 py-6 text-center text-[#FAF6EB]"
    >
      {/* 3D Typographic Header */}
      <div className="relative z-20 mb-4">
        <Animated3DText
          as="p"
          className="font-engraved text-[10px] tracking-[0.28em] uppercase text-[#D6C59E]"
        >
          Inshallah · Save The Dates
        </Animated3DText>
        <Animated3DText
          as="h2"
          delay={0.08}
          className="mt-1 font-display text-4xl font-semibold text-[#FAF6EB] font-3d-ivory leading-none"
        >
          January <span className="italic zari-shimmer-text">2027</span>
        </Animated3DText>
      </div>

      {/* Spacious January 2027 Calendar Card in Dark Pista & Warm Ivory */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, rotateX: 12 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="perspective-900 relative z-20 mx-auto w-full max-w-[356px] rounded-[22px] border border-[#EAE0C8]/38 bg-[#112219]/92 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.48)] backdrop-blur-md"
      >
        <div className="grid grid-cols-7 gap-1 pb-2 border-b border-[#EAE0C8]/18 text-center">
          {WEEKDAYS.map((day) => (
            <span
              key={day}
              className="font-engraved text-[9px] tracking-[0.12em] text-[#9EB3A5]"
            >
              {day}
            </span>
          ))}
        </div>

        <div className="mt-2.5 grid grid-cols-7 gap-1.5 text-center">
          {leadingBlanks.map((_, idx) => (
            <div key={`blank-${idx}`} className="h-8 sm:h-9" aria-hidden="true" />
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
                  className={`relative flex h-8 sm:h-9 flex-col items-center justify-center rounded-lg text-xs font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EAE0C8] ${
                    isNikah
                      ? isSelected
                        ? "bg-gradient-to-br from-[#FFFDF8] via-[#EAE0C8] to-[#D6C59E] text-[#0E1F16] shadow-[0_0_18px_rgba(234,224,200,0.55)] scale-105"
                        : "border border-[#EAE0C8]/75 bg-[#EAE0C8]/18 text-[#FAF6EB] hover:bg-[#EAE0C8]/30"
                      : isSelected
                        ? "bg-gradient-to-br from-[#46785E] via-[#2D5440] to-[#1D3B2B] text-[#FAF6EB] ring-1 ring-[#EAE0C8]/85 shadow-[0_0_18px_rgba(70,120,94,0.65)] scale-105"
                        : "border border-[#46785E]/80 bg-[#2D5440]/30 text-[#C4D2C7] hover:bg-[#2D5440]/45"
                  }`}
                >
                  <span className="leading-none">{day}</span>
                  <span
                    className={`text-[6px] uppercase tracking-wider leading-none mt-0.5 ${
                      isNikah && isSelected ? "text-[#0E1F16]/85" : "text-[#EAE0C8]"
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
                className="flex h-8 sm:h-9 items-center justify-center rounded-lg text-xs text-[#C4D2C7]/80"
              >
                {day}
              </div>
            );
          })}
        </div>

        {/* Selected Day Details Summary Box (Zero Calendar Export Buttons) */}
        <div className="mt-3.5 rounded-xl border border-[#EAE0C8]/18 bg-[#0A1710]/90 px-3.5 py-2.5 text-center">
          <p className="text-[10px] font-engraved tracking-[0.18em] uppercase text-[#EAE0C8]">
            {activeEvent.label} · {activeEvent.calendarDay} Jan 2027
          </p>
          <p className="mt-0.5 text-xs sm:text-[13px] font-semibold text-[#FAF6EB]">
            {activeEvent.timeDisplay}
          </p>
          <p className="mt-0.5 text-[11px] text-[#9EB3A5] truncate">
            {activeEvent.venueName}
          </p>
        </div>
      </motion.div>

      {/* Sunnah Nikah Dua */}
      <Animated3DText delay={0.1} className="relative z-20 my-5">
        <p dir="rtl" className="font-arabic text-lg sm:text-xl text-[#EAE0C8] font-3d-ivory">
          {weddingConfig.verses.sunnahDuaArabic}
        </p>
        <p className="mt-1 mx-auto max-w-[310px] font-display italic text-[13.5px] text-[#C4D2C7] leading-snug">
          &ldquo;{weddingConfig.verses.sunnahDuaTranslation}&rdquo;
        </p>
      </Animated3DText>

      {/* The Nikah & Dawat-e-Walima Circular Medallion Tabs Below Calendar -> Opens 3D Card PopUp */}
      <div className="relative z-20">
        <div className="grid grid-cols-2 gap-6 max-w-[260px] mx-auto">
          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              setSelectedEventId("nikah");
              onOpenCeremonyPopup("nikah");
            }}
            className="group flex flex-col items-center cursor-pointer focus:outline-none"
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#EAE0C8]/75 p-1 shadow-[0_10px_24px_rgba(0,0,0,0.45)] group-hover:border-[#FFFDF8] transition-colors">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#FFFDF8] via-[#EAE0C8] to-[#D6C59E] text-[#0E1F16]">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>
            <span className="mt-1.5 font-display text-base font-semibold text-[#FAF6EB] group-hover:text-[#EAE0C8] transition-colors">
              {weddingConfig.events.nikah.label}
            </span>
            <span className="text-[9.5px] font-engraved tracking-[0.16em] uppercase text-[#9EB3A5]">
              Sun · 10 Jan
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              setSelectedEventId("walima");
              onOpenCeremonyPopup("walima");
            }}
            className="group flex flex-col items-center cursor-pointer focus:outline-none"
          >
            <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#EAE0C8]/75 p-1 shadow-[0_10px_24px_rgba(0,0,0,0.45)] group-hover:border-[#FFFDF8] transition-colors">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#46785E] via-[#2D5440] to-[#1D3B2B] text-[#FAF6EB]">
                <Heart className="w-5 h-5" />
              </div>
            </div>
            <span className="mt-1.5 font-display text-base font-semibold text-[#FAF6EB] group-hover:text-[#EAE0C8] transition-colors">
              {weddingConfig.events.walima.label}
            </span>
            <span className="text-[9.5px] font-engraved tracking-[0.16em] uppercase text-[#9EB3A5]">
              Mon · 11 Jan
            </span>
          </motion.button>
        </div>

        <p className="mt-2.5 font-display italic text-xs text-[#9EB3A5]">
          Tap a ceremony emblem to open its 3D card
        </p>
      </div>
    </section>
  );
};
