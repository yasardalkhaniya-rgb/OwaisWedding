import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Clock, MapPin, RotateCw } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import {
  ForestDraperyCorner,
  HangingFanusLantern,
  MughalScallopedArch,
} from "./ornaments/IslamicOrnaments";
import { Animated3DText, WavyScrollDivider } from "./ornaments/Typography3D";
import nikahSigningImg from "../assets/nikah-signing.jpg";
import walimaCoupleImg from "../assets/walima-couple.jpg";

interface CeremoniesShowcaseSectionProps {
  onOpenCeremonyPopup: (eventId: "nikah" | "walima") => void;
  onJumpToVenue: (eventId: "nikah" | "walima") => void;
}

/**
 * Sections 4 & 5 (Reference 00:42–00:53):
 * 1) Owais's Nikah (Sunday, 10 Jan 2027 · Sunni Taiba Masjid + Nikah Signing artwork)
 * 2) Dawat-e-Walima (Monday, 11 Jan 2027 · Al Ayamna Banquets & Catering + Walima Couple artwork)
 */
export const CeremoniesShowcaseSection: React.FC<CeremoniesShowcaseSectionProps> = ({
  onOpenCeremonyPopup,
  onJumpToVenue,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const { nikah, walima } = weddingConfig.events;

  return (
    <section
      id="ceremonies-section"
      aria-label="Owais's Nikah and Dawat-e-Walima Details"
      className="scroll-mt-8 relative px-5 sm:px-7 py-2 text-center text-[#102F21]"
    >
      {/* Card 1: Owais's Nikah on Warm Ivory Sculpted Arch */}
      <motion.article
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, rotateX: 12 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="perspective-900 relative overflow-hidden rounded-[28px] border border-[#1A4A34]/40 bg-[#FFFDF8]/96 px-5 pt-10 pb-6 shadow-[0_22px_52px_rgba(17,53,37,0.14)]"
      >
        <div className="pointer-events-none absolute inset-0 organza-grain" />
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
          <MughalScallopedArch className="w-full h-8" strokeColor="#1A4A34" />
        </div>

        <div className="relative z-20 pt-2 space-y-2">
          <Animated3DText
            as="h2"
            className="font-display text-4xl font-semibold forest-shimmer-text leading-none"
          >
            Owais&rsquo;s Nikah
          </Animated3DText>

          <p className="font-display text-lg font-semibold text-[#113525]">
            {nikah.dateDisplay}
          </p>

          <p className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1A4A34]/25 bg-[#FAF6EB] px-3.5 py-1 text-xs font-medium text-[#1A4A34]">
            <Clock className="w-3.5 h-3.5 text-[#B8924A]" />
            <span>{nikah.timeDisplay}</span>
          </p>

          <div className="pt-1">
            <p className="font-engraved text-[9.5px] tracking-[0.22em] uppercase text-[#9C7B3E]">
              Venue
            </p>
            <p className="font-display text-xl font-semibold text-[#113525]">
              {nikah.venueName}
            </p>
            <p className="mx-auto max-w-[270px] text-[11.5px] leading-relaxed text-[#3D6350]">
              {nikah.venueFullAddress}
            </p>
          </div>

          <div className="pt-2 overflow-hidden rounded-[20px] border border-[#1A4A34]/35 shadow-md">
            <img
              src={nikahSigningImg}
              alt="Nikah Nama signing for Owais Petiwala and Fatima Ghadai on 10th January 2027"
              className="aspect-video w-full object-cover object-center"
            />
          </div>

          <div className="pt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onOpenCeremonyPopup("nikah")}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#113525] px-3 py-2.5 text-xs font-semibold text-[#FAF6EB] shadow-sm hover:bg-[#1B4D38] transition-colors cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5 text-[#D4B679]" />
              <span>3D Flip Card</span>
            </button>
            <button
              type="button"
              onClick={() => onJumpToVenue("nikah")}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1A4A34]/40 bg-[#FAF6EB] px-3 py-2.5 text-xs font-semibold text-[#113525] hover:bg-[#EFE6D1] transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#1A4A34]" />
              <span>Venue &amp; Map</span>
            </button>
          </div>
        </div>
      </motion.article>

      <WavyScrollDivider />

      {/* Card 2: Dawat-e-Walima on Rich Forest Green Velvet Panel (with Ivory Ink & Couple Artwork) */}
      <motion.article
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, rotateX: 12 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="perspective-900 relative overflow-hidden rounded-[28px] border-2 border-[#D4B679]/60 bg-[#113525] bg-gradient-to-b from-[#174631] via-[#113525] to-[#0A2217] px-5 pt-10 pb-6 text-[#FAF6EB] shadow-[0_24px_56px_rgba(8,28,19,0.4)]"
      >
        <div className="pointer-events-none absolute inset-0 silk-grain" />
        <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#FAF6EB]/20" />

        <div className="pointer-events-none absolute left-4 top-2 z-10">
          <HangingFanusLantern className="w-9 h-24" />
        </div>
        <div className="pointer-events-none absolute right-4 top-2 z-10">
          <HangingFanusLantern className="w-9 h-24" reverse />
        </div>

        <div className="pointer-events-none mx-auto w-56 opacity-80">
          <MughalScallopedArch className="w-full h-8" strokeColor="#D4B679" />
        </div>

        <div className="relative z-20 pt-2 space-y-2">
          <p className="font-engraved text-[9.5px] tracking-[0.24em] uppercase text-[#D4B679]">
            {walima.subtitle}
          </p>

          <Animated3DText
            as="h2"
            className="font-display text-4xl font-semibold zari-shimmer-text leading-none"
          >
            {walima.label}
          </Animated3DText>

          <p className="font-display text-lg font-semibold text-[#FFFDF8]">
            {walima.dateDisplay}
          </p>

          <p className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#FAF6EB]/30 bg-[#0A2217]/75 px-3.5 py-1 text-xs font-medium text-[#FAF6EB]">
            <Clock className="w-3.5 h-3.5 text-[#D4B679]" />
            <span>{walima.timeDisplay}</span>
          </p>

          <div className="pt-1">
            <p className="font-engraved text-[9.5px] tracking-[0.22em] uppercase text-[#D4B679]">
              Venue
            </p>
            <p className="font-display text-xl font-semibold text-[#FFFDF8]">
              {walima.venueName}
            </p>
            <p className="mx-auto max-w-[270px] text-[11.5px] leading-relaxed text-[#D8E5DD]">
              {walima.venueFullAddress}
            </p>
          </div>

          <div className="pt-2 overflow-hidden rounded-[20px] border border-[#D4B679]/60 shadow-lg">
            <img
              src={walimaCoupleImg}
              alt="Faceless illustration of Owais and Fatima in Walima attire with golden halo"
              className="aspect-video w-full object-cover object-center"
            />
          </div>

          <div className="pt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onOpenCeremonyPopup("walima")}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FFFDF8] via-[#FAF6EB] to-[#E5D5AE] px-3 py-2.5 text-xs font-semibold text-[#113525] shadow-sm hover:brightness-105 transition-all cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>3D Flip Card</span>
            </button>
            <button
              type="button"
              onClick={() => onJumpToVenue("walima")}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#FAF6EB]/40 bg-[#0D2B1E] px-3 py-2.5 text-xs font-semibold text-[#FAF6EB] hover:bg-[#194933] transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#D4B679]" />
              <span>Venue &amp; Map</span>
            </button>
          </div>
        </div>
      </motion.article>
    </section>
  );
};
