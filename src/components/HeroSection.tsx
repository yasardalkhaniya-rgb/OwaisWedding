import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import {
  BotanicalZariSprig,
  JaaliDivider,
  MughalKhatamRosette,
  MughalScallopedArch,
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
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      aria-label="Sacred Opening and Couple Introduction"
      className="relative min-h-full flex flex-col justify-between overflow-hidden bg-[#F7F3EE] organza-grain pl-6 pr-11 sm:pl-8 sm:pr-12 pt-13 pb-20 text-center"
    >
      {/* Subtle Rosewater & Slate-Mist ambient organza glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 14%, rgba(217, 188, 180, 0.34) 0%, rgba(126, 148, 166, 0.1) 46%, rgba(247, 243, 238, 0) 76%)",
        }}
      />

      {/* Mughal Arch Frame Hairline */}
      <div className="pointer-events-none absolute inset-3 rounded-[24px] border border-[#C6A87C]/35" />

      {/* Corner Embroidery Motifs: Groom's Sapphire Sprig + Bride's Rosewater Vine */}
      <div className="pointer-events-none absolute -top-2 -left-3 opacity-55">
        <BotanicalZariSprig className="w-24 h-24 sm:w-28 sm:h-28" variant="groom" />
      </div>
      <div className="pointer-events-none absolute -top-2 -right-3 opacity-60">
        <BotanicalZariSprig className="w-24 h-24 sm:w-28 sm:h-28" variant="bride" flip />
      </div>

      {/* Rotating Khatam Watermark */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.12]"
      >
        <MughalKhatamRosette className="w-72 h-72" tone="slate" />
      </motion.div>

      {/* Top Sacred Opening */}
      <div className="relative z-10">
        <motion.div {...stagger(0.05)} className="mx-auto w-44 mb-0.5">
          <MughalScallopedArch className="w-full h-7" strokeColor="#B59469" />
        </motion.div>

        <motion.div {...stagger(0.1)}>
          <p dir="rtl" className="font-arabic text-xl sm:text-2xl text-[#1A2130] leading-relaxed">
            {weddingConfig.verses.bismillahArabic}
          </p>
          <p className="text-[9.5px] font-medium tracking-[0.15em] uppercase text-[#5E7080]">
            {weddingConfig.verses.bismillahTranslation}
          </p>
        </motion.div>

        {/* Distinct Shaista-inspired Opening Blessing */}
        <motion.p
          {...stagger(0.18)}
          className="mt-2 mx-auto max-w-[300px] font-display italic text-[14px] leading-snug text-[#455B6D]"
        >
          &ldquo;{weddingConfig.verses.openingBlessing}&rdquo;
        </motion.p>

        {/* Optional Marhum Tribute */}
        {tributeText.length > 0 && (
          <motion.div
            {...stagger(0.22)}
            className="mt-2 mx-auto max-w-xs rounded-xl border border-[#7E94A6]/30 bg-[#EFE8E0]/85 px-3 py-1"
          >
            <p className="font-engraved text-[9px] tracking-[0.2em] uppercase text-[#5E7080]">
              In the Loving Memories of
            </p>
            <p className="font-display text-sm font-medium text-[#1A2130]">{tributeText}</p>
          </motion.div>
        )}
      </div>

      {/* Center Couple Lockup */}
      <motion.div {...stagger(0.25)} className="relative z-10 my-auto py-2">
        <p className="font-engraved text-[9px] tracking-[0.2em] uppercase text-[#2F518F] font-semibold">
          From Mushtaq &amp; Nazma Petiwala Family
        </p>
        <p className="mt-1 mx-auto max-w-[300px] text-[11px] leading-snug text-[#4B5362]">
          {weddingConfig.verses.hostSalutation}
        </p>

        <div className="my-2">
          <JaaliDivider />
        </div>

        <div className="mx-auto max-w-[306px] rounded-[22px] border border-[#C6A87C]/45 bg-gradient-to-b from-[#FCF9F6]/95 via-[#F7F1EB]/95 to-[#F3EBE5]/95 px-4 py-3.5 shadow-[0_12px_32px_rgba(24,28,36,0.06)]">
          {/* Groom */}
          <div>
            <h1 className="font-display text-[36px] sm:text-[40px] font-semibold tracking-tight text-[#0F131B] leading-none">
              {weddingConfig.couple.groomFirstName}
            </h1>
            <p className="mt-0.5 font-display text-[15px] font-medium text-[#2F518F]">
              {weddingConfig.couple.groomFullName}
            </p>
            <p className="text-[10.5px] text-[#545D6D]">{weddingConfig.couple.groomParents}</p>
          </div>

          {/* Weds Crest */}
          <div className="my-2 flex items-center justify-center gap-2.5">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C6A87C]" />
            <span className="rounded-full border border-[#C6A87C] bg-[#0F131B] px-2.5 py-0.5 font-display text-xs italic text-[#E2CCA5]">
              Weds
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C6A87C]" />
          </div>

          {/* Bride */}
          <div>
            <h2 className="font-display text-[36px] sm:text-[40px] font-semibold tracking-tight text-[#1A2130] leading-none">
              {weddingConfig.couple.brideFirstName}
            </h2>
            <p className="mt-0.5 font-display text-[15px] font-medium text-[#9A6E65]">
              {weddingConfig.couple.brideFullName}
            </p>
            <p className="text-[10.5px] text-[#545D6D]">{weddingConfig.couple.brideParents}</p>
          </div>
        </div>
      </motion.div>

      {/* Bottom Countdown & Vertical Next Page Prompt */}
      <motion.div {...stagger(0.35)} className="relative z-10 space-y-2">
        {(countdown.phase === "upcoming" || countdown.phase === "nikah-day") && (
          <div className="mx-auto grid max-w-[280px] grid-cols-4 gap-1.5">
            {[
              { label: "Days", value: countdown.days },
              { label: "Hours", value: countdown.hours },
              { label: "Mins", value: countdown.minutes },
              { label: "Secs", value: countdown.seconds },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-xl border border-[#C6A87C]/35 bg-[#0F131B] py-1 text-center shadow-sm"
              >
                <div className="font-display text-lg font-semibold text-[#E2CCA5] tabular-nums leading-none">
                  {String(unit.value).padStart(2, "0")}
                </div>
                <div className="mt-0.5 font-engraved text-[7.5px] tracking-[0.14em] uppercase text-[#CBD2DC]/80">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onNextPage}
          className="inline-flex items-center gap-2 rounded-full border border-[#2F518F]/40 bg-[#0F131B] px-5 py-2 text-[11.5px] font-medium text-[#E2CCA5] shadow-md hover:bg-[#2F518F] hover:text-[#FAF7F4] transition-colors"
        >
          <span>Save the Dates &amp; Explore Events</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </section>
  );
};
