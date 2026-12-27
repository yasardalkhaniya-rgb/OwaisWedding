import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, RotateCcw } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { isPlaceholderPhone, sanitizeDialNumber } from "../utils/contacts";
import {
  BotanicalZariSprig,
  JaaliDivider,
  MughalKhatamRosette,
} from "./ornaments/IslamicOrnaments";

interface ClosingSectionProps {
  onReplayGate: () => void;
}

const ISLAMIC_QUOTES = [
  {
    id: "sunnah",
    label: "Nikah Dua",
    arabic: weddingConfig.verses.sunnahDuaArabic,
    translation: weddingConfig.verses.sunnahDuaTranslation,
    ref: weddingConfig.verses.sunnahDuaRef,
  },
  {
    id: "arrum",
    label: "Surah Ar-Rum",
    arabic: weddingConfig.verses.closingAyahArabic,
    translation: weddingConfig.verses.closingAyahTranslation,
    ref: weddingConfig.verses.closingAyahRef,
  },
  {
    id: "furqan",
    label: "Surah Al-Furqan",
    arabic: weddingConfig.verses.rabbanaDuaArabic,
    translation: weddingConfig.verses.rabbanaDuaTranslation,
    ref: weddingConfig.verses.rabbanaDuaRef,
  },
];

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  onReplayGate,
}) => {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const hasElders = weddingConfig.compliments.elders.length > 0;
  const hasSiblings = weddingConfig.compliments.siblingsAndFriends.length > 0;
  const realContacts = weddingConfig.contacts.filter((c) => !isPlaceholderPhone(c.phone));

  const activeQuote = ISLAMIC_QUOTES[quoteIdx];

  return (
    <section
      aria-label="Islamic Quotes, Duas, and Family Hospitality"
      className="relative min-h-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#08101E] via-[#0F1E37] to-[#0B1425] silk-grain pl-6 pr-11 sm:pl-8 sm:pr-12 pt-13 pb-21 text-center text-[#FAF7F4]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 80%, rgba(217, 188, 180, 0.14) 0%, transparent 50%), radial-gradient(circle at 20% 25%, rgba(47, 81, 143, 0.25) 0%, transparent 50%)",
        }}
      />

      <div className="pointer-events-none absolute inset-3 rounded-[26px] border border-[#E2CCA5]/28" />

      {/* Rotating Khatam Rosette Watermark */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.14]"
      >
        <MughalKhatamRosette className="w-80 h-80" tone="gold" />
      </motion.div>

      <div className="pointer-events-none absolute -left-6 -bottom-4 opacity-40">
        <BotanicalZariSprig className="w-32 h-32" variant="groom" />
      </div>
      <div className="pointer-events-none absolute -right-6 -bottom-4 opacity-40">
        <BotanicalZariSprig className="w-32 h-32" variant="bride" flip />
      </div>

      {/* Header */}
      <div className="relative z-10">
        <span className="font-engraved text-[10px] tracking-[0.26em] uppercase text-[#E2CCA5]">
          Islamic Quotes &amp; Duas
        </span>
      </div>

      {/* Interactive Quran & Sunnah Dua Card */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 my-auto space-y-3"
      >
        {/* Quote Selector Pills */}
        <div className="inline-flex rounded-full border border-[#CBD2DC]/20 bg-[#0A1324] p-1 gap-1">
          {ISLAMIC_QUOTES.map((q, idx) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setQuoteIdx(idx)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors ${
                quoteIdx === idx
                  ? "bg-[#E2CCA5] text-[#0F131B] font-semibold"
                  : "text-[#CBD2DC]/80 hover:text-[#FAF7F4]"
              }`}
            >
              {q.label}
            </button>
          ))}
        </div>

        <div className="rounded-[24px] border border-[#E2CCA5]/35 bg-[#0D192E]/85 backdrop-blur-md px-5 py-5 shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
          <p
            dir="rtl"
            className="font-arabic text-xl sm:text-[22px] leading-[1.95] text-[#E2CCA5]"
          >
            {activeQuote.arabic}
          </p>

          <div className="my-2.5">
            <JaaliDivider dark />
          </div>

          <p className="font-display italic text-[15.5px] leading-relaxed text-[#FAF7F4]/95">
            &ldquo;{activeQuote.translation}&rdquo;
          </p>
          <p className="mt-1.5 font-engraved text-[9.5px] tracking-[0.2em] uppercase text-[#A6B9C8]">
            {activeQuote.ref}
          </p>
        </div>

        {/* Groom's Family Warm Note */}
        <div className="mx-auto max-w-xs">
          <p className="text-[11.5px] leading-relaxed text-[#CBD2DC]/90">
            {weddingConfig.verses.closingBlessing}
          </p>
          <p className="mt-2 font-display text-3xl italic font-semibold zari-shimmer-text">
            {weddingConfig.verses.closingSignoff}
          </p>
          <p className="mt-0.5 font-engraved text-[9.5px] tracking-[0.2em] uppercase text-[#A6B9C8]">
            Mushtaq &amp; Nazma Petiwala Family
          </p>
        </div>

        {/* Conditional Compliments Block */}
        {(hasElders || hasSiblings) && (
          <div className="rounded-2xl border border-[#CBD2DC]/20 bg-[#0D192E]/80 p-3 text-left">
            <p className="text-center font-engraved text-[9.5px] tracking-[0.22em] uppercase text-[#E2CCA5] mb-1.5">
              With Best Compliments From
            </p>
            <div className={`grid gap-3 ${hasElders && hasSiblings ? "grid-cols-2" : "grid-cols-1"}`}>
              {hasElders && (
                <div>
                  <p className="text-[9.5px] font-semibold uppercase tracking-widest text-[#A6B9C8] mb-0.5">
                    Elders
                  </p>
                  <ul className="space-y-0.5 text-[11px] text-[#FAF7F4]">
                    {weddingConfig.compliments.elders.map((name, i) => (
                      <li key={i}>{name}</li>
                    ))}
                  </ul>
                </div>
              )}
              {hasSiblings && (
                <div>
                  <p className="text-[9.5px] font-semibold uppercase tracking-widest text-[#A6B9C8] mb-0.5">
                    Brothers &amp; Sisters
                  </p>
                  <ul className="space-y-0.5 text-[11px] text-[#FAF7F4]">
                    {weddingConfig.compliments.siblingsAndFriends.map((name, i) => (
                      <li key={i}>{name}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>

      {/* Bottom Contact & Replay Strip */}
      <div className="relative z-10 flex flex-col items-center gap-2">
        {realContacts.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {realContacts.map((c, idx) => (
              <a
                key={idx}
                href={`tel:${sanitizeDialNumber(c.phone)}`}
                className="inline-flex items-center gap-1 rounded-full border border-[#E2CCA5]/45 bg-[#14233E] px-3 py-1.5 text-[11px] font-medium text-[#FAF7F4] hover:border-[#E2CCA5]"
              >
                <Phone className="w-3 h-3 text-[#E2CCA5]" />
                <span>{c.name}</span>
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onReplayGate}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#E2CCA5]/45 bg-[#13223D] px-5 py-2 text-[11px] font-medium text-[#E2CCA5] shadow-md hover:bg-[#1E355E] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay Opening Cover</span>
        </button>
      </div>
    </section>
  );
};
