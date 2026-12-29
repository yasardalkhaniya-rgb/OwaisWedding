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
import {
  FadeBlurInOut,
  FlyingElement,
  ScriptInkReveal,
  StaggerLineItem,
  StaggerTextLines,
} from "./MotionPrimitives";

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
 * Section 1: Sacred Opening Quranic Verse, Great Vibes Union Headline,
 * Live Page-1 Countdown (5:00 PM on 10 Jan 2027) & Anchored Ivory Mosque Skyline.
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
      className="relative min-h-[96svh] flex flex-col justify-between px-6 sm:px-8 pt-14 pb-0 text-center text-[#102F21] overflow-x-clip"
    >
      {/* Top Scalloped Arch & Flying Corner Botanical Sprays */}
      <div className="pointer-events-none absolute inset-x-6 top-3 opacity-75">
        <MughalScallopedArch className="w-full h-11" strokeColor="#B8924A" />
      </div>
      <div className="pointer-events-none absolute -top-2 -left-4 opacity-80">
        <FlyingElement from="top-left" immediate={gateOpen} delay={0.1}>
          <BotanicalZariSprig className="w-32 h-32" variant="groom" />
        </FlyingElement>
      </div>
      <div className="pointer-events-none absolute -top-2 -right-4 opacity-80">
        <FlyingElement from="top-right" immediate={gateOpen} delay={0.15}>
          <BotanicalZariSprig className="w-32 h-32" variant="bride" flip />
        </FlyingElement>
      </div>

      {/* Main Opening Quran & Invitation Typography */}
      <div className="relative z-20 my-auto pt-4 space-y-3.5">
        {gateOpen && (
          <>
            <StaggerTextLines immediate className="space-y-2.5">
              <StaggerLineItem>
                <p
                  dir="rtl"
                  className="font-arabic text-2xl sm:text-[28px] text-[#113525] font-3d-forest leading-relaxed"
                >
                  {weddingConfig.verses.bismillahArabic}
                </p>
              </StaggerLineItem>

              <StaggerLineItem>
                <p
                  dir="rtl"
                  className="pt-1 font-arabic text-[34px] sm:text-[38px] font-bold text-[#0D291C] font-3d-forest leading-snug"
                >
                  {weddingConfig.verses.openingAyahArabic}
                </p>
              </StaggerLineItem>

              <StaggerLineItem className="space-y-0.5">
                <p className="font-serif text-[20px] font-semibold text-[#113525]">
                  {weddingConfig.verses.openingAyah}
                </p>
                <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#3D6350]">
                  {weddingConfig.verses.openingAyahRef}
                </p>
              </StaggerLineItem>
            </StaggerTextLines>

            <div className="py-1">
              <JaaliDivider />
            </div>

            <ScriptInkReveal
              as="h1"
              delay={0.32}
              immediate
              className="mx-auto max-w-[330px] px-2 py-1 font-script text-[36px] sm:text-[40px] leading-[1.32] gold-shimmer script-shadow-forest"
            >
              {weddingConfig.verses.unionHeadline}
            </ScriptInkReveal>

            {/* Page-1 Live Countdown in Royal Forest Green & Ivory */}
            <FadeBlurInOut direction="up" delay={0.42} immediate className="pt-1">
              <p className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#1A4A34]">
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
                      <div className="font-serif text-[22px] font-semibold text-[#FAF6EB] tabular-nums leading-none">
                        {String(unit.value).padStart(2, "0")}
                      </div>
                      <div className="mt-1 font-sans text-[9px] font-medium tracking-[0.18em] uppercase text-[#D4B679]">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </FadeBlurInOut>

            <button
              type="button"
              onClick={onScrollNext}
              className="pt-1 inline-flex flex-col items-center gap-0.5 text-[#1A4A34] hover:text-[#113525] transition-colors cursor-pointer"
            >
              <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase">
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

      {/* Anchored Ivory & Forest Gold Mosque Skyline */}
      <div className="relative z-10 -mx-6 sm:-mx-8 mt-2 pointer-events-none">
        <div className="pointer-events-none absolute bottom-0 -left-4 opacity-70">
          <FlyingElement from="bottom-left" immediate={gateOpen} delay={0.2}>
            <BotanicalZariSprig className="w-28 h-28" variant="groom" />
          </FlyingElement>
        </div>
        <div className="pointer-events-none absolute bottom-0 -right-4 opacity-70">
          <FlyingElement from="bottom-right" immediate={gateOpen} delay={0.25}>
            <BotanicalZariSprig className="w-28 h-28" variant="bride" flip />
          </FlyingElement>
        </div>
        <IvoryMosqueSkyline className="w-full h-32 sm:h-36 opacity-95" />
      </div>
    </section>
  );
};
