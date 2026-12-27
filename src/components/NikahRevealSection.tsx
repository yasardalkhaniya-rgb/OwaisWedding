import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import { ScratchToReveal } from "./ScratchToReveal";
import { JaaliDivider } from "./ornaments/IslamicOrnaments";
import nikahSigningImg from "../assets/nikah-signing.jpg";
import mughalCourtyardImg from "../assets/mughal-courtyard.jpg";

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

export const NikahRevealSection: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % GALLERY_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = GALLERY_SLIDES[slideIdx];

  return (
    <section
      aria-label="Scratch to Reveal and Nikah Gallery"
      className="relative min-h-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#0A1323] via-[#0F1E37] to-[#0C182D] silk-grain pl-6 pr-11 sm:pl-8 sm:pr-12 pt-13 pb-21 text-center text-[#FAF7F4]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 22%, rgba(217, 188, 180, 0.14) 0%, transparent 48%), radial-gradient(circle at 80% 78%, rgba(75, 116, 194, 0.22) 0%, transparent 52%)",
        }}
      />
      <div className="pointer-events-none absolute inset-3 rounded-[26px] border border-[#E2CCA5]/28" />

      {/* Top: Scratch to Reveal Interactive Crest */}
      <div className="relative z-10 flex flex-col items-center">
        <span className="font-engraved text-[9.5px] tracking-[0.24em] uppercase text-[#A6B9C8]">
          Inshallah · Save the Dates
        </span>
        <h2 className="mt-0.5 font-display italic text-3xl text-[#E2CCA5]">
          Scratch to Reveal
        </h2>

        <div className="my-1.5 w-full">
          <JaaliDivider dark />
        </div>

        <ScratchToReveal />
      </div>

      {/* Middle: Bespoke Nikah Artwork Carousel */}
      <div className="relative z-10 my-auto py-2">
        <div className="mx-auto max-w-[300px] overflow-hidden rounded-[22px] border border-[#E2CCA5]/45 bg-[#08101E] p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentSlide.src}
                src={currentSlide.src}
                alt={currentSlide.alt}
                initial={shouldReduceMotion ? false : { opacity: 0.25, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0.25 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#08101E]/85 via-[#08101E]/35 to-transparent px-3 py-2">
              <p className="font-display italic text-sm text-[#FAF7F4]">
                {currentSlide.caption}
              </p>
            </div>
          </div>

          {/* Gallery Dot Switcher */}
          <div className="mt-1.5 mb-0.5 flex items-center justify-center gap-2">
            {GALLERY_SLIDES.map((s, idx) => (
              <button
                key={s.caption}
                type="button"
                onClick={() => setSlideIdx(idx)}
                aria-label={`View Nikah image ${idx + 1}: ${s.caption}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  slideIdx === idx
                    ? "w-6 bg-[#E2CCA5]"
                    : "w-1.5 bg-[#CBD2DC]/40 hover:bg-[#CBD2DC]/75"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Islamic Ayah Quote */}
      <div className="relative z-10">
        <p dir="rtl" className="font-arabic text-xl text-[#E2CCA5]">
          {weddingConfig.verses.openingAyahArabic}
        </p>
        <p className="mt-0.5 font-display italic text-[14px] text-[#FAF7F4]/90">
          &ldquo;{weddingConfig.verses.openingAyah}&rdquo;{" "}
          <span className="text-[11px] not-italic text-[#A6B9C8]">
            — {weddingConfig.verses.openingAyahRef}
          </span>
        </p>
      </div>
    </section>
  );
};
