import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  QrCode,
  Route,
  Share2,
  X,
} from "lucide-react";
import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";

interface LocationModalProps {
  isOpen: boolean;
  initialEventId: "nikah" | "walima";
  onClose: () => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  isOpen,
  initialEventId,
  onClose,
}) => {
  const [activeId, setActiveId] = useState<"nikah" | "walima">(initialEventId);
  const [viewMode, setViewMode] = useState<"map" | "qr">("map");
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    setActiveId(initialEventId);
    setViewMode("map");
  }, [initialEventId, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const activeEvent: WeddingEvent =
    activeId === "nikah" ? weddingConfig.events.nikah : weddingConfig.events.walima;

  const handleCopyAddress = async () => {
    const text = `${activeEvent.venueName}\n${activeEvent.venueFullAddress}\nGoogle Maps: ${activeEvent.mapsUrl}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in some non-HTTPS webviews
    }
  };

  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `*${weddingConfig.couple.groomFirstName} & ${weddingConfig.couple.brideFirstName} — ${activeEvent.label}*\n${activeEvent.dateDisplay} · ${activeEvent.timeDisplay}\n\n*Venue:* ${activeEvent.venueName}\n${activeEvent.venueFullAddress}\n\n*Directions:* ${activeEvent.mapsUrl}`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="location-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#06080D]/82 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="location-modal-title"
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[440px] rounded-t-[28px] sm:rounded-[28px] border border-[#C6A87C]/45 bg-[#121722] text-[#FAF7F4] p-5 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.7)] max-h-[90dvh] overflow-y-auto no-scrollbar"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-engraved text-[10px] tracking-[0.24em] uppercase text-[#E2CCA5]">
                  Find Your Way
                </p>
                <h2 id="location-modal-title" className="mt-1 font-display text-3xl font-semibold">
                  {activeEvent.venueName}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close venue directions"
                className="rounded-full border border-[#CBD2DC]/20 bg-[#1B2333] p-2 text-[#CBD2DC] hover:text-[#FAF7F4] hover:border-[#E2CCA5]/50 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Ceremony Switcher Tabs */}
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-[#0B0F17] p-1.5 border border-[#CBD2DC]/15">
              {(["nikah", "walima"] as const).map((id) => {
                const ev = weddingConfig.events[id];
                const selected = activeId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setActiveId(id);
                      setCopied(false);
                    }}
                    className={`rounded-xl px-3 py-2 text-left transition-all ${
                      selected
                        ? id === "nikah"
                          ? "bg-gradient-to-r from-[#D9BCB4] to-[#E2CCA5] text-[#0F131B] shadow-sm"
                          : "bg-gradient-to-r from-[#2F518F] to-[#4B74C2] text-[#FAF7F4] shadow-sm"
                        : "text-[#A6B9C8] hover:text-[#FAF7F4]"
                    }`}
                  >
                    <div className="text-[10px] font-engraved tracking-[0.18em] uppercase opacity-80">
                      {id === "nikah" ? "Sun, 10 Jan" : "Mon, 11 Jan"}
                    </div>
                    <div className="text-xs font-semibold truncate">{ev.label}</div>
                  </button>
                );
              })}
            </div>

            {/* Animated Street Route Grid vs Scan-for-Location QR Toggle */}
            <div className="mt-4 rounded-2xl border border-[#C6A87C]/30 bg-[#0D121B] p-3.5">
              <div className="flex items-center justify-between mb-2.5">
                <span className="font-engraved text-[10px] tracking-[0.18em] uppercase text-[#A6B9C8]">
                  {viewMode === "map" ? "Jogeshwari West Route" : "Scan for Location"}
                </span>

                <div className="inline-flex rounded-full border border-[#CBD2DC]/20 bg-[#151C2B] p-0.5 text-[10px]">
                  <button
                    type="button"
                    onClick={() => setViewMode("map")}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium transition-colors ${
                      viewMode === "map"
                        ? "bg-[#E2CCA5] text-[#0F131B]"
                        : "text-[#CBD2DC] hover:text-[#FAF7F4]"
                    }`}
                  >
                    <Route className="w-3 h-3" />
                    <span>Route</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("qr")}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium transition-colors ${
                      viewMode === "qr"
                        ? "bg-[#E2CCA5] text-[#0F131B]"
                        : "text-[#CBD2DC] hover:text-[#FAF7F4]"
                    }`}
                  >
                    <QrCode className="w-3 h-3" />
                    <span>Scan QR</span>
                  </button>
                </div>
              </div>

              {viewMode === "map" ? (
                <div className="relative h-36 w-full overflow-hidden rounded-xl border border-[#CBD2DC]/15 bg-[#121927]">
                  {/* Stylized City Block Grid */}
                  <svg viewBox="0 0 320 140" className="h-full w-full" aria-hidden="true">
                    {/* City street grid blocks */}
                    <rect x="14" y="14" width="74" height="36" rx="4" fill="#1B2539" stroke="#CBD2DC" strokeOpacity="0.1" />
                    <rect x="102" y="14" width="96" height="36" rx="4" fill="#1B2539" stroke="#CBD2DC" strokeOpacity="0.1" />
                    <rect x="212" y="14" width="94" height="36" rx="4" fill="#1B2539" stroke="#CBD2DC" strokeOpacity="0.1" />

                    <rect x="14" y="64" width="74" height="34" rx="4" fill="#1B2539" stroke="#CBD2DC" strokeOpacity="0.1" />
                    <rect x="102" y="64" width="96" height="34" rx="4" fill="#1B2539" stroke="#CBD2DC" strokeOpacity="0.1" />
                    <rect x="212" y="64" width="94" height="34" rx="4" fill="#1B2539" stroke="#CBD2DC" strokeOpacity="0.1" />

                    <rect x="14" y="110" width="130" height="18" rx="4" fill="#1B2539" stroke="#CBD2DC" strokeOpacity="0.1" />
                    <rect x="158" y="110" width="148" height="18" rx="4" fill="#1B2539" stroke="#CBD2DC" strokeOpacity="0.1" />

                    {/* Animated Dashed Route Path */}
                    <motion.path
                      key={activeId}
                      d={
                        activeId === "nikah"
                          ? "M 54 122 L 54 57 L 198 57 L 198 30"
                          : "M 54 122 L 151 122 L 151 57 L 248 57 L 248 32"
                      }
                      fill="none"
                      stroke="#E2CCA5"
                      strokeWidth="2.5"
                      strokeDasharray="5 5"
                      strokeLinecap="round"
                      initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.1, ease: "easeOut" }}
                    />

                    {/* Start Origin Dot */}
                    <circle cx="54" cy="122" r="4.5" fill="#4B74C2" stroke="#FAF7F4" strokeWidth="1.5" />

                    {/* Destination Pin */}
                    <g transform={activeId === "nikah" ? "translate(198, 28)" : "translate(248, 30)"}>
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
                      <circle r="2.3" fill="#0F131B" />
                    </g>
                  </svg>

                  <div className="absolute bottom-2 right-2.5 rounded-full bg-[#0B0F17]/85 px-2.5 py-0.5 text-[10px] font-medium text-[#E2CCA5] border border-[#C6A87C]/30 inline-flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5" />
                    <span>{activeEvent.venueShortLocation}</span>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-xl border border-[#CBD2DC]/15 bg-[#FAF7F4] py-4 px-3 text-[#0F131B]">
                  <QRCodeSVG
                    value={activeEvent.mapsUrl}
                    size={128}
                    bgColor="#FAF7F4"
                    fgColor="#0F131B"
                    level="M"
                  />
                  <p className="mt-2 text-[11px] font-medium text-[#2F518F]">
                    Point any phone camera to open Google Maps
                  </p>
                </div>
              )}

              {/* Venue Address Summary */}
              <div className="mt-3 text-center">
                <p className="text-[11px] font-engraved tracking-[0.16em] uppercase text-[#E2CCA5]">
                  {activeEvent.dateDisplay} · {activeEvent.timeDisplay}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD2DC]">
                  {activeEvent.venueFullAddress}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 space-y-2.5">
              <a
                href={activeEvent.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#D9BCB4] via-[#E2CCA5] to-[#C6A87C] px-4 py-3.5 text-sm font-semibold text-[#0F131B] shadow-[0_10px_28px_rgba(226,204,165,0.25)] hover:brightness-105 transition-all"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75" />
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#CBD2DC]/25 bg-[#192132] px-3 py-2.5 text-xs font-medium text-[#FAF7F4] hover:border-[#E2CCA5]/60 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#A6B9C8]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>

                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#4B74C2]/45 bg-[#2F518F]/25 px-3 py-2.5 text-xs font-medium text-[#FAF7F4] hover:bg-[#2F518F]/45 transition-colors"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#CBD2DC]" />
                  <span>Share Pin</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
