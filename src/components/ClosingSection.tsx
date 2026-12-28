import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, RotateCcw } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { isPlaceholderPhone, sanitizeDialNumber } from "../utils/contacts";
import { BotanicalZariSprig, JaaliDivider } from "./ornaments/IslamicOrnaments";
import { Animated3DText } from "./ornaments/Typography3D";

interface ClosingSectionProps {
  onReplayGate: () => void;
}

const ISLAMIC_QUOTES = [
  {
    id: "arrum",
    label: "Surah Ar-Rum",
    arabic: weddingConfig.verses.closingAyahArabic,
    translation: weddingConfig.verses.closingAyahTranslation,
    ref: weddingConfig.verses.closingAyahRef,
  },
  {
    id: "sunnah",
    label: "Nikah Dua",
    arabic: weddingConfig.verses.sunnahDuaArabic,
    translation: weddingConfig.verses.sunnahDuaTranslation,
    ref: weddingConfig.verses.sunnahDuaRef,
  },
  {
    id: "furqan",
    label: "Surah Al-Furqan",
    arabic: weddingConfig.verses.rabbanaDuaArabic,
    translation: weddingConfig.verses.rabbanaDuaTranslation,
    ref: weddingConfig.verses.rabbanaDuaRef,
  },
  {
    id: "annaba",
    label: "Surah An-Naba",
    arabic: weddingConfig.verses.openingAyahArabic,
    translation: weddingConfig.verses.openingAyah,
    ref: weddingConfig.verses.openingAyahRef,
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
    <footer
      id="duas-section"
      aria-label="Islamic Quotes, Duas, and Family Hospitality"
      className="relative px-5 sm:px-7 pt-4 pb-12 text-center text-[#FAF6EB]"
    >
      <div className="pointer-events-none absolute -left-6 bottom-6 opacity-40">
        <BotanicalZariSprig className="w-32 h-32" variant="groom" />
      </div>
      <div className="pointer-events-none absolute -right-6 bottom-6 opacity-40">
        <BotanicalZariSprig className="w-32 h-32" variant="bride" flip />
      </div>

      {/* 3D Typographic Header */}
      <div className="relative z-20 mb-4">
        <Animated3DText
          as="p"
          className="font-engraved text-[10px] tracking-[0.26em] uppercase text-[#EAE0C8]"
        >
          Islamic Quotes &amp; Duas
        </Animated3DText>
        <Animated3DText
          as="h2"
          delay={0.08}
          className="mt-1 font-display text-4xl font-semibold text-[#FAF6EB] font-3d-ivory leading-none"
        >
          Prayers &amp; <span className="italic zari-shimmer-text">Blessings</span>
        </Animated3DText>
      </div>

      {/* Interactive Quran & Sunnah Dua Card */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20, rotateX: 12 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="perspective-900 relative z-20 mx-auto max-w-[356px] space-y-5"
      >
        {/* Quote Selector Pills */}
        <div className="inline-flex flex-wrap justify-center rounded-full border border-[#EAE0C8]/25 bg-[#0A1710]/90 p-1 gap-1">
          {ISLAMIC_QUOTES.map((q, idx) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setQuoteIdx(idx)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-medium transition-colors cursor-pointer ${
                quoteIdx === idx
                  ? "bg-[#EAE0C8] text-[#0E1F16] font-semibold"
                  : "text-[#C4D2C7] hover:text-[#FAF6EB]"
              }`}
            >
              {q.label}
            </button>
          ))}
        </div>

        <div className="rounded-[24px] border border-[#EAE0C8]/38 bg-[#112219]/92 backdrop-blur-md px-5 py-6 shadow-[0_20px_50px_rgba(0,0,0,0.48)]">
          <p
            dir="rtl"
            className="font-arabic text-xl sm:text-[22px] leading-[1.95] text-[#EAE0C8] font-3d-ivory"
          >
            {activeQuote.arabic}
          </p>

          <div className="my-3">
            <JaaliDivider dark />
          </div>

          <p className="font-display italic text-[16px] leading-relaxed text-[#FAF6EB]/95">
            &ldquo;{activeQuote.translation}&rdquo;
          </p>
          <p className="mt-2 font-engraved text-[9.5px] tracking-[0.2em] uppercase text-[#9EB3A5]">
            {activeQuote.ref}
          </p>
        </div>

        {/* Groom's Family Warm Closing Blessing */}
        <div className="mx-auto max-w-xs space-y-2">
          <p className="text-xs leading-relaxed text-[#C4D2C7]">
            {weddingConfig.verses.closingBlessing}
          </p>
          <Animated3DText
            as="p"
            className="pt-2 font-display text-4xl italic font-semibold zari-shimmer-text"
          >
            {weddingConfig.verses.closingSignoff}
          </Animated3DText>
          <p className="font-engraved text-[10px] tracking-[0.2em] uppercase text-[#9EB3A5]">
            Mushtaq &amp; Nazma Petiwala Family
          </p>
        </div>

        {/* Conditional Compliments Block */}
        {(hasElders || hasSiblings) && (
          <div className="rounded-2xl border border-[#EAE0C8]/25 bg-[#112219]/88 p-3.5 text-left">
            <p className="text-center font-engraved text-[9.5px] tracking-[0.22em] uppercase text-[#EAE0C8] mb-1.5">
              With Best Compliments From
            </p>
            <div className={`grid gap-3 ${hasElders && hasSiblings ? "grid-cols-2" : "grid-cols-1"}`}>
              {hasElders && (
                <div>
                  <p className="text-[9.5px] font-semibold uppercase tracking-widest text-[#9EB3A5] mb-0.5">
                    Elders
                  </p>
                  <ul className="space-y-0.5 text-[11px] text-[#FAF6EB]">
                    {weddingConfig.compliments.elders.map((name, i) => (
                      <li key={i}>{name}</li>
                    ))}
                  </ul>
                </div>
              )}
              {hasSiblings && (
                <div>
                  <p className="text-[9.5px] font-semibold uppercase tracking-widest text-[#9EB3A5] mb-0.5">
                    Brothers &amp; Sisters
                  </p>
                  <ul className="space-y-0.5 text-[11px] text-[#FAF6EB]">
                    {weddingConfig.compliments.siblingsAndFriends.map((name, i) => (
                      <li key={i}>{name}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Contacts & Replay Cover */}
        <div className="flex flex-col items-center gap-3 pt-1">
          {realContacts.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {realContacts.map((c, idx) => (
                <a
                  key={idx}
                  href={`tel:${sanitizeDialNumber(c.phone)}`}
                  className="inline-flex items-center gap-1 rounded-full border border-[#EAE0C8]/45 bg-[#163022] px-3 py-1.5 text-[11px] font-medium text-[#FAF6EB] hover:border-[#EAE0C8]"
                >
                  <Phone className="w-3 h-3 text-[#EAE0C8]" />
                  <span>{c.name}</span>
                </a>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onReplayGate}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#EAE0C8]/45 bg-[#173224] px-5 py-2 text-[11px] font-medium text-[#FAF6EB] shadow-md hover:bg-[#234B36] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Opening Cover</span>
          </button>

          <p className="pt-2 border-t border-[#EAE0C8]/15 w-full font-engraved text-[9.5px] tracking-[0.26em] uppercase text-[#9EB3A5]">
            {weddingConfig.couple.monogram} · 10 &amp; 11 January 2027 · Mumbai
          </p>
        </div>
      </motion.div>
    </footer>
  );
};
