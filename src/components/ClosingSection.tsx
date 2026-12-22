import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, Phone, RotateCcw } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { isPlaceholderPhone, sanitizeDialNumber } from "../utils/calendar";
import {
  BotanicalZariSprig,
  JaaliDivider,
  MughalKhatamRosette,
} from "./ornaments/IslamicOrnaments";

interface ClosingSectionProps {
  onOpenRsvp: () => void;
  onReplayGate: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  onOpenRsvp,
  onReplayGate,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const hasElders = weddingConfig.compliments.elders.length > 0;
  const hasSiblings = weddingConfig.compliments.siblingsAndFriends.length > 0;
  const realContacts = weddingConfig.contacts.filter((c) => !isPlaceholderPhone(c.phone));

  return (
    <section
      aria-label="Closing Dua and Family Hospitality"
      className="relative min-h-full flex flex-col justify-between overflow-hidden bg-[#F7F3EE] organza-grain px-9 pt-13 pb-21 text-center text-[#1A2130]"
    >
      {/* Ambient limestone & rosewater radial tint */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 82%, rgba(47, 81, 143, 0.1) 0%, rgba(217, 188, 180, 0.22) 45%, rgba(247, 243, 238, 0) 75%)",
        }}
      />

      <div className="pointer-events-none absolute inset-3 rounded-[24px] border border-[#C6A87C]/35" />

      {/* Rotating Khatam Rosette Watermark */}
      <motion.div
        animate={shouldReduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.1]"
      >
        <MughalKhatamRosette className="w-80 h-80" tone="slate" />
      </motion.div>

      <div className="pointer-events-none absolute -left-6 -bottom-4 opacity-40">
        <BotanicalZariSprig className="w-32 h-32" variant="groom" />
      </div>
      <div className="pointer-events-none absolute -right-6 -bottom-4 opacity-40">
        <BotanicalZariSprig className="w-32 h-32" variant="bride" flip />
      </div>

      {/* Header */}
      <div className="relative z-10">
        <span className="font-engraved text-[10px] tracking-[0.26em] uppercase text-[#2F518F] font-semibold">
          A Prayer for Their Union
        </span>
      </div>

      {/* Center Quranic Dua (Surah Al-Furqan 25:74 — distinct from Bride's page) */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 my-auto space-y-4"
      >
        <div className="rounded-[24px] border border-[#C6A87C]/45 bg-[#0F131B] px-5 py-6 text-[#FAF7F4] shadow-[0_18px_45px_rgba(15,19,27,0.18)]">
          <p
            dir="rtl"
            className="font-arabic text-xl sm:text-[22px] leading-[2] text-[#E2CCA5]"
          >
            {weddingConfig.verses.rabbanaDuaArabic}
          </p>

          <div className="my-3">
            <JaaliDivider dark />
          </div>

          <p className="font-display italic text-[16px] leading-relaxed text-[#E7ECF2]">
            &ldquo;{weddingConfig.verses.rabbanaDuaTranslation}&rdquo;
          </p>
          <p className="mt-1.5 font-engraved text-[9.5px] tracking-[0.22em] uppercase text-[#A6B9C8]">
            {weddingConfig.verses.rabbanaDuaRef}
          </p>
        </div>

        {/* Groom's Family Warm Note */}
        <div className="mx-auto max-w-xs">
          <p className="text-xs leading-relaxed text-[#454E5E]">
            {weddingConfig.verses.closingBlessing}
          </p>
          <p className="mt-3 font-display text-3xl italic font-semibold text-[#0F131B]">
            {weddingConfig.verses.closingSignoff}
          </p>
          <p className="mt-0.5 font-engraved text-[9.5px] tracking-[0.2em] uppercase text-[#8A6D46]">
            Mushtaq &amp; Nazma Petiwala Family
          </p>
        </div>

        {/* Conditional Compliments Block */}
        {(hasElders || hasSiblings) && (
          <div className="rounded-2xl border border-[#C6A87C]/35 bg-[#FCF9F6]/90 p-3.5 text-left">
            <p className="text-center font-engraved text-[9.5px] tracking-[0.22em] uppercase text-[#2F518F] mb-2">
              With Best Compliments From
            </p>
            <div className={`grid gap-3 ${hasElders && hasSiblings ? "grid-cols-2" : "grid-cols-1"}`}>
              {hasElders && (
                <div>
                  <p className="text-[9.5px] font-semibold uppercase tracking-widest text-[#5E7080] mb-1">
                    Elders
                  </p>
                  <ul className="space-y-0.5 text-[11px] text-[#1A2130]">
                    {weddingConfig.compliments.elders.map((name, i) => (
                      <li key={i}>{name}</li>
                    ))}
                  </ul>
                </div>
              )}
              {hasSiblings && (
                <div>
                  <p className="text-[9.5px] font-semibold uppercase tracking-widest text-[#5E7080] mb-1">
                    Brothers &amp; Sisters
                  </p>
                  <ul className="space-y-0.5 text-[11px] text-[#1A2130]">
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

      {/* Bottom Action & Replay Strip */}
      <div className="relative z-10 flex flex-col items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenRsvp}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0F131B] via-[#1C273D] to-[#2F518F] px-6 py-2.5 text-xs font-semibold tracking-wide text-[#FAF7F4] shadow-[0_10px_25px_rgba(15,19,27,0.25)] hover:brightness-110 transition-all"
        >
          <Heart className="w-3.5 h-3.5 text-[#E2CCA5]" />
          <span>RSVP &amp; Send Your Duas</span>
        </button>

        {realContacts.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {realContacts.map((c, idx) => (
              <a
                key={idx}
                href={`tel:${sanitizeDialNumber(c.phone)}`}
                className="inline-flex items-center gap-1 rounded-full border border-[#C6A87C]/45 bg-[#FCF9F6] px-2.5 py-1 text-[10.5px] font-medium text-[#1A2130] hover:border-[#2F518F]"
              >
                <Phone className="w-3 h-3 text-[#2F518F]" />
                <span>{c.name}</span>
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onReplayGate}
          className="inline-flex items-center gap-1.5 text-[11px] text-[#5E7080] hover:text-[#0F131B] transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay Opening Cover</span>
        </button>
      </div>
    </section>
  );
};
