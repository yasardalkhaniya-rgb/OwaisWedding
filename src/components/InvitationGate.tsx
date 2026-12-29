import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import {
  BandhgalaClaspSeal,
  BotanicalZariSprig,
  MughalKhatamRosette,
} from "./ornaments/IslamicOrnaments";
import { FloatingPearlOrbs } from "./ornaments/Atmospheric3DBackdrop";
import { SILK_EASE } from "./MotionPrimitives";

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
          exit={{ opacity: 0, transition: { duration: 0.55, ease: SILK_EASE } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#081C13]"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          {/* Centered Royal Forest Green Velvet & Luminous Ivory Ribbon Cover */}
          <div className="relative z-10 h-full w-full max-w-[460px] sm:h-[min(860px,calc(100dvh-32px))] rounded-none sm:rounded-[34px] overflow-hidden border-0 sm:border sm:border-[#D4B679]/45 bg-[#113525] bg-gradient-to-b from-[#174631] via-[#113525] to-[#081C13] shadow-[0_32px_90px_rgba(0,0,0,0.82)]">
            <FloatingPearlOrbs tone="gate" />
            <div className="pointer-events-none absolute inset-0 silk-grain z-0" />

            {/* Top-Right Floating Audio Toggle */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleAudio();
              }}
              aria-label={audioEnabled ? "Mute Wedding Nasheed" : "Play Wedding Nasheed"}
              className="absolute top-4 right-4 z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-[#FAF6EB]/55 bg-[#0E2B1E]/90 backdrop-blur-md text-[#FAF6EB] shadow-[0_4px_16px_rgba(0,0,0,0.45)] hover:bg-[#1B4D38] transition-colors cursor-pointer"
            >
              {audioEnabled ? (
                <Volume2 className="w-4 h-4 animate-pulse" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#D4B679]" />
              )}
            </button>

            {/* Top V-Flap Forest Velvet Silk Lapel with Warm Ivory Edge */}
            <motion.div
              animate={
                isOpening
                  ? { y: "-115%", opacity: 0.2 }
                  : { y: "0%", opacity: 1 }
              }
              transition={{ duration: shouldReduceMotion ? 0.1 : 0.95, ease: SILK_EASE }}
              className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[44%]"
            >
              <svg viewBox="0 0 460 360" className="h-full w-full drop-shadow-[0_14px_30px_rgba(0,0,0,0.55)]" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="vFlapForestGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E553D" />
                    <stop offset="100%" stopColor="#113525" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 0 H460 V135 L230 330 L0 135 Z"
                  fill="url(#vFlapForestGrad)"
                  stroke="#FAF6EB"
                  strokeWidth="2.5"
                />
                <path
                  d="M14 0 V130 L230 315 L446 130 V0"
                  fill="none"
                  stroke="#D4B679"
                  strokeWidth="1.2"
                  strokeOpacity="0.65"
                />
              </svg>

              <div className="absolute -left-5 top-8 opacity-80">
                <BotanicalZariSprig className="w-44 h-44" variant="groom" />
              </div>
              <div className="absolute -right-5 top-8 opacity-80">
                <BotanicalZariSprig className="w-44 h-44" variant="bride" flip />
              </div>
            </motion.div>

            {/* Bottom Corner Ivory & Forest Rose Sprays */}
            <motion.div
              animate={isOpening ? { y: "60%", opacity: 0 } : { y: "0%", opacity: 0.78 }}
              transition={{ duration: 0.85, ease: SILK_EASE }}
              className="pointer-events-none absolute -left-8 -bottom-6 z-10 rotate-12"
            >
              <BotanicalZariSprig className="w-44 h-44" variant="groom" />
            </motion.div>
            <motion.div
              animate={isOpening ? { y: "60%", opacity: 0 } : { y: "0%", opacity: 0.78 }}
              transition={{ duration: 0.85, ease: SILK_EASE }}
              className="pointer-events-none absolute -right-8 -bottom-6 z-10 -rotate-12"
            >
              <BotanicalZariSprig className="w-44 h-44" variant="bride" flip />
            </motion.div>

            {/* Background Rotating Khatam Rosette */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 opacity-22"
            >
              <MughalKhatamRosette className="w-80 h-80" tone="silver" />
            </motion.div>

            {/* Center Forest Velvet Ribbon & Luminous Ivory Pearl Seal Brooch */}
            <motion.div
              animate={
                isOpening
                  ? { opacity: 0, scale: 1.08, y: -24 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{ duration: 0.55, ease: SILK_EASE }}
              className="relative z-30 flex h-full flex-col items-center justify-center px-6 pt-16 text-center"
            >
              <div className="relative flex flex-col items-center">
                <svg viewBox="0 0 260 110" className="w-60 h-26 drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]" aria-hidden="true">
                  <path d="M128 52 L56 105 L78 96 L88 106 L128 60 Z" fill="#174531" stroke="#FAF6EB" strokeWidth="1" />
                  <path d="M132 52 L204 105 L182 96 L172 106 L132 60 Z" fill="#174531" stroke="#FAF6EB" strokeWidth="1" />
                  <path
                    d="M125 48 C90 12, 22 18, 22 48 C22 76, 86 72, 125 52 Z"
                    fill="#225C42"
                    stroke="#FFFDF8"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M135 48 C170 12, 238 18, 238 48 C238 76, 174 72, 135 52 Z"
                    fill="#225C42"
                    stroke="#FFFDF8"
                    strokeWidth="1.2"
                  />
                </svg>

                {/* Luminous Ivory Moon Seal Brooch */}
                <motion.button
                  type="button"
                  onClick={handleOpen}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label="Tap to Open Owais and Fatima Wedding Invitation"
                  className="-mt-[82px] relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#FAF6EB] bg-gradient-to-br from-[#FFFDF8] via-[#FAF2DF] to-[#DFC896] shadow-[0_0_36px_rgba(250,246,235,0.58)] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FAF6EB]/65"
                >
                  <BandhgalaClaspSeal className="w-10 h-10 opacity-95" />
                  <span className="pointer-events-none absolute -bottom-3 h-4 w-4 rotate-45 rounded-[3px] border border-[#FAF6EB] bg-[#174531]" />
                </motion.button>
              </div>

              <div className="mt-9 space-y-2">
                <p dir="rtl" className="font-arabic text-2xl text-[#FAF6EB]">
                  {weddingConfig.verses.bismillahArabic}
                </p>
                <h1 className="font-script text-[48px] sm:text-[52px] leading-[1.24] px-2 text-[#FFFDF8] script-shadow-ivory">
                  {weddingConfig.couple.groomFirstName}{" "}
                  <span className="text-[36px] text-[#D4B679]">&amp;</span>{" "}
                  {weddingConfig.couple.brideFirstName}
                </h1>
                <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#D8E5DD]">
                  Nikah &amp; Dawat-e-Walima · 10 &amp; 11 Jan 2027
                </p>
              </div>

              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="mt-7 inline-flex flex-col items-center gap-0.5 rounded-full border border-[#FAF6EB]/75 bg-[#FFFDF8] px-8 py-3 text-center shadow-[0_12px_30px_rgba(0,0,0,0.45)] hover:bg-[#FAF2DF] transition-colors cursor-pointer"
              >
                <span className="font-script text-[30px] leading-[1.15] text-[#113525]">
                  Tap to Open
                </span>
                <span className="font-sans text-[10px] font-semibold tracking-[0.2em] uppercase text-[#2D5D46]">
                  With Wedding Nasheed
                </span>
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
