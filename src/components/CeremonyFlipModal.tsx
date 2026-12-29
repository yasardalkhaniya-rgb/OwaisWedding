import React, { useEffect, useRef, useState } from "react";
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
  const openedAtRef = useRef(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (isOpen) {
      openedAtRef.current = Date.now();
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

  const handleBackdropClick = () => {
    if (Date.now() - openedAtRef.current < 280) return;
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="ceremony-popup-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleBackdropClick}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071A11]/86 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeEvent.label} 3D Flip Card`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[360px]"
          >
            {/* Modal Header + Ceremony Switcher */}
            <div className="mb-3 flex items-center justify-between">
              <div className="inline-flex rounded-full border border-[#D4B679]/40 bg-[#113525] p-1 gap-1">
                {(["nikah", "walima"] as const).map((id) => {
                  const selected = activeId === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveId(id)}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#FAF6EB] text-[#113525] font-semibold"
                          : "text-[#D8E5DD] hover:text-[#FFFDF8]"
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF6EB]/35 bg-[#113525] text-[#FAF6EB] hover:border-[#FAF6EB] transition-colors cursor-pointer"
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
                {/* FRONT FACE */}
                <div
                  aria-hidden={isFlipped}
                  inert={isFlipped}
                  className={`backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] ${
                    isFlipped ? "pointer-events-none" : "pointer-events-auto"
                  } ${
                    isNikah
                      ? "border-2 border-[#B8924A]/70 bg-[#FAF6EB] bg-gradient-to-b from-[#FFFDF8] via-[#FAF6EB] to-[#EFE6D1] text-[#102F21]"
                      : "border-2 border-[#D4B679]/65 bg-[#113525] bg-gradient-to-b from-[#174631] via-[#113525] to-[#092016] text-[#FAF6EB]"
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute inset-0 ${
                      isNikah ? "organza-grain" : "silk-grain"
                    }`}
                  />
                  <div
                    className={`pointer-events-none absolute inset-2.5 rounded-[20px] border ${
                      isNikah ? "border-[#1A4A34]/25" : "border-[#FAF6EB]/25"
                    }`}
                  />

                  <button
                    type="button"
                    tabIndex={isFlipped ? -1 : 0}
                    onClick={handleFlip}
                    aria-label={`Flip ${activeEvent.label} card to see full address and etiquette`}
                    className="absolute inset-0 z-0 cursor-pointer rounded-[28px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4B679]"
                  />

                  <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-12">
                    <MughalKhatamRosette className="w-56 h-56" tone={isNikah ? "forest" : "silver"} />
                  </div>

                  <div className="pointer-events-none absolute -right-5 -bottom-5 opacity-45">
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
                        strokeColor={isNikah ? "#1A4A34" : "#D4B679"}
                      />
                    </div>
                  </div>

                  {/* Bespoke Nikah / Walima Artwork Framed Inside Card */}
                  <div className="pointer-events-none relative z-10 my-1 overflow-hidden rounded-[18px] border border-[#B8924A]/65 shadow-md">
                    <img
                      src={isNikah ? nikahSigningImg : walimaCoupleImg}
                      alt={
                        isNikah
                          ? "Nikah Nama signing for Owais Petiwala and Fatima Ghadai on 10th January 2027"
                          : "Faceless illustration of Owais and Fatima in Walima attire with golden halo"
                      }
                      className="aspect-video w-full object-cover object-center"
                    />
                  </div>

                  <div className="pointer-events-none relative z-10 my-auto flex flex-col items-center text-center pt-1">
                    <span
                      className={`font-engraved text-[10px] tracking-[0.22em] uppercase ${
                        isNikah ? "text-[#1A4A34]" : "text-[#D4B679]"
                      }`}
                    >
                      {activeEvent.dateDisplay}
                    </span>

                    <h3
                      className={`mt-1 font-display text-3xl sm:text-4xl font-semibold leading-none ${
                        isNikah ? "text-[#113525]" : "zari-shimmer-text"
                      }`}
                    >
                      {activeEvent.label}
                    </h3>

                    <p
                      className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium ${
                        isNikah ? "text-[#225C42]" : "text-[#FAF6EB]"
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>{activeEvent.timeDisplay}</span>
                    </p>

                    <p
                      className={`mt-1 text-xs font-semibold ${
                        isNikah ? "text-[#102F21]" : "text-[#FFFDF8]"
                      }`}
                    >
                      {activeEvent.venueName}
                    </p>
                  </div>

                  <div className="pointer-events-none relative z-10 text-center pb-0.5 pt-1">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-engraved text-[10px] tracking-[0.22em] uppercase ${
                        isNikah
                          ? "border-[#1A4A34]/40 bg-[#FFFDF8]/90 text-[#113525]"
                          : "border-[#FAF6EB]/35 bg-[#0E2B1E]/85 text-[#FAF6EB]"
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
                      ? "border-2 border-[#D4B679]/65 bg-[#113525] text-[#FAF6EB]"
                      : "border-2 border-[#B8924A]/70 bg-[#FAF6EB] text-[#102F21]"
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute inset-2.5 rounded-[20px] border ${
                      isNikah ? "border-[#FAF6EB]/20" : "border-[#1A4A34]/25"
                    }`}
                  />

                  <button
                    type="button"
                    tabIndex={isFlipped ? 0 : -1}
                    onClick={handleFlip}
                    aria-label={`Flip ${activeEvent.label} card back`}
                    className="absolute inset-0 z-0 cursor-pointer rounded-[28px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4B679]"
                  />

                  <div className="pointer-events-none relative z-10 text-center">
                    <span
                      className={`font-engraved text-[9.5px] tracking-[0.22em] uppercase ${
                        isNikah ? "text-[#D4B679]" : "text-[#1A4A34]"
                      }`}
                    >
                      {activeEvent.subtitle}
                    </span>
                    <h4
                      className={`mt-1 font-display text-3xl italic font-semibold ${
                        isNikah ? "text-[#FAF6EB]" : "text-[#113525]"
                      }`}
                    >
                      {activeEvent.label}
                    </h4>
                  </div>

                  <div className="pointer-events-none relative z-10 my-auto space-y-3 text-left">
                    <div
                      className={`rounded-2xl border p-3.5 text-xs leading-relaxed ${
                        isNikah
                          ? "border-[#FAF6EB]/20 bg-[#0B2217]/85 text-[#FAF6EB]"
                          : "border-[#1A4A34]/25 bg-[#EFE6D1]/85 text-[#113525]"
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
                          ? "border-[#D4B679]/35 bg-[#1B4D38]/55 text-[#FAF6EB]"
                          : "border-[#1A4A34]/25 bg-[#113525]/10 text-[#113525]"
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
                      } flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                        isNikah
                          ? "bg-[#FAF6EB] text-[#113525] hover:bg-[#FFFDF8]"
                          : "bg-[#113525] text-[#FAF6EB] hover:bg-[#1B4D38]"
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
