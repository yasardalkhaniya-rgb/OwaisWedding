import React, { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { InvitationGate } from "./components/InvitationGate";
import { HeroSection } from "./components/HeroSection";
import { CalendarGallerySection } from "./components/CalendarGallerySection";
import { CeremonyFlipModal } from "./components/CeremonyFlipModal";
import { VenueSection } from "./components/VenueSection";
import { ClosingSection } from "./components/ClosingSection";
import { Atmospheric3DBackdrop } from "./components/ornaments/Atmospheric3DBackdrop";
import { WavyScrollDivider } from "./components/ornaments/Typography3D";
import { ambientAudio } from "./utils/ambientAudio";
import { weddingConfig } from "./data/weddingConfig";

export const App: React.FC = () => {
  const [gateOpen, setGateOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [venueEventId, setVenueEventId] = useState<"nikah" | "walima">("nikah");
  const [ceremonyModal, setCeremonyModal] = useState<{
    isOpen: boolean;
    eventId: "nikah" | "walima";
  }>({ isOpen: false, eventId: "nikah" });

  // Lock page scrolling while entry gate or ceremony modal is open
  useEffect(() => {
    const shouldLock = !gateOpen || ceremonyModal.isOpen;
    document.body.style.overflow = shouldLock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [gateOpen, ceremonyModal.isOpen]);

  // Pause wedding nasheed when browser tab goes hidden, resume only if active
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

  const handleStartAudio = async () => {
    if (!audioEnabled) {
      const started = await ambientAudio.start();
      setAudioEnabled(started);
    }
  };

  const handleEnterInvitation = async () => {
    setGateOpen(true);
    window.scrollTo({ top: 0, behavior: "auto" });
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
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleScrollToDates = () => {
    document.getElementById("dates-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOpenVenueFromCard = (eventId: "nikah" | "walima") => {
    setVenueEventId(eventId);
    window.setTimeout(() => {
      document.getElementById("venue-section")?.scrollIntoView({ behavior: "smooth" });
    }, 180);
  };

  return (
    <div className="relative min-h-dvh w-full bg-[#08120D] sm:py-5 sm:px-4">
      {/* Desktop atmospheric dark pista & warm ivory surround */}
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(45, 84, 64, 0.34) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(234, 224, 200, 0.14) 0%, transparent 48%)",
        }}
      />

      {/* Cinematic Ribbon & Moon Seal Entry Cover */}
      <InvitationGate
        isOpen={gateOpen}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
        onStartAudio={() => void handleStartAudio()}
        onEnter={handleEnterInvitation}
      />

      {/* Persistent Top-Right Floating Audio Toggle */}
      {gateOpen && (
        <div className="pointer-events-none fixed inset-x-0 top-4 sm:top-9 z-40 mx-auto flex max-w-[460px] justify-end px-4">
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-label={audioEnabled ? "Mute Wedding Nasheed" : "Play Wedding Nasheed"}
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-lg border border-[#EAE0C8]/50 bg-[#183526]/88 backdrop-blur-md text-[#FAF6EB] shadow-[0_6px_20px_rgba(0,0,0,0.45)] hover:bg-[#234B36] transition-colors cursor-pointer"
          >
            {audioEnabled ? (
              <Volume2 className="w-4 h-4 animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#C4D2C7]" />
            )}
          </button>
        </div>
      )}

      {/* Single Continuous Scroll Luxury Invitation Column in Dark Pista Green & Ivory */}
      <main className="relative mx-auto w-full max-w-[460px] min-h-dvh overflow-x-clip bg-[#0E1F16] bg-gradient-to-b from-[#0E1F16] via-[#152D21] to-[#0B1912] sm:rounded-[34px] sm:border sm:border-[#EAE0C8]/40 sm:shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
        {/* Silk grain overlay separated from gradient */}
        <div className="pointer-events-none absolute inset-0 silk-grain z-0" />

        {/* Multi-depth 3D Background Parallax Layer (Clouds, Moon, Astrolabe Rings, Pearls) */}
        {gateOpen && <Atmospheric3DBackdrop />}

        {/* Continuous Hairline Mughal Frame inside the scroll card */}
        <div className="pointer-events-none absolute inset-3 rounded-[26px] border border-[#EAE0C8]/25 z-10" />

        <HeroSection gateOpen={gateOpen} onScrollNext={handleScrollToDates} />

        <WavyScrollDivider />

        <CalendarGallerySection
          onOpenCeremonyPopup={(eventId) =>
            setCeremonyModal({ isOpen: true, eventId })
          }
        />

        <WavyScrollDivider />

        <VenueSection activeId={venueEventId} onSelectId={setVenueEventId} />

        <WavyScrollDivider />

        <ClosingSection onReplayGate={handleReplayGate} />
      </main>

      {/* 3D Flip-Card PopUp Modal triggered from The Nikah & Dawat-e-Walima tabs below Calendar */}
      <CeremonyFlipModal
        isOpen={ceremonyModal.isOpen}
        initialEventId={ceremonyModal.eventId}
        onClose={() => setCeremonyModal((prev) => ({ ...prev, isOpen: false }))}
        onOpenLocation={handleOpenVenueFromCard}
      />

      <span className="sr-only">
        {weddingConfig.couple.groomFirstName} and {weddingConfig.couple.brideFirstName} — Nikah and
        Walima Invitation
      </span>
    </div>
  );
};

export default App;
