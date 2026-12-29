import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { OpeningReveal } from "./components/OpeningReveal";
import { HeroSection } from "./components/HeroSection";
import { CoupleRevealSection } from "./components/CoupleRevealSection";
import { CalendarGallerySection } from "./components/CalendarGallerySection";
import { CeremoniesShowcaseSection } from "./components/CeremoniesShowcaseSection";
import { ClosingSection } from "./components/ClosingSection";
import { VenueSection } from "./components/VenueSection";
import { Atmospheric3DBackdrop } from "./components/ornaments/Atmospheric3DBackdrop";
import { WavyScrollDivider } from "./components/ornaments/Typography3D";
import { ambientAudio } from "./utils/ambientAudio";
import { weddingConfig } from "./data/weddingConfig";

export const App: React.FC = () => {
  const [gateOpen, setGateOpen] = useState(false);
  const [curtainsParting, setCurtainsParting] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [venueEventId, setVenueEventId] = useState<"nikah" | "walima">("nikah");
  const shouldReduceMotion = useReducedMotion();

  // Lock page scrolling while entry gate is closed
  useEffect(() => {
    document.body.style.overflow = !gateOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [gateOpen]);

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

  const handleStartAudio = () => {
    if (!audioEnabled) {
      void ambientAudio.start(1800).then((started) => {
        if (started) setAudioEnabled(true);
      });
    }
  };

  const handleEnterInvitation = () => {
    setCurtainsParting(true);
    setGateOpen(true);
    window.scrollTo({ top: 0, behavior: "auto" });
    if (!audioEnabled && !ambientAudio.isPlaying()) {
      void ambientAudio.start(1800).then((started) => {
        if (started) setAudioEnabled(true);
      });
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
    setCurtainsParting(false);
    setGateOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleScrollToCouple = () => {
    document.getElementById("couple-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleJumpToCeremony = (eventId: "nikah" | "walima") => {
    const targetId = eventId === "nikah" ? "nikah-card" : "walima-card";
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleJumpToVenue = (eventId: "nikah" | "walima") => {
    setVenueEventId(eventId);
    window.setTimeout(() => {
      document.getElementById("venue-section")?.scrollIntoView({ behavior: "smooth" });
    }, 180);
  };

  return (
    <div className="relative min-h-dvh w-full overflow-x-clip bg-[#0B2419] sm:py-5 sm:px-4">
      {/* Desktop atmospheric Royal Forest Green & Ivory glow surround */}
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(34, 92, 66, 0.42) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(250, 246, 235, 0.16) 0%, transparent 48%)",
        }}
      />

      {/* Unhurried, Heartfelt Envelope & Royal Velvet Curtain Reveal */}
      <OpeningReveal
        isOpen={gateOpen}
        audioEnabled={audioEnabled}
        onToggleAudio={handleToggleAudio}
        onStartAudio={handleStartAudio}
        onCurtainsPart={() => setCurtainsParting(true)}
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

      {/* Single Continuous Scroll Invitation Column (rendered & ready underneath curtains from second 0) */}
      <motion.main
        initial={false}
        animate={shouldReduceMotion || gateOpen || curtainsParting ? { scale: 1 } : { scale: 0.96 }}
        transition={{ duration: 2.2, ease: [0.25, 0.1, 0.25, 1] }}
        style={{ transformOrigin: "50% 360px" }}
        className="relative mx-auto w-full max-w-[460px] min-h-dvh overflow-x-clip bg-[#FAF6EB] bg-gradient-to-b from-[#FFFDF8] via-[#FAF6EB] to-[#F1E8D4] sm:rounded-[34px] sm:border-2 sm:border-[#D4B679]/55 sm:shadow-[0_32px_90px_rgba(0,0,0,0.68)]"
      >
        {/* Ivory organza texture overlay separated from background gradient */}
        <div className="pointer-events-none absolute inset-0 organza-grain z-0" />

        {/* Multi-depth 3D Background Parallax Layer */}
        {gateOpen && <Atmospheric3DBackdrop />}

        {/* Continuous Double Hairline Royal Forest Frame inside scroll canvas */}
        <div className="pointer-events-none absolute inset-3 rounded-[26px] border border-[#1A4A34]/30 z-10" />

        {/* Section 1: Rendered underneath curtains at opacity: 1 so velvet drapes open directly onto the live Hero */}
        <HeroSection gateOpen={true} onScrollNext={handleScrollToCouple} />

        <WavyScrollDivider />

        {/* Sections 2 & 3: In This World & Hereafter + Formal Family Invite */}
        <CoupleRevealSection />

        <WavyScrollDivider />

        {/* Save the Date January 2027 Calendar above Owais's Nikah (date clicks scroll to Nikah / Walima) */}
        <CalendarGallerySection onJumpToCeremony={handleJumpToCeremony} />

        <WavyScrollDivider />

        {/* Owais's Nikah & Dawat-e-Walima with Personal Artwork (no 3D Flip Card) */}
        <CeremoniesShowcaseSection onJumpToVenue={handleJumpToVenue} />

        <WavyScrollDivider />

        {/* Best Compliments, Islamic Duas & Ivory Mosque Skyline */}
        <ClosingSection />

        <WavyScrollDivider />

        {/* Interactive Ceremony Venue Route Map + Closing Signoff & Replay Cover */}
        <VenueSection
          activeId={venueEventId}
          onSelectId={setVenueEventId}
          onReplayGate={handleReplayGate}
        />
      </motion.main>

      <span className="sr-only">
        {weddingConfig.couple.groomFirstName} and {weddingConfig.couple.brideFirstName} — Nikah and
        Walima Invitation
      </span>
    </div>
  );
};

export default App;
