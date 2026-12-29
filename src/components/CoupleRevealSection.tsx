import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import {
  BandhgalaClaspSeal,
  BotanicalZariSprig,
  ForestDraperyCorner,
  HangingFanusLantern,
  JaaliDivider,
  MughalScallopedArch,
} from "./ornaments/IslamicOrnaments";
import { Animated3DText, WavyScrollDivider } from "./ornaments/Typography3D";

/**
 * Sections 2 & 3 (Reference 00:06–00:25):
 * 1) "In this world and the hereafter" — The Nikah of Owais & Fatima inside Forest & Ivory Arch
 * 2) Formal Groom's Family Invitation card naming Groom & Bride with their parents.
 */
export const CoupleRevealSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const tributeText = weddingConfig.tribute.inLovingMemoryOf.trim();

  return (
    <section
      id="couple-section"
      aria-label="In This World and The Hereafter, Couple Reveal, and Formal Family Invitation"
      className="scroll-mt-8 relative px-5 sm:px-7 py-4 text-center text-[#102F21]"
    >
      {/* Part A: Arched Reveal — "In this world and the hereafter · The Nikah of Owais & Fatima" */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, rotateX: 12 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="perspective-900 relative overflow-hidden rounded-[28px] border border-[#B8924A]/50 bg-[#FFFDF8]/95 px-5 pt-10 pb-8 shadow-[0_22px_52px_rgba(17,53,37,0.14)]"
      >
        <div className="pointer-events-none absolute inset-0 organza-grain" />

        {/* Draped Forest Green Silk Valances & Hanging Lanterns */}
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

        <div className="pointer-events-none mx-auto w-56 opacity-75">
          <MughalScallopedArch className="w-full h-9" strokeColor="#1A4A34" />
        </div>

        <div className="relative z-20 space-y-2.5 pt-2">
          <Animated3DText
            as="p"
            dir="rtl"
            className="font-arabic text-[28px] font-bold text-[#113525] font-3d-forest leading-relaxed"
          >
            {weddingConfig.verses.hereafterArabic}
          </Animated3DText>

          <Animated3DText as="p" delay={0.08} className="font-display italic text-[17px] text-[#225C42]">
            &ldquo;{weddingConfig.verses.hereafterTranslation}&rdquo;
          </Animated3DText>

          <Animated3DText
            as="p"
            delay={0.14}
            className="pt-1 font-engraved text-[10px] tracking-[0.26em] uppercase text-[#9C7B3E]"
          >
            The Nikah of
          </Animated3DText>

          {/* Botanical Rose & Forest Arch Framing Names */}
          <div className="relative mx-auto mt-2 max-w-[270px] rounded-t-[130px] rounded-b-[24px] border-2 border-[#1A4A34]/30 bg-gradient-to-b from-[#FAF6EB] to-[#EFE6D1] px-4 py-6 shadow-inner">
            <div className="pointer-events-none -mt-10 mb-1 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8924A] bg-[#113525] shadow-md">
                <BandhgalaClaspSeal className="w-7 h-7" />
              </div>
            </div>

            <Animated3DText
              as="h2"
              delay={0.18}
              className="font-display text-[46px] font-semibold forest-shimmer-text leading-none"
            >
              {weddingConfig.couple.groomFirstName}
            </Animated3DText>

            <p className="my-1.5 font-display text-2xl italic text-[#B8924A]">&amp;</p>

            <Animated3DText
              as="h2"
              delay={0.24}
              className="font-display text-[46px] font-semibold text-[#113525] font-3d-forest leading-none"
            >
              {weddingConfig.couple.brideFirstName}
            </Animated3DText>

            <div className="pointer-events-none absolute -bottom-3 -left-5 opacity-75">
              <BotanicalZariSprig className="w-20 h-20" variant="groom" />
            </div>
            <div className="pointer-events-none absolute -bottom-3 -right-5 opacity-75">
              <BotanicalZariSprig className="w-20 h-20" variant="bride" flip />
            </div>
          </div>
        </div>
      </motion.div>

      <WavyScrollDivider />

      {/* Part B: Formal Family Invitation Card (Matching Reference 00:14–00:25) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, rotateX: 12 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="perspective-900 relative overflow-hidden rounded-[28px] border border-[#1A4A34]/35 bg-[#FAF6EB]/95 px-5 pt-7 pb-10 shadow-[0_22px_52px_rgba(17,53,37,0.12)]"
      >
        <div className="pointer-events-none absolute -top-5 -left-6 opacity-55">
          <BotanicalZariSprig className="w-24 h-24" variant="groom" />
        </div>
        <div className="pointer-events-none absolute -top-5 -right-6 opacity-55">
          <BotanicalZariSprig className="w-24 h-24" variant="bride" flip />
        </div>
        <div className="pointer-events-none absolute -bottom-7 -left-7 opacity-40 rotate-12">
          <BotanicalZariSprig className="w-20 h-20" variant="bride" />
        </div>
        <div className="pointer-events-none absolute -bottom-7 -right-7 opacity-40 -rotate-12">
          <BotanicalZariSprig className="w-20 h-20" variant="groom" flip />
        </div>

        <div className="relative z-20 space-y-3">
          <Animated3DText
            as="p"
            dir="rtl"
            className="font-arabic text-2xl text-[#113525] font-3d-forest"
          >
            {weddingConfig.verses.bismillahArabic}
          </Animated3DText>

          {tributeText.length > 0 && (
            <div className="mx-auto max-w-xs rounded-xl border border-[#1A4A34]/25 bg-[#FFFDF8]/85 px-3 py-1.5">
              <p className="font-engraved text-[8.5px] tracking-[0.2em] uppercase text-[#3D6350]">
                With the Blessings of Our Beloved
              </p>
              <p className="font-display text-sm font-semibold text-[#113525]">{tributeText}</p>
            </div>
          )}

          <p className="mx-auto max-w-[260px] font-display text-[17px] leading-snug text-[#1A4A34]">
            We cordially invite you to celebrate the Wedding of
          </p>

          {/* Groom Details (From Groom's Family First) */}
          <div className="pt-1">
            <Animated3DText
              as="h3"
              className="font-display text-[40px] font-semibold text-[#113525] leading-none"
            >
              {weddingConfig.couple.groomFirstName}
            </Animated3DText>
            <p className="mt-1 font-display text-[15px] font-medium text-[#225C42]">
              {weddingConfig.couple.groomFullName}
            </p>
            <p className="text-[11.5px] italic text-[#3D6350]">
              ({weddingConfig.couple.groomParents})
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 py-1">
            <span className="h-px w-10 bg-[#B8924A]/60" />
            <span className="rounded-full border border-[#B8924A]/60 bg-[#113525] px-3 py-0.5 font-display italic text-xs text-[#FAF6EB]">
              With
            </span>
            <span className="h-px w-10 bg-[#B8924A]/60" />
          </div>

          {/* Bride Details */}
          <div>
            <Animated3DText
              as="h3"
              className="font-display text-[40px] font-semibold text-[#113525] leading-none"
            >
              {weddingConfig.couple.brideFirstName}
            </Animated3DText>
            <p className="mt-1 font-display text-[15px] font-medium text-[#225C42]">
              {weddingConfig.couple.brideFullName}
            </p>
            <p className="text-[11.5px] italic text-[#3D6350]">
              ({weddingConfig.couple.brideParents})
            </p>
          </div>

          <div className="pt-1">
            <JaaliDivider />
          </div>

          <p className="mx-auto max-w-[290px] text-[11.5px] leading-relaxed text-[#2D5542]">
            {weddingConfig.verses.hostSalutation}
          </p>
        </div>
      </motion.div>
    </section>
  );
};
