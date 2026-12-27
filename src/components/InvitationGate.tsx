import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import {
  BandhgalaClaspSeal,
  BotanicalZariSprig,
  MughalKhatamRosette,
} from "./ornaments/IslamicOrnaments";
import { AmbientParticles } from "./ornaments/AmbientParticles";

interface InvitationGateProps {
  isOpen: boolean;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onStartAudio?: () => void;
  onEnter: () => void;
}

export const InvitationGate: React.FC<InvitationGateProps> = ({
  isOpen,
  audioEnabled,
  onToggleAudio,
  onStartAudio,
  onEnter,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) {
      setIsOpening(false);
    }
  }, [isOpen]);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    // Unlock HTML5 Audio synchronously inside the user tap gesture for iOS/mobile Safari
    onStartAudio?.();
    window.setTimeout(() => {
      onEnter();
    }, shouldReduceMotion ? 100 : 950);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="invitation-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#08101E]"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          <AmbientParticles />

          {/* Centered Mobile-Proportioned Ribbon Envelope Cover */}
          <div className="relative h-full w-full max-w-[460px] sm:h-[min(860px,calc(100dvh-32px))] sm:rounded-[34px] overflow-hidden border border-[#C6A87C]/35 bg-gradient-to-b from-[#0C182D] via-[#0B1526] to-[#08101E] shadow-[0_32px_90px_rgba(0,0,0,0.8)]">
            {/* Top-Right Floating Audio Toggle (Always accessible on cover like reference card) */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleAudio();
              }}
              aria-label={audioEnabled ? "Mute Arabic wedding sound" : "Play Arabic wedding sound"}
              className="absolute top-4 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-[#C6A87C]/50 bg-[#172B4D]/85 backdrop-blur-md text-[#E2CCA5] shadow-[0_4px_16px_rgba(0,0,0,0.45)] hover:bg-[#1F3864] transition-colors"
            >
              {audioEnabled ? (
                <Volume2 className="w-4 h-4 animate-pulse" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#CBD2DC]" />
              )}
            </button>

            {/* Top V-Flap Silk Lapel with Zari Edge & Pearl Botanical Flourish */}
            <motion.div
              animate={
                isOpening
                  ? { y: "-115%", opacity: 0.2 }
                  : { y: "0%", opacity: 1 }
              }
              transition={{ duration: shouldReduceMotion ? 0.1 : 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[44%]"
            >
              <svg viewBox="0 0 460 360" className="h-full w-full drop-shadow-[0_14px_30px_rgba(0,0,0,0.55)]" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="vFlapGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#142646" />
                    <stop offset="100%" stopColor="#0C172C" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 0 H460 V135 L230 330 L0 135 Z"
                  fill="url(#vFlapGrad)"
                  stroke="#E2CCA5"
                  strokeWidth="2.5"
                />
                <path
                  d="M14 0 V130 L230 315 L446 130 V0"
                  fill="none"
                  stroke="#CBD2DC"
                  strokeWidth="1"
                  strokeOpacity="0.45"
                />
              </svg>

              {/* Botanical Foliage along V-Flap */}
              <div className="absolute -left-5 top-8 opacity-70">
                <BotanicalZariSprig className="w-44 h-44" variant="groom" />
              </div>
              <div className="absolute -right-5 top-8 opacity-70">
                <BotanicalZariSprig className="w-44 h-44" variant="bride" flip />
              </div>
            </motion.div>

            {/* Bottom Corner Pearl & Sapphire Sprays */}
            <motion.div
              animate={isOpening ? { y: "60%", opacity: 0 } : { y: "0%", opacity: 0.7 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -left-8 -bottom-6 z-10 rotate-12"
            >
              <BotanicalZariSprig className="w-44 h-44" variant="groom" />
            </motion.div>
            <motion.div
              animate={isOpening ? { y: "60%", opacity: 0 } : { y: "0%", opacity: 0.7 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -right-8 -bottom-6 z-10 -rotate-12"
            >
              <BotanicalZariSprig className="w-44 h-44" variant="bride" flip />
            </motion.div>

            {/* Background Rotating Khatam Rosette */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 opacity-20"
            >
              <MughalKhatamRosette className="w-80 h-80" tone="silver" />
            </motion.div>

            {/* Center Midnight Satin Ribbon & Pearl Moon Seal Trigger */}
            <motion.div
              animate={
                isOpening
                  ? { opacity: 0, scale: 1.08, y: -24 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-30 flex h-full flex-col items-center justify-center px-6 pt-16 text-center"
            >
              {/* Satin Bow Ribbon Graphic + Luminous Moon Pearl Brooch */}
              <div className="relative flex flex-col items-center">
                <svg viewBox="0 0 260 110" className="w-60 h-26 drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]" aria-hidden="true">
                  {/* Left & Right Ribbon Tails */}
                  <path d="M128 52 L56 105 L78 96 L88 106 L128 60 Z" fill="#182C50" stroke="#C6A87C" strokeWidth="1" />
                  <path d="M132 52 L204 105 L182 96 L172 106 L132 60 Z" fill="#182C50" stroke="#C6A87C" strokeWidth="1" />
                  {/* Left & Right Bow Loops */}
                  <path
                    d="M125 48 C90 12, 22 18, 22 48 C22 76, 86 72, 125 52 Z"
                    fill="#1D3560"
                    stroke="#E2CCA5"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M135 48 C170 12, 238 18, 238 48 C238 76, 174 72, 135 52 Z"
                    fill="#1D3560"
                    stroke="#E2CCA5"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Luminous Full-Moon Pearl Brooch */}
                <motion.button
                  type="button"
                  onClick={handleOpen}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Tap to Open Owais and Fatima Wedding Invitation"
                  className="-mt-[82px] relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#E2CCA5] bg-gradient-to-br from-[#FFFDF9] via-[#F2E9DB] to-[#D8C5A8] shadow-[0_0_32px_rgba(226,204,165,0.55)] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E2CCA5]/60"
                >
                  <BandhgalaClaspSeal className="w-10 h-10 opacity-90" />
                  <span className="pointer-events-none absolute -bottom-3 h-4 w-4 rotate-45 rounded-[3px] border border-[#E2CCA5] bg-[#162744]" />
                </motion.button>
              </div>

              {/* Couple & Bismillah Teaser */}
              <div className="mt-10 space-y-2">
                <p dir="rtl" className="font-arabic text-2xl text-[#E2CCA5]">
                  {weddingConfig.verses.bismillahArabic}
                </p>
                <h1 className="font-display text-4xl font-semibold tracking-wide text-[#FAF7F4]">
                  {weddingConfig.couple.groomFirstName}{" "}
                  <span className="italic text-[#D9BCB4]">&amp;</span>{" "}
                  {weddingConfig.couple.brideFirstName}
                </h1>
                <p className="font-engraved text-[10px] tracking-[0.26em] uppercase text-[#A6B9C8]">
                  Nikah &amp; Dawat-e-Walima · 10 &amp; 11 Jan 2027
                </p>
              </div>

              {/* Tap to Open CTA */}
              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="mt-7 inline-flex flex-col items-center gap-1.5 rounded-full border border-[#E2CCA5]/60 bg-[#152644]/85 px-8 py-3 text-center shadow-[0_10px_28px_rgba(0,0,0,0.45)] hover:bg-[#1E355E] transition-colors cursor-pointer"
              >
                <span className="font-display italic text-xl text-[#E2CCA5]">
                  Tap to Open
                </span>
                <span className="font-engraved text-[9px] tracking-[0.22em] uppercase text-[#CBD2DC]/85">
                  With Arabic Wedding Sound
                </span>
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
