import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Calendar,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  MapPin,
  RotateCw,
  Sparkles,
  X,
} from "lucide-react";
import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";
import { downloadIcsFile } from "../utils/calendar";
import {
  BotanicalZariSprig,
  MughalKhatamRosette,
  MughalScallopedArch,
} from "./ornaments/IslamicOrnaments";

interface EventsCarouselModalProps {
  isOpen: boolean;
  initialIndex?: 0 | 1;
  onClose: () => void;
  onOpenLocation: (eventId: "nikah" | "walima") => void;
}

const EVENTS_LIST: WeddingEvent[] = [
  weddingConfig.events.nikah,
  weddingConfig.events.walima,
];

export const EventsCarouselModal: React.FC<EventsCarouselModalProps> = ({
  isOpen,
  initialIndex = 0,
  onClose,
  onOpenLocation,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(initialIndex);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveIndex(initialIndex);
      setFlippedMap({});
    }
  }, [isOpen, initialIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setActiveIndex(1);
      if (e.key === "ArrowLeft") setActiveIndex(0);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const toggleFlip = (eventId: string) => {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setFlippedMap((prev) => ({ ...prev, [eventId]: !prev[eventId] }));
  };

  const activeEvent = EVENTS_LIST[activeIndex];
  const isNikah = activeEvent.id === "nikah";
  const isFlipped = Boolean(flippedMap[activeEvent.id]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="events-carousel-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06080D]/82 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Ceremony Flip Cards"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const deltaX = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (deltaX < -45) setActiveIndex(1);
            if (deltaX > 45) setActiveIndex(0);
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[380px]"
          >
            {/* Top Modal Title + Close */}
            <div className="mb-3 flex items-center justify-between px-1">
              <div>
                <p className="font-engraved text-[10px] tracking-[0.24em] uppercase text-[#E2CCA5]">
                  Ceremony Details
                </p>
                <p className="text-xs text-[#CBD2DC]/85">
                  Tap card to flip · Swipe or use arrows
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close ceremony cards"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#CBD2DC]/25 bg-[#151C2B] text-[#FAF7F4] hover:border-[#E2CCA5] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Carousel Card Frame */}
            <div className="relative flex items-center">
              {/* Prev Ceremony Arrow (Z-elevated cleanly above 3D plane) */}
              <button
                type="button"
                onClick={() => setActiveIndex(0)}
                disabled={activeIndex === 0}
                aria-label="Previous ceremony (The Nikah)"
                style={{ transform: "translateZ(90px)" }}
                className={`absolute -left-4 z-40 flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A87C]/60 bg-[#0F131B]/95 text-[#E2CCA5] shadow-lg transition-all ${
                  activeIndex === 0
                    ? "opacity-25 cursor-not-allowed"
                    : "hover:scale-105 hover:bg-[#1B2436]"
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {/* Next Ceremony Arrow (Z-elevated cleanly above 3D plane) */}
              <button
                type="button"
                onClick={() => setActiveIndex(1)}
                disabled={activeIndex === 1}
                aria-label="Next ceremony (Dawat-e-Walima)"
                style={{ transform: "translateZ(90px)" }}
                className={`absolute -right-4 z-40 flex h-9 w-9 items-center justify-center rounded-full border border-[#C6A87C]/60 bg-[#0F131B]/95 text-[#E2CCA5] shadow-lg transition-all ${
                  activeIndex === 1
                    ? "opacity-25 cursor-not-allowed"
                    : "hover:scale-105 hover:bg-[#1B2436]"
                }`}
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Animated Card Switcher + 3D Flip */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEvent.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: activeIndex === 1 ? 45 : -45 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: activeIndex === 1 ? -45 : 45 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="perspective-1400 w-full"
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.05 }
                        : { type: "spring", stiffness: 170, damping: 21, mass: 0.88 }
                    }
                    className="preserve-3d relative min-h-[430px] w-full"
                  >
                    {/* FRONT FACE (TAP TO REVEAL) */}
                    <div
                      aria-hidden={isFlipped}
                      inert={isFlipped}
                      className={`backface-hidden absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] ${
                        isFlipped ? "pointer-events-none" : "pointer-events-auto"
                      } ${
                        isNikah
                          ? "border-2 border-[#C6A87C]/65 bg-[#F8F1EA] bg-gradient-to-b from-[#FCF9F6] via-[#F6EEE7] to-[#EFE4DC] text-[#1A2130]"
                          : "border-2 border-[#4B74C2]/65 bg-[#0F131B] bg-gradient-to-b from-[#131823] via-[#0F131B] to-[#172033] text-[#FAF7F4]"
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
                        onClick={() => toggleFlip(activeEvent.id)}
                        aria-label={`Reveal ${activeEvent.label} details`}
                        className="absolute inset-0 z-0 cursor-pointer rounded-[28px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E2CCA5]"
                      />

                      {/* Rotating watermark rosette */}
                      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15">
                        <MughalKhatamRosette className="w-56 h-56" tone={isNikah ? "slate" : "silver"} />
                      </div>

                      <div className="pointer-events-none absolute -right-5 -bottom-5 opacity-45">
                        <BotanicalZariSprig
                          className="w-32 h-32"
                          variant={isNikah ? "bride" : "groom"}
                          flip
                        />
                      </div>

                      <div className="pointer-events-none relative z-10 text-center">
                        <div className="mx-auto w-44 -mt-1">
                          <MughalScallopedArch
                            className="w-full h-9"
                            strokeColor={isNikah ? "#B59469" : "#CBD2DC"}
                          />
                        </div>
                      </div>

                      {/* Center Iconic Crest */}
                      <div className="pointer-events-none relative z-10 my-auto flex flex-col items-center text-center">
                        <div
                          className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full border ${
                            isNikah
                              ? "border-[#C6A87C]/60 bg-[#FAF7F4] text-[#8A6D46]"
                              : "border-[#4B74C2]/65 bg-[#1B253B] text-[#E2CCA5]"
                          }`}
                        >
                          {isNikah ? <Sparkles className="w-6 h-6" /> : <Heart className="w-6 h-6" />}
                        </div>

                        <span
                          className={`font-engraved text-[11px] tracking-[0.26em] uppercase ${
                            isNikah ? "text-[#2F518F]" : "text-[#A6B9C8]"
                          }`}
                        >
                          {isNikah ? "Sunday, 10 Jan" : "Monday, 11 Jan"}
                        </span>

                        <h3
                          className={`mt-2 font-display text-5xl font-semibold leading-none ${
                            isNikah ? "text-[#0F131B]" : "zari-shimmer-text"
                          }`}
                        >
                          {activeEvent.label}
                        </h3>

                        <p
                          className={`mt-2 text-xs ${
                            isNikah ? "text-[#5E7080]" : "text-[#CBD2DC]/80"
                          }`}
                        >
                          {activeEvent.subtitle}
                        </p>
                      </div>

                      <div className="pointer-events-none relative z-10 text-center pb-2">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-engraved text-[10px] tracking-[0.24em] uppercase ${
                            isNikah
                              ? "border-[#C6A87C]/50 bg-[#FAF7F4]/90 text-[#8A6D46]"
                              : "border-[#CBD2DC]/30 bg-[#182133]/85 text-[#E2CCA5]"
                          }`}
                        >
                          <RotateCw className="w-3 h-3" />
                          <span>Tap to Reveal</span>
                        </span>
                      </div>
                    </div>

                    {/* BACK FACE (REVEALED DETAILS) */}
                    <div
                      aria-hidden={!isFlipped}
                      inert={!isFlipped}
                      className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] p-6 shadow-[0_24px_60px_rgba(0,0,0,0.5)] ${
                        isFlipped ? "pointer-events-auto" : "pointer-events-none"
                      } ${
                        isNikah
                          ? "border-2 border-[#7E94A6]/65 bg-[#151B27] text-[#FAF7F4]"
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
                        onClick={() => toggleFlip(activeEvent.id)}
                        aria-label={`Flip ${activeEvent.label} back`}
                        className="absolute inset-0 z-0 cursor-pointer rounded-[28px] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E2CCA5]"
                      />

                      <div className="pointer-events-none relative z-10 text-center">
                        <h4
                          className={`font-display text-3xl italic font-semibold ${
                            isNikah ? "text-[#E2CCA5]" : "text-[#0F131B]"
                          }`}
                        >
                          {activeEvent.label}
                        </h4>
                      </div>

                      <div className="pointer-events-none relative z-10 my-auto space-y-3.5 text-left px-1">
                        <div className="flex items-start gap-3">
                          <Clock
                            className={`w-4 h-4 mt-1 shrink-0 ${
                              isNikah ? "text-[#E2CCA5]" : "text-[#2F518F]"
                            }`}
                          />
                          <div>
                            <p className="font-engraved text-[9px] tracking-[0.2em] uppercase opacity-70">
                              Time
                            </p>
                            <p className="text-sm font-semibold">{activeEvent.timeDisplay}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <Calendar
                            className={`w-4 h-4 mt-1 shrink-0 ${
                              isNikah ? "text-[#E2CCA5]" : "text-[#2F518F]"
                            }`}
                          />
                          <div>
                            <p className="font-engraved text-[9px] tracking-[0.2em] uppercase opacity-70">
                              Date
                            </p>
                            <p className="text-sm font-semibold">{activeEvent.dateDisplay}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <MapPin
                            className={`w-4 h-4 mt-1 shrink-0 ${
                              isNikah ? "text-[#E2CCA5]" : "text-[#2F518F]"
                            }`}
                          />
                          <div>
                            <p className="font-engraved text-[9px] tracking-[0.2em] uppercase opacity-70">
                              Venue
                            </p>
                            <p className="text-sm font-semibold">{activeEvent.venueName}</p>
                            <p className="text-xs opacity-75">{activeEvent.venueShortLocation}</p>
                          </div>
                        </div>

                        <div
                          className={`rounded-xl border px-3 py-2 text-xs italic ${
                            isNikah
                              ? "border-[#C6A87C]/30 bg-[#C6A87C]/10 text-[#E2CCA5]"
                              : "border-[#2F518F]/20 bg-[#2F518F]/5 text-[#2F518F]"
                          }`}
                        >
                          {activeEvent.etiquetteNote}
                        </div>
                      </div>

                      <div className="relative z-20 space-y-2.5">
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            tabIndex={isFlipped ? 0 : -1}
                            onClick={() => {
                              onClose();
                              onOpenLocation(activeEvent.id);
                            }}
                            className={`${
                              isFlipped ? "pointer-events-auto" : "pointer-events-none"
                            } inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors ${
                              isNikah
                                ? "bg-[#E2CCA5] text-[#0F131B] hover:bg-[#FAF7F4]"
                                : "bg-[#0F131B] text-[#FAF7F4] hover:bg-[#2F518F]"
                            }`}
                          >
                            <MapPin className="w-3.5 h-3.5" />
                            <span>Find Way</span>
                          </button>

                          <button
                            type="button"
                            tabIndex={isFlipped ? 0 : -1}
                            onClick={() => downloadIcsFile(activeEvent)}
                            className={`${
                              isFlipped ? "pointer-events-auto" : "pointer-events-none"
                            } inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                              isNikah
                                ? "border-[#CBD2DC]/35 text-[#FAF7F4] hover:bg-[#CBD2DC]/10"
                                : "border-[#C6A87C]/60 text-[#1A2130] hover:bg-[#C6A87C]/15"
                            }`}
                          >
                            <CalendarPlus className="w-3.5 h-3.5" />
                            <span>Add Cal</span>
                          </button>
                        </div>

                        <p className="pointer-events-none flex items-center justify-center gap-1.5 font-engraved text-[10px] tracking-[0.22em] uppercase opacity-75">
                          <RotateCw className="w-3 h-3" />
                          <span>Tap to Flip Back</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Carousel Dots & Event Switcher Pills */}
            <div className="mt-4 flex items-center justify-center gap-3">
              {EVENTS_LIST.map((ev, idx) => {
                const active = activeIndex === idx;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-[11px] font-medium transition-all ${
                      active
                        ? "bg-[#E2CCA5] text-[#0F131B] font-semibold shadow-sm"
                        : "border border-[#CBD2DC]/25 bg-[#151C2B]/80 text-[#CBD2DC] hover:border-[#E2CCA5]/50"
                    }`}
                  >
                    {ev.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
