import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, RotateCw, Sparkles } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { BotanicalZariSprig } from "./ornaments/IslamicOrnaments";
import nikahSigningImg from "../assets/nikah-signing.jpg";
import mughalCourtyardImg from "../assets/mughal-courtyard.jpg";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const GALLERY_SLIDES = [
  {
    src: nikahSigningImg,
    alt: "Nikah Nama signing moment with groom in obsidian-sapphire bandhgala sleeve and bride with henna hands",
    caption: "The Sacred Nikah Bond",
  },
  {
    src: mughalCourtyardImg,
    alt: "Illuminated Mughal masjid courtyard arches under crescent twilight sky",
    caption: "Two Families United in Faith & Barakah",
  },
];

interface CalendarGallerySectionProps {
  onOpenCeremonyPopup: (eventId: "nikah" | "walima") => void;
}

export const CalendarGallerySection: React.FC<CalendarGallerySectionProps> = ({
  onOpenCeremonyPopup,
}) => {
  const [selectedEventId, setSelectedEventId] = useState<"nikah" | "walima">("nikah");
  const [slideIdx, setSlideIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % GALLERY_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const { leadingBlanks, daysInMonth } = useMemo(() => {
    const firstDayIndex = new Date(2027, 0, 1).getDay(); // 5 (Friday)
    const totalDays = new Date(2027, 1, 0).getDate(); // 31
    return {
      leadingBlanks: Array.from({ length: firstDayIndex }),
      daysInMonth: Array.from({ length: totalDays }, (_, i) => i + 1),
    };
  }, []);

  const currentSlide = GALLERY_SLIDES[slideIdx];

  return (
    <section
      aria-label="Save the Date Calendar, The Nikah & Dawat-e-Walima Tabs, and Nikah Moments"
      className="relative min-h-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#0A1323] via-[#0F1E37] to-[#0C182D] silk-grain pl-6 pr-11 sm:pl-8 sm:pr-12 pt-12 pb-20 text-center text-[#FAF7F4]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 84% 18%, rgba(47, 81, 143, 0.28) 0%, transparent 52%), radial-gradient(circle at 16% 82%, rgba(217, 188, 180, 0.14) 0%, transparent 50%)",
        }}
      />
      <div className="pointer-events-none absolute inset-3 rounded-[26px] border border-[#E2CCA5]/28" />

      <div className="pointer-events-none absolute -right-8 -top-6 opacity-35">
        <BotanicalZariSprig className="w-28 h-28" variant="groom" flip />
      </div>

      {/* Header */}
      <div className="relative z-10">
        <span className="font-engraved text-[9px] tracking-[0.26em] uppercase text-[#E2CCA5]">
          Inshallah · Save The Dates
        </span>
        <h2 className="mt-0.5 font-display text-[26px] sm:text-3xl font-semibold text-[#FAF7F4] leading-none">
          January <span className="italic text-[#E2CCA5]">2027</span>
        </h2>
      </div>

      {/* Interactive January 2027 Calendar */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto w-full max-w-[306px] rounded-[20px] border border-[#E2CCA5]/32 bg-[#0D182C]/90 px-3 py-2.5 shadow-[0_14px_36px_rgba(0,0,0,0.45)] backdrop-blur-sm"
      >
        <div className="grid grid-cols-7 gap-1 pb-1 border-b border-[#CBD2DC]/15 text-center">
          {WEEKDAYS.map((day) => (
            <span
              key={day}
              className="font-engraved text-[8.5px] tracking-[0.12em] uppercase text-[#9AA8B8]"
            >
              {day}
            </span>
          ))}
        </div>

        <div className="mt-1 grid grid-cols-7 gap-1 text-center">
          {leadingBlanks.map((_, idx) => (
            <div key={`blank-${idx}`} className="h-6" aria-hidden="true" />
          ))}

          {daysInMonth.map((day) => {
            const isNikah = day === weddingConfig.events.nikah.calendarDay;
            const isWalima = day === weddingConfig.events.walima.calendarDay;
            const isSelected =
              (isNikah && selectedEventId === "nikah") ||
              (isWalima && selectedEventId === "walima");

            if (isNikah || isWalima) {
              return (
                <motion.button
                  key={day}
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  onClick={() => {
                    const id = isNikah ? "nikah" : "walima";
                    setSelectedEventId(id);
                    onOpenCeremonyPopup(id);
                  }}
                  aria-pressed={isSelected}
                  aria-label={
                    isNikah
                      ? "January 10, 2027 — Open The Nikah 3D card"
                      : "January 11, 2027 — Open Dawat-e-Walima 3D card"
                  }
                  className={`relative flex h-6 flex-col items-center justify-center rounded-md text-[10.5px] font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2CCA5] ${
                    isNikah
                      ? isSelected
                        ? "bg-gradient-to-br from-[#D9BCB4] via-[#E2CCA5] to-[#C6A87C] text-[#0F131B] shadow-[0_0_12px_rgba(226,204,165,0.5)] scale-105"
                        : "border border-[#D9BCB4]/70 bg-[#D9BCB4]/20 text-[#FAF7F4]"
                      : isSelected
                        ? "bg-gradient-to-br from-[#3B63B0] via-[#2F518F] to-[#1D3566] text-[#FAF7F4] ring-1 ring-[#CBD2DC]/80 shadow-[0_0_14px_rgba(75,116,194,0.6)] scale-105"
                        : "border border-[#4B74C2]/70 bg-[#2F518F]/25 text-[#CBD2DC]"
                  }`}
                >
                  <span className="leading-none">{day}</span>
                  <span
                    className={`text-[5px] uppercase tracking-wider leading-none mt-0.5 ${
                      isNikah && isSelected ? "text-[#0F131B]/85" : "text-[#E2CCA5]"
                    }`}
                  >
                    {isNikah ? "Nikah" : "Walima"}
                  </span>
                </motion.button>
              );
            }

            return (
              <div
                key={day}
                className="flex h-6 items-center justify-center rounded-md text-[10px] text-[#CBD2DC]/75"
              >
                {day}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* The Nikah & Dawat-e-Walima Tabs Below Calendar -> Opens 3D Flip Card PopUp */}
      <div className="relative z-10 mx-auto w-full max-w-[306px]">
        <div className="grid grid-cols-2 gap-2">
          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setSelectedEventId("nikah");
              onOpenCeremonyPopup("nikah");
            }}
            className="group relative flex flex-col items-center justify-center rounded-2xl border border-[#E2CCA5]/60 bg-gradient-to-b from-[#FCF9F6] to-[#EFE4DC] px-2.5 py-2.5 text-[#0F131B] shadow-[0_10px_24px_rgba(0,0,0,0.35)] hover:brightness-105 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-1 font-engraved text-[8.5px] tracking-[0.16em] uppercase text-[#8A6D46]">
              <Sparkles className="w-2.5 h-2.5" />
              <span>Sun · 10 Jan</span>
            </div>
            <span className="mt-0.5 font-display text-lg font-bold leading-tight text-[#0F131B]">
              {weddingConfig.events.nikah.label}
            </span>
            <span className="mt-0.5 inline-flex items-center gap-1 text-[9.5px] font-medium text-[#2F518F]">
              <RotateCw className="w-2.5 h-2.5" />
              <span>Tap for 3D Card</span>
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setSelectedEventId("walima");
              onOpenCeremonyPopup("walima");
            }}
            className="group relative flex flex-col items-center justify-center rounded-2xl border border-[#4B74C2]/65 bg-gradient-to-b from-[#172B4D] to-[#0B1528] px-2.5 py-2.5 text-[#FAF7F4] shadow-[0_10px_24px_rgba(0,0,0,0.4)] hover:border-[#E2CCA5]/70 transition-all cursor-pointer"
          >
            <div className="flex items-center gap-1 font-engraved text-[8.5px] tracking-[0.16em] uppercase text-[#E2CCA5]">
              <Heart className="w-2.5 h-2.5" />
              <span>Mon · 11 Jan</span>
            </div>
            <span className="mt-0.5 font-display text-lg font-bold leading-tight zari-shimmer-text">
              {weddingConfig.events.walima.label}
            </span>
            <span className="mt-0.5 inline-flex items-center gap-1 text-[9.5px] font-medium text-[#CBD2DC]/90">
              <RotateCw className="w-2.5 h-2.5" />
              <span>Tap for 3D Card</span>
            </span>
          </motion.button>
        </div>
      </div>

      {/* Compact Bespoke Nikah Artwork Frame */}
      <div className="relative z-10 mx-auto w-full max-w-[306px]">
        <div className="overflow-hidden rounded-[18px] border border-[#E2CCA5]/45 bg-[#08101E] p-1 shadow-[0_12px_30px_rgba(0,0,0,0.4)]">
          <div className="relative h-[108px] w-full overflow-hidden rounded-[13px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide.src}
                src={currentSlide.src}
                alt={currentSlide.alt}
                initial={shouldReduceMotion ? false : { opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0.25 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08101E]/90 via-[#08101E]/40 to-transparent px-3 py-1">
              <p className="font-display italic text-[11.5px] text-[#FAF7F4]">
                {currentSlide.caption}
              </p>
            </div>
          </div>

          <div className="mt-1 mb-0.5 flex items-center justify-center gap-2">
            {GALLERY_SLIDES.map((s, idx) => (
              <button
                key={s.caption}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`View Nikah image ${idx + 1}: ${s.caption}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  slideIdx === idx
                    ? "w-5 bg-[#E2CCA5]"
                    : "w-1.5 bg-[#CBD2DC]/40 hover:bg-[#CBD2DC]/75"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Islamic Ayah Quote */}
      <div className="relative z-10">
        <p dir="rtl" className="font-arabic text-base text-[#E2CCA5] leading-tight">
          {weddingConfig.verses.openingAyahArabic}
        </p>
        <p className="font-display italic text-[12.5px] text-[#FAF7F4]/90">
          &ldquo;{weddingConfig.verses.openingAyah}&rdquo;{" "}
          <span className="text-[10px] not-italic text-[#A6B9C8]">
            — {weddingConfig.verses.openingAyahRef}
          </span>
        </p>
      </div>
    </section>
  );
};
