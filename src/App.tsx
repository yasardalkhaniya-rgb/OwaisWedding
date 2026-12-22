import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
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
import { loadSavedRsvp, RsvpModal, type SavedRsvp } from "./components/RsvpModal";
import { AmbientParticles } from "./components/ornaments/AmbientParticles";
import { ambientAudio } from "./utils/ambientAudio";
import { weddingConfig } from "./data/weddingConfig";

const TOTAL_PAGES = 3;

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
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [savedRsvp, setSavedRsvp] = useState<SavedRsvp | null>(() => loadSavedRsvp());

  const shouldReduceMotion = useReducedMotion();
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const anyModalOpen = eventsModal.isOpen || locationModal.isOpen || rsvpOpen;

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

  // Keyboard navigation between pages when no modal is open
  useEffect(() => {
    if (!gateOpen || anyModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goToPage(activePage + 1);
      if (e.key === "ArrowLeft") goToPage(activePage - 1);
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

  const pageVariants = {
    enter: (dir: number) =>
      shouldReduceMotion
        ? { opacity: 1 }
        : { x: dir > 0 ? 90 : -90, opacity: 0, scale: 0.985 },
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : { x: dir > 0 ? -90 : 90, opacity: 0, scale: 0.985 },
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

      {/* Centered Full-Viewport Paged Luxury Folio */}
      <main
        className="relative h-full sm:h-[min(860px,calc(100dvh-32px))] w-full max-w-[460px] overflow-hidden bg-[#F7F3EE] sm:rounded-[34px] sm:border sm:border-[#C6A87C]/40 sm:shadow-[0_32px_90px_rgba(0,0,0,0.7)]"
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
          // Only trigger page swipe on clear horizontal gestures
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            if (dx < 0) goToPage(activePage + 1);
            else goToPage(activePage - 1);
          }
        }}
      >
        {/* Ambient drifting sapphire sequins & champagne flecks */}
        {gateOpen && (
          <AmbientParticles variant={activePage === 1 ? "dark" : "light"} />
        )}

        {/* Top Bar: Page Navigation Pills + Floating Audio Toggle */}
        {gateOpen && (
          <div className="pointer-events-none absolute top-3.5 left-0 right-0 z-30 flex items-center justify-between px-3.5">
            {/* Page Step Navigation Pills */}
            <div className="pointer-events-auto inline-flex items-center gap-0.5 rounded-full border border-[#C6A87C]/40 bg-[#0F131B]/85 backdrop-blur-md p-1 shadow-sm">
              {[
                { idx: 0, label: "Invite" },
                { idx: 1, label: "Dates" },
                { idx: 2, label: "Duas" },
              ].map((tab) => (
                <button
                  key={tab.idx}
                  type="button"
                  onClick={() => goToPage(tab.idx)}
                  aria-label={`Go to ${tab.label} page (${tab.idx + 1} of ${TOTAL_PAGES})`}
                  aria-current={activePage === tab.idx ? "page" : undefined}
                  className={`rounded-full px-2.5 py-1 text-[10.5px] font-medium transition-all duration-250 ${
                    activePage === tab.idx
                      ? "bg-[#E2CCA5] text-[#0F131B] font-semibold shadow-sm"
                      : "text-[#CBD2DC]/80 hover:text-[#FAF7F4]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Audio Toggle */}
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

        {/* Side Floating Left / Right Page Arrows */}
        {gateOpen && activePage > 0 && (
          <button
            type="button"
            onClick={() => goToPage(activePage - 1)}
            aria-label="Previous page"
            className="absolute left-1.5 top-1/2 -translate-y-1/2 z-30 flex h-7 w-7 items-center justify-center rounded-full border border-[#C6A87C]/55 bg-[#0F131B]/85 backdrop-blur-md text-[#E2CCA5] shadow-lg hover:scale-105 hover:bg-[#1D2537] transition-all"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
        )}

        {gateOpen && activePage < TOTAL_PAGES - 1 && (
          <button
            type="button"
            onClick={() => goToPage(activePage + 1)}
            aria-label="Next page"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 z-30 flex h-7 w-7 items-center justify-center rounded-full border border-[#C6A87C]/55 bg-[#0F131B]/85 backdrop-blur-md text-[#E2CCA5] shadow-lg hover:scale-105 hover:bg-[#1D2537] transition-all"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Paged Animated Stage (Internal scroll fallback only on ultra-short viewports) */}
        <div className="relative h-full w-full">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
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
                  onOpenRsvp={() => setRsvpOpen(true)}
                />
              )}
              {activePage === 2 && (
                <ClosingSection
                  onOpenRsvp={() => setRsvpOpen(true)}
                  onReplayGate={handleReplayGate}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom 5-Tab Interactive Navigation Bar */}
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
                onClick={() => setEventsModal({ isOpen: true, initialIndex: 0 })}
                className="flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 hover:bg-[#1D2536] hover:text-[#E2CCA5] transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Events</span>
              </button>

              <button
                type="button"
                onClick={() => setLocationModal({ isOpen: true, eventId: "nikah" })}
                className="flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 hover:bg-[#1D2536] hover:text-[#E2CCA5] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Location</span>
              </button>

              <button
                type="button"
                onClick={() => setRsvpOpen(true)}
                className="flex flex-col items-center justify-center gap-0.5 rounded-full bg-gradient-to-r from-[#2F518F] to-[#1D3566] py-1.5 text-[#FAF7F4] shadow-sm hover:brightness-110 transition-all"
              >
                {savedRsvp ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#E2CCA5]" />
                ) : (
                  <Heart className="w-3.5 h-3.5 text-[#E2CCA5]" />
                )}
                <span>{savedRsvp ? "RSVP'd" : "RSVP"}</span>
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

      <RsvpModal
        isOpen={rsvpOpen}
        onClose={() => setRsvpOpen(false)}
        onRsvpSaved={(rsvp) => setSavedRsvp(rsvp)}
      />

      <span className="sr-only">
        {weddingConfig.couple.groomFullName} and {weddingConfig.couple.brideFullName} — Nikah and
        Walima Invitation
      </span>
    </div>
  );
};

export default App;
