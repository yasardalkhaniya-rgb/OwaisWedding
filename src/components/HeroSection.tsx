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
  REPLAY_VIEWPORT,
  SILK_EASE,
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
 * Hero Section: every element uses REPLAY_VIEWPORT so scrolling back up
 * to the top cleanly replays the Hero typography, sprays, countdown, and mosque skyline.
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
      {/* Top Scalloped Arch & Flying Corner Botanical Sprays (replay on scroll up) */}
      <div className="pointer-events-none absolute inset-x-6 top-3 opacity-75">
        <MughalScallopedArch className="w-full h-11" strokeColor="#9A7638" />
      </div>
      <div className="pointer-events-none absolute -top-2 -left-4 opacity-80">
        {gateOpen && (
          <FlyingElement from="top-left" delay={0.05}>
            <BotanicalZariSprig className="w-32 h-32" variant="groom" />
          </FlyingElement>
        )}
      </div>
      <div className="pointer-events-none absolute -top-2 -right-4 opacity-80">
        {gateOpen && (
          <FlyingElement from="top-right" delay={0.1}>
            <BotanicalZariSprig className="w-32 h-32" variant="bride" flip />
          </FlyingElement>
        )}
      </div>

      {/* Main Opening Quran & Invitation Typography */}
      <div className="relative z-20 my-auto pt-4 space-y-3.5">
        {gateOpen && (
          <>
            <StaggerTextLines className="space-y-2.5">
              <StaggerLineItem>
                <p
                  dir="rtl"
                  className="font-arabic text-2xl sm:text-[28px] text-[#113D2E] font-3d-forest leading-relaxed"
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
                <p className="font-serif text-[20px] font-semibold text-[#113D2E]">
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
              direction="up"
              delay={0.16}
              className="mx-auto max-w-[330px] px-2 py-1 font-script text-[36px] sm:text-[40px] leading-[1.32] gold-shimmer"
            >
              {weddingConfig.verses.unionHeadline}
            </ScriptInkReveal>

            {/* Page-1 Live Countdown */}
            <FadeBlurInOut direction="up" delay={0.22} className="pt-1">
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
                      className="rounded-xl border border-[#9A7638]/60 bg-[#113D2E] py-2 text-center shadow-[0_10px_22px_rgba(11,36,25,0.22)]"
                    >
                      <div className="font-serif text-[22px] font-semibold text-[#FBF8F1] tabular-nums leading-none">
                        {String(unit.value).padStart(2, "0")}
                      </div>
                      <div className="mt-1 font-sans text-[9px] font-medium tracking-[0.18em] uppercase text-[#E6C682]">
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
              className="pt-1 inline-flex flex-col items-center gap-0.5 text-[#1A4A34] hover:text-[#113D2E] transition-colors cursor-pointer"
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

      {/* Anchored Ivory & Forest Gold Mosque Skyline (replays cleanly on scroll up/down) */}
      <div className="relative z-10 -mx-6 sm:-mx-8 mt-2 pointer-events-none">
        <div className="pointer-events-none absolute bottom-0 -left-4 opacity-70">
          {gateOpen && (
            <FlyingElement from="bottom-left" delay={0.12}>
              <BotanicalZariSprig className="w-28 h-28" variant="groom" />
            </FlyingElement>
          )}
        </div>
        <div className="pointer-events-none absolute bottom-0 -right-4 opacity-70">
          {gateOpen && (
            <FlyingElement from="bottom-right" delay={0.16}>
              <BotanicalZariSprig className="w-28 h-28" variant="bride" flip />
            </FlyingElement>
          )}
        </div>
        {gateOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.72, ease: SILK_EASE }}
          >
            <IvoryMosqueSkyline className="w-full h-32 sm:h-36 opacity-95" />
          </motion.div>
        )}
      </div>
    </section>
  );
};
