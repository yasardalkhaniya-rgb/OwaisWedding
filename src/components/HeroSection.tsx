import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import {
  BotanicalZariSprig,
  IvoryMosqueSkyline,
  JaaliDivider,
  MughalScallopedArch,
} from "./ornaments/IslamicOrnaments";
import { Animated3DText } from "./ornaments/Typography3D";

interface HeroSectionProps {
  gateOpen: boolean;
  onScrollNext: () => void;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  phase: "upcoming" | "nikah-day" | "walima-day" | "mubarak";
}

function computeCountdown(): TimeRemaining {
  const now = Date.now();
  const nikahStart = new Date(weddingConfig.events.nikah.isoStart).getTime();
  const walimaStart = new Date(weddingConfig.events.walima.isoStart).getTime();
  const walimaEnd = new Date(weddingConfig.events.walima.isoEnd).getTime();

  if (now >= walimaEnd) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, phase: "mubarak" };
  }
  if (now >= nikahStart && now < walimaStart) {
    const diff = walimaStart - now;
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      phase: "nikah-day",
    };
  }
  if (now >= walimaStart && now < walimaEnd) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, phase: "walima-day" };
  }

  const diff = Math.max(0, nikahStart - now);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    phase: "upcoming",
  };
}

/**
 * Section 1 (Reference 00:00–00:05): Sacred Opening Quranic Verse, Union of Two Souls,
 * Live Page-1 Countdown & Anchored Ivory Mosque Skyline.
 */
export const HeroSection: React.FC<HeroSectionProps> = ({ gateOpen, onScrollNext }) => {
  const [countdown, setCountdown] = useState<TimeRemaining>(computeCountdown);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="hero-section"
      aria-label="Sacred Opening Verse, Union Invitation, and Live Countdown"
      className="relative min-h-[96svh] flex flex-col justify-between px-6 sm:px-8 pt-14 pb-0 text-center text-[#102F21]"
    >
      {/* Top Scalloped Arch & Botanical White-Rose Corner Sprays */}
      <div className="pointer-events-none absolute inset-x-6 top-3 opacity-75">
        <MughalScallopedArch className="w-full h-11" strokeColor="#B8924A" />
      </div>
      <div className="pointer-events-none absolute -top-2 -left-4 opacity-80">
        <BotanicalZariSprig className="w-32 h-32" variant="groom" />
      </div>
      <div className="pointer-events-none absolute -top-2 -right-4 opacity-80">
        <BotanicalZariSprig className="w-32 h-32" variant="bride" flip />
      </div>

      {/* Main Opening Quran & Invitation Typography */}
      <div className="relative z-20 my-auto pt-4 space-y-4">
        {gateOpen && (
          <>
            <Animated3DText
              as="p"
              dir="rtl"
              delay={0.05}
              immediate
              className="font-arabic text-2xl sm:text-[28px] text-[#113525] font-3d-forest leading-relaxed"
            >
              {weddingConfig.verses.bismillahArabic}
            </Animated3DText>

            <Animated3DText
              as="p"
              dir="rtl"
              delay={0.14}
              immediate
              className="pt-1 font-arabic text-[34px] sm:text-[38px] font-bold text-[#0D291C] font-3d-forest leading-snug"
            >
              {weddingConfig.verses.openingAyahArabic}
            </Animated3DText>

            <Animated3DText delay={0.22} immediate className="space-y-0.5">
              <p className="font-display text-[19px] font-semibold text-[#113525]">
                {weddingConfig.verses.openingAyah}
              </p>
              <p className="font-engraved text-[10px] tracking-[0.22em] uppercase text-[#3D6350]">
                {weddingConfig.verses.openingAyahRef}
              </p>
            </Animated3DText>

            <div className="py-1">
              <JaaliDivider />
            </div>

            <Animated3DText
              as="h1"
              delay={0.3}
              immediate
              className="mx-auto max-w-[280px] font-display italic text-[30px] sm:text-[34px] font-semibold leading-[1.15] forest-shimmer-text"
            >
              {weddingConfig.verses.unionHeadline}
            </Animated3DText>

            {/* Page-1 Live Countdown Pill Cards in Royal Forest Green & Ivory */}
            <Animated3DText delay={0.38} immediate className="pt-2">
              <p className="font-engraved text-[9.5px] tracking-[0.24em] uppercase text-[#1A4A34]">
                {countdown.phase === "mubarak"
                  ? "BarakAllahu Lakuma"
                  : countdown.phase === "walima-day"
                    ? "Dawat-e-Walima Today"
                    : "Counting Down to Forever"}
              </p>

              {(countdown.phase === "upcoming" || countdown.phase === "nikah-day") && (
                <div className="mt-2 mx-auto grid max-w-[296px] grid-cols-4 gap-2">
                  {[
                    { label: "Days", value: countdown.days },
                    { label: "Hours", value: countdown.hours },
                    { label: "Mins", value: countdown.minutes },
                    { label: "Secs", value: countdown.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-xl border border-[#B8924A]/50 bg-[#113525] py-2 text-center shadow-[0_10px_22px_rgba(11,36,25,0.22)]"
                    >
                      <div className="font-display text-xl font-semibold text-[#FAF6EB] tabular-nums leading-none">
                        {String(unit.value).padStart(2, "0")}
                      </div>
                      <div className="mt-0.5 font-engraved text-[7.5px] tracking-[0.14em] uppercase text-[#D4B679]">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Animated3DText>

            <button
              type="button"
              onClick={onScrollNext}
              className="pt-1 inline-flex flex-col items-center gap-0.5 text-[#1A4A34] hover:text-[#113525] transition-colors cursor-pointer"
            >
              <span className="font-engraved text-[9.5px] tracking-[0.3em] uppercase">
                Scroll
              </span>
              <motion.span
                animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="w-4 h-4" />
              </motion.span>
            </button>
          </>
        )}
      </div>

      {/* Anchored Ivory & Forest Gold Mosque Skyline (matching reference 00:04) */}
      <div className="relative z-10 -mx-6 sm:-mx-8 mt-2 pointer-events-none">
        <div className="pointer-events-none absolute bottom-0 -left-4 opacity-70">
          <BotanicalZariSprig className="w-28 h-28" variant="groom" />
        </div>
        <div className="pointer-events-none absolute bottom-0 -right-4 opacity-70">
          <BotanicalZariSprig className="w-28 h-28" variant="bride" flip />
        </div>
        <IvoryMosqueSkyline className="w-full h-32 sm:h-36 opacity-95" />
      </div>
    </section>
  );
};
