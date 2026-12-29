import React from "react";
import { Clock, MapPin } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import {
  ForestDraperyCorner,
  HangingFanusLantern,
  MughalScallopedArch,
} from "./ornaments/IslamicOrnaments";
import { WavyScrollDivider } from "./ornaments/Typography3D";
import {
  FlyingElement,
  ScriptInkReveal,
  SlideInFromSide,
  StaggerLineItem,
  StaggerTextLines,
} from "./MotionPrimitives";
import nikahSigningImg from "../assets/nikah-signing.jpg";
import walimaCoupleImg from "../assets/walima-couple.jpg";

interface CeremoniesShowcaseSectionProps {
  onJumpToVenue: (eventId: "nikah" | "walima") => void;
}

/**
 * Owais's Nikah (slides from Left) & Dawat-e-Walima (slides from Right).
 * Great Vibes script calligraphy titles with ScriptInkReveal + gold-shimmer,
 * and StaggerTextLines cascading date, time, and venue lines.
 */
export const CeremoniesShowcaseSection: React.FC<CeremoniesShowcaseSectionProps> = ({
  onJumpToVenue,
}) => {
  const { nikah, walima } = weddingConfig.events;

  return (
    <section
      id="ceremonies-section"
      aria-label="Owais's Nikah and Dawat-e-Walima Details"
      className="scroll-mt-8 relative px-5 sm:px-7 py-2 text-center text-[#102F21] overflow-x-clip"
    >
      {/* Card 1: Owais's Nikah Sliding From Left */}
      <div id="nikah-card" className="scroll-mt-16">
        <SlideInFromSide direction="left">
          <article className="relative overflow-hidden rounded-[28px] border border-[#1A4A34]/40 bg-[#FFFDF8]/96 px-5 pt-10 pb-6 shadow-[0_22px_52px_rgba(17,53,37,0.14)]">
            <div className="pointer-events-none absolute inset-0 organza-grain" />
            <div className="pointer-events-none absolute -top-1 -left-1 z-10">
              <FlyingElement from="top-left">
                <ForestDraperyCorner className="w-28 h-32" />
              </FlyingElement>
            </div>
            <div className="pointer-events-none absolute -top-1 -right-1 z-10">
              <FlyingElement from="top-right" delay={0.08}>
                <ForestDraperyCorner className="w-28 h-32" flip />
              </FlyingElement>
            </div>
            <div className="pointer-events-none absolute left-4 top-2 z-10">
              <FlyingElement from="top-left" delay={0.14} pendulum>
                <HangingFanusLantern className="w-9 h-24" />
              </FlyingElement>
            </div>
            <div className="pointer-events-none absolute right-4 top-2 z-10">
              <FlyingElement from="top-right" delay={0.18} pendulum>
                <HangingFanusLantern className="w-9 h-24" reverse />
              </FlyingElement>
            </div>

            <div className="pointer-events-none mx-auto w-56 opacity-75">
              <MughalScallopedArch className="w-full h-8" strokeColor="#1A4A34" />
            </div>

            <div className="relative z-20 pt-2 space-y-2.5">
              <ScriptInkReveal
                as="h2"
                className="mx-auto inline-block px-3 py-1 font-script text-[44px] sm:text-[48px] leading-[1.24] gold-shimmer script-shadow-forest"
              >
                Owais&rsquo;s Nikah
              </ScriptInkReveal>

              <StaggerTextLines className="space-y-2">
                <StaggerLineItem>
                  <p className="font-serif text-[19px] font-semibold text-[#113525]">
                    {nikah.dateDisplay}
                  </p>
                </StaggerLineItem>

                <StaggerLineItem>
                  <p className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1A4A34]/25 bg-[#FAF6EB] px-3.5 py-1 font-sans text-[11px] font-medium tracking-[0.06em] text-[#1A4A34]">
                    <Clock className="w-3.5 h-3.5 text-[#B8924A]" />
                    <span>{nikah.timeDisplay}</span>
                  </p>
                </StaggerLineItem>

                <StaggerLineItem className="pt-1">
                  <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#9C7B3E]">
                    Venue
                  </p>
                  <p className="font-serif text-[21px] font-semibold text-[#113525]">
                    {nikah.venueName}
                  </p>
                  <p className="mx-auto max-w-[270px] font-serif text-[13.5px] leading-relaxed text-[#3D6350]">
                    {nikah.venueFullAddress}
                  </p>
                </StaggerLineItem>

                <StaggerLineItem>
                  <p className="mx-auto max-w-[260px] font-serif italic text-[14px] text-[#225C42]">
                    {nikah.etiquetteNote}
                  </p>
                </StaggerLineItem>
              </StaggerTextLines>

              <div className="pt-1 overflow-hidden rounded-[20px] border border-[#1A4A34]/35 shadow-md">
                <img
                  src={nikahSigningImg}
                  alt="Nikah Nama signing for Owais Petiwala and Fatima Ghadai on 10th January 2027"
                  className="aspect-video w-full object-cover object-center"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onJumpToVenue("nikah")}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#1A4A34]/40 bg-[#113525] px-4 py-2.5 font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FAF6EB] shadow-sm hover:bg-[#1B4D38] transition-colors cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#D4B679]" />
                  <span>View Venue &amp; Map</span>
                </button>
              </div>
            </div>
          </article>
        </SlideInFromSide>
      </div>

      <WavyScrollDivider />

      {/* Card 2: Dawat-e-Walima Sliding From Right */}
      <div id="walima-card" className="scroll-mt-16">
        <SlideInFromSide direction="right">
          <article className="relative overflow-hidden rounded-[28px] border-2 border-[#D4B679]/60 bg-[#113525] bg-gradient-to-b from-[#174631] via-[#113525] to-[#0A2217] px-5 pt-10 pb-6 text-[#FAF6EB] shadow-[0_24px_56px_rgba(8,28,19,0.4)]">
            <div className="pointer-events-none absolute inset-0 silk-grain" />
            <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#FAF6EB]/20" />

            <div className="pointer-events-none absolute left-4 top-2 z-10">
              <FlyingElement from="top-left" delay={0.1} pendulum>
                <HangingFanusLantern className="w-9 h-24" />
              </FlyingElement>
            </div>
            <div className="pointer-events-none absolute right-4 top-2 z-10">
              <FlyingElement from="top-right" delay={0.15} pendulum>
                <HangingFanusLantern className="w-9 h-24" reverse />
              </FlyingElement>
            </div>

            <div className="pointer-events-none mx-auto w-56 opacity-80">
              <MughalScallopedArch className="w-full h-8" strokeColor="#D4B679" />
            </div>

            <div className="relative z-20 pt-2 space-y-2.5">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#D4B679]">
                {walima.subtitle}
              </p>

              <ScriptInkReveal
                as="h2"
                className="mx-auto inline-block px-3 py-1 font-script text-[44px] sm:text-[48px] leading-[1.24] gold-shimmer-ivory script-shadow-ivory"
              >
                {walima.label}
              </ScriptInkReveal>

              <StaggerTextLines className="space-y-2">
                <StaggerLineItem>
                  <p className="font-serif text-[19px] font-semibold text-[#FFFDF8]">
                    {walima.dateDisplay}
                  </p>
                </StaggerLineItem>

                <StaggerLineItem>
                  <p className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FAF6EB]/30 bg-[#0A2217]/75 px-3.5 py-1 font-sans text-[11px] font-medium tracking-[0.06em] text-[#FAF6EB]">
                    <Clock className="w-3.5 h-3.5 text-[#D4B679]" />
                    <span>{walima.timeDisplay}</span>
                  </p>
                </StaggerLineItem>

                <StaggerLineItem className="pt-1">
                  <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#D4B679]">
                    Venue
                  </p>
                  <p className="font-serif text-[21px] font-semibold text-[#FFFDF8]">
                    {walima.venueName}
                  </p>
                  <p className="mx-auto max-w-[270px] font-serif text-[13.5px] leading-relaxed text-[#D8E5DD]">
                    {walima.venueFullAddress}
                  </p>
                </StaggerLineItem>

                <StaggerLineItem>
                  <p className="mx-auto max-w-[260px] font-serif italic text-[14px] text-[#E8DEC4]">
                    {walima.etiquetteNote}
                  </p>
                </StaggerLineItem>
              </StaggerTextLines>

              <div className="pt-1 overflow-hidden rounded-[20px] border border-[#D4B679]/60 shadow-lg">
                <img
                  src={walimaCoupleImg}
                  alt="Faceless illustration of Owais and Fatima in Walima attire with golden halo"
                  className="aspect-video w-full object-cover object-center"
                />
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onJumpToVenue("walima")}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FFFDF8] via-[#FAF6EB] to-[#E5D5AE] px-4 py-2.5 font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#113525] shadow-sm hover:brightness-105 transition-all cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>View Venue &amp; Map</span>
                </button>
              </div>
            </div>
          </article>
        </SlideInFromSide>
      </div>
    </section>
  );
};
