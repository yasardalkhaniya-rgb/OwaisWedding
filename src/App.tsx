import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookHeart,
  Calendar,
  ChevronDown,
  ChevronUp,
  Home,
  MapPin,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import { InvitationGate } from "./components/InvitationGate";
import { HeroSection } from "./components/HeroSection";
import { SaveTheDateCalendar } from "./components/SaveTheDateCalendar";
import { ClosingSection } from "./components/ClosingSection";
import { EventsCarouselModal } from "./components/EventsCarouselModal";
import { LocationModal } from "./components/LocationModal";
import { AmbientParticles } from "./components/ornaments/AmbientParticles";
import { ambientAudio } from "./utils/ambientAudio";
import { weddingConfig } from "./data/weddingConfig";

const TOTAL_PAGES = 3;
const PAGE_LABELS = ["Invite", "Dates", "Duas"];

export const App: React.FC = () => {
  const [gateOpen, setGateOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [activePage, setActivePage] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [eventsModal, setEventsModal] = useState<{
    isOpen: boolean;
    initialIndex: 0 | 1;
  }>({ isOpen: false, initialIndex: 0 });
  const [locationModal, setLocationModal] = useState<{
    isOpen: boolean;
    eventId: "nikah" | "walima";
  }>({ isOpen: false, eventId: "nikah" });

  const shouldReduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const lastWheelNavRef = useRef<number>(0);
  const pageContainerRef = useRef<HTMLDivElement | null>(null);

  const anyModalOpen = eventsModal.isOpen || locationModal.isOpen;

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_PAGES - 1, nextPage));
    if (clamped === activePage) return;
    setDirection(clamped > activePage ? 1 : -1);
    setActivePage(clamped);
  };

  // Pause gentle ambient soundscape if guest leaves tab/app, resume only if enabled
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

  // Keyboard vertical navigation between pages when no modal is open
  useEffect(() => {
    if (!gateOpen || anyModalOpen) return;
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

  const handleEnterInvitation = async (withAudio: boolean) => {
    setGateOpen(true);
    setActivePage(0);
    setDirection(1);
    if (withAudio) {
      const started = await ambientAudio.start();
      setAudioEnabled(started);
    } else {
      ambientAudio.stop();
      setAudioEnabled(false);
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
    ambientAudio.stop();
    setAudioEnabled(false);
    setGateOpen(false);
    setActivePage(0);
  };

  const handleWheelNavigation = (e: React.WheelEvent<HTMLElement>) => {
    if (!gateOpen || anyModalOpen) return;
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
    <div className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-[#0B0E14] sm:p-4">
      {/* Desktop atmospheric sapphire & rosewater surround */}
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(47, 81, 143, 0.25) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(217, 188, 180, 0.16) 0%, transparent 48%)",
        }}
      />

      {/* Cinematic Entry Gate */}
      <InvitationGate isOpen={gateOpen} onEnter={handleEnterInvitation} />

      {/* Centered Full-Viewport Vertically Paged Luxury Folio */}
      <main
        className="relative h-full sm:h-[min(860px,calc(100dvh-32px))] w-full max-w-[460px] overflow-hidden bg-[#F7F3EE] sm:rounded-[34px] sm:border sm:border-[#C6A87C]/40 sm:shadow-[0_32px_90px_rgba(0,0,0,0.7)]"
        onWheel={handleWheelNavigation}
        onTouchStart={(e) => {
          if (!gateOpen || anyModalOpen) return;
          touchStartX.current = e.touches[0].clientX;
          touchStartY.current = e.touches[0].clientY;
        }}
        onTouchEnd={(e) => {
          if (!gateOpen || anyModalOpen || touchStartX.current === null || touchStartY.current === null) {
            return;
          }
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          const dy = e.changedTouches[0].clientY - touchStartY.current;
          touchStartX.current = null;
          touchStartY.current = null;

          // Clear vertical swipe navigates vertically between pages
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
        {/* Ambient drifting sapphire sequins & champagne flecks */}
        {gateOpen && (
          <AmbientParticles variant={activePage === 1 ? "dark" : "light"} />
        )}

        {/* Top Bar: Active Page Pill + Floating Audio Toggle */}
        {gateOpen && (
          <div className="pointer-events-none absolute top-3.5 left-0 right-0 z-30 flex items-center justify-between px-3.5">
            <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-[#C6A87C]/40 bg-[#0F131B]/85 backdrop-blur-md px-3 py-1.5 shadow-sm">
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
              aria-label={audioEnabled ? "Mute ambient soundscape" : "Play ambient soundscape"}
              className="pointer-events-auto inline-flex h-8 items-center gap-1.5 rounded-full border border-[#C6A87C]/45 bg-[#0F131B]/88 backdrop-blur-md px-3 text-[11px] font-medium text-[#E2CCA5] shadow-md hover:bg-[#171E2E] transition-colors"
            >
              {audioEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                  <span>Audio On</span>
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

        {/* Right-Edge Vertical Navigation Rail (Up / Page Dots / Down) */}
        {gateOpen && (
          <aside
            aria-label="Vertical Page Navigation Rail"
            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-2 rounded-full border border-[#C6A87C]/40 bg-[#0F131B]/85 backdrop-blur-md py-2 px-1 shadow-lg"
          >
            <button
              type="button"
              onClick={() => goToPage(activePage - 1)}
              disabled={activePage === 0}
              aria-label="Previous page (Up)"
              className={`flex h-6 w-6 items-center justify-center rounded-full text-[#E2CCA5] transition-all ${
                activePage === 0
                  ? "opacity-25 cursor-not-allowed"
                  : "hover:bg-[#1D2537] hover:scale-105"
              }`}
            >
              <ChevronUp className="w-3.5 h-3.5" />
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
                      ? "h-5 bg-[#E2CCA5]"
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
              className={`flex h-6 w-6 items-center justify-center rounded-full text-[#E2CCA5] transition-all ${
                activePage === TOTAL_PAGES - 1
                  ? "opacity-25 cursor-not-allowed"
                  : "hover:bg-[#1D2537] hover:scale-105"
              }`}
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </aside>
        )}

        {/* Vertically Animated Stage */}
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
                <SaveTheDateCalendar
                  onOpenEvents={(initialIndex = 0) =>
                    setEventsModal({ isOpen: true, initialIndex })
                  }
                  onOpenLocation={(eventId) => setLocationModal({ isOpen: true, eventId })}
                />
              )}
              {activePage === 2 && <ClosingSection onReplayGate={handleReplayGate} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom 5-Tab Quick-Access Bar (Zero RSVP) */}
        {gateOpen && (
          <nav
            aria-label="Invitation Page and Action Tabs"
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 w-[calc(100%-24px)] max-w-[432px] rounded-full border border-[#C6A87C]/45 bg-[#0F131B]/92 backdrop-blur-md px-1.5 py-1.5 shadow-[0_14px_36px_rgba(0,0,0,0.55)]"
          >
            <div className="grid grid-cols-5 gap-0.5 text-[10.5px] font-medium text-[#CBD2DC]">
              <button
                type="button"
                onClick={() => goToPage(0)}
                aria-current={activePage === 0 ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 transition-colors ${
                  activePage === 0
                    ? "bg-[#E2CCA5]/18 text-[#E2CCA5]"
                    : "hover:bg-[#1D2536] hover:text-[#FAF7F4]"
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                <span>Invite</span>
              </button>

              <button
                type="button"
                onClick={() => goToPage(1)}
                aria-current={activePage === 1 ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 transition-colors ${
                  activePage === 1
                    ? "bg-[#E2CCA5]/18 text-[#E2CCA5]"
                    : "hover:bg-[#1D2536] hover:text-[#FAF7F4]"
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Dates</span>
              </button>

              <button
                type="button"
                onClick={() => goToPage(2)}
                aria-current={activePage === 2 ? "page" : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 transition-colors ${
                  activePage === 2
                    ? "bg-[#E2CCA5]/18 text-[#E2CCA5]"
                    : "hover:bg-[#1D2536] hover:text-[#FAF7F4]"
                }`}
              >
                <BookHeart className="w-3.5 h-3.5" />
                <span>Duas</span>
              </button>

              <button
                type="button"
                onClick={() => setEventsModal({ isOpen: true, initialIndex: 0 })}
                className="flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 hover:bg-[#1D2536] hover:text-[#E2CCA5] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Events</span>
              </button>

              <button
                type="button"
                onClick={() => setLocationModal({ isOpen: true, eventId: "nikah" })}
                className="flex flex-col items-center justify-center gap-0.5 rounded-full bg-gradient-to-r from-[#2F518F] to-[#1D3566] py-1.5 text-[#FAF7F4] shadow-sm hover:brightness-110 transition-all"
              >
                <MapPin className="w-3.5 h-3.5 text-[#E2CCA5]" />
                <span>Location</span>
              </button>
            </div>
          </nav>
        )}
      </main>

      {/* Interactive Modals */}
      <EventsCarouselModal
        isOpen={eventsModal.isOpen}
        initialIndex={eventsModal.initialIndex}
        onClose={() => setEventsModal((prev) => ({ ...prev, isOpen: false }))}
        onOpenLocation={(eventId) => setLocationModal({ isOpen: true, eventId })}
      />

      <LocationModal
        isOpen={locationModal.isOpen}
        initialEventId={locationModal.eventId}
        onClose={() => setLocationModal((prev) => ({ ...prev, isOpen: false }))}
      />

      <span className="sr-only">
        {weddingConfig.couple.groomFirstName} and {weddingConfig.couple.brideFirstName} — Nikah and
        Walima Invitation
      </span>
    </div>
  );
};

export default App;
