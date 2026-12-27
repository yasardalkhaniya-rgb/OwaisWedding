import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Clock, MapPin, RotateCw, X } from "lucide-react";
import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";
import {
  BotanicalZariSprig,
  MughalKhatamRosette,
  MughalScallopedArch,
} from "./ornaments/IslamicOrnaments";
import nikahSigningImg from "../assets/nikah-signing.jpg";
import walimaCoupleImg from "../assets/walima-couple.jpg";

interface CeremonyFlipModalProps {
  isOpen: boolean;
  initialEventId: "nikah" | "walima";
  onClose: () => void;
  onOpenLocation: (eventId: "nikah" | "walima") => void;
}

export const CeremonyFlipModal: React.FC<CeremonyFlipModalProps> = ({
  isOpen,
  initialEventId,
  onClose,
  onOpenLocation,
}) => {
  const [activeId, setActiveId] = useState<"nikah" | "walima">(initialEventId);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isOpen) {
      setActiveId(initialEventId);
      setFlippedMap({});
    }
  }, [isOpen, initialEventId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const activeEvent: WeddingEvent =
    activeId === "nikah" ? weddingConfig.events.nikah : weddingConfig.events.walima;
  const isNikah = activeId === "nikah";
  const isFlipped = Boolean(flippedMap[activeId]);

  const handleFlip = () => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setFlippedMap((prev) => ({ ...prev, [activeId]: !prev[activeId] }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="ceremony-popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060B14]/82 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeEvent.label} 3D Flip Card`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[360px]"
          >
            {/* Modal Header + Ceremony Switcher */}
            <div className="mb-3 flex items-center justify-between">
              <div className="inline-flex rounded-full border border-[#CBD2DC]/25 bg-[#0C182D] p-1 gap-1">
                {(["nikah", "walima"] as const).map((id) => {
                  const selected = activeId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveId(id)}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                        selected
                          ? "bg-[#E2CCA5] text-[#0F131B] font-semibold"
                          : "text-[#CBD2DC]/85 hover:text-[#FAF7F4]"
                      }`}
                    >
                      {id === "nikah" ? "The Nikah" : "Dawat-e-Walima"}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close ceremony card popup"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CBD2DC]/25 bg-[#12203A] text-[#FAF7F4] hover:border-[#E2CCA5] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 3D Flip Card Stage */}
            <div className="perspective-1400 w-full">
              <motion.div
                key={activeId}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.05 }
                    : { type: "spring", stiffness: 170, damping: 21, mass: 0.88 }
                }
                className="preserve-3d relative min-h-[435px] w-full"
              >
                {/* FRONT FACE (With Bespoke Nikah / Mughal Courtyard Artwork!) */}
                <div
                  aria-hidden={isFlipped}
                  inert={isFlipped}
                  className={`backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] ${
                    isFlipped ? "pointer-events-none" : "pointer-events-auto"
                  } ${
                    isNikah
                      ? "border-2 border-[#E2CCA5]/65 bg-[#F8F1EA] bg-gradient-to-b from-[#FCF9F6] via-[#F6EEE7] to-[#EFE4DC] text-[#1A2130]"
                      : "border-2 border-[#4B74C2]/65 bg-[#0B1324] bg-gradient-to-b from-[#13223E] via-[#0D172B] to-[#08101E] text-[#FAF7F4]"
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute inset-0 ${
                      isNikah ? "organza-grain" : "silk-grain"
                    }`}
                  />
                  <div
                    className={`pointer-events-none absolute inset-2.5 rounded-[20px] border ${
                      isNikah ? "border-[#C6A87C]/35" : "border-[#CBD2DC]/20"
                    }`}
                  />

                  <button
                    type="button"
                    tabIndex={isFlipped ? -1 : 0}
                    onClick={handleFlip}
                    aria-label={`Flip ${activeEvent.label} card to see full address and etiquette`}
                    className="absolute inset-0 z-0 cursor-pointer rounded-[28px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E2CCA5]"
                  />

                  <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-12">
                    <MughalKhatamRosette className="w-56 h-56" tone={isNikah ? "slate" : "silver"} />
                  </div>

                  <div className="pointer-events-none absolute -right-5 -bottom-5 opacity-40">
                    <BotanicalZariSprig
                      className="w-28 h-28"
                      variant={isNikah ? "bride" : "groom"}
                      flip
                    />
                  </div>

                  <div className="pointer-events-none relative z-10 text-center">
                    <div className="mx-auto w-40 -mt-1">
                      <MughalScallopedArch
                        className="w-full h-7"
                        strokeColor={isNikah ? "#B59469" : "#CBD2DC"}
                      />
                    </div>
                  </div>

                  {/* Bespoke Nikah / Walima Couple Artwork Framed Inside Card */}
                  <div className="pointer-events-none relative z-10 my-1 overflow-hidden rounded-[18px] border border-[#C6A87C]/50 shadow-md">
                    <img
                      src={isNikah ? nikahSigningImg : walimaCoupleImg}
                      alt={
                        isNikah
                          ? "Sacred Nikah Nama signing hands in Owais and Fatima attire"
                          : "Faceless illustration of Owais and Fatima in Walima attire with golden halo"
                      }
                      className={`w-full object-cover ${
                        isNikah ? "h-36 object-center" : "aspect-video object-center"
                      }`}
                    />
                  </div>

                  <div className="pointer-events-none relative z-10 my-auto flex flex-col items-center text-center pt-1">
                    <span
                      className={`font-engraved text-[10px] tracking-[0.22em] uppercase ${
                        isNikah ? "text-[#2F518F]" : "text-[#A6B9C8]"
                      }`}
                    >
                      {activeEvent.dateDisplay}
                    </span>

                    <h3
                      className={`mt-1 font-display text-3xl sm:text-4xl font-semibold leading-none ${
                        isNikah ? "text-[#0F131B]" : "zari-shimmer-text"
                      }`}
                    >
                      {activeEvent.label}
                    </h3>

                    <p
                      className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium ${
                        isNikah ? "text-[#5E7080]" : "text-[#CBD2DC]"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>{activeEvent.timeDisplay}</span>
                    </p>

                    <p
                      className={`mt-1 text-xs font-semibold ${
                        isNikah ? "text-[#1A2130]" : "text-[#FAF7F4]"
                      }`}
                    >
                      {activeEvent.venueName}
                    </p>
                  </div>

                  <div className="pointer-events-none relative z-10 text-center pb-0.5 pt-1">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-engraved text-[10px] tracking-[0.22em] uppercase ${
                        isNikah
                          ? "border-[#C6A87C]/50 bg-[#FAF7F4]/90 text-[#8A6D46]"
                          : "border-[#CBD2DC]/30 bg-[#182133]/85 text-[#E2CCA5]"
                      }`}
                    >
                      <RotateCw className="w-3 h-3" />
                      <span>Tap Card to Flip</span>
                    </span>
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  aria-hidden={!isFlipped}
                  inert={!isFlipped}
                  className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.55)] ${
                    isFlipped ? "pointer-events-auto" : "pointer-events-none"
                  } ${
                    isNikah
                      ? "border-2 border-[#7E94A6]/65 bg-[#14223B] text-[#FAF7F4]"
                      : "border-2 border-[#C6A87C]/65 bg-[#FCF9F6] text-[#1A2130]"
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute inset-2.5 rounded-[20px] border ${
                      isNikah ? "border-[#CBD2DC]/15" : "border-[#C6A87C]/30"
                    }`}
                  />

                  <button
                    type="button"
                    tabIndex={isFlipped ? 0 : -1}
                    onClick={handleFlip}
                    aria-label={`Flip ${activeEvent.label} card back`}
                    className="absolute inset-0 z-0 cursor-pointer rounded-[28px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E2CCA5]"
                  />

                  <div className="pointer-events-none relative z-10 text-center">
                    <span
                      className={`font-engraved text-[9.5px] tracking-[0.22em] uppercase ${
                        isNikah ? "text-[#A6B9C8]" : "text-[#2F518F]"
                      }`}
                    >
                      {activeEvent.subtitle}
                    </span>
                    <h4
                      className={`mt-1 font-display text-3xl italic font-semibold ${
                        isNikah ? "text-[#E2CCA5]" : "text-[#0F131B]"
                      }`}
                    >
                      {activeEvent.label}
                    </h4>
                  </div>

                  <div className="pointer-events-none relative z-10 my-auto space-y-3 text-left">
                    <div
                      className={`rounded-2xl border p-3.5 text-xs leading-relaxed ${
                        isNikah
                          ? "border-[#CBD2DC]/20 bg-[#0D182C]/80 text-[#E5EBF2]"
                          : "border-[#C6A87C]/35 bg-[#F4ECE4]/85 text-[#343C4A]"
                      }`}
                    >
                      <p className="font-engraved text-[9px] tracking-[0.18em] uppercase opacity-75 mb-1">
                        Full Venue Address
                      </p>
                      <p>{activeEvent.venueFullAddress}</p>
                    </div>

                    <div
                      className={`rounded-2xl border p-3.5 text-xs leading-relaxed ${
                        isNikah
                          ? "border-[#C6A87C]/35 bg-[#C6A87C]/10 text-[#E2CCA5]"
                          : "border-[#2F518F]/25 bg-[#2F518F]/8 text-[#223458]"
                      }`}
                    >
                      <p className="font-engraved text-[9px] tracking-[0.18em] uppercase opacity-80 mb-1">
                        Guest Etiquette
                      </p>
                      <p className="font-display italic text-[15px]">{activeEvent.etiquetteNote}</p>
                    </div>
                  </div>

                  <div className="relative z-20 space-y-2.5">
                    <button
                      type="button"
                      tabIndex={isFlipped ? 0 : -1}
                      onClick={() => {
                        onClose();
                        onOpenLocation(activeId);
                      }}
                      className={`${
                        isFlipped ? "pointer-events-auto" : "pointer-events-none"
                      } flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${
                        isNikah
                          ? "bg-[#E2CCA5] text-[#0F131B] hover:bg-[#FAF7F4]"
                          : "bg-[#0F131B] text-[#FAF7F4] hover:bg-[#2F518F]"
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Open Venue &amp; Map</span>
                    </button>

                    <p className="pointer-events-none flex items-center justify-center gap-1.5 font-engraved text-[9.5px] tracking-[0.22em] uppercase opacity-75">
                      <RotateCw className="w-3 h-3" />
                      <span>Tap Card to Flip Back</span>
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
