import React, { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { InvitationGate } from "./components/InvitationGate";
import { HeroSection } from "./components/HeroSection";
import { CoupleRevealSection } from "./components/CoupleRevealSection";
import { CeremoniesShowcaseSection } from "./components/CeremoniesShowcaseSection";
import { ClosingSection } from "./components/ClosingSection";
import { CalendarGallerySection } from "./components/CalendarGallerySection";
import { CeremonyFlipModal } from "./components/CeremonyFlipModal";
import { VenueSection } from "./components/VenueSection";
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

  const handleScrollToCouple = () => {
    document.getElementById("couple-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleJumpToVenue = (eventId: "nikah" | "walima") => {
    setVenueEventId(eventId);
    window.setTimeout(() => {
      document.getElementById("venue-section")?.scrollIntoView({ behavior: "smooth" });
    }, 180);
  };

  return (
    <div className="relative min-h-dvh w-full bg-[#0B2419] sm:py-5 sm:px-4">
      {/* Desktop atmospheric Royal Forest Green & Ivory glow surround */}
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(34, 92, 66, 0.42) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(250, 246, 235, 0.16) 0%, transparent 48%)",
        }}
      />

      {/* Cinematic Forest Green Velvet & Ivory Ribbon Entry Cover */}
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
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-lg border border-[#FAF6EB]/65 bg-[#113525]/92 backdrop-blur-md text-[#FAF6EB] shadow-[0_6px_20px_rgba(11,36,25,0.35)] hover:bg-[#1B4D38] transition-colors cursor-pointer"
          >
            {audioEnabled ? (
              <Volume2 className="w-4 h-4 animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#D4B679]" />
            )}
          </button>
        </div>
      )}

      {/* Single Continuous Scroll Invitation Column in Luminous Ivory framed by Royal Forest Green */}
      <main className="relative mx-auto w-full max-w-[460px] min-h-dvh overflow-x-clip bg-[#FAF6EB] bg-gradient-to-b from-[#FFFDF8] via-[#FAF6EB] to-[#F1E8D4] sm:rounded-[34px] sm:border-2 sm:border-[#D4B679]/55 sm:shadow-[0_32px_90px_rgba(0,0,0,0.68)]">
        {/* Ivory organza texture overlay separated from background gradient */}
        <div className="pointer-events-none absolute inset-0 organza-grain z-0" />

        {/* Multi-depth 3D Background Parallax Layer */}
        {gateOpen && <Atmospheric3DBackdrop />}

        {/* Continuous Double Hairline Royal Forest Frame inside scroll canvas */}
        <div className="pointer-events-none absolute inset-3 rounded-[26px] border border-[#1A4A34]/30 z-10" />

        {/* Section 1 (00:00–00:05): Bismillah, Surah 78:8, Union of Two Souls, Countdown & Mosque Skyline */}
        <HeroSection gateOpen={gateOpen} onScrollNext={handleScrollToCouple} />

        <WavyScrollDivider />

        {/* Sections 2 & 3 (00:06–00:25): In This World & Hereafter + Formal Family Invite */}
        <CoupleRevealSection />

        <WavyScrollDivider />

        {/* Sections 4 & 5 (00:42–00:53): Owais's Nikah & Dawat-e-Walima with Personal Artwork */}
        <CeremoniesShowcaseSection
          onOpenCeremonyPopup={(eventId) =>
            setCeremonyModal({ isOpen: true, eventId })
          }
          onJumpToVenue={handleJumpToVenue}
        />

        <WavyScrollDivider />

        {/* Section 6 (00:54–00:59): Best Compliments, Islamic Duas & Ivory Mosque Skyline */}
        <ClosingSection />

        <WavyScrollDivider />

        {/* Section 7 Finale (01:00–01:04): Save the Date January 2027 Calendar + 3D Flip Medallions */}
        <CalendarGallerySection
          onOpenCeremonyPopup={(eventId) =>
            setCeremonyModal({ isOpen: true, eventId })
          }
        />

        <WavyScrollDivider />

        {/* Interactive Ceremony Venue Route Map + Closing Signoff & Replay Cover */}
        <VenueSection
          activeId={venueEventId}
          onSelectId={setVenueEventId}
          onReplayGate={handleReplayGate}
        />
      </main>

      {/* 3D Flip-Card PopUp Modal triggered from Calendar & Ceremony Cards */}
      <CeremonyFlipModal
        isOpen={ceremonyModal.isOpen}
        initialEventId={ceremonyModal.eventId}
        onClose={() => setCeremonyModal((prev) => ({ ...prev, isOpen: false }))}
        onOpenLocation={handleJumpToVenue}
      />

      <span className="sr-only">
        {weddingConfig.couple.groomFirstName} and {weddingConfig.couple.brideFirstName} — Nikah and
        Walima Invitation
      </span>
    </div>
  );
};

export default App;
