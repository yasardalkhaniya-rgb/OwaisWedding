import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, HeartHandshake, MessageCircle, Phone, Send, Users, X } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import {
  isPlaceholderPhone,
  sanitizeDialNumber,
  sanitizeWhatsAppDigits,
} from "../utils/calendar";

export interface SavedRsvp {
  guestName: string;
  guestCount: number;
  attending: "both" | "nikah" | "walima" | "duas";
  message: string;
  updatedAt: string;
}

const STORAGE_KEY = "owais_fatima_rsvp_v1";

export function loadSavedRsvp(): SavedRsvp | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedRsvp;
  } catch {
    return null;
  }
}

interface RsvpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRsvpSaved: (rsvp: SavedRsvp) => void;
}

const ATTENDING_OPTIONS: { id: SavedRsvp["attending"]; label: string; sub: string }[] = [
  { id: "both", label: "Both Ceremonies", sub: "Nikah & Walima" },
  { id: "nikah", label: "The Nikah Only", sub: "Sun, 10 Jan" },
  { id: "walima", label: "Walima Only", sub: "Mon, 11 Jan" },
  { id: "duas", label: "Sending Duas", sub: "Joining in prayer" },
];

export const RsvpModal: React.FC<RsvpModalProps> = ({ isOpen, onClose, onRsvpSaved }) => {
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState(2);
  const [attending, setAttending] = useState<SavedRsvp["attending"]>("both");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const saved = loadSavedRsvp();
    if (saved) {
      setGuestName(saved.guestName);
      setGuestCount(saved.guestCount);
      setAttending(saved.attending);
      setMessage(saved.message);
      setSubmitted(true);
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const attendingText =
    ATTENDING_OPTIONS.find((opt) => opt.id === attending)?.label ?? "Both Ceremonies";

  const formattedRsvpMessage = [
    `Assalamu Alaikum wa Rahmatullahi wa Barakatuh,`,
    ``,
    `*RSVP for ${weddingConfig.couple.groomFirstName} & ${weddingConfig.couple.brideFirstName}'s Wedding*`,
    `• *Guest Name:* ${guestName.trim() || "Guest"}`,
    `• *Attendance:* ${attendingText}`,
    attending === "duas" ? null : `• *Guests Attending:* ${guestCount}`,
    message.trim() ? `• *Dua / Message:* "${message.trim()}"` : null,
    ``,
    `JazakAllahu Khairan — Looking forward to celebrating with the Petiwala Family!`,
  ]
    .filter(Boolean)
    .join("\n");

  const primaryContact = weddingConfig.contacts[0];
  const hasRealPrimaryPhone = primaryContact && !isPlaceholderPhone(primaryContact.phone);
  const whatsappUrl = hasRealPrimaryPhone
    ? `https://wa.me/${sanitizeWhatsAppDigits(primaryContact.phone)}?text=${encodeURIComponent(formattedRsvpMessage)}`
    : `https://wa.me/?text=${encodeURIComponent(formattedRsvpMessage)}`;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setErrorMsg("Please enter your name or family name.");
      return;
    }
    setErrorMsg("");
    const payload: SavedRsvp = {
      guestName: guestName.trim(),
      guestCount: attending === "duas" ? 0 : guestCount,
      attending,
      message: message.trim(),
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota restrictions
    }
    setSubmitted(true);
    onRsvpSaved(payload);
  };

  const handleCopyRsvp = async () => {
    try {
      await navigator.clipboard.writeText(formattedRsvpMessage);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="rsvp-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#06080D]/80 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rsvp-modal-title"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 30, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[460px] rounded-t-[28px] sm:rounded-[28px] border border-[#C6A87C]/35 bg-[#FAF7F4] text-[#1A2130] p-5 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.55)] max-h-[92dvh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-engraved text-[10px] tracking-[0.24em] uppercase text-[#2F518F] font-semibold">
                  Petiwala Family Hospitality
                </p>
                <h2 id="rsvp-modal-title" className="mt-1 font-display text-3xl font-semibold text-[#0F131B]">
                  RSVP &amp; Warm Duas
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close RSVP dialog"
                className="rounded-full border border-[#C6A87C]/35 bg-[#EFE8E0] p-2 text-[#4B5362] hover:text-[#0F131B] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-[#C6A87C]/45 bg-gradient-to-br from-[#0F131B] to-[#1A2334] p-5 text-[#FAF7F4] shadow-md">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#E2CCA5]/15 border border-[#E2CCA5]/40 px-3 py-1 text-[11px] font-medium text-[#E2CCA5]">
                    <Check className="w-3.5 h-3.5" />
                    <span>RSVP Saved · JazakAllahu Khairan</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold">
                    Thank you, {guestName}
                  </h3>
                  <p className="mt-1 text-xs text-[#CBD2DC]">
                    {attendingText}
                    {attending !== "duas" ? ` · ${guestCount} ${guestCount === 1 ? "Guest" : "Guests"}` : ""}
                  </p>
                  {message.trim() && (
                    <p className="mt-2.5 rounded-xl bg-[#FAF7F4]/8 px-3 py-2 font-display italic text-base text-[#E2CCA5]">
                      &ldquo;{message.trim()}&rdquo;
                    </p>
                  )}
                </div>

                {/* Send via WhatsApp & Copy */}
                <div className="space-y-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2F518F] px-4 py-3.5 text-sm font-semibold text-[#FAF7F4] shadow-[0_8px_24px_rgba(47,81,143,0.3)] hover:bg-[#234075] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {hasRealPrimaryPhone
                        ? `Send RSVP to ${primaryContact.name} on WhatsApp`
                        : "Share RSVP via WhatsApp"}
                    </span>
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopyRsvp}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#C6A87C]/45 bg-[#F2EBE3] px-3 py-2.5 text-xs font-medium text-[#1A2130] hover:bg-[#E9DFD3] transition-colors"
                    >
                      {copiedMsg ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#5E7080]" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#7E94A6]/40 bg-white px-3 py-2.5 text-xs font-medium text-[#455B6D] hover:bg-[#F5F7F9] transition-colors"
                    >
                      <span>Edit RSVP</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleConfirm} className="mt-4 space-y-4">
                {/* Guest Name */}
                <div>
                  <label
                    htmlFor="rsvp-guest-name"
                    className="block text-[11px] font-engraved tracking-[0.16em] uppercase text-[#5E7080] mb-1.5"
                  >
                    Your Name / Family Name
                  </label>
                  <input
                    id="rsvp-guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Tariq Sheikh & Family"
                    className="w-full rounded-xl border border-[#C6A87C]/45 bg-white px-3.5 py-2.5 text-sm text-[#0F131B] placeholder:text-[#9AA5B1] focus:border-[#2F518F] focus:outline-none focus:ring-2 focus:ring-[#2F518F]/20"
                  />
                </div>

                {/* Attendance Options */}
                <div>
                  <span className="block text-[11px] font-engraved tracking-[0.16em] uppercase text-[#5E7080] mb-1.5">
                    Kindly Confirm Attendance
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {ATTENDING_OPTIONS.map((opt) => {
                      const active = attending === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAttending(opt.id)}
                          aria-pressed={active}
                          className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                            active
                              ? "border-[#2F518F] bg-[#0F131B] text-[#FAF7F4] shadow-sm"
                              : "border-[#C6A87C]/35 bg-white text-[#1A2130] hover:border-[#C6A87C]"
                          }`}
                        >
                          <div className="text-xs font-semibold">{opt.label}</div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              active ? "text-[#E2CCA5]" : "text-[#6D7888]"
                            }`}
                          >
                            {opt.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Guest Count */}
                {attending !== "duas" && (
                  <div>
                    <span className="block text-[11px] font-engraved tracking-[0.16em] uppercase text-[#5E7080] mb-1.5">
                      Number of Guests
                    </span>
                    <div className="flex items-center justify-between rounded-xl border border-[#C6A87C]/40 bg-white px-3.5 py-2">
                      <span className="inline-flex items-center gap-2 text-xs text-[#4B5362]">
                        <Users className="w-4 h-4 text-[#2F518F]" />
                        <span>Total attending in your party</span>
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                          aria-label="Decrease guest count"
                          className="h-8 w-8 rounded-lg border border-[#C6A87C]/40 bg-[#FAF7F4] text-sm font-semibold hover:bg-[#EFE8E0]"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm font-semibold tabular-nums">
                          {guestCount}
                        </span>
                        <button
                          type="button"
                          onClick={() => setGuestCount((c) => Math.min(15, c + 1))}
                          aria-label="Increase guest count"
                          className="h-8 w-8 rounded-lg border border-[#C6A87C]/40 bg-[#FAF7F4] text-sm font-semibold hover:bg-[#EFE8E0]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Dua / Blessing Message */}
                <div>
                  <label
                    htmlFor="rsvp-dua"
                    className="block text-[11px] font-engraved tracking-[0.16em] uppercase text-[#5E7080] mb-1.5"
                  >
                    Leave a Dua or Note for Owais &amp; Fatima (Optional)
                  </label>
                  <textarea
                    id="rsvp-dua"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="BarakAllahu Lakuma wa Baraka Alaikuma..."
                    className="w-full rounded-xl border border-[#C6A87C]/45 bg-white px-3.5 py-2 text-sm text-[#0F131B] placeholder:text-[#9AA5B1] focus:border-[#2F518F] focus:outline-none focus:ring-2 focus:ring-[#2F518F]/20 resize-none"
                  />
                </div>

                {errorMsg && <p className="text-xs font-medium text-rose-700">{errorMsg}</p>}

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0F131B] via-[#1C273D] to-[#2F518F] px-4 py-3.5 text-sm font-semibold text-[#FAF7F4] shadow-[0_10px_25px_rgba(15,19,27,0.25)] hover:brightness-110 transition-all"
                >
                  <Send className="w-4 h-4 text-[#E2CCA5]" />
                  <span>Confirm Attendance &amp; Prepare WhatsApp</span>
                </button>
              </form>
            )}

            {/* Direct Family Contacts Section */}
            <div className="mt-5 pt-4 border-t border-[#C6A87C]/30">
              <div className="flex items-center gap-1.5 text-[10px] font-engraved tracking-[0.2em] uppercase text-[#5E7080] mb-2.5">
                <HeartHandshake className="w-3.5 h-3.5 text-[#2F518F]" />
                <span>Groom&apos;s Family Contacts</span>
              </div>

              <div className="space-y-2">
                {weddingConfig.contacts.map((contact, index) => {
                  const placeholder = isPlaceholderPhone(contact.phone);
                  return (
                    <div
                      key={`${contact.name}-${index}`}
                      className="flex items-center justify-between rounded-xl border border-[#C6A87C]/30 bg-white px-3.5 py-2.5"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#0F131B]">{contact.name}</p>
                        <p className="text-[11px] text-[#6D7888] tabular-nums">
                          {placeholder ? "Phone to be updated in config" : contact.phone}
                        </p>
                      </div>

                      {placeholder ? (
                        <span className="rounded-full bg-[#EFE8E0] px-2.5 py-1 text-[10px] font-medium text-[#7C6A55]">
                          Pending #
                        </span>
                      ) : (
                        <div className="flex items-center gap-1.5">
                          <a
                            href={`tel:${sanitizeDialNumber(contact.phone)}`}
                            className="inline-flex items-center gap-1 rounded-full bg-[#0F131B] px-2.5 py-1 text-[11px] font-medium text-[#FAF7F4] hover:bg-[#2F518F]"
                          >
                            <Phone className="w-3 h-3" />
                            <span>Call</span>
                          </a>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
