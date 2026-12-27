import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation } from "lucide-react";
import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";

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
      aria-label="Venue Locations and Route Directions"
      className="relative min-h-full flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#0C182D] via-[#0F1E37] to-[#08101E] silk-grain pl-6 pr-11 sm:pl-8 sm:pr-12 pt-13 pb-21 text-center text-[#FAF7F4]"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 82% 20%, rgba(47, 81, 143, 0.25) 0%, transparent 52%), radial-gradient(circle at 18% 85%, rgba(226, 204, 165, 0.12) 0%, transparent 50%)",
        }}
      />
      <div className="pointer-events-none absolute inset-3 rounded-[26px] border border-[#E2CCA5]/28" />

      {/* Header */}
      <div className="relative z-10">
        <span className="font-engraved text-[9.5px] tracking-[0.26em] uppercase text-[#E2CCA5]">
          Find Your Way
        </span>
        <h2 className="mt-0.5 font-display text-3xl font-semibold text-[#FAF7F4]">
          Ceremony <span className="italic text-[#E2CCA5]">Venues</span>
        </h2>
      </div>

      {/* Middle: Switcher + Detailed Venue Card + Animated Route Map */}
      <div className="relative z-10 my-auto space-y-3 py-2">
        <div className="mx-auto grid max-w-[310px] grid-cols-2 gap-1.5 rounded-2xl border border-[#CBD2DC]/20 bg-[#0A1324] p-1">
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
                className={`rounded-xl px-2.5 py-2 text-left transition-all ${
                  selected
                    ? id === "nikah"
                      ? "bg-gradient-to-r from-[#D9BCB4] to-[#E2CCA5] text-[#0F131B] shadow-sm"
                      : "bg-gradient-to-r from-[#2F518F] to-[#4B74C2] text-[#FAF7F4] shadow-sm"
                    : "text-[#A6B9C8] hover:text-[#FAF7F4]"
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

        {/* Venue Card + Animated Route Grid (Zero Scan QR) */}
        <div className="mx-auto max-w-[310px] rounded-[24px] border border-[#E2CCA5]/35 bg-[#0D182C]/90 p-4 text-center shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-engraved tracking-[0.18em] uppercase text-[#E2CCA5]">
            <Clock className="w-3 h-3" />
            <span>{activeEvent.dateDisplay} · {activeEvent.timeDisplay}</span>
          </div>

          <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FAF7F4] leading-tight">
            {activeEvent.venueName}
          </h3>
          <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#CBD2DC]/90">
            {activeEvent.venueFullAddress}
          </p>

          {/* Stylized Jogeshwari West Animated Route Map */}
          <div className="mt-3 relative h-32 w-full overflow-hidden rounded-xl border border-[#CBD2DC]/20 bg-[#121D32]">
            <svg viewBox="0 0 320 130" className="h-full w-full" aria-hidden="true">
              <rect x="14" y="12" width="74" height="32" rx="4" fill="#1C2C49" stroke="#CBD2DC" strokeOpacity="0.12" />
              <rect x="102" y="12" width="96" height="32" rx="4" fill="#1C2C49" stroke="#CBD2DC" strokeOpacity="0.12" />
              <rect x="212" y="12" width="94" height="32" rx="4" fill="#1C2C49" stroke="#CBD2DC" strokeOpacity="0.12" />

              <rect x="14" y="56" width="74" height="30" rx="4" fill="#1C2C49" stroke="#CBD2DC" strokeOpacity="0.12" />
              <rect x="102" y="56" width="96" height="30" rx="4" fill="#1C2C49" stroke="#CBD2DC" strokeOpacity="0.12" />
              <rect x="212" y="56" width="94" height="30" rx="4" fill="#1C2C49" stroke="#CBD2DC" strokeOpacity="0.12" />

              <rect x="14" y="98" width="292" height="20" rx="4" fill="#1C2C49" stroke="#CBD2DC" strokeOpacity="0.12" />

              <motion.path
                key={activeId}
                d={
                  activeId === "nikah"
                    ? "M 54 110 L 54 50 L 198 50 L 198 26"
                    : "M 54 110 L 151 110 L 151 50 L 248 50 L 248 26"
                }
                fill="none"
                stroke="#E2CCA5"
                strokeWidth="2.5"
                strokeDasharray="5 5"
                strokeLinecap="round"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.0, ease: "easeOut" }}
              />

              <circle cx="54" cy="110" r="4.5" fill="#4B74C2" stroke="#FAF7F4" strokeWidth="1.5" />

              <g transform={activeId === "nikah" ? "translate(198, 26)" : "translate(248, 26)"}>
                {!shouldReduceMotion && (
                  <motion.circle
                    r="12"
                    fill="#E2CCA5"
                    initial={{ scale: 0.5, opacity: 0.6 }}
                    animate={{ scale: 1.6, opacity: 0 }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
                  />
                )}
                <circle r="6" fill="#E2CCA5" />
                <circle r="2.2" fill="#0F131B" />
              </g>
            </svg>

            <div className="absolute bottom-2 right-2 rounded-full bg-[#09101E]/85 px-2.5 py-0.5 text-[10px] font-medium text-[#E2CCA5] border border-[#C6A87C]/30 inline-flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5" />
              <span>{activeEvent.venueShortLocation}</span>
            </div>
          </div>

          <p className="mt-2.5 font-display italic text-[13px] text-[#D9BCB4]">
            {activeEvent.etiquetteNote}
          </p>
        </div>
      </div>

      {/* Bottom Direct Actions (Google Maps & Copy Address — Zero Scan QR) */}
      <div className="relative z-10 mx-auto w-full max-w-[310px] grid grid-cols-5 gap-2">
        <a
          href={activeEvent.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="col-span-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#D9BCB4] via-[#E2CCA5] to-[#C6A87C] px-3 py-2.5 text-xs font-semibold text-[#0F131B] shadow-md hover:brightness-105 transition-all"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Google Maps</span>
          <ExternalLink className="w-3 h-3 opacity-75" />
        </a>

        <button
          type="button"
          onClick={handleCopyAddress}
          className="col-span-2 inline-flex items-center justify-center gap-1 rounded-xl border border-[#CBD2DC]/30 bg-[#15233E] px-2.5 py-2.5 text-[11px] font-medium text-[#FAF7F4] hover:border-[#E2CCA5]/60 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#A6B9C8]" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
