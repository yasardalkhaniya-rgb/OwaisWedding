import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import {
  BandhgalaClaspSeal,
  BotanicalZariSprig,
  MughalKhatamRosette,
  MughalScallopedArch,
} from "./ornaments/IslamicOrnaments";
import { AmbientParticles } from "./ornaments/AmbientParticles";

interface InvitationGateProps {
  isOpen: boolean;
  onEnter: (withAudio: boolean) => void;
}

export const InvitationGate: React.FC<InvitationGateProps> = ({ isOpen, onEnter }) => {
  const [isOpening, setIsOpening] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) {
      setIsOpening(false);
    }
  }, [isOpen]);

  const handleOpen = (withAudio: boolean) => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onEnter(withAudio);
    }, shouldReduceMotion ? 100 : 980);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="invitation-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0B0E14]"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Cover"
        >
          <AmbientParticles variant="dark" />

          {/* Left & Right Obsidian-Silk Parting Doors */}
          <motion.div
            animate={isOpening ? { x: "-104%" } : { x: "0%" }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#0F131B] silk-grain border-r border-[#C6A87C]/30 shadow-[12px_0_40px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            <div className="absolute -left-16 -top-10 opacity-40 pointer-events-none">
              <BotanicalZariSprig className="w-56 h-56" variant="groom" />
            </div>
            <div className="absolute -left-12 -bottom-10 opacity-35 pointer-events-none rotate-180">
              <BotanicalZariSprig className="w-52 h-52" variant="groom" flip />
            </div>
          </motion.div>

          <motion.div
            animate={isOpening ? { x: "104%" } : { x: "0%" }}
            transition={{ duration: shouldReduceMotion ? 0.1 : 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#0F131B] silk-grain border-l border-[#C6A87C]/30 shadow-[-12px_0_40px_rgba(0,0,0,0.65)] overflow-hidden"
          >
            <div className="absolute -right-16 -top-10 opacity-40 pointer-events-none">
              <BotanicalZariSprig className="w-56 h-56" variant="groom" flip />
            </div>
            <div className="absolute -right-12 -bottom-10 opacity-35 pointer-events-none rotate-180">
              <BotanicalZariSprig className="w-52 h-52" variant="bride" />
            </div>
          </motion.div>

          {/* Portal Light Bloom when doors un-clasp */}
          <motion.div
            animate={
              isOpening
                ? { opacity: [0.4, 0.95, 0], scale: [1, 1.8, 2.3] }
                : { opacity: 0.55, scale: 1 }
            }
            transition={{ duration: 0.95, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 45%, rgba(75, 116, 194, 0.32) 0%, rgba(226, 204, 165, 0.16) 28%, rgba(11, 14, 20, 0) 64%)",
            }}
          />

          {/* Center Medallion Gate Content */}
          <motion.div
            animate={
              isOpening
                ? { opacity: 0, scale: 1.06, y: -10 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[400px] mx-4 px-6 py-8 rounded-[28px] border border-[#C6A87C]/35 bg-[#121722]/92 backdrop-blur-md shadow-[0_30px_80px_rgba(0,0,0,0.75)] text-center"
          >
            <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#CBD2DC]/15" />

            {/* Rotating Khatam Rosette Backdrop */}
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-22"
            >
              <MughalKhatamRosette className="w-72 h-72" tone="silver" />
            </motion.div>

            {/* Scalloped Mughal Arch Header */}
            <div className="relative mx-auto w-52 -mt-2 mb-2.5">
              <MughalScallopedArch className="w-full h-10" strokeColor="#C6A87C" />
            </div>

            <p
              dir="rtl"
              className="relative font-arabic text-2xl sm:text-[26px] text-[#E2CCA5] tracking-wide leading-relaxed"
            >
              {weddingConfig.verses.bismillahArabic}
            </p>
            <p className="relative mt-1 text-[10px] uppercase tracking-[0.24em] text-[#A6B9C8]">
              Nikah &amp; Dawat-e-Walima
            </p>

            {/* Monogram Crest */}
            <div className="relative my-5 flex flex-col items-center">
              <span className="font-engraved text-[11px] tracking-[0.3em] text-[#CBD2DC]/85 uppercase">
                Mushtaq &amp; Nazma Petiwala Family
              </span>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold tracking-wide zari-shimmer-text">
                {weddingConfig.couple.groomFirstName}{" "}
                <span className="font-normal italic text-[#D9BCB4]">&amp;</span>{" "}
                {weddingConfig.couple.brideFirstName}
              </h1>
              <p className="mt-2 font-engraved text-[11px] tracking-[0.24em] text-[#CBD2DC]/80 uppercase">
                10 &amp; 11 January 2027 · Mumbai
              </p>
            </div>

            {/* Interactive Silver Bandhgala Clasp Trigger */}
            <div className="relative mt-5 flex flex-col items-center gap-3">
              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => handleOpen(true)}
                className="group relative inline-flex items-center gap-3 rounded-full border border-[#CBD2DC]/55 bg-gradient-to-r from-[#1D283E] via-[#2F518F] to-[#1D283E] px-6 py-3.5 text-sm font-medium text-[#FAF7F4] shadow-[0_10px_30px_rgba(47,81,143,0.48)] transition-all hover:border-[#E2CCA5]/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2CCA5]"
              >
                <motion.span
                  animate={isOpening ? { rotate: 180, scale: 1.15 } : { rotate: 0, scale: 1 }}
                  transition={{ duration: 0.45 }}
                  className="inline-flex"
                >
                  <BandhgalaClaspSeal className="w-8 h-8 transition-transform duration-500 group-hover:rotate-45" />
                </motion.span>
                <span className="tracking-wide">Unclasp &amp; Open Invitation</span>
                <Volume2 className="w-4 h-4 text-[#E2CCA5]" />
              </motion.button>

              <button
                type="button"
                onClick={() => handleOpen(false)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#A6B9C8] hover:text-[#FAF7F4] transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-[#CBD2DC]/60 rounded-full"
              >
                <VolumeX className="w-3.5 h-3.5" />
                <span>Enter quietly without audio</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
