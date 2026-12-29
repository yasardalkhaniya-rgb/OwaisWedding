import React, { useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";
import {
  BotanicalZariSprig,
  ForestDraperyCorner,
  HangingFanusLantern,
  MughalScallopedArch,
} from "./ornaments/IslamicOrnaments";
import { Animated3DText } from "./ornaments/Typography3D";

interface CalendarGallerySectionProps {
  onJumpToCeremony: (eventId: "nikah" | "walima") => void;
}

/**
 * Save the Date — Spacious January 2027 Calendar arranged above Owais's Nikah.
 * Clicking date 10 or 11 focuses the corresponding medallion below with a larger
 * scale and continuous heartbeat pulse (and updates the summary card in place).
 * Clicking a medallion scrolls cleanly down to Owais's Nikah or Dawat-e-Walima.
 */
export const CalendarGallerySection: React.FC<CalendarGallerySectionProps> = ({
  onJumpToCeremony,
}) => {
  const [selectedEventId, setSelectedEventId] = useState<"nikah" | "walima">("nikah");
  const [beatingMedallion, setBeatingMedallion] = useState<"nikah" | "walima" | null>(null);
  const nikahMedallionRef = useRef<HTMLButtonElement | null>(null);
  const walimaMedallionRef = useRef<HTMLButtonElement | null>(null);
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

  const handleDateClick = (eventId: "nikah" | "walima") => {
    setSelectedEventId(eventId);
    setBeatingMedallion(eventId);
    const targetRef = eventId === "nikah" ? nikahMedallionRef : walimaMedallionRef;
    window.requestAnimationFrame(() => {
      targetRef.current?.focus({ preventScroll: true });
    });
  };

  const handleMedallionClick = (eventId: "nikah" | "walima") => {
    setSelectedEventId(eventId);
    setBeatingMedallion(eventId);
    onJumpToCeremony(eventId);
  };

  const isNikahFocused = beatingMedallion === "nikah";
  const isWalimaFocused = beatingMedallion === "walima";

  return (
    <section
      id="dates-section"
      aria-label="Save the Date January 2027 Calendar and Ceremony Links"
      className="scroll-mt-8 relative px-5 sm:px-7 py-2 text-center text-[#102F21]"
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, rotateX: 12 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="perspective-900 relative overflow-hidden rounded-[28px] border border-[#1A4A34]/40 bg-[#FFFDF8]/96 px-4 sm:px-5 pt-10 pb-10 shadow-[0_22px_52px_rgba(17,53,37,0.14)]"
      >
        <div className="pointer-events-none absolute inset-0 organza-grain" />

        {/* Draped Forest Silk Curtains & Swaying Lanterns */}
        <div className="pointer-events-none absolute -top-1 -left-1 z-10">
          <ForestDraperyCorner className="w-28 h-32" />
        </div>
        <div className="pointer-events-none absolute -top-1 -right-1 z-10">
          <ForestDraperyCorner className="w-28 h-32" flip />
        </div>
        <div className="pointer-events-none absolute left-4 top-2 z-10">
          <HangingFanusLantern className="w-9 h-24" />
        </div>
        <div className="pointer-events-none absolute right-4 top-2 z-10">
          <HangingFanusLantern className="w-9 h-24" reverse />
        </div>
        <div className="pointer-events-none absolute -bottom-7 -left-8 opacity-45">
          <BotanicalZariSprig className="w-24 h-24" variant="groom" />
        </div>
        <div className="pointer-events-none absolute -bottom-7 -right-8 opacity-45">
          <BotanicalZariSprig className="w-24 h-24" variant="bride" flip />
        </div>

        <div className="pointer-events-none mx-auto w-56 opacity-75">
          <MughalScallopedArch className="w-full h-8" strokeColor="#B8924A" />
        </div>

        {/* Save the Date Typographic Header */}
        <div className="relative z-20 pt-2">
          <Animated3DText
            as="h2"
            className="font-display text-[42px] font-semibold leading-none forest-shimmer-text"
          >
            Save <span className="italic font-normal text-3xl text-[#B8924A]">the</span> Date
          </Animated3DText>
          <p className="mt-1.5 font-display text-[15px] tracking-wide text-[#225C42]">
            A celebration of love awaits
          </p>
          <p className="mt-3 font-engraved text-xl tracking-[0.2em] uppercase text-[#113525]">
            January 2027
          </p>
        </div>

        {/* Clean Airy Calendar Grid — Clicking 10 or 11 highlights summary & focuses beating medallion */}
        <div className="relative z-20 mx-auto mt-4 max-w-[300px] border-b border-[#B8924A]/35 pb-4">
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {leadingBlanks.map((_, idx) => (
              <div key={`blank-${idx}`} className="h-9" aria-hidden="true" />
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
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDateClick(isNikah ? "nikah" : "walima")}
                    aria-pressed={isSelected}
                    aria-label={
                      isNikah
                        ? "January 10, 2027 — Owais's Nikah"
                        : "January 11, 2027 — Dawat-e-Walima"
                    }
                    className={`relative flex h-9 flex-col items-center justify-center rounded-full text-sm font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#113525] ${
                      isSelected
                        ? "bg-[#113525] text-[#FAF6EB] shadow-[0_6px_16px_rgba(17,53,37,0.35)] scale-105"
                        : "border-2 border-[#1A4A34]/65 bg-[#FAF6EB] text-[#113525] hover:bg-[#EFE6D1]"
                    }`}
                  >
                    <Heart
                      className={`pointer-events-none absolute -top-1.5 -right-1 w-3.5 h-3.5 ${
                        isSelected ? "text-[#D4B679] fill-[#D4B679]" : "text-[#1A4A34] fill-[#FAF6EB]"
                      }`}
                    />
                    <span className="leading-none">{day}</span>
                  </motion.button>
                );
              }

              return (
                <div
                  key={day}
                  className="flex h-9 items-center justify-center text-[13.5px] font-medium text-[#1A4A34]/90"
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Date Summary + Closing Invite Line */}
        <div className="relative z-20 pt-3.5 space-y-2">
          <div className="mx-auto max-w-[290px] rounded-2xl border border-[#1A4A34]/25 bg-[#FAF6EB] px-4 py-2.5">
            <p className="font-engraved text-[9.5px] tracking-[0.2em] uppercase text-[#9C7B3E]">
              {activeEvent.label} · {activeEvent.calendarDay}th January 2027
            </p>
            <p className="mt-0.5 font-display text-base font-semibold text-[#113525]">
              {activeEvent.timeDisplay}
            </p>
            <p className="text-[11px] font-medium text-[#3D6350] truncate">
              {activeEvent.venueName}
            </p>
          </div>

          <p className="pt-1 font-display italic text-[17px] text-[#1A4A34]">
            We look forward to celebrating with you
          </p>
        </div>

        {/* The Nikah & Dawat-e-Walima Medallions Below Calendar */}
        <div className="relative z-20 pt-5">
          <div className="grid grid-cols-2 gap-6 max-w-[265px] mx-auto items-start">
            {/* Nikah Medallion */}
            <motion.button
              ref={nikahMedallionRef}
              type="button"
              data-focused-medallion={isNikahFocused ? "true" : "false"}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleMedallionClick("nikah")}
              aria-label="Scroll to Owais's Nikah"
              className={`group flex flex-col items-center cursor-pointer rounded-2xl px-2 py-1.5 transition-all focus:outline-none ${
                isNikahFocused
                  ? "opacity-100"
                  : beatingMedallion === "walima"
                    ? "opacity-65 scale-95"
                    : "opacity-100"
              }`}
            >
              <div className="relative flex items-center justify-center">
                {isNikahFocused && !shouldReduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: [1.05, 1.55], opacity: [0.55, 0] }}
                    transition={{ duration: 1.35, repeat: Infinity, ease: "easeOut" }}
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#B8924A]"
                  />
                )}
                <motion.div
                  animate={
                    isNikahFocused
                      ? shouldReduceMotion
                        ? { scale: 1.2 }
                        : { scale: [1.18, 1.32, 1.2, 1.36, 1.18] }
                      : { scale: 1 }
                  }
                  transition={
                    isNikahFocused && !shouldReduceMotion
                      ? {
                          duration: 1.35,
                          times: [0, 0.14, 0.28, 0.44, 1],
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                      : { type: "spring", stiffness: 260, damping: 20 }
                  }
                  className={`flex h-14 w-14 items-center justify-center rounded-full border-2 p-1 bg-[#FAF6EB] transition-shadow ${
                    isNikahFocused
                      ? "border-[#113525] ring-4 ring-[#B8924A]/50 shadow-[0_12px_28px_rgba(184,146,74,0.45)]"
                      : "border-[#B8924A] shadow-[0_8px_20px_rgba(17,53,37,0.18)]"
                  }`}
                >
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#FAF6EB] text-[#113525] border border-[#1A4A34]/25">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </motion.div>
              </div>
              <span
                className={`mt-4 font-display text-base font-semibold transition-colors ${
                  isNikahFocused ? "text-[#0B2419]" : "text-[#113525]"
                }`}
              >
                {weddingConfig.events.nikah.label}
              </span>
              <span className="text-[9.5px] font-engraved tracking-[0.16em] uppercase text-[#3D6350]">
                Sun · 10 Jan
              </span>
            </motion.button>

            {/* Walima Medallion */}
            <motion.button
              ref={walimaMedallionRef}
              type="button"
              data-focused-medallion={isWalimaFocused ? "true" : "false"}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => handleMedallionClick("walima")}
              aria-label="Scroll to Dawat-e-Walima"
              className={`group flex flex-col items-center cursor-pointer rounded-2xl px-2 py-1.5 transition-all focus:outline-none ${
                isWalimaFocused
                  ? "opacity-100"
                  : beatingMedallion === "nikah"
                    ? "opacity-65 scale-95"
                    : "opacity-100"
              }`}
            >
              <div className="relative flex items-center justify-center">
                {isWalimaFocused && !shouldReduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 1, opacity: 0.6 }}
                    animate={{ scale: [1.05, 1.55], opacity: [0.55, 0] }}
                    transition={{ duration: 1.35, repeat: Infinity, ease: "easeOut" }}
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#1A4A34]"
                  />
                )}
                <motion.div
                  animate={
                    isWalimaFocused
                      ? shouldReduceMotion
                        ? { scale: 1.2 }
                        : { scale: [1.18, 1.32, 1.2, 1.36, 1.18] }
                      : { scale: 1 }
                  }
                  transition={
                    isWalimaFocused && !shouldReduceMotion
                      ? {
                          duration: 1.35,
                          times: [0, 0.14, 0.28, 0.44, 1],
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                      : { type: "spring", stiffness: 260, damping: 20 }
                  }
                  className={`flex h-14 w-14 items-center justify-center rounded-full border-2 p-1 bg-[#113525] transition-shadow ${
                    isWalimaFocused
                      ? "border-[#D4B679] ring-4 ring-[#1A4A34]/45 shadow-[0_12px_28px_rgba(17,53,37,0.48)]"
                      : "border-[#B8924A] shadow-[0_8px_20px_rgba(17,53,37,0.28)]"
                  }`}
                >
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-[#1A4A34] text-[#FAF6EB]">
                    <Heart className="w-5 h-5" />
                  </div>
                </motion.div>
              </div>
              <span
                className={`mt-4 font-display text-base font-semibold transition-colors ${
                  isWalimaFocused ? "text-[#0B2419]" : "text-[#113525]"
                }`}
              >
                {weddingConfig.events.walima.label}
              </span>
              <span className="text-[9.5px] font-engraved tracking-[0.16em] uppercase text-[#3D6350]">
                Mon · 11 Jan
              </span>
            </motion.button>
          </div>

          <p className="mt-2.5 font-display italic text-xs text-[#3D6350]">
            Tap a date to highlight · Tap an emblem to jump to details
          </p>
        </div>
      </motion.div>
    </section>
  );
};
