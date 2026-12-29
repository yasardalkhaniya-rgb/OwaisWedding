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
import {
  FadeBlurInOut,
  FlyingElement,
  SILK_EASE,
  ScriptInkReveal,
} from "./MotionPrimitives";

interface CalendarGallerySectionProps {
  onJumpToCeremony: (eventId: "nikah" | "walima") => void;
}

/**
 * Save the Date — Spacious January 2027 Calendar arranged above Owais's Nikah.
 * - "Save the Date" header sweeps in with Great Vibes ScriptInkReveal + gold-shimmer.
 * - Calendar days wave-stagger in (0.015s/day); 10 & 11 badges pulse softly in antique gold.
 * - Clicking date 10 or 11 updates summary in place and focuses + enlarges + heartbeats
 *   the corresponding medallion below. Clicking either medallion scrolls to its section.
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
      className="scroll-mt-8 relative px-5 sm:px-7 py-2 text-center text-[#102F21] overflow-x-clip"
    >
      <FadeBlurInOut direction="up">
        <div className="relative overflow-hidden rounded-[28px] border border-[#1A4A34]/40 bg-[#FFFDF8]/96 px-4 sm:px-5 pt-10 pb-10 shadow-[0_22px_52px_rgba(17,53,37,0.14)]">
          <div className="pointer-events-none absolute inset-0 organza-grain" />

          {/* Draped Forest Silk Curtains & Flying Swaying Lanterns */}
          <div className="pointer-events-none absolute -top-1 -left-1 z-10">
            <FlyingElement from="top-left">
              <ForestDraperyCorner className="w-28 h-32" />
            </FlyingElement>
          </div>
          <div className="pointer-events-none absolute -top-1 -right-1 z-10">
            <FlyingElement from="top-right" delay={0.08}>
              <ForestDraperyCorner className="w-28 h-32" flip />
            </FlyingElement>
          </div>
          <div className="pointer-events-none absolute left-4 top-2 z-10">
            <FlyingElement from="top-left" delay={0.12} pendulum>
              <HangingFanusLantern className="w-9 h-24" />
            </FlyingElement>
          </div>
          <div className="pointer-events-none absolute right-4 top-2 z-10">
            <FlyingElement from="top-right" delay={0.16} pendulum>
              <HangingFanusLantern className="w-9 h-24" reverse />
            </FlyingElement>
          </div>
          <div className="pointer-events-none absolute -bottom-7 -left-8 opacity-45">
            <FlyingElement from="bottom-left" delay={0.1}>
              <BotanicalZariSprig className="w-24 h-24" variant="groom" />
            </FlyingElement>
          </div>
          <div className="pointer-events-none absolute -bottom-7 -right-8 opacity-45">
            <FlyingElement from="bottom-right" delay={0.14}>
              <BotanicalZariSprig className="w-24 h-24" variant="bride" flip />
            </FlyingElement>
          </div>

          <div className="pointer-events-none mx-auto w-56 opacity-75">
            <MughalScallopedArch className="w-full h-8" strokeColor="#B8924A" />
          </div>

          {/* Save the Date Great Vibes Calligraphy Header */}
          <div className="relative z-20 pt-2">
            <ScriptInkReveal
              as="h2"
              className="mx-auto inline-block px-4 py-1 font-script text-[46px] sm:text-[50px] leading-[1.28] gold-shimmer script-shadow-forest"
            >
              Save the Date
            </ScriptInkReveal>
            <p className="mt-1 font-serif italic text-[17px] tracking-wide text-[#225C42]">
              A celebration of love awaits
            </p>
            <p className="mt-3 font-sans text-[13px] font-semibold tracking-[0.22em] uppercase text-[#113525]">
              January 2027
            </p>
          </div>

          {/* Wave-Staggered Calendar Grid */}
          <div className="relative z-20 mx-auto mt-4 max-w-[300px] border-b border-[#B8924A]/35 pb-4">
            <div className="grid grid-cols-7 gap-1.5 text-center">
              {leadingBlanks.map((_, idx) => (
                <div key={`blank-${idx}`} className="h-9" aria-hidden="true" />
              ))}

              {daysInMonth.map((day, idx) => {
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
                      initial={shouldReduceMotion ? false : { scale: 0.72, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: 0.35, ease: SILK_EASE, delay: idx * 0.015 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDateClick(isNikah ? "nikah" : "walima")}
                      aria-pressed={isSelected}
                      aria-label={
                        isNikah
                          ? "January 10, 2027 — Owais's Nikah"
                          : "January 11, 2027 — Dawat-e-Walima"
                      }
                      className={`relative flex h-9 flex-col items-center justify-center rounded-full font-serif text-[15px] font-semibold transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#113525] ${
                        isSelected
                          ? "bg-[#113525] text-[#FAF6EB] shadow-[0_6px_16px_rgba(17,53,37,0.35)] scale-105"
                          : "border-2 border-[#B8924A]/80 bg-[#FAF6EB] text-[#113525] hover:bg-[#EFE6D1]"
                      }`}
                    >
                      {/* Subtle Golden Ring Halo on Highlighted 10 & 11 */}
                      {!shouldReduceMotion && (
                        <motion.span
                          aria-hidden="true"
                          animate={{ scale: [1, 1.32, 1], opacity: [0.55, 0, 0.55] }}
                          transition={{
                            duration: 2.4,
                            delay: isWalima ? 0.6 : 0,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="pointer-events-none absolute inset-0 rounded-full border border-[#B8924A]"
                        />
                      )}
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
                  <motion.div
                    key={day}
                    initial={shouldReduceMotion ? false : { scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.3, ease: SILK_EASE, delay: idx * 0.015 }}
                    className="flex h-9 items-center justify-center font-serif text-[14.5px] font-medium text-[#1A4A34]/90"
                  >
                    {day}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Selected Date Summary + Closing Invite Line */}
          <div className="relative z-20 pt-3.5 space-y-2">
            <div className="mx-auto max-w-[290px] rounded-2xl border border-[#1A4A34]/25 bg-[#FAF6EB] px-4 py-2.5">
              <p className="font-sans text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#9C7B3E]">
                {activeEvent.label} · {activeEvent.calendarDay}th January 2027
              </p>
              <p className="mt-0.5 font-serif text-[17px] font-semibold text-[#113525]">
                {activeEvent.timeDisplay}
              </p>
              <p className="font-serif text-[13px] font-medium text-[#3D6350] truncate">
                {activeEvent.venueName}
              </p>
            </div>

            <p className="pt-1 font-serif italic text-[17px] text-[#1A4A34]">
              We look forward to celebrating with you
            </p>
          </div>

          {/* The Nikah & Dawat-e-Walima Medallions Flying Up With Staggered Spring */}
          <div className="relative z-20 pt-5">
            <div className="grid grid-cols-2 gap-6 max-w-[265px] mx-auto items-start">
              {/* Nikah Medallion */}
              <motion.button
                ref={nikahMedallionRef}
                type="button"
                data-focused-medallion={isNikahFocused ? "true" : "false"}
                initial={shouldReduceMotion ? false : { y: 36, opacity: 0, scale: 0.85 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.1 }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => handleMedallionClick("nikah")}
                aria-label="Scroll to Owais's Nikah"
                className={`group flex flex-col items-center cursor-pointer rounded-2xl px-2 py-1.5 transition-opacity focus:outline-none ${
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
                  className={`mt-4 font-serif text-[17px] font-semibold transition-colors ${
                    isNikahFocused ? "text-[#0B2419]" : "text-[#113525]"
                  }`}
                >
                  {weddingConfig.events.nikah.label}
                </span>
                <span className="font-sans text-[10px] font-medium tracking-[0.18em] uppercase text-[#3D6350]">
                  Sun · 10 Jan
                </span>
              </motion.button>

              {/* Walima Medallion */}
              <motion.button
                ref={walimaMedallionRef}
                type="button"
                data-focused-medallion={isWalimaFocused ? "true" : "false"}
                initial={shouldReduceMotion ? false : { y: 36, opacity: 0, scale: 0.85 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{ type: "spring", stiffness: 220, damping: 18, delay: 0.22 }}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => handleMedallionClick("walima")}
                aria-label="Scroll to Dawat-e-Walima"
                className={`group flex flex-col items-center cursor-pointer rounded-2xl px-2 py-1.5 transition-opacity focus:outline-none ${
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
                  className={`mt-4 font-serif text-[17px] font-semibold transition-colors ${
                    isWalimaFocused ? "text-[#0B2419]" : "text-[#113525]"
                  }`}
                >
                  {weddingConfig.events.walima.label}
                </span>
                <span className="font-sans text-[10px] font-medium tracking-[0.18em] uppercase text-[#3D6350]">
                  Mon · 11 Jan
                </span>
              </motion.button>
            </div>

            <p className="mt-2.5 font-serif italic text-xs text-[#3D6350]">
              Tap a date to preview · Tap an emblem to jump to details
            </p>
          </div>
        </div>
      </FadeBlurInOut>
    </section>
  );
};
