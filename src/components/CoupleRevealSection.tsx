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
import nikahCoupleArchImg from "../assets/nikah-couple-arch.jpg";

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
        className="perspective-900 relative overflow-hidden rounded-[28px] border border-[#B8924A]/50 bg-[#FAF5E8] pt-10 pb-0 shadow-[0_22px_52px_rgba(17,53,37,0.14)]"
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

        <div className="relative z-20 px-5 pt-2 space-y-2">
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

          <div className="mx-auto flex justify-center py-0.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B8924A] bg-[#113525] shadow-md">
              <BandhgalaClaspSeal className="w-6 h-6" />
            </div>
          </div>

          <div className="pt-0.5">
            <Animated3DText
              as="h2"
              delay={0.18}
              className="font-display text-[44px] font-semibold forest-shimmer-text leading-none"
            >
              {weddingConfig.couple.groomFirstName}
            </Animated3DText>

            <p className="my-1 font-display text-2xl italic text-[#B8924A]">&amp;</p>

            <Animated3DText
              as="h2"
              delay={0.24}
              className="font-display text-[44px] font-semibold text-[#113525] font-3d-forest leading-none"
            >
              {weddingConfig.couple.brideFirstName}
            </Animated3DText>
          </div>
        </div>

        {/* Bespoke Faceless Seated Bride & Groom Arch Artwork Blended into Ivory Base */}
        <div className="relative z-10 -mt-1 w-full">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#FAF5E8] via-[#FAF5E8]/65 to-transparent z-10" />
          <img
            src={nikahCoupleArchImg}
            alt="Faceless illustration of Fatima in crimson-maroon gold-embroidered Nikah lehenga with cream hijab and Owais in champagne-ivory sherwani over sage kurta seated beside a white-rose floral arch"
            className="block w-full aspect-[4/3] object-cover object-bottom"
          />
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
