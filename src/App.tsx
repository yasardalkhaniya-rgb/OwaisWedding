import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookHeart,
  Calendar,
  ChevronDown,
  ChevronUp,
  Home,
  MapPin,
  Volume2,
  VolumeX,
} from "lucide-react";
import { InvitationGate } from "./components/InvitationGate";
import { HeroSection } from "./components/HeroSection";
import { CalendarGallerySection } from "./components/CalendarGallerySection";
import { CeremonyFlipModal } from "./components/CeremonyFlipModal";
import { VenueSection } from "./components/VenueSection";
import { ClosingSection } from "./components/ClosingSection";
import { AmbientParticles } from "./components/ornaments/AmbientParticles";
import { ambientAudio } from "./utils/ambientAudio";
import { weddingConfig } from "./data/weddingConfig";

const TOTAL_PAGES = 4;
const PAGE_LABELS = ["Invite", "Dates", "Venue", "Duas"];

export const App: React.FC = () => {
  const [gateOpen, setGateOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [activePage, setActivePage] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [venueEventId, setVenueEventId] = useState<"nikah" | "walima">("nikah");
  const [ceremonyModal, setCeremonyModal] = useState<{
    isOpen: boolean;
    eventId: "nikah" | "walima";
  }>({ isOpen: false, eventId: "nikah" });

  const shouldReduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const lastWheelNavRef = useRef<number>(0);
  const pageContainerRef = useRef<HTMLDivElement | null>(null);

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_PAGES - 1, nextPage));
    if (clamped === activePage) return;
    setDirection(clamped > activePage ? 1 : -1);
    setActivePage(clamped);
  };

  // Pause Arabic wedding soundscape if guest leaves tab/app, resume only if enabled
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && ambientAudio.isPlaying()) {
        ambientAudio.stop();
      } else if (!document.hidden && audioEnabled && gateOpen && !ambientAudio.isPlaying()) {
        void ambientAudio.start();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      ambientAudio.stop();
    };
  }, [audioEnabled, gateOpen]);

  // Keyboard vertical navigation when no modal popup is open
  useEffect(() => {
    if (!gateOpen || ceremonyModal.isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToPage(activePage + 1);
      }
      if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToPage(activePage - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const handleStartAudio = async () => {
    if (!audioEnabled) {
      const started = await ambientAudio.start();
      setAudioEnabled(started);
    }
  };

  const handleEnterInvitation = async () => {
    setGateOpen(true);
    setActivePage(0);
    setDirection(1);
    if (!audioEnabled && !ambientAudio.isPlaying()) {
      const started = await ambientAudio.start();
      setAudioEnabled(started);
    }
  };

  const handleToggleAudio = async () => {
    if (audioEnabled) {
      ambientAudio.stop();
      setAudioEnabled(false);
    } else {
      const started = await ambientAudio.start();
      setAudioEnabled(started);
    }
  };

  const handleReplayGate = () => {
    ambientAudio.reset();
    setAudioEnabled(false);
    setGateOpen(false);
    setActivePage(0);
  };

  const handleOpenLocationFromCard = (eventId: "nikah" | "walima") => {
    setVenueEventId(eventId);
    goToPage(2);
  };

  const handleWheelNavigation = (e: React.WheelEvent<HTMLElement>) => {
    if (!gateOpen || ceremonyModal.isOpen) return;
    if (Math.abs(e.deltaY) < 28) return;

    const el = pageContainerRef.current;
    if (el && el.scrollHeight > el.clientHeight + 2) {
      const atTop = el.scrollTop <= 2;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
      if ((e.deltaY > 0 && !atBottom) || (e.deltaY < 0 && !atTop)) {
        return;
      }
    }

    const now = Date.now();
    if (now - lastWheelNavRef.current < 650) return;
    lastWheelNavRef.current = now;

    if (e.deltaY > 0) goToPage(activePage + 1);
    else goToPage(activePage - 1);
  };

  const pageVariants = {
    enter: (dir: number) =>
      shouldReduceMotion
        ? { opacity: 1 }
        : { y: dir > 0 ? 85 : -85, opacity: 0, scale: 0.985 },
    center: { y: 0, opacity: 1, scale: 1 },
    exit: (dir: number) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : { y: dir > 0 ? -85 : 85, opacity: 0, scale: 0.985 },
  };

  return (
    <div className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-[#060B14] sm:p-4">
      {/* Desktop atmospheric moonlit sapphire surround */}
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(47, 81, 143, 0.28) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(226, 204, 165, 0.14) 0%, transparent 48%)",
        }}
      />

      {/* Cinematic Ribbon & Moon Seal Cover */}
      <InvitationGate
        isOpen={gateOpen}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
        onStartAudio={() => void handleStartAudio()}
        onEnter={handleEnterInvitation}
      />

      {/* Centered Full-Viewport Vertically Paged Luxury Folio */}
      <main
        className="relative h-full sm:h-[min(860px,calc(100dvh-32px))] w-full max-w-[460px] overflow-hidden bg-[#0C182D] sm:rounded-[34px] sm:border sm:border-[#C6A87C]/40 sm:shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
        onWheel={handleWheelNavigation}
        onTouchStart={(e) => {
          if (!gateOpen || ceremonyModal.isOpen) return;
          touchStartX.current = e.touches[0].clientX;
          touchStartY.current = e.touches[0].clientY;
        }}
        onTouchEnd={(e) => {
          if (
            !gateOpen ||
            ceremonyModal.isOpen ||
            touchStartX.current === null ||
            touchStartY.current === null
          ) {
            return;
          }
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          const dy = e.changedTouches[0].clientY - touchStartY.current;
          touchStartX.current = null;
          touchStartY.current = null;

          if (Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx) * 1.15) {
            const el = pageContainerRef.current;
            if (el && el.scrollHeight > el.clientHeight + 2) {
              const atTop = el.scrollTop <= 2;
              const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
              if ((dy < 0 && !atBottom) || (dy > 0 && !atTop)) return;
            }
            if (dy < 0) goToPage(activePage + 1);
            else goToPage(activePage - 1);
          }
        }}
      >
        {/* Ambient drifting luminous pearls & champagne sparkles */}
        {gateOpen && <AmbientParticles />}

        {/* Top Bar: Active Page Pill + Floating Audio Toggle */}
        {gateOpen && (
          <div className="pointer-events-none absolute top-3.5 left-0 right-0 z-30 flex items-center justify-between px-3.5">
            <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#C6A87C]/45 bg-[#08101E]/85 backdrop-blur-md px-3 py-1.5 shadow-sm">
              <span className="font-engraved text-[9.5px] tracking-[0.18em] uppercase text-[#E2CCA5]">
                {activePage + 1} / {TOTAL_PAGES}
              </span>
              <span className="h-2.5 w-px bg-[#CBD2DC]/25" />
              <span className="text-[11px] font-medium text-[#FAF7F4]">
                {PAGE_LABELS[activePage]}
              </span>
            </div>

            <button
              type="button"
              onClick={handleToggleAudio}
              aria-label={audioEnabled ? "Mute Arabic wedding sound" : "Play Arabic wedding sound"}
              className="pointer-events-auto inline-flex h-9 items-center gap-1.5 rounded-full border border-[#C6A87C]/50 bg-[#172B4D]/88 backdrop-blur-md px-3 text-[11px] font-medium text-[#E2CCA5] shadow-md hover:bg-[#1F3864] transition-colors"
            >
              {audioEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                  <span>Sound On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-[#A6B9C8]" />
                  <span className="text-[#CBD2DC]">Muted</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Right-Edge Vertical Navigation Rail */}
        {gateOpen && (
          <aside
            aria-label="Vertical Page Navigation Rail"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-1.5 rounded-full border border-[#C6A87C]/35 bg-[#08101E]/85 backdrop-blur-md py-1.5 px-0.5 shadow-lg"
          >
            <button
              type="button"
              onClick={() => goToPage(activePage - 1)}
              disabled={activePage === 0}
              aria-label="Previous page (Up)"
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[#E2CCA5] transition-all ${
                activePage === 0
                  ? "opacity-25 cursor-not-allowed"
                  : "hover:bg-[#1D2F50] hover:scale-105"
              }`}
            >
              <ChevronUp className="w-3 h-3" />
            </button>

            <div className="flex flex-col items-center gap-1.5 py-0.5">
              {PAGE_LABELS.map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => goToPage(idx)}
                  aria-label={`Go to ${label} page (${idx + 1} of ${TOTAL_PAGES})`}
                  aria-current={activePage === idx ? "page" : undefined}
                  className={`w-1.5 rounded-full transition-all duration-300 ${
                    activePage === idx
                      ? "h-4 bg-[#E2CCA5]"
                      : "h-1.5 bg-[#CBD2DC]/45 hover:bg-[#CBD2DC]/85"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => goToPage(activePage + 1)}
              disabled={activePage === TOTAL_PAGES - 1}
              aria-label="Next page (Down)"
              className={`flex h-5 w-5 items-center justify-center rounded-full text-[#E2CCA5] transition-all ${
                activePage === TOTAL_PAGES - 1
                  ? "opacity-25 cursor-not-allowed"
                  : "hover:bg-[#1D2F50] hover:scale-105"
              }`}
            >
              <ChevronDown className="w-3 h-3" />
            </button>
          </aside>
        )}

        {/* Vertically Animated 4-Page Stage */}
        <div className="relative h-full w-full">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              ref={pageContainerRef}
              key={activePage}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full overflow-y-auto no-scrollbar"
            >
              {activePage === 0 && <HeroSection onNextPage={() => goToPage(1)} />}
              {activePage === 1 && (
                <CalendarGallerySection
                  onOpenCeremonyPopup={(eventId) =>
                    setCeremonyModal({ isOpen: true, eventId })
                  }
                />
              )}
              {activePage === 2 && (
                <VenueSection activeId={venueEventId} onSelectId={setVenueEventId} />
              )}
              {activePage === 3 && <ClosingSection onReplayGate={handleReplayGate} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom 4-Tab Easy-Access Vertical Page Bar (No Event Tab, No RSVP) */}
        {gateOpen && (
          <nav
            aria-label="Invitation Pages Navigation"
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-24px)] max-w-[420px] rounded-full border border-[#C6A87C]/45 bg-[#08101E]/92 backdrop-blur-md px-1.5 py-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.55)]"
          >
            <div className="grid grid-cols-4 gap-1 text-[10.5px] font-medium text-[#CBD2DC]">
              {[
                { idx: 0, label: "Invite", icon: Home },
                { idx: 1, label: "Dates", icon: Calendar },
                { idx: 2, label: "Venue", icon: MapPin },
                { idx: 3, label: "Duas", icon: BookHeart },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activePage === tab.idx;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    onClick={() => goToPage(tab.idx)}
                    aria-current={active ? "page" : undefined}
                    className={`flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 transition-all ${
                      active
                        ? "bg-gradient-to-r from-[#2F518F] to-[#1D3566] text-[#FAF7F4] shadow-sm"
                        : "hover:bg-[#14233E] hover:text-[#E2CCA5]"
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${active ? "text-[#E2CCA5]" : ""}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </main>

      {/* 3D Flip-Card PopUp Modal triggered from Nikah & Dawat-e-Walima tabs below Calendar */}
      <CeremonyFlipModal
        isOpen={ceremonyModal.isOpen}
        initialEventId={ceremonyModal.eventId}
        onClose={() => setCeremonyModal((prev) => ({ ...prev, isOpen: false }))}
        onOpenLocation={handleOpenLocationFromCard}
      />

      <span className="sr-only">
        {weddingConfig.couple.groomFirstName} and {weddingConfig.couple.brideFirstName} — Nikah and
        Walima Invitation
      </span>
    </div>
  );
};

export default App;
