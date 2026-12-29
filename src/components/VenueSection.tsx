import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation, RotateCcw } from "lucide-react";
import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";
import {
  FadeBlurInOut,
  ScriptInkReveal,
  SlideInFromSide,
} from "./MotionPrimitives";

interface VenueSectionProps {
  activeId: "nikah" | "walima";
  onSelectId: (id: "nikah" | "walima") => void;
  onReplayGate: () => void;
}

export const VenueSection: React.FC<VenueSectionProps> = ({
  activeId,
  onSelectId,
  onReplayGate,
}) => {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const manualInputRef = useRef<HTMLInputElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeEvent: WeddingEvent =
    activeId === "nikah" ? weddingConfig.events.nikah : weddingConfig.events.walima;

  const fullCopyText = `${activeEvent.venueName} — ${activeEvent.venueFullAddress} (${activeEvent.mapsUrl})`;

  const handleCopyAddress = () => {
    const text = `${activeEvent.venueName}\n${activeEvent.venueFullAddress}\nGoogle Maps: ${activeEvent.mapsUrl}`;
    let ok = false;
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.top = "0";
      textarea.style.left = "0";
      textarea.style.width = "2px";
      textarea.style.height = "2px";
      textarea.style.opacity = "0.01";
      document.body.appendChild(textarea);
      textarea.focus({ preventScroll: true });
      textarea.select();
      textarea.setSelectionRange(0, text.length);
      ok = document.execCommand("copy");
      document.body.removeChild(textarea);
    } catch {
      ok = false;
    }

    if (ok) {
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 2400);
      return;
    }

    setCopyStatus("manual");
    window.setTimeout(() => {
      manualInputRef.current?.focus({ preventScroll: true });
      manualInputRef.current?.select();
    }, 30);

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          setCopyStatus("copied");
          window.setTimeout(() => setCopyStatus("idle"), 2400);
        })
        .catch(() => {
          // Stay in "manual" mode with pre-selected address bar
        });
    }
  };

  return (
    <footer
      id="venue-section"
      aria-label="Venue Locations, Route Directions, and Closing Blessing"
      className="scroll-mt-8 relative px-5 sm:px-7 pt-2 pb-12 text-center text-[#102F21] overflow-x-clip"
    >
      {/* Tracked Label & Great Vibes Section Heading */}
      <div className="relative z-20 mb-4 space-y-1">
        <p className="font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#9C7B3E]">
          Ceremony Venue
        </p>
        <ScriptInkReveal
          as="h2"
          className="mx-auto inline-block px-4 py-1 font-script text-[44px] sm:text-[48px] leading-[1.26] gold-shimmer script-shadow-forest"
        >
          Find Your Way
        </ScriptInkReveal>
      </div>

      {/* Venue Switcher + Crossfading Venue Card & Animated Route Map */}
      <div className="relative z-20 mx-auto max-w-[356px] space-y-3">
        <SlideInFromSide direction="left">
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#1A4A34]/30 bg-[#FFFDF8] p-1 shadow-sm">
            {(["nikah", "walima"] as const).map((id) => {
              const ev = weddingConfig.events[id];
              const selected = activeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onSelectId(id);
                    setCopyStatus("idle");
                  }}
                  className={`rounded-xl px-2.5 py-2 text-left transition-all cursor-pointer ${
                    selected
                      ? "bg-[#113525] text-[#FAF6EB] shadow-sm"
                      : "text-[#225C42] hover:bg-[#FAF6EB]"
                  }`}
                >
                  <div className="font-sans text-[10px] font-medium tracking-[0.16em] uppercase opacity-80">
                    {id === "nikah" ? "Sun · 10 Jan" : "Mon · 11 Jan"}
                  </div>
                  <div className="font-serif text-[14px] font-semibold truncate">{ev.label}</div>
                </button>
              );
            })}
          </div>
        </SlideInFromSide>

        {/* Venue Card + Animated Route Map with AnimatePresence mode="wait" */}
        <SlideInFromSide direction="right" delay={0.08}>
          <div className="rounded-[24px] border-2 border-[#D4B679]/55 bg-[#113525] bg-gradient-to-b from-[#174631] via-[#113525] to-[#0B2318] p-4 text-center text-[#FAF6EB] shadow-[0_22px_52px_rgba(11,36,25,0.34)] overflow-hidden">
            <AnimatePresence mode="wait">
              <FadeBlurInOut key={activeId} direction="none" immediate>
                <div className="flex flex-col items-center gap-0.5 font-sans text-[10.5px] font-medium tracking-[0.16em] uppercase text-[#D4B679]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3 h-3 shrink-0" />
                    <span>{activeEvent.dateDisplay}</span>
                  </span>
                  <span className="text-[#FAF6EB]/90 whitespace-nowrap">{activeEvent.timeDisplay}</span>
                </div>

                <h3 className="mt-1.5 font-serif text-[25px] font-semibold text-[#FFFDF8] leading-tight">
                  {activeEvent.venueName}
                </h3>
                <p className="mt-1.5 font-serif text-[13.5px] leading-relaxed text-[#D8E5DD]">
                  {activeEvent.venueFullAddress}
                </p>

                {/* Stylized Jogeshwari West Animated Route Map */}
                <div className="mt-3 relative h-32 w-full overflow-hidden rounded-xl border border-[#FAF6EB]/22 bg-[#0B2217]">
                  <svg viewBox="0 0 320 130" className="h-full w-full" aria-hidden="true">
                    <rect x="14" y="12" width="74" height="32" rx="4" fill="#184732" stroke="#FAF6EB" strokeOpacity="0.16" />
                    <rect x="102" y="12" width="96" height="32" rx="4" fill="#184732" stroke="#FAF6EB" strokeOpacity="0.16" />
                    <rect x="212" y="12" width="94" height="32" rx="4" fill="#184732" stroke="#FAF6EB" strokeOpacity="0.16" />

                    <rect x="14" y="56" width="74" height="30" rx="4" fill="#184732" stroke="#FAF6EB" strokeOpacity="0.16" />
                    <rect x="102" y="56" width="96" height="30" rx="4" fill="#184732" stroke="#FAF6EB" strokeOpacity="0.16" />
                    <rect x="212" y="56" width="94" height="30" rx="4" fill="#184732" stroke="#FAF6EB" strokeOpacity="0.16" />

                    <rect x="14" y="98" width="292" height="20" rx="4" fill="#184732" stroke="#FAF6EB" strokeOpacity="0.16" />

                    <motion.path
                      key={activeId}
                      d={
                        activeId === "nikah"
                          ? "M 54 110 L 54 50 L 198 50 L 198 26"
                          : "M 54 110 L 151 110 L 151 50 L 248 50 L 248 26"
                      }
                      fill="none"
                      stroke="#FAF6EB"
                      strokeWidth="2.5"
                      strokeDasharray="5 5"
                      strokeLinecap="round"
                      initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.0, ease: "easeOut" }}
                    />

                    <circle cx="54" cy="110" r="4.5" fill="#D4B679" stroke="#FFFDF8" strokeWidth="1.5" />

                    <g transform={activeId === "nikah" ? "translate(198, 26)" : "translate(248, 26)"}>
                      {!shouldReduceMotion && (
                        <motion.circle
                          r="12"
                          fill="#D4B679"
                          initial={{ scale: 0.5, opacity: 0.6 }}
                          animate={{ scale: 1.6, opacity: 0 }}
                          transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                        />
                      )}
                      <circle r="6" fill="#FFFDF8" />
                      <circle r="2.2" fill="#113525" />
                    </g>
                  </svg>

                  <div className="absolute bottom-2 right-2 rounded-full bg-[#091C13]/90 px-2.5 py-0.5 font-sans text-[10px] font-medium text-[#FAF6EB] border border-[#D4B679]/40 inline-flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5 text-[#D4B679]" />
                    <span>{activeEvent.venueShortLocation}</span>
                  </div>
                </div>

                <p className="mt-2.5 font-serif italic text-[14px] text-[#E8DEC4]">
                  {activeEvent.etiquetteNote}
                </p>

                {/* Direct Actions (Google Maps & Synchronous Copy) */}
                <div className="mt-3.5 grid grid-cols-5 gap-2">
                  <a
                    href={activeEvent.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="col-span-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FFFDF8] via-[#FAF6EB] to-[#E5D5AE] px-3 py-2.5 font-sans text-[11px] font-semibold tracking-[0.12em] uppercase text-[#113525] shadow-md hover:brightness-105 transition-all"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3 opacity-75" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="col-span-2 inline-flex items-center justify-center gap-1 rounded-xl border border-[#FAF6EB]/35 bg-[#1B4D38] px-2.5 py-2.5 font-sans text-[11px] font-medium tracking-[0.12em] uppercase text-[#FAF6EB] hover:border-[#FAF6EB]/70 transition-colors cursor-pointer"
                  >
                    {copyStatus === "copied" ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Copied</span>
                      </>
                    ) : copyStatus === "manual" ? (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#D4B679]" />
                        <span>Selected</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#D4B679]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {copyStatus === "manual" && (
                  <div className="mt-2.5 rounded-xl border border-[#D4B679]/45 bg-[#0B2217] px-3 py-2 text-left">
                    <p className="font-sans text-[10px] font-medium tracking-[0.16em] uppercase text-[#D4B679] mb-1">
                      Address Selected · Press Ctrl+C / Hold to Copy
                    </p>
                    <input
                      ref={manualInputRef}
                      type="text"
                      readOnly
                      value={fullCopyText}
                      onFocus={(e) => e.currentTarget.select()}
                      aria-label="Full venue address for manual copy"
                      className="w-full rounded-lg border border-[#FAF6EB]/25 bg-[#113525] px-2 py-1 text-[11px] text-[#FAF6EB] focus:outline-none focus:ring-1 focus:ring-[#D4B679]"
                    />
                  </div>
                )}
              </FadeBlurInOut>
            </AnimatePresence>
          </div>
        </SlideInFromSide>

        {/* Finale JazakAllahu Khairan Script Sweep & Replay Opening Cover */}
        <div className="pt-5 space-y-3">
          <FadeBlurInOut direction="up">
            <p className="mx-auto max-w-xs font-serif text-[14px] leading-relaxed text-[#225C42]">
              {weddingConfig.verses.closingBlessing}
            </p>
          </FadeBlurInOut>

          <ScriptInkReveal
            as="p"
            className="mx-auto inline-block px-4 py-1 font-script text-[44px] sm:text-[48px] leading-[1.28] gold-shimmer script-shadow-forest"
          >
            {weddingConfig.verses.closingSignoff}
          </ScriptInkReveal>

          <div>
            <button
              type="button"
              onClick={onReplayGate}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1A4A34]/45 bg-[#113525] px-5 py-2.5 font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#FAF6EB] shadow-md hover:bg-[#1B4D38] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#D4B679]" />
              <span>Replay Opening Cover</span>
            </button>
          </div>

          <p className="pt-2 border-t border-[#1A4A34]/20 w-full font-sans text-[10px] font-medium tracking-[0.22em] uppercase text-[#3D6350]">
            {weddingConfig.couple.monogram} · 10 &amp; 11 January 2027 · Mumbai
          </p>
        </div>
      </div>
    </footer>
  );
};
