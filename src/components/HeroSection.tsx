import React from "react";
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

export const HeroSection: React.FC<HeroSectionProps> = ({ onNextPage }) => {
  const shouldReduceMotion = useReducedMotion();
  const tributeText = weddingConfig.tribute.inLovingMemoryOf.trim();

  const stagger = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      aria-label="Sacred Opening and Couple Introduction"
      className="relative min-h-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#0C182D] via-[#0F1E37] to-[#0A1323] silk-grain pl-6 pr-11 sm:pl-8 sm:pr-12 pt-13 pb-20 text-center text-[#FAF7F4]"
    >
      {/* Luminous Full Moon & Soft Cloud Sky Glow */}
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
        <BotanicalZariSprig className="w-28 h-28" variant="groom" />
      </div>
      <div className="pointer-events-none absolute -bottom-3 -left-4 opacity-40 rotate-90">
        <BotanicalZariSprig className="w-28 h-28" variant="bride" />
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
      <div className="relative z-10 pt-1">
        <motion.div {...stagger(0.06)}>
          <p dir="rtl" className="font-arabic text-2xl sm:text-[27px] text-[#E2CCA5] leading-relaxed">
            {weddingConfig.verses.bismillahArabic}
          </p>
          <p className="mt-1 mx-auto max-w-[260px] font-display italic text-[14px] leading-snug text-[#FAF7F4]/92">
            {weddingConfig.verses.graceSalutation}
          </p>
        </motion.div>

        <motion.div {...stagger(0.14)} className="mt-2">
          <p className="font-engraved text-[9.5px] tracking-[0.22em] uppercase text-[#E2CCA5]">
            ~ Nikah &amp; Dawat-e-Walima ~
          </p>
          <p className="mt-1 mx-auto max-w-[295px] text-[11px] leading-snug text-[#CBD2DC]/88">
            {weddingConfig.verses.hostSalutation}
          </p>
        </motion.div>

        {tributeText.length > 0 && (
          <motion.div
            {...stagger(0.2)}
            className="mt-2 mx-auto max-w-xs rounded-xl border border-[#E2CCA5]/30 bg-[#14233F]/75 px-3 py-1"
          >
            <p className="font-engraved text-[9px] tracking-[0.2em] uppercase text-[#A6B9C8]">
              In Loving Memory Of
            </p>
            <p className="font-display text-sm font-medium text-[#FAF7F4]">{tributeText}</p>
          </motion.div>
        )}
      </div>

      {/* Center Grand Couple Reveal */}
      <motion.div {...stagger(0.26)} className="relative z-10 my-auto py-3">
        <div className="my-1.5">
          <JaaliDivider dark />
        </div>

        <div className="mx-auto max-w-[308px] rounded-[24px] border border-[#E2CCA5]/35 bg-[#0D192E]/78 backdrop-blur-md px-4 py-5 shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
          {/* Groom */}
          <div>
            <h1 className="font-display text-[42px] sm:text-[46px] font-semibold tracking-tight zari-shimmer-text leading-none">
              {weddingConfig.couple.groomFirstName}
            </h1>
            <p className="mt-0.5 font-display text-base font-medium text-[#CBD2DC]">
              {weddingConfig.couple.groomFullName}
            </p>
            <p className="mt-0.5 text-[11px] italic text-[#A6B9C8]">
              ({weddingConfig.couple.groomParents})
            </p>
          </div>

          {/* Weds Divider */}
          <div className="my-3 flex items-center justify-center gap-2.5">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#E2CCA5]" />
            <span className="rounded-full border border-[#E2CCA5]/60 bg-[#142544] px-3 py-0.5 font-display text-sm italic text-[#E2CCA5]">
              Weds
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#E2CCA5]" />
          </div>

          {/* Bride */}
          <div>
            <h2 className="font-display text-[42px] sm:text-[46px] font-semibold tracking-tight text-[#FAF7F4] leading-none">
              {weddingConfig.couple.brideFirstName}
            </h2>
            <p className="mt-0.5 font-display text-base font-medium text-[#D9BCB4]">
              {weddingConfig.couple.brideFullName}
            </p>
            <p className="mt-0.5 text-[11px] italic text-[#A6B9C8]">
              ({weddingConfig.couple.brideParents})
            </p>
          </div>
        </div>
      </motion.div>

      {/* Bottom Opening Blessing & Scroll Cue */}
      <motion.div {...stagger(0.36)} className="relative z-10 space-y-2.5">
        <p className="mx-auto max-w-[295px] font-display italic text-[13.5px] leading-snug text-[#CBD2DC]/90">
          &ldquo;{weddingConfig.verses.openingBlessing}&rdquo;
        </p>

        <button
          type="button"
          onClick={onNextPage}
          className="inline-flex flex-col items-center gap-0.5 text-[#E2CCA5] hover:text-[#FAF7F4] transition-colors cursor-pointer"
        >
          <span className="font-engraved text-[9.5px] tracking-[0.26em] uppercase">
            Swipe Up · Reveal
          </span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
};
