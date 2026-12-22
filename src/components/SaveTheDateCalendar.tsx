import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarPlus, ExternalLink, Heart, MailOpen, MapPin, Sparkles } from "lucide-react";
import { weddingConfig, type WeddingEvent } from "../data/weddingConfig";
import { buildGoogleCalendarUrl, downloadIcsFile } from "../utils/calendar";
import { BotanicalZariSprig } from "./ornaments/IslamicOrnaments";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface SaveTheDateCalendarProps {
  onOpenEvents: (initialIndex?: 0 | 1) => void;
  onOpenLocation: (eventId: "nikah" | "walima") => void;
  onOpenRsvp: () => void;
}

export const SaveTheDateCalendar: React.FC<SaveTheDateCalendarProps> = ({
  onOpenEvents,
  onOpenLocation,
  onOpenRsvp,
}) => {
  const [selectedEventId, setSelectedEventId] = useState<"nikah" | "walima">("nikah");
  const shouldReduceMotion = useReducedMotion();

  const { leadingBlanks, daysInMonth } = useMemo(() => {
    const firstDayIndex = new Date(2027, 0, 1).getDay(); // 5 (Friday)
    const totalDays = new Date(2027, 1, 0).getDate(); // 31
    return {
      leadingBlanks: Array.from({ length: firstDayIndex }),
      daysInMonth: Array.from({ length: totalDays }, (_, i) => i + 1),
    };
  }, []);

  const activeEvent: WeddingEvent =
    selectedEventId === "nikah" ? weddingConfig.events.nikah : weddingConfig.events.walima;

  return (
    <section
      aria-label="Save the Date January 2027 and Interactive Action Hub"
      className="relative min-h-full flex flex-col justify-between overflow-hidden bg-[#0F131B] silk-grain px-9 pt-13 pb-21 text-[#FAF7F4]"
    >
      {/* Ambient sapphire & rosewater glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(circle at 85% 18%, rgba(47, 81, 143, 0.28) 0%, transparent 55%), radial-gradient(circle at 12% 85%, rgba(217, 188, 180, 0.16) 0%, transparent 50%)",
        }}
      />

      {/* Mughal Arch Hairline Frame */}
      <div className="pointer-events-none absolute inset-3 rounded-[24px] border border-[#C6A87C]/25" />

      {/* Corner botanical embroidery */}
      <div className="pointer-events-none absolute -right-8 -top-6 opacity-35">
        <BotanicalZariSprig className="w-36 h-36" variant="groom" flip />
      </div>

      {/* Header */}
      <div className="relative z-10 text-center">
        <span className="font-engraved text-[10px] tracking-[0.28em] uppercase text-[#C6A87C]">
          Inshallah · Save The Dates
        </span>
        <h2 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#FAF7F4]">
          January <span className="italic text-[#E2CCA5]">2027</span>
        </h2>
      </div>

      {/* Interactive Calendar Card */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 my-auto rounded-[22px] border border-[#C6A87C]/30 bg-[#151B27]/92 p-3.5 sm:p-4 shadow-[0_18px_45px_rgba(0,0,0,0.45)] backdrop-blur-sm"
      >
        <div className="grid grid-cols-7 gap-1 pb-2 border-b border-[#CBD2DC]/15 text-center">
          {WEEKDAYS.map((day) => (
            <span
              key={day}
              className="font-engraved text-[9.5px] tracking-[0.12em] uppercase text-[#9AA8B8]"
            >
              {day}
            </span>
          ))}
        </div>

        <div className="mt-2 grid grid-cols-7 gap-1 text-center">
          {leadingBlanks.map((_, idx) => (
            <div key={`blank-${idx}`} className="h-8" aria-hidden="true" />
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
                  onClick={() => setSelectedEventId(isNikah ? "nikah" : "walima")}
                  aria-pressed={isSelected}
                  aria-label={
                    isNikah
                      ? "January 10, 2027 — The Nikah"
                      : "January 11, 2027 — Dawat-e-Walima"
                  }
                  className={`relative flex h-8 flex-col items-center justify-center rounded-lg text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2CCA5] ${
                    isNikah
                      ? isSelected
                        ? "bg-gradient-to-br from-[#D9BCB4] via-[#E2CCA5] to-[#C6A87C] text-[#0F131B] shadow-[0_0_16px_rgba(226,204,165,0.5)] scale-105"
                        : "border border-[#D9BCB4]/70 bg-[#D9BCB4]/20 text-[#FAF7F4]"
                      : isSelected
                        ? "bg-gradient-to-br from-[#3B63B0] via-[#2F518F] to-[#1D3566] text-[#FAF7F4] ring-1 ring-[#CBD2DC]/80 shadow-[0_0_18px_rgba(75,116,194,0.6)] scale-105"
                        : "border border-[#4B74C2]/70 bg-[#2F518F]/25 text-[#CBD2DC]"
                  }`}
                >
                  <span className="leading-none">{day}</span>
                  <span
                    className={`text-[6.5px] uppercase tracking-wider leading-none mt-0.5 ${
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
                className="flex h-8 items-center justify-center rounded-lg text-[11.5px] text-[#CBD2DC]/70"
              >
                {day}
              </div>
            );
          })}
        </div>

        {/* Active Day Details & Calendar Actions */}
        <div className="mt-3 rounded-xl border border-[#CBD2DC]/15 bg-[#0D121B]/90 px-3 py-2.5 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-engraved tracking-[0.16em] uppercase text-[#E2CCA5]">
                {activeEvent.label} · {activeEvent.calendarDay} Jan 2027
              </p>
              <p className="text-xs font-semibold text-[#FAF7F4]">{activeEvent.timeDisplay}</p>
              <p className="text-[11px] text-[#A6B9C8]">{activeEvent.venueName}</p>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => downloadIcsFile(activeEvent)}
                aria-label={`Download ICS calendar for ${activeEvent.label}`}
                className="inline-flex items-center gap-1 rounded-lg border border-[#C6A87C]/45 bg-[#C6A87C]/15 px-2 py-1 text-[10px] font-medium text-[#E2CCA5] hover:bg-[#C6A87C]/25 transition-colors"
              >
                <CalendarPlus className="w-3 h-3" />
                <span>.ICS</span>
              </button>
              <a
                href={buildGoogleCalendarUrl(activeEvent)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Add ${activeEvent.label} to Google Calendar`}
                className="inline-flex items-center gap-1 rounded-lg border border-[#CBD2DC]/25 bg-[#1D2537] px-2 py-1 text-[10px] font-medium text-[#FAF7F4] hover:border-[#4B74C2] transition-colors"
              >
                <span>Cal</span>
                <ExternalLink className="w-2.5 h-2.5 text-[#A6B9C8]" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Sunnah Nikah Dua (Distinct from Bride's copy) */}
      <div className="relative z-10 text-center my-1.5">
        <p dir="rtl" className="font-arabic text-base text-[#E2CCA5]">
          {weddingConfig.verses.sunnahDuaArabic}
        </p>
        <p className="mt-0.5 font-display italic text-[13px] text-[#CBD2DC]/85 leading-snug">
          &ldquo;{weddingConfig.verses.sunnahDuaTranslation}&rdquo;
        </p>
      </div>

      {/* 3 Interactive Circular Medallion Tabs (Events · Location · RSVP) */}
      <div className="relative z-10">
        <div className="grid grid-cols-3 gap-3 max-w-[310px] mx-auto">
          {[
            {
              id: "events",
              label: selectedEventId === "nikah" ? "Nikah" : "Walima",
              sub: "Events",
              icon: Sparkles,
              accent: "from-[#D9BCB4] via-[#E2CCA5] to-[#C6A87C] text-[#0F131B]",
              onClick: () => onOpenEvents(selectedEventId === "nikah" ? 0 : 1),
            },
            {
              id: "location",
              label: "Location",
              sub: "Map & QR",
              icon: MapPin,
              accent: "from-[#3B63B0] via-[#2F518F] to-[#1D3566] text-[#FAF7F4]",
              onClick: () => onOpenLocation(selectedEventId),
            },
            {
              id: "rsvp",
              label: "RSVP",
              sub: "Reply",
              icon: MailOpen,
              accent: "from-[#222B3E] via-[#171E2E] to-[#101521] text-[#E2CCA5]",
              onClick: onOpenRsvp,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <motion.button
                key={tab.id}
                type="button"
                whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.94 }}
                onClick={tab.onClick}
                className="group flex flex-col items-center focus:outline-none"
              >
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#C6A87C]/65 p-1 shadow-[0_8px_22px_rgba(0,0,0,0.45)] group-hover:border-[#E2CCA5] transition-colors">
                  <div
                    className={`flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br ${tab.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <span className="mt-1.5 font-display text-sm font-semibold text-[#FAF7F4] group-hover:text-[#E2CCA5] transition-colors">
                  {tab.label}
                </span>
                <span className="text-[9.5px] font-engraved tracking-[0.16em] uppercase text-[#9AA8B8]">
                  {tab.sub}
                </span>
              </motion.button>
            );
          })}
        </div>

        <p className="mt-2 text-center font-display italic text-xs text-[#A6B9C8] inline-flex w-full items-center justify-center gap-1">
          <Heart className="w-3 h-3 text-[#D9BCB4]" />
          <span>Click any emblem above to interact</span>
        </p>
      </div>
    </section>
  );
};
