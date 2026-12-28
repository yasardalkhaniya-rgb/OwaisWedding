import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { BotanicalZariSprig, JaaliDivider } from "./ornaments/IslamicOrnaments";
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

export const HeroSection: React.FC<HeroSectionProps> = ({ gateOpen, onScrollNext }) => {
  const [countdown, setCountdown] = useState<TimeRemaining>(computeCountdown);
  const shouldReduceMotion = useReducedMotion();
  const tributeText = weddingConfig.tribute.inLovingMemoryOf.trim();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="hero-section"
      aria-label="Sacred Opening, Couple Introduction, and Countdown"
      className="relative min-h-[96svh] flex flex-col justify-between px-6 sm:px-8 pt-14 pb-8 text-center text-[#FAF6EB]"
    >
      {/* Subtle Corner Botanical Pista-Ivory Sprays */}
      <div className="pointer-events-none absolute -top-2 -left-4 opacity-50">
        <BotanicalZariSprig className="w-28 h-28" variant="groom" />
      </div>
      <div className="pointer-events-none absolute bottom-4 -right-4 opacity-45">
        <BotanicalZariSprig className="w-28 h-28" variant="bride" flip />
      </div>

      {/* Top Sacred Salutation */}
      <div className="relative z-20 pt-2">
        {gateOpen && (
          <>
            <Animated3DText
              as="p"
              dir="rtl"
              delay={0.05}
              immediate
              className="font-arabic text-2xl sm:text-[28px] text-[#EAE0C8] font-3d-ivory leading-relaxed"
            >
              {weddingConfig.verses.bismillahArabic}
            </Animated3DText>

            <Animated3DText
              as="p"
              delay={0.14}
              immediate
              className="mt-1.5 mx-auto max-w-[248px] font-display italic text-[14.5px] leading-snug text-[#FAF6EB]/95"
            >
              {weddingConfig.verses.graceSalutation}
            </Animated3DText>

            <Animated3DText as="div" delay={0.22} immediate className="mt-2.5">
              <p className="font-engraved text-[9.5px] tracking-[0.24em] uppercase text-[#EAE0C8]">
                ~ Nikah &amp; Dawat-e-Walima ~
              </p>
              <p className="mt-1 mx-auto max-w-[295px] text-[11px] leading-relaxed text-[#C4D2C7]">
                {weddingConfig.verses.hostSalutation}
              </p>
            </Animated3DText>

            {tributeText.length > 0 && (
              <Animated3DText
                delay={0.26}
                immediate
                className="mt-2 mx-auto max-w-xs rounded-xl border border-[#EAE0C8]/30 bg-[#142A1F]/75 px-3 py-1"
              >
                <p className="font-engraved text-[8.5px] tracking-[0.2em] uppercase text-[#C4D2C7]">
                  In Loving Memory Of
                </p>
                <p className="font-display text-xs font-medium text-[#FAF6EB]">{tributeText}</p>
              </Animated3DText>
            )}
          </>
        )}
      </div>

      {/* Center Grand 3D Couple Reveal */}
      <div className="relative z-20 my-auto py-4">
        <div className="my-2">
          <JaaliDivider dark />
        </div>

        {gateOpen && (
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, rotateX: 18, y: 20 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="perspective-900 mx-auto max-w-[330px] rounded-[26px] border border-[#EAE0C8]/38 bg-[#102218]/80 backdrop-blur-md px-5 py-5 shadow-[0_22px_55px_rgba(0,0,0,0.5)]"
          >
            {/* Groom */}
            <div>
              <Animated3DText
                as="h1"
                delay={0.3}
                immediate
                className="font-display text-[44px] sm:text-[50px] font-semibold tracking-tight zari-shimmer-text leading-none"
              >
                {weddingConfig.couple.groomFirstName}
              </Animated3DText>
              <p className="mt-1 font-display text-base font-medium text-[#EAE0C8]">
                {weddingConfig.couple.groomFullName}
              </p>
              <p className="text-[10.5px] italic text-[#9EB3A5]">
                ({weddingConfig.couple.groomParents})
              </p>
            </div>

            {/* Weds Crest */}
            <div className="my-3 flex items-center justify-center gap-2.5">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#EAE0C8]" />
              <span className="rounded-full border border-[#EAE0C8]/60 bg-[#1B3A2A] px-3 py-0.5 font-display text-xs italic text-[#FAF6EB] shadow-sm">
                Weds
              </span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#EAE0C8]" />
            </div>

            {/* Bride */}
            <div>
              <Animated3DText
                as="h2"
                delay={0.38}
                immediate
                className="font-display text-[44px] sm:text-[50px] font-semibold tracking-tight text-[#FAF6EB] font-3d-ivory leading-none"
              >
                {weddingConfig.couple.brideFirstName}
              </Animated3DText>
              <p className="mt-1 font-display text-base font-medium text-[#D6C59E]">
                {weddingConfig.couple.brideFullName}
              </p>
              <p className="text-[10.5px] italic text-[#9EB3A5]">
                ({weddingConfig.couple.brideParents})
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* Counting Down to Forever + Scroll Cue */}
      <div className="relative z-20 space-y-3">
        {gateOpen && (
          <>
            <Animated3DText delay={0.44} immediate>
              <p className="font-display italic text-xl text-[#EAE0C8] font-3d-ivory leading-none">
                {countdown.phase === "mubarak"
                  ? "BarakAllahu Lakuma"
                  : countdown.phase === "walima-day"
                    ? "Dawat-e-Walima Today"
                    : "Counting Down to Forever"}
              </p>

              {(countdown.phase === "upcoming" || countdown.phase === "nikah-day") && (
                <div className="mt-2.5 mx-auto grid max-w-[296px] grid-cols-4 gap-2">
                  {[
                    { label: "Days", value: countdown.days },
                    { label: "Hours", value: countdown.hours },
                    { label: "Mins", value: countdown.minutes },
                    { label: "Secs", value: countdown.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-xl border border-[#EAE0C8]/28 bg-[#12261C]/88 backdrop-blur-sm py-1.5 text-center shadow-[0_10px_24px_rgba(0,0,0,0.35)]"
                    >
                      <div className="font-display text-xl font-semibold text-[#FAF6EB] tabular-nums leading-none">
                        {String(unit.value).padStart(2, "0")}
                      </div>
                      <div className="mt-0.5 font-engraved text-[7.5px] tracking-[0.14em] uppercase text-[#9EB3A5]">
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
              className="mt-1 inline-flex flex-col items-center gap-0.5 text-[#EAE0C8] hover:text-[#FAF6EB] transition-colors cursor-pointer"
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
    </section>
  );
};
