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
import { WavyScrollDivider } from "./ornaments/Typography3D";
import {
  FadeBlurInOut,
  FlyingElement,
  REPLAY_VIEWPORT,
  SILK_EASE,
  ScriptInkReveal,
  SlideInFromSide,
  StaggerLineItem,
  StaggerTextLines,
} from "./MotionPrimitives";
import nikahCoupleArchImg from "../assets/nikah-couple-arch.jpg";

/**
 * Sections 2 & 3:
 * Outer card shells remain grounded and permanently visible (`opacity: 1`).
 * Every inner ornament, heading, text block, and image animates individually with REPLAY_VIEWPORT
 * so scrolling down AND scrolling back up replays cleanly with zero flicker.
 */
export const CoupleRevealSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const tributeText = weddingConfig.tribute.inLovingMemoryOf.trim();

  return (
    <section
      id="couple-section"
      aria-label="In This World and The Hereafter, Couple Reveal, and Formal Family Invitation"
      className="scroll-mt-8 relative px-5 sm:px-7 py-4 text-center text-[#102F21] overflow-x-clip"
    >
      {/* Part A: Arched Reveal — "In this world and the hereafter · The Nikah of Owais & Fatima" */}
      <div className="relative overflow-hidden rounded-[28px] border border-[#9A7638]/55 bg-[#FAF5E8] pt-10 pb-0 shadow-[0_22px_52px_rgba(17,61,46,0.14)]">
        <div className="pointer-events-none absolute inset-0 organza-grain" />

        {/* Draped Forest Green Silk Valances & Pendulum Lanterns */}
        <div className="pointer-events-none absolute -top-1 -left-1 z-10">
          <FlyingElement from="top-left" delay={0.04}>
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

        <div className="pointer-events-none mx-auto w-56 opacity-75">
          <MughalScallopedArch className="w-full h-9" strokeColor="#1A4A34" />
        </div>

        <div className="relative z-20 px-5 pt-2 space-y-2">
          <StaggerTextLines className="space-y-1.5">
            <StaggerLineItem>
              <p
                dir="rtl"
                className="font-arabic text-[28px] font-bold text-[#113D2E] font-3d-forest leading-relaxed"
              >
                {weddingConfig.verses.hereafterArabic}
              </p>
            </StaggerLineItem>

            <StaggerLineItem>
              <p className="font-serif italic text-[18px] text-[#225C42]">
                &ldquo;{weddingConfig.verses.hereafterTranslation}&rdquo;
              </p>
            </StaggerLineItem>

            <StaggerLineItem>
              <p className="pt-1 font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#9A7638]">
                The Nikah of
              </p>
            </StaggerLineItem>
          </StaggerTextLines>

          <motion.div
            initial={shouldReduceMotion ? false : { scale: 0.72, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.55, ease: SILK_EASE }}
            className="mx-auto flex justify-center py-0.5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#9A7638] bg-[#113D2E] shadow-md">
              <BandhgalaClaspSeal className="w-6 h-6" />
            </div>
          </motion.div>

          {/* Alternating Left / Center / Right Entrances in High-Contrast Great Vibes */}
          <div className="pt-0.5 space-y-0.5">
            <ScriptInkReveal
              as="h2"
              direction="left"
              delay={0.04}
              className="mx-auto inline-block px-4 py-1 font-script text-[54px] sm:text-[60px] leading-[1.24] gold-shimmer"
            >
              {weddingConfig.couple.groomFirstName}
            </ScriptInkReveal>

            <motion.p
              initial={shouldReduceMotion ? false : { scale: 0.6, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.14 }}
              className="font-script text-[34px] leading-none text-[#9A7638]"
            >
              &amp;
            </motion.p>

            <ScriptInkReveal
              as="h2"
              direction="right"
              delay={0.22}
              className="mx-auto inline-block px-4 py-1 font-script text-[54px] sm:text-[60px] leading-[1.24] text-[#113D2E] script-shadow-forest"
            >
              {weddingConfig.couple.brideFirstName}
            </ScriptInkReveal>
          </div>
        </div>

        {/* Bespoke Faceless Seated Bride & Groom Arch Artwork Rising Below */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={REPLAY_VIEWPORT}
          transition={{ duration: 0.72, ease: SILK_EASE, delay: 0.08 }}
          className="relative z-10 -mt-1 w-full"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#FAF5E8] via-[#FAF5E8]/65 to-transparent z-10" />
          <img
            src={nikahCoupleArchImg}
            alt="Faceless illustration of Fatima in crimson-maroon gold-embroidered Nikah lehenga with cream hijab and Owais in champagne-ivory sherwani over sage kurta seated beside a white-rose floral arch"
            className="block w-full aspect-[4/3] object-cover object-bottom"
          />
        </motion.div>
      </div>

      <WavyScrollDivider />

      {/* Part B: Formal Family Invitation Card */}
      <div className="relative overflow-hidden rounded-[28px] border border-[#1A4A34]/35 bg-[#FAF6EB]/96 px-5 pt-7 pb-10 shadow-[0_22px_52px_rgba(17,61,46,0.12)]">
        <div className="pointer-events-none absolute -top-5 -left-6 opacity-55">
          <FlyingElement from="top-left">
            <BotanicalZariSprig className="w-24 h-24" variant="groom" />
          </FlyingElement>
        </div>
        <div className="pointer-events-none absolute -top-5 -right-6 opacity-55">
          <FlyingElement from="top-right" delay={0.06}>
            <BotanicalZariSprig className="w-24 h-24" variant="bride" flip />
          </FlyingElement>
        </div>
        <div className="pointer-events-none absolute -bottom-7 -left-7 opacity-40 rotate-12">
          <FlyingElement from="bottom-left" delay={0.08}>
            <BotanicalZariSprig className="w-20 h-20" variant="bride" />
          </FlyingElement>
        </div>
        <div className="pointer-events-none absolute -bottom-7 -right-7 opacity-40 -rotate-12">
          <FlyingElement from="bottom-right" delay={0.12}>
            <BotanicalZariSprig className="w-20 h-20" variant="groom" flip />
          </FlyingElement>
        </div>

        <div className="relative z-20 space-y-3">
          <StaggerTextLines className="space-y-2.5">
            <StaggerLineItem>
              <p
                dir="rtl"
                className="font-arabic text-2xl text-[#113D2E] font-3d-forest"
              >
                {weddingConfig.verses.bismillahArabic}
              </p>
            </StaggerLineItem>

            {tributeText.length > 0 && (
              <StaggerLineItem>
                <div className="mx-auto max-w-xs rounded-xl border border-[#1A4A34]/25 bg-[#FBF8F1]/85 px-3 py-1.5">
                  <p className="font-sans text-[10px] font-medium tracking-[0.2em] uppercase text-[#3D6350]">
                    With the Blessings of Our Beloved
                  </p>
                  <p className="font-serif text-sm font-semibold text-[#113D2E]">{tributeText}</p>
                </div>
              </StaggerLineItem>
            )}

            <StaggerLineItem>
              <p className="mx-auto max-w-[270px] font-serif text-[18px] leading-snug text-[#1A4A34]">
                We cordially invite you to celebrate the Wedding of
              </p>
            </StaggerLineItem>
          </StaggerTextLines>

          {/* Groom & Parents Slide In From Left */}
          <SlideInFromSide direction="left" delay={0.06} className="pt-1">
            <h3 className="mx-auto inline-block px-3 py-0.5 font-script text-[48px] leading-[1.22] gold-shimmer">
              {weddingConfig.couple.groomFirstName}
            </h3>
            <p className="font-serif text-[16px] font-semibold tracking-wide text-[#225C42]">
              {weddingConfig.couple.groomFullName}
            </p>
            <p className="mt-0.5 font-serif italic text-[13.5px] text-[#3D6350]">
              ({weddingConfig.couple.groomParents})
            </p>
          </SlideInFromSide>

          <motion.div
            initial={shouldReduceMotion ? false : { scale: 0.75, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={REPLAY_VIEWPORT}
            transition={{ duration: 0.5, ease: SILK_EASE, delay: 0.14 }}
            className="flex items-center justify-center gap-3 py-1"
          >
            <span className="h-px w-10 bg-[#9A7638]/60" />
            <span className="rounded-full border border-[#9A7638]/60 bg-[#113D2E] px-3.5 py-0.5 font-serif italic text-xs text-[#FBF8F1]">
              With
            </span>
            <span className="h-px w-10 bg-[#9A7638]/60" />
          </motion.div>

          {/* Bride & Parents Slide In From Right */}
          <SlideInFromSide direction="right" delay={0.1}>
            <h3 className="mx-auto inline-block px-3 py-0.5 font-script text-[48px] leading-[1.22] text-[#113D2E] script-shadow-forest">
              {weddingConfig.couple.brideFirstName}
            </h3>
            <p className="font-serif text-[16px] font-semibold tracking-wide text-[#225C42]">
              {weddingConfig.couple.brideFullName}
            </p>
            <p className="mt-0.5 font-serif italic text-[13.5px] text-[#3D6350]">
              ({weddingConfig.couple.brideParents})
            </p>
          </SlideInFromSide>

          <div className="pt-1">
            <JaaliDivider />
          </div>

          <FadeBlurInOut direction="up" delay={0.12}>
            <p className="mx-auto max-w-[295px] font-serif text-[14px] leading-relaxed text-[#2D5542]">
              {weddingConfig.verses.hostSalutation
                .split("Nikah & Dawat-e-Walima")
                .map((part, idx, arr) => (
                  <React.Fragment key={idx}>
                    {part.trimEnd()}
                    {idx < arr.length - 1 && (
                      <>
                        <br />
                        <span className="whitespace-nowrap">Nikah &amp; Dawat-e-Walima</span>
                        {arr[idx + 1]?.trimStart() ? <br /> : null}
                      </>
                    )}
                  </React.Fragment>
                ))}
            </p>
          </FadeBlurInOut>
        </div>
      </div>
    </section>
  );
};
