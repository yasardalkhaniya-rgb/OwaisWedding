import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import {
  ForestDraperyCorner,
  HangingFanusLantern,
  MughalScallopedArch,
} from "./ornaments/IslamicOrnaments";
import { WavyScrollDivider } from "./ornaments/Typography3D";
import {
  FadeBlurInOut,
  FlyingElement,
  REPLAY_VIEWPORT,
  SILK_EASE,
  ScriptInkReveal,
  StaggerLineItem,
  StaggerTextLines,
} from "./MotionPrimitives";
import nikahSigningImg from "../assets/nikah-signing.jpg";
import walimaCoupleImg from "../assets/walima-couple.jpg";

interface CeremoniesShowcaseSectionProps {
  onJumpToVenue: (eventId: "nikah" | "walima") => void;
}

/**
 * The Nikah (Cream card) & Dawat-e-Walima (Dark Emerald card).
 * Outer card shells remain permanently grounded at opacity: 1.
 * All inner ornaments, titles, text staggers, images, and CTAs replay cleanly on
 * both scroll-down and scroll-up via REPLAY_VIEWPORT.
 */
export const CeremoniesShowcaseSection: React.FC<CeremoniesShowcaseSectionProps> = ({
  onJumpToVenue,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { nikah, walima } = weddingConfig.events;

  return (
    <section
      id="ceremonies-section"
      aria-label="The Nikah and Dawat-e-Walima Details"
      className="scroll-mt-8 relative px-5 sm:px-7 py-2 text-center text-[#102F21] overflow-x-clip"
    >
      {/* Card 1: The Nikah (Cream / Ivory Card with Left-Side Glide Animations) */}
      <div id="nikah-card" className="scroll-mt-16">
        <article className="relative overflow-hidden rounded-[28px] border border-[#1A4A34]/40 bg-[#FBF8F1] px-5 pt-10 pb-6 shadow-[0_22px_52px_rgba(17,61,46,0.14)]">
          <div className="pointer-events-none absolute inset-0 organza-grain" />
          <div className="pointer-events-none absolute -top-1 -left-1 z-10">
            <FlyingElement from="top-left">
              <ForestDraperyCorner className="w-28 h-32" />
            </FlyingElement>
          </div>
          <div className="pointer-events-none absolute -top-1 -right-1 z-10">
            <FlyingElement from="top-right" delay={0.06}>
              <ForestDraperyCorner className="w-28 h-32" flip />
            </FlyingElement>
          </div>
          <div className="pointer-events-none absolute left-4 top-2 z-10">
            <FlyingElement from="top-left" delay={0.1} pendulum>
              <HangingFanusLantern className="w-9 h-24" />
            </FlyingElement>
          </div>
          <div className="pointer-events-none absolute right-4 top-2 z-10">
            <FlyingElement from="top-right" delay={0.14} pendulum>
              <HangingFanusLantern className="w-9 h-24" reverse />
            </FlyingElement>
          </div>

          <div className="pointer-events-none mx-auto w-56 opacity-75">
            <MughalScallopedArch className="w-full h-8" strokeColor="#1A4A34" />
          </div>

          <div className="relative z-20 pt-2 space-y-2.5">
            <FadeBlurInOut direction="left">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#9A7638]">
                Owais&rsquo;s Nikah · Masjid Ceremony
              </p>
            </FadeBlurInOut>

            <ScriptInkReveal
              as="h2"
              direction="left"
              delay={0.05}
              className="mx-auto inline-block px-4 py-1 font-script text-[46px] sm:text-[50px] leading-[1.24] gold-shimmer"
            >
              {nikah.label}
            </ScriptInkReveal>

            <StaggerTextLines className="space-y-2">
              <StaggerLineItem fromSide="left">
                <p className="font-serif text-[19px] font-semibold text-[#113D2E]">
                  {nikah.dateDisplay}
                </p>
              </StaggerLineItem>

              <StaggerLineItem fromSide="left">
                <p className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1A4A34]/25 bg-[#FAF6EB] px-3.5 py-1 font-sans text-[11px] font-medium tracking-[0.06em] text-[#1A4A34]">
                  <Clock className="w-3.5 h-3.5 text-[#9A7638]" />
                  <span>{nikah.timeDisplay}</span>
                </p>
              </StaggerLineItem>

              <StaggerLineItem fromSide="left" className="pt-1">
                <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#9A7638]">
                  Venue
                </p>
                <p className="font-serif text-[21px] font-semibold text-[#113D2E]">
                  {nikah.venueName}
                </p>
                <p className="mx-auto max-w-[270px] font-serif text-[13.5px] leading-relaxed text-[#3D6350]">
                  {nikah.venueFullAddress}
                </p>
              </StaggerLineItem>

              <StaggerLineItem fromSide="left">
                <p className="mx-auto max-w-[260px] font-serif italic text-[14px] text-[#225C42]">
                  {nikah.etiquetteNote}
                </p>
              </StaggerLineItem>
            </StaggerTextLines>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.7, ease: SILK_EASE }}
              className="pt-1 overflow-hidden rounded-[20px] border border-[#1A4A34]/35 shadow-md"
            >
              <img
                src={nikahSigningImg}
                alt="Nikah Nama signing for Owais Petiwala and Fatima Ghadai on 10th January 2027"
                className="aspect-video w-full object-cover object-center"
              />
            </motion.div>

            <FadeBlurInOut direction="up" delay={0.08} className="pt-2">
              <button
                type="button"
                onClick={() => onJumpToVenue("nikah")}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#1A4A34]/40 bg-[#113D2E] px-4 py-2.5 font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FBF8F1] shadow-sm hover:bg-[#1B4D38] transition-colors cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5 text-[#E6C682]" />
                <span>View Venue &amp; Map</span>
              </button>
            </FadeBlurInOut>
          </div>
        </article>
      </div>

      <WavyScrollDivider />

      {/* Card 2: Dawat-e-Walima (Dark Emerald Card with Right-Side Glide Animations) */}
      <div id="walima-card" className="scroll-mt-16">
        <article className="relative overflow-hidden rounded-[28px] border-2 border-[#E6C682]/60 bg-[#113525] bg-gradient-to-b from-[#174631] via-[#113525] to-[#0A2217] px-5 pt-10 pb-6 text-[#FBF8F1] shadow-[0_24px_56px_rgba(8,28,19,0.4)]">
          <div className="pointer-events-none absolute inset-0 silk-grain" />
          <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#FBF8F1]/20" />

          <div className="pointer-events-none absolute left-4 top-2 z-10">
            <FlyingElement from="top-left" delay={0.06} pendulum>
              <HangingFanusLantern className="w-9 h-24" />
            </FlyingElement>
          </div>
          <div className="pointer-events-none absolute right-4 top-2 z-10">
            <FlyingElement from="top-right" delay={0.12} pendulum>
              <HangingFanusLantern className="w-9 h-24" reverse />
            </FlyingElement>
          </div>

          <div className="pointer-events-none mx-auto w-56 opacity-80">
            <MughalScallopedArch className="w-full h-8" strokeColor="#E6C682" />
          </div>

          <div className="relative z-20 pt-2 space-y-2.5">
            <FadeBlurInOut direction="right">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#E6C682]">
                {walima.subtitle}
              </p>
            </FadeBlurInOut>

            <ScriptInkReveal
              as="h2"
              direction="right"
              delay={0.05}
              className="mx-auto inline-block whitespace-nowrap px-2 py-1 font-script text-[36px] sm:text-[40px] leading-[1.28] gold-shimmer-ivory"
            >
              {walima.label}
            </ScriptInkReveal>

            <StaggerTextLines className="space-y-2">
              <StaggerLineItem fromSide="right">
                <p className="font-serif text-[19px] font-semibold text-[#FBF8F1]">
                  {walima.dateDisplay}
                </p>
              </StaggerLineItem>

              <StaggerLineItem fromSide="right">
                <p className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FBF8F1]/30 bg-[#0A2217]/75 px-3.5 py-1 font-sans text-[11px] font-medium tracking-[0.06em] text-[#FBF8F1]">
                  <Clock className="w-3.5 h-3.5 text-[#E6C682]" />
                  <span>{walima.timeDisplay}</span>
                </p>
              </StaggerLineItem>

              <StaggerLineItem fromSide="right" className="pt-1">
                <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#E6C682]">
                  Venue
                </p>
                <p className="font-serif text-[21px] font-semibold text-[#FBF8F1]">
                  {walima.venueName}
                </p>
                <p className="mx-auto max-w-[270px] font-serif text-[13.5px] leading-relaxed text-[#D8E5DD]">
                  {walima.venueFullAddress}
                </p>
              </StaggerLineItem>

              <StaggerLineItem fromSide="right">
                <p className="mx-auto max-w-[260px] font-serif italic text-[14px] text-[#E8DEC4]">
                  {walima.etiquetteNote}
                </p>
              </StaggerLineItem>
            </StaggerTextLines>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={REPLAY_VIEWPORT}
              transition={{ duration: 0.7, ease: SILK_EASE }}
              className="pt-1 overflow-hidden rounded-[20px] border border-[#E6C682]/60 shadow-lg"
            >
              <img
                src={walimaCoupleImg}
                alt="Faceless illustration of Owais and Fatima in Walima attire with golden halo"
                className="aspect-video w-full object-cover object-center"
              />
            </motion.div>

            <FadeBlurInOut direction="up" delay={0.08} className="pt-2">
              <button
                type="button"
                onClick={() => onJumpToVenue("walima")}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FBF8F1] via-[#FAF6EB] to-[#E5D5AE] px-4 py-2.5 font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#113D2E] shadow-sm hover:brightness-105 transition-all cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>View Venue &amp; Map</span>
              </button>
            </FadeBlurInOut>
          </div>
        </article>
      </div>
    </section>
  );
};
