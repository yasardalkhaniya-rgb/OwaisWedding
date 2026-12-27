import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import {
  BotanicalZariSprig,
  JaaliDivider,
  MughalKhatamRosette,
} from "./ornaments/IslamicOrnaments";

interface HeroSectionProps {
  onNextPage: () => void;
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

export const HeroSection: React.FC<HeroSectionProps> = ({ onNextPage }) => {
  const [countdown, setCountdown] = useState<TimeRemaining>(computeCountdown);
  const shouldReduceMotion = useReducedMotion();
  const tributeText = weddingConfig.tribute.inLovingMemoryOf.trim();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const stagger = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      aria-label="Sacred Opening, Couple Introduction, and Countdown"
      className="relative min-h-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#0C182D] via-[#0F1E37] to-[#0A1323] silk-grain pl-6 pr-11 sm:pl-8 sm:pr-12 pt-12 pb-20 text-center text-[#FAF7F4]"
    >
      {/* Luminous Full Moon & Soft Sky Glow */}
      <div className="pointer-events-none absolute right-5 top-12 z-0">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#FFFDF7] via-[#F3E7CE] to-[#C6A87C] opacity-80 shadow-[0_0_38px_rgba(243,231,206,0.5)]" />
      </div>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 78% 15%, rgba(243, 231, 206, 0.14) 0%, transparent 45%), radial-gradient(circle at 50% 85%, rgba(47, 81, 143, 0.3) 0%, transparent 55%)",
        }}
      />

      {/* Arch Hairline Frame */}
      <div className="pointer-events-none absolute inset-3 rounded-[26px] border border-[#E2CCA5]/28" />

      {/* Side Botanical Pearl-Sapphire Sprays */}
      <div className="pointer-events-none absolute -top-2 -left-4 opacity-50">
        <BotanicalZariSprig className="w-24 h-24" variant="groom" />
      </div>
      <div className="pointer-events-none absolute -bottom-3 -left-4 opacity-40 rotate-90">
        <BotanicalZariSprig className="w-24 h-24" variant="bride" />
      </div>

      {/* Subtle Rotating Khatam Rosette */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 115, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.14]"
      >
        <MughalKhatamRosette className="w-72 h-72" tone="silver" />
      </motion.div>

      {/* Top Sacred Salutation */}
      <div className="relative z-10 pt-0.5">
        <motion.div {...stagger(0.05)}>
          <p dir="rtl" className="font-arabic text-xl sm:text-2xl text-[#E2CCA5] leading-relaxed">
            {weddingConfig.verses.bismillahArabic}
          </p>
          <p className="mt-0.5 mx-auto max-w-[260px] font-display italic text-[13.5px] leading-snug text-[#FAF7F4]/92">
            {weddingConfig.verses.graceSalutation}
          </p>
        </motion.div>

        <motion.div {...stagger(0.12)} className="mt-1.5">
          <p className="font-engraved text-[9px] tracking-[0.22em] uppercase text-[#E2CCA5]">
            ~ Nikah &amp; Dawat-e-Walima ~
          </p>
          <p className="mt-0.5 mx-auto max-w-[285px] text-[10.5px] leading-snug text-[#CBD2DC]/88">
            {weddingConfig.verses.hostSalutation}
          </p>
        </motion.div>

        {tributeText.length > 0 && (
          <motion.div
            {...stagger(0.18)}
            className="mt-1.5 mx-auto max-w-xs rounded-xl border border-[#E2CCA5]/30 bg-[#14233F]/75 px-3 py-1"
          >
            <p className="font-engraved text-[8.5px] tracking-[0.2em] uppercase text-[#A6B9C8]">
              In Loving Memory Of
            </p>
            <p className="font-display text-xs font-medium text-[#FAF7F4]">{tributeText}</p>
          </motion.div>
        )}
      </div>

      {/* Center Grand Couple Reveal */}
      <motion.div {...stagger(0.22)} className="relative z-10 my-auto py-1.5">
        <div className="my-1">
          <JaaliDivider dark />
        </div>

        <div className="mx-auto max-w-[300px] rounded-[22px] border border-[#E2CCA5]/35 bg-[#0D192E]/78 backdrop-blur-md px-4 py-3.5 shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
          {/* Groom */}
          <div>
            <h1 className="font-display text-[34px] sm:text-[38px] font-semibold tracking-tight zari-shimmer-text leading-none">
              {weddingConfig.couple.groomFirstName}
            </h1>
            <p className="mt-0.5 font-display text-[15px] font-medium text-[#CBD2DC]">
              {weddingConfig.couple.groomFullName}
            </p>
            <p className="text-[10px] italic text-[#A6B9C8]">
              ({weddingConfig.couple.groomParents})
            </p>
          </div>

          {/* Weds Divider */}
          <div className="my-2 flex items-center justify-center gap-2.5">
            <span className="h-px w-9 bg-gradient-to-r from-transparent to-[#E2CCA5]" />
            <span className="rounded-full border border-[#E2CCA5]/60 bg-[#142544] px-2.5 py-0.5 font-display text-xs italic text-[#E2CCA5]">
              Weds
            </span>
            <span className="h-px w-9 bg-gradient-to-l from-transparent to-[#E2CCA5]" />
          </div>

          {/* Bride */}
          <div>
            <h2 className="font-display text-[34px] sm:text-[38px] font-semibold tracking-tight text-[#FAF7F4] leading-none">
              {weddingConfig.couple.brideFirstName}
            </h2>
            <p className="mt-0.5 font-display text-[15px] font-medium text-[#D9BCB4]">
              {weddingConfig.couple.brideFullName}
            </p>
            <p className="text-[10px] italic text-[#A6B9C8]">
              ({weddingConfig.couple.brideParents})
            </p>
          </div>
        </div>
      </motion.div>

      {/* Counting Down to Forever (On First Page) + Scroll Cue */}
      <motion.div {...stagger(0.3)} className="relative z-10 space-y-2">
        <div>
          <p className="font-display italic text-lg text-[#E2CCA5] leading-none">
            {countdown.phase === "mubarak"
              ? "BarakAllahu Lakuma"
              : countdown.phase === "walima-day"
                ? "Dawat-e-Walima Today"
                : "Counting Down to Forever"}
          </p>

          {(countdown.phase === "upcoming" || countdown.phase === "nikah-day") && (
            <div className="mt-1.5 mx-auto grid max-w-[276px] grid-cols-4 gap-1.5">
              {[
                { label: "Days", value: countdown.days },
                { label: "Hours", value: countdown.hours },
                { label: "Mins", value: countdown.minutes },
                { label: "Secs", value: countdown.seconds },
              ].map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-xl border border-[#CBD2DC]/25 bg-[#12213C]/85 py-1 text-center shadow-sm"
                >
                  <div className="font-display text-lg font-semibold text-[#FAF7F4] tabular-nums leading-none">
                    {String(unit.value).padStart(2, "0")}
                  </div>
                  <div className="mt-0.5 font-engraved text-[7px] tracking-[0.14em] uppercase text-[#A6B9C8]">
                    {unit.label}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onNextPage}
          className="inline-flex flex-col items-center gap-0.5 text-[#E2CCA5] hover:text-[#FAF7F4] transition-colors cursor-pointer"
        >
          <span className="font-engraved text-[9px] tracking-[0.24em] uppercase">
            Swipe Up · View Dates
          </span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
};
