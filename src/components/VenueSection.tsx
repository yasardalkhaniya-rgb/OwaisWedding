import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation } from "lucide-react";
import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";
import { Animated3DText } from "./ornaments/Typography3D";

interface VenueSectionProps {
  activeId: "nikah" | "walima";
  onSelectId: (id: "nikah" | "walima") => void;
}

export const VenueSection: React.FC<VenueSectionProps> = ({ activeId, onSelectId }) => {
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const activeEvent: WeddingEvent =
    activeId === "nikah" ? weddingConfig.events.nikah : weddingConfig.events.walima;

  const handleCopyAddress = async () => {
    const text = `${activeEvent.venueName}\n${activeEvent.venueFullAddress}\nGoogle Maps: ${activeEvent.mapsUrl}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in restricted webview
    }
  };

  return (
    <section
      id="venue-section"
      aria-label="Venue Locations and Route Directions"
      className="scroll-mt-8 relative px-5 sm:px-7 py-6 text-center text-[#FAF6EB]"
    >
      {/* 3D Typographic Header */}
      <div className="relative z-20 mb-4">
        <Animated3DText
          as="p"
          className="font-engraved text-[10px] tracking-[0.26em] uppercase text-[#EAE0C8]"
        >
          Find Your Way
        </Animated3DText>
        <Animated3DText
          as="h2"
          delay={0.08}
          className="mt-1 font-display text-4xl font-semibold text-[#FAF6EB] font-3d-ivory leading-none"
        >
          Ceremony <span className="italic zari-shimmer-text">Venue</span>
        </Animated3DText>
      </div>

      {/* Venue Switcher + Card + Animated Route Map */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 24, rotateX: 12 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="perspective-900 relative z-20 mx-auto max-w-[356px] space-y-3"
      >
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#EAE0C8]/25 bg-[#0A1710]/90 p-1">
          {(["nikah", "walima"] as const).map((id) => {
            const ev = weddingConfig.events[id];
            const selected = activeId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onSelectId(id);
                  setCopied(false);
                }}
                className={`rounded-xl px-2.5 py-2 text-left transition-all cursor-pointer ${
                  selected
                    ? id === "nikah"
                      ? "bg-gradient-to-r from-[#FFFDF8] to-[#EAE0C8] text-[#0E1F16] shadow-sm"
                      : "bg-gradient-to-r from-[#2D5440] to-[#46785E] text-[#FAF6EB] shadow-sm"
                    : "text-[#C4D2C7] hover:text-[#FAF6EB]"
                }`}
              >
                <div className="font-engraved text-[9px] tracking-[0.14em] uppercase opacity-85">
                  {id === "nikah" ? "Sun · 10 Jan" : "Mon · 11 Jan"}
                </div>
                <div className="text-xs font-semibold truncate">{ev.label}</div>
              </button>
            );
          })}
        </div>

        {/* Venue Card + Animated Route Grid in Dark Pista & Ivory */}
        <div className="rounded-[24px] border border-[#EAE0C8]/38 bg-[#112219]/92 backdrop-blur-md p-4 text-center shadow-[0_20px_50px_rgba(0,0,0,0.48)]">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-engraved tracking-[0.18em] uppercase text-[#EAE0C8]">
            <Clock className="w-3 h-3" />
            <span>{activeEvent.dateDisplay} · {activeEvent.timeDisplay}</span>
          </div>

          <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF6EB] leading-tight">
            {activeEvent.venueName}
          </h3>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#C4D2C7]">
            {activeEvent.venueFullAddress}
          </p>

          {/* Stylized Jogeshwari West Animated Route Map */}
          <div className="mt-3 relative h-32 w-full overflow-hidden rounded-xl border border-[#EAE0C8]/22 bg-[#0D1C14]">
            <svg viewBox="0 0 320 130" className="h-full w-full" aria-hidden="true">
              <rect x="14" y="12" width="74" height="32" rx="4" fill="#183526" stroke="#EAE0C8" strokeOpacity="0.14" />
              <rect x="102" y="12" width="96" height="32" rx="4" fill="#183526" stroke="#EAE0C8" strokeOpacity="0.14" />
              <rect x="212" y="12" width="94" height="32" rx="4" fill="#183526" stroke="#EAE0C8" strokeOpacity="0.14" />

              <rect x="14" y="56" width="74" height="30" rx="4" fill="#183526" stroke="#EAE0C8" strokeOpacity="0.14" />
              <rect x="102" y="56" width="96" height="30" rx="4" fill="#183526" stroke="#EAE0C8" strokeOpacity="0.14" />
              <rect x="212" y="56" width="94" height="30" rx="4" fill="#183526" stroke="#EAE0C8" strokeOpacity="0.14" />

              <rect x="14" y="98" width="292" height="20" rx="4" fill="#183526" stroke="#EAE0C8" strokeOpacity="0.14" />

              <motion.path
                key={activeId}
                d={
                  activeId === "nikah"
                    ? "M 54 110 L 54 50 L 198 50 L 198 26"
                    : "M 54 110 L 151 110 L 151 50 L 248 50 L 248 26"
                }
                fill="none"
                stroke="#EAE0C8"
                strokeWidth="2.5"
                strokeDasharray="5 5"
                strokeLinecap="round"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.0, ease: "easeOut" }}
              />

              <circle cx="54" cy="110" r="4.5" fill="#46785E" stroke="#FAF6EB" strokeWidth="1.5" />

              <g transform={activeId === "nikah" ? "translate(198, 26)" : "translate(248, 26)"}>
                {!shouldReduceMotion && (
                  <motion.circle
                    r="12"
                    fill="#EAE0C8"
                    initial={{ scale: 0.5, opacity: 0.6 }}
                    animate={{ scale: 1.6, opacity: 0 }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                <circle r="6" fill="#EAE0C8" />
                <circle r="2.2" fill="#0E1F16" />
              </g>
            </svg>

            <div className="absolute bottom-2 right-2 rounded-full bg-[#09150F]/88 px-2.5 py-0.5 text-[10px] font-medium text-[#EAE0C8] border border-[#EAE0C8]/30 inline-flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5" />
              <span>{activeEvent.venueShortLocation}</span>
            </div>
          </div>

          <p className="mt-2.5 font-display italic text-[13px] text-[#D6C59E]">
            {activeEvent.etiquetteNote}
          </p>

          {/* Direct Actions (Google Maps & Copy) */}
          <div className="mt-3.5 grid grid-cols-5 gap-2">
            <a
              href={activeEvent.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="col-span-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FFFDF8] via-[#EAE0C8] to-[#D6C59E] px-3 py-2.5 text-xs font-semibold text-[#0E1F16] shadow-md hover:brightness-105 transition-all"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Google Maps</span>
              <ExternalLink className="w-3 h-3 opacity-75" />
            </a>

            <button
              type="button"
              onClick={handleCopyAddress}
              className="col-span-2 inline-flex items-center justify-center gap-1 rounded-xl border border-[#EAE0C8]/30 bg-[#183526] px-2.5 py-2.5 text-[11px] font-medium text-[#FAF6EB] hover:border-[#EAE0C8]/65 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#C4D2C7]" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
