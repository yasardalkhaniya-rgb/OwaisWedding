import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { OpeningCurtain } from "./components/OpeningCurtain";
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
import weddingNasheedUrl from "./assets/wedding-nasheed.mp3";

export const App: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioEnabledRef = useRef(false);
  const [curtainsVisible, setCurtainsVisible] = useState(true);
  const [scrollLocked, setScrollLocked] = useState(true);
  const [cardArrived, setCardArrived] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [venueEventId, setVenueEventId] = useState<"nikah" | "walima">("nikah");

  useEffect(() => {
    audioEnabledRef.current = audioEnabled;
  }, [audioEnabled]);

  // Bind & pre-buffer persistent root <audio> element once on initial mount
  useEffect(() => {
    ambientAudio.attachElement(audioRef.current);
    return () => {
      ambientAudio.stop();
      ambientAudio.attachElement(null);
    };
  }, []);

  // Lock page vertical scrolling while curtains hold closed
  useEffect(() => {
    document.body.style.overflow = scrollLocked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [scrollLocked]);

  // Pause wedding nasheed when browser tab goes hidden; resume on return only if audio is enabled.
  // Mounted once ([]) with a ref so changing audioEnabled or scrollLocked NEVER triggers cleanup stop().
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && ambientAudio.isPlaying()) {
        ambientAudio.stop();
      } else if (!document.hidden && audioEnabledRef.current && !ambientAudio.isPlaying()) {
        void ambientAudio.start();
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  // Trigger persistent root <audio> synchronously inside tap handler (0.45 -> 0.85 over 0.5s)
  const handleStartAudio = () => {
    void ambientAudio.start(500).then((started) => {
      if (started) setAudioEnabled(true);
    });
  };

  const handleCardArrive = () => {
    setCardArrived(true);
  };

  const handleUnlockScroll = () => {
    setScrollLocked(false);
  };

  const handleCompleteCurtains = () => {
    setCardArrived(true);
    setScrollLocked(false);
    setCurtainsVisible(false);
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
    setCardArrived(false);
    setScrollLocked(true);
    setCurtainsVisible(true);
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
    <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#FBF8F1] sm:bg-[#0B2419] sm:py-5 sm:px-4">
      {/* Persistent root-level Wedding Nasheed element mounted & preloaded from initial render */}
      <audio
        ref={audioRef}
        src={weddingNasheedUrl}
        preload="auto"
        loop
        playsInline
        className="hidden"
      />

      {/* Desktop atmospheric Royal Forest Green & Ivory glow surround */}
      <div
        className="pointer-events-none fixed inset-0 hidden sm:block"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(34, 92, 66, 0.42) 0%, transparent 45%), radial-gradient(circle at 80% 75%, rgba(250, 246, 235, 0.16) 0%, transparent 48%)",
        }}
      />

      {/* Seamless Velvet Curtain Video Compositor Overlay */}
      <OpeningCurtain
        isCurtainsVisible={curtainsVisible}
        isScrollLocked={scrollLocked}
        onStartAudio={handleStartAudio}
        onCardArrive={handleCardArrive}
        onUnlockScroll={handleUnlockScroll}
        onComplete={handleCompleteCurtains}
      />

      {/* Top-Right Mute Toggle: sits z-40 behind closed curtains (hidden while idle) and fades cleanly in once parted */}
      <motion.div
        initial={false}
        animate={{ opacity: cardArrived ? 1 : 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.08, 0.25, 1] }}
        className={`pointer-events-none fixed inset-x-0 top-3.5 sm:top-8 mx-auto flex max-w-[430px] justify-end px-3.5 ${
          cardArrived ? "z-[60]" : "z-40"
        }`}
      >
        <button
          type="button"
          onClick={handleToggleAudio}
          disabled={!cardArrived}
          aria-label={audioEnabled ? "Mute Wedding Nasheed" : "Play Wedding Nasheed"}
          className={`flex h-10 w-10 items-center justify-center rounded-lg border border-[#FBF8F1]/65 bg-[#113525]/92 backdrop-blur-md text-[#FBF8F1] shadow-[0_6px_20px_rgba(11,36,25,0.35)] hover:bg-[#1B4D38] transition-colors cursor-pointer ${
            cardArrived ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {audioEnabled ? (
            <Volume2 className="w-4 h-4 animate-pulse" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#D4B679]" />
          )}
        </button>
      </motion.div>

      {/* Centered Mobile Showcase Frame (max-w-[430px] mx-auto) in crisp Ivory #FBF8F1, flush at top: 0 */}
      <main className="relative mx-auto w-full max-w-[430px] min-h-[100dvh] overflow-x-clip bg-[#FBF8F1] sm:rounded-[34px] sm:border-2 sm:border-[#D4B679]/55 sm:shadow-[0_32px_90px_rgba(0,0,0,0.68)]">
        {/* Ivory organza texture overlay */}
        <div className="pointer-events-none absolute inset-0 organza-grain z-0" />

        {/* Multi-depth 3D Background Parallax Layer */}
        {!scrollLocked && <Atmospheric3DBackdrop />}

        {/* Continuous Double Hairline Royal Forest Frame inside scroll canvas */}
        <div className="pointer-events-none absolute inset-3 rounded-[26px] border border-[#1A4A34]/30 z-10" />

        {/* Exact First Screen at scrollY = 0: Warm Ivory Bismillah, Surah 78:8, Union of Two Souls & Countdown */}
        <HeroSection
          gateOpen={true}
          cardArrived={cardArrived}
          onScrollNext={handleScrollToCouple}
        />

        <WavyScrollDivider />

        {/* Sections 2 & 3: In This World & Hereafter + Formal Family Invite */}
        <CoupleRevealSection />

        <WavyScrollDivider />

        {/* Save the Date January 2027 Calendar above Owais's Nikah */}
        <CalendarGallerySection onJumpToCeremony={handleJumpToCeremony} />

        <WavyScrollDivider />

        {/* Owais's Nikah & Dawat-e-Walima */}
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
      </main>

      <span className="sr-only">
        {weddingConfig.couple.groomFirstName} and {weddingConfig.couple.brideFirstName} — Nikah and
        Walima Invitation
      </span>
    </div>
  );
};

export default App;
