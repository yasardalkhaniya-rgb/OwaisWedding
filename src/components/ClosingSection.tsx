import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Phone } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { isPlaceholderPhone, sanitizeDialNumber } from "../utils/contacts";
import {
  BotanicalZariSprig,
  IvoryMosqueSkyline,
  JaaliDivider,
} from "./ornaments/IslamicOrnaments";
import {
  FadeBlurInOut,
  FlyingElement,
  ScriptInkReveal,
  StaggerLineItem,
  StaggerTextLines,
} from "./MotionPrimitives";

const ISLAMIC_QUOTES = [
  {
    id: "arrum",
    label: "Ar-Rum",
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
    label: "Al-Furqan",
    arabic: weddingConfig.verses.rabbanaDuaArabic,
    translation: weddingConfig.verses.rabbanaDuaTranslation,
    ref: weddingConfig.verses.rabbanaDuaRef,
  },
  {
    id: "annaba",
    label: "An-Naba",
    arabic: weddingConfig.verses.openingAyahArabic,
    translation: weddingConfig.verses.openingAyah,
    ref: weddingConfig.verses.openingAyahRef,
  },
];

/**
 * Best Compliments From Petiwala & Motiwala Families, Interactive Islamic Quotes & Duas
 * (using AnimatePresence mode="wait" FadeBlurInOut crossfade), & Ivory Mosque Skyline.
 */
export const ClosingSection: React.FC = () => {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const hasElders = weddingConfig.compliments.elders.length > 0;
  const hasSiblings = weddingConfig.compliments.siblingsAndFriends.length > 0;
  const realContacts = weddingConfig.contacts.filter((c) => !isPlaceholderPhone(c.phone));

  const activeQuote = ISLAMIC_QUOTES[quoteIdx];

  return (
    <section
      id="duas-section"
      aria-label="Best Compliments, Family Warmth, and Islamic Duas"
      className="scroll-mt-8 relative px-5 sm:px-7 pt-4 pb-0 text-center text-[#102F21] overflow-x-clip"
    >
      <FadeBlurInOut direction="up">
        <div className="relative z-20 mx-auto max-w-[366px] overflow-hidden rounded-[28px] border border-[#1A4A34]/35 bg-[#FFFDF8]/95 pt-11 shadow-[0_22px_52px_rgba(17,53,37,0.14)]">
          <div className="pointer-events-none absolute -top-6 -left-7 opacity-48">
            <FlyingElement from="top-left">
              <BotanicalZariSprig className="w-24 h-24" variant="groom" />
            </FlyingElement>
          </div>
          <div className="pointer-events-none absolute -top-6 -right-7 opacity-48">
            <FlyingElement from="top-right" delay={0.08}>
              <BotanicalZariSprig className="w-24 h-24" variant="bride" flip />
            </FlyingElement>
          </div>

          <div className="relative z-20 px-5 space-y-4">
            {/* Best Compliments Block */}
            <div className="space-y-1.5">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#9C7B3E]">
                With Love &amp; Warmth
              </p>
              <ScriptInkReveal
                as="h2"
                className="mx-auto inline-block px-3 py-1 font-script text-[36px] sm:text-[40px] leading-[1.25] gold-shimmer script-shadow-forest"
              >
                Best Compliments From
              </ScriptInkReveal>
              <StaggerTextLines className="space-y-1">
                <StaggerLineItem>
                  <p className="pt-0.5 font-serif text-[21px] font-semibold text-[#113525]">
                    Mushtaq &amp; Nazma Petiwala
                  </p>
                </StaggerLineItem>
                <StaggerLineItem>
                  <p className="font-serif italic text-[14.5px] font-medium text-[#225C42]">
                    Petiwala &amp; Motiwala Families, Relatives &amp; Friends
                  </p>
                </StaggerLineItem>
              </StaggerTextLines>
            </div>

            {(hasElders || hasSiblings) && (
              <div className="rounded-2xl border border-[#1A4A34]/25 bg-[#FAF6EB] p-3.5 text-left">
                <div className={`grid gap-3 ${hasElders && hasSiblings ? "grid-cols-2" : "grid-cols-1"}`}>
                  {hasElders && (
                    <div>
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3D6350] mb-0.5">
                        Elders
                      </p>
                      <ul className="space-y-0.5 font-serif text-[13px] text-[#113525]">
                        {weddingConfig.compliments.elders.map((name, i) => (
                          <li key={i}>{name}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {hasSiblings && (
                    <div>
                      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3D6350] mb-0.5">
                        Brothers &amp; Sisters
                      </p>
                      <ul className="space-y-0.5 font-serif text-[13px] text-[#113525]">
                        {weddingConfig.compliments.siblingsAndFriends.map((name, i) => (
                          <li key={i}>{name}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {realContacts.length > 0 && (
              <div className="space-y-1.5">
                <p className="font-sans text-[10.5px] font-medium tracking-[0.2em] uppercase text-[#3D6350]">
                  Family Contacts
                </p>
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {realContacts.map((c, idx) => (
                    <a
                      key={idx}
                      href={`tel:${sanitizeDialNumber(c.phone)}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1A4A34]/40 bg-[#FAF6EB] px-3.5 py-1.5 font-sans text-[11px] font-medium text-[#113525] hover:bg-[#EFE6D1]"
                    >
                      <Phone className="w-3 h-3 text-[#1A4A34]" />
                      <span>{c.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            <JaaliDivider />

            {/* Interactive Islamic Quotes & Duas Selector with Blur Crossfade */}
            <div className="space-y-3">
              <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#9C7B3E]">
                Islamic Quotes &amp; Duas
              </p>

              <div className="grid grid-cols-4 gap-1 rounded-full border border-[#1A4A34]/25 bg-[#FAF6EB] p-1">
                {ISLAMIC_QUOTES.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setQuoteIdx(idx)}
                    className={`rounded-full px-1.5 py-1 font-sans text-[10px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      quoteIdx === idx
                        ? "bg-[#113525] text-[#FAF6EB] font-semibold"
                        : "text-[#225C42] hover:text-[#113525]"
                    }`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>

              <div className="rounded-[22px] border border-[#D4B679]/55 bg-[#113525] bg-gradient-to-b from-[#174631] via-[#113525] to-[#0B2318] px-4 py-5 text-[#FAF6EB] shadow-[0_14px_34px_rgba(11,36,25,0.28)] overflow-hidden">
                <AnimatePresence mode="wait">
                  <FadeBlurInOut key={activeQuote.id} direction="none" immediate>
                    <p
                      dir="rtl"
                      className="font-arabic text-lg sm:text-[21px] leading-[1.95] text-[#FAF6EB] font-3d-ivory"
                    >
                      {activeQuote.arabic}
                    </p>

                    <div className="my-2.5">
                      <JaaliDivider dark />
                    </div>

                    <p className="font-serif italic text-[16px] leading-relaxed text-[#FAF6EB]/95">
                      &ldquo;{activeQuote.translation}&rdquo;
                    </p>
                    <p className="mt-1.5 font-sans text-[10px] font-medium tracking-[0.2em] uppercase text-[#D4B679]">
                      {activeQuote.ref}
                    </p>
                  </FadeBlurInOut>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Bottom Ivory Mosque Skyline */}
          <div className="relative z-10 mt-3 pointer-events-none">
            <IvoryMosqueSkyline className="w-full h-28 sm:h-32 opacity-95" />
          </div>
        </div>
      </FadeBlurInOut>
    </section>
  );
};
