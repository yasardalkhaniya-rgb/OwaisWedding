import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

interface OpeningRevealProps {
  isOpen: boolean;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onStartAudio: () => void;
  onEnter: () => void;
}

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

interface AmbientMote {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
}

const AMBIENT_MOTES: AmbientMote[] = [
  { id: 1, left: "12%", top: "24%", size: 5, duration: 7.5, delay: 0, driftX: 14 },
  { id: 2, left: "26%", top: "68%", size: 4, duration: 9, delay: 1.2, driftX: -12 },
  { id: 3, left: "41%", top: "18%", size: 6, duration: 8.2, delay: 0.7, driftX: 10 },
  { id: 4, left: "58%", top: "82%", size: 4, duration: 9.4, delay: 2.1, driftX: -14 },
  { id: 5, left: "74%", top: "30%", size: 5, duration: 7.8, delay: 0.4, driftX: -10 },
  { id: 6, left: "86%", top: "64%", size: 6, duration: 8.8, delay: 1.7, driftX: 12 },
  { id: 7, left: "19%", top: "84%", size: 4, duration: 9.6, delay: 2.8, driftX: 15 },
  { id: 8, left: "82%", top: "16%", size: 5, duration: 8.4, delay: 1.1, driftX: -16 },
  { id: 9, left: "49%", top: "90%", size: 5, duration: 9.1, delay: 0.9, driftX: 11 },
];

interface CanvasParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  scaleGrowth: number;
  rotation: number;
  rotSpeed: number;
  flutterAmp: number;
  flutterFreq: number;
  phase: number;
  alpha: number;
  age: number;
  life: number;
  kind: "petal" | "leaf" | "sparkle";
  foreground: boolean;
}

/**
 * Corner Sage Botanical Sprig SVG tinted in forest sage & antique gold.
 */
const EnvelopeCornerSprig: React.FC<{ flipX?: boolean; flipY?: boolean; className?: string }> = ({
  flipX = false,
  flipY = false,
  className = "w-20 h-20",
}) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    aria-hidden="true"
    className={className}
    style={{
      transform: `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`,
    }}
  >
    <path d="M10 90 C24 62, 46 38, 82 14" stroke="#9EC4AD" strokeWidth="1.2" opacity="0.7" />
    <path d="M26 68 C48 64, 66 56, 84 42" stroke="#D4AF6A" strokeWidth="0.9" opacity="0.55" />
    <ellipse cx="32" cy="56" rx="11" ry="5" transform="rotate(-48 32 56)" fill="#4B7F63" fillOpacity="0.6" stroke="#9EC4AD" strokeWidth="0.8" />
    <ellipse cx="52" cy="36" rx="10" ry="4.5" transform="rotate(-38 52 36)" fill="#3E6E54" fillOpacity="0.65" stroke="#D4AF6A" strokeWidth="0.8" />
    <ellipse cx="60" cy="56" rx="9.5" ry="4.2" transform="rotate(14 60 56)" fill="#588E70" fillOpacity="0.55" stroke="#9EC4AD" strokeWidth="0.8" />
    <circle cx="82" cy="14" r="2.6" fill="#FBF8F1" opacity="0.9" />
    <circle cx="72" cy="24" r="2.2" fill="#D4AF6A" opacity="0.85" />
    <circle cx="84" cy="42" r="2" fill="#FBF8F1" opacity="0.8" />
  </svg>
);

/**
 * Embossed Ivory & Antique Gold Islamic Geometric Wax Seal SVG.
 */
const WaxSealEmblem: React.FC = () => (
  <svg viewBox="0 0 96 96" className="h-full w-full drop-shadow-[0_6px_16px_rgba(0,0,0,0.55)]" fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="waxIvoryGoldGrad" cx="38%" cy="32%" r="72%">
        <stop offset="0%" stopColor="#FFFDF8" />
        <stop offset="48%" stopColor="#F4E6C5" />
        <stop offset="86%" stopColor="#D4AF6A" />
        <stop offset="100%" stopColor="#9E7937" />
      </radialGradient>
    </defs>
    {/* Irregular Wavy Organic Wax Edge */}
    <path
      d="M48 4 C56 4, 62 8, 69 11 C77 14, 83 20, 86 28 C90 36, 93 41, 92 49 C92 57, 88 64, 84 71 C80 79, 73 84, 65 87 C57 90, 52 93, 45 92 C37 91, 30 88, 23 83 C16 78, 10 71, 8 63 C5 55, 4 49, 6 41 C8 33, 12 25, 18 19 C24 12, 32 8, 40 6 C43 5, 45 4, 48 4 Z"
      fill="url(#waxIvoryGoldGrad)"
      stroke="#FFFDF8"
      strokeWidth="1.2"
    />
    {/* Embossed Inner Rim */}
    <circle cx="48" cy="48" r="32" fill="#144533" fillOpacity="0.92" stroke="#F4E6C5" strokeWidth="1.5" />
    <circle cx="48" cy="48" r="28" stroke="#D4AF6A" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.85" />
    {/* 8-Point Islamic Star Khatam Engraving */}
    <rect x="33" y="33" width="30" height="30" stroke="#FBF8F1" strokeWidth="1.15" />
    <rect x="33" y="33" width="30" height="30" transform="rotate(45 48 48)" stroke="#D4AF6A" strokeWidth="1.15" />
    <circle cx="48" cy="48" r="8" fill="#0E3A2B" stroke="#FBF8F1" strokeWidth="1.1" />
    <text
      x="48"
      y="51.5"
      textAnchor="middle"
      fill="#FBF8F1"
      fontFamily="Cormorant Garamond, Georgia, serif"
      fontSize="10"
      fontWeight="700"
      letterSpacing="0.5"
    >
      O&amp;F
    </text>
  </svg>
);

/**
 * 5-Stage Cinematic 3D Blooming Envelope & Curtain Archway Reveal (~2.5s Total).
 * Self-contained splash screen isolating all reveal choreography, 2D canvas petals burst,
 * synchronous audio fade-in start, and clean body-scroll restoration on unmount.
 */
export const OpeningReveal: React.FC<OpeningRevealProps> = ({
  isOpen,
  audioEnabled,
  onToggleAudio,
  onStartAudio,
  onEnter,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  const [stage, setStage] = useState<1 | 2 | 3 | 4 | 5>(1);
  const shouldReduceMotion = useReducedMotion();

  const isOpeningRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const stopCanvasLoop = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  // Strict body & html scroll lock while overlay is mounted; always restore on unmount
  useEffect(() => {
    if (isOpen) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevBodyOverflowY = document.body.style.overflowY;
    const prevHtmlOverflowY = document.documentElement.style.overflowY;

    document.body.style.overflow = "hidden";
    document.body.style.overflowY = "hidden";
    document.documentElement.style.overflowY = "hidden";

    return () => {
      document.body.style.overflow = prevBodyOverflow || "";
      document.body.style.overflowY = prevBodyOverflowY || "";
      document.documentElement.style.overflowY = prevHtmlOverflowY || "";
    };
  }, [isOpen]);

  // Reset reveal state cleanly if user clicks "Replay Opening Cover"
  useEffect(() => {
    if (!isOpen) {
      isOpeningRef.current = false;
      setIsOpening(false);
      setShowSkip(false);
      setStage(1);
    } else {
      clearAllTimers();
      stopCanvasLoop();
    }
    return () => {
      clearAllTimers();
      stopCanvasLoop();
    };
  }, [isOpen]);

  const launchCanvasBurst = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const mouthX = width / 2;
    const mouthY = height * 0.43;

    const particles: CanvasParticle[] = Array.from({ length: 34 }, (_, idx) => {
      const kindRoll = idx % 3;
      const kind: CanvasParticle["kind"] =
        kindRoll === 0 ? "petal" : kindRoll === 1 ? "leaf" : "sparkle";
      const foreground = idx < 6;
      const angleSpread = (Math.random() - 0.5) * Math.PI * 0.92;
      const speed = foreground ? 8.5 + Math.random() * 4.5 : 5.5 + Math.random() * 5.8;

      return {
        x: mouthX + (Math.random() - 0.5) * 46,
        y: mouthY + (Math.random() - 0.5) * 16,
        vx: Math.sin(angleSpread) * speed * 0.72,
        vy: -Math.cos(angleSpread) * speed - 1.5,
        size: foreground
          ? 12 + Math.random() * 5
          : kind === "sparkle"
            ? 3.5 + Math.random() * 3.5
            : 6.5 + Math.random() * 5,
        scaleGrowth: foreground ? 0.55 : 0.12,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.11,
        flutterAmp: 0.7 + Math.random() * 1.4,
        flutterFreq: 3.2 + Math.random() * 3.4,
        phase: Math.random() * Math.PI * 2,
        alpha: foreground ? 0.85 : 0.95,
        age: 0,
        life: 1.4 + Math.random() * 0.45,
        kind,
        foreground,
      };
    });

    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const frameScale = dt * 60;

      ctx.clearRect(0, 0, width, height);

      let alive = false;
      for (const p of particles) {
        p.age += dt;
        if (p.age >= p.life) continue;
        alive = true;

        p.vy += 0.19 * frameScale;
        p.vx *= Math.pow(0.985, frameScale);
        p.x += (p.vx + Math.sin(p.age * p.flutterFreq + p.phase) * p.flutterAmp) * frameScale;
        p.y += p.vy * frameScale;
        p.rotation += p.rotSpeed * frameScale;

        const lifeRatio = p.age / p.life;
        const fadeOut = lifeRatio > 0.65 ? Math.max(0, 1 - (lifeRatio - 0.65) / 0.35) : 1;
        const curSize = p.size * (1 + lifeRatio * p.scaleGrowth);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha * fadeOut;

        if (p.foreground) {
          ctx.filter = "blur(1px)";
        }

        if (p.kind === "petal") {
          ctx.beginPath();
          ctx.ellipse(0, 0, curSize * 0.56, curSize, 0, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(251, 248, 241, 0.92)";
          ctx.fill();
          ctx.strokeStyle = "rgba(212, 175, 106, 0.45)";
          ctx.lineWidth = 0.7;
          ctx.stroke();
        } else if (p.kind === "leaf") {
          ctx.beginPath();
          ctx.moveTo(0, -curSize);
          ctx.quadraticCurveTo(curSize * 0.65, 0, 0, curSize);
          ctx.quadraticCurveTo(-curSize * 0.65, 0, 0, -curSize);
          ctx.fillStyle = "rgba(92, 146, 116, 0.88)";
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -curSize);
          ctx.lineTo(curSize * 0.45, 0);
          ctx.lineTo(0, curSize);
          ctx.lineTo(-curSize * 0.45, 0);
          ctx.closePath();
          ctx.fillStyle = "#F6D98B";
          ctx.fill();
        }

        ctx.restore();
      }

      if (alive) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    stopCanvasLoop();
    rafRef.current = window.requestAnimationFrame(tick);
  };

  const finishRevealNow = () => {
    clearAllTimers();
    stopCanvasLoop();
    document.body.style.overflow = "";
    document.body.style.overflowY = "";
    document.documentElement.style.overflowY = "";
    onEnter();
  };

  const handleTriggerOpen = () => {
    if (isOpeningRef.current) return;
    isOpeningRef.current = true;
    setIsOpening(true);

    // Stage 2: Start Nasheed synchronously inside tap handler for iOS Safari / Android Chrome
    onStartAudio();

    if (shouldReduceMotion) {
      setStage(5);
      const tReduced = window.setTimeout(finishRevealNow, 500);
      timersRef.current.push(tReduced);
      return;
    }

    // Stage 2 (0.0s - 0.5s): Wax Seal Bloom & Ribbon Untie
    setStage(2);

    // Show subtle Skip button at 0.4s after tap
    timersRef.current.push(
      window.setTimeout(() => {
        setShowSkip(true);
      }, 400),
    );

    // Stage 3 (0.35s - 1.15s): 3D Envelope Flap Lift & Radiant Inner Glow
    timersRef.current.push(
      window.setTimeout(() => {
        setStage(3);
      }, 350),
    );

    // Stage 4 (0.7s - 2.1s): Flying Jasmine Petals, Sage Leaves & Gold Sparkle Canvas Burst
    timersRef.current.push(
      window.setTimeout(() => {
        setStage(4);
        launchCanvasBurst();
      }, 700),
    );

    // Stage 5 (1.25s - 2.5s): Envelope Drop, Twin Mughal Curtain Parting & Golden Bokeh Bloom
    timersRef.current.push(
      window.setTimeout(() => {
        setStage(5);
      }, 1250),
    );

    // Clean unmount at 2.5s restoring full page scroll
    timersRef.current.push(
      window.setTimeout(() => {
        finishRevealNow();
      }, 2500),
    );
  };

  const hasFlapLifted = stage >= 3;
  const hasCurtainsStarted = stage >= 5;

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-reveal-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: SILK_EASE } }}
          className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden bg-[#082218]"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Opening Envelope"
        >
          {/* Centered Luxury Emerald Surround */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 44%, rgba(20, 69, 51, 0.92) 0%, rgba(9, 36, 26, 0.98) 65%, #061A12 100%)",
            }}
          />

          {/* Faint Rotating Islamic Geometric Star Pattern in Backdrop */}
          <motion.div
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.09]"
          >
            <svg viewBox="0 0 320 320" className="h-[460px] w-[460px]" fill="none">
              <circle cx="160" cy="160" r="145" stroke="#D4AF6A" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="160" cy="160" r="115" stroke="#D4AF6A" strokeWidth="0.9" />
              <rect x="65" y="65" width="190" height="190" stroke="#D4AF6A" strokeWidth="1" />
              <rect x="65" y="65" width="190" height="190" transform="rotate(45 160 160)" stroke="#D4AF6A" strokeWidth="1" />
              <rect x="86" y="86" width="148" height="148" transform="rotate(22.5 160 160)" stroke="#FBF8F1" strokeWidth="0.7" />
              <rect x="86" y="86" width="148" height="148" transform="rotate(67.5 160 160)" stroke="#FBF8F1" strokeWidth="0.7" />
            </svg>
          </motion.div>

          {/* Stage 1: 9 Slow Ambient Golden Light Motes */}
          {!shouldReduceMotion && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10">
              {AMBIENT_MOTES.map((mote) => (
                <motion.span
                  key={mote.id}
                  initial={{ opacity: 0, y: 0, x: 0 }}
                  animate={{
                    opacity: [0, 0.72, 0.4, 0],
                    y: [0, -48],
                    x: [0, mote.driftX],
                  }}
                  transition={{
                    duration: mote.duration,
                    delay: mote.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{
                    left: mote.left,
                    top: mote.top,
                    width: mote.size,
                    height: mote.size,
                    background: "radial-gradient(circle, #FFF3D1 0%, #D4AF6A 68%, transparent 100%)",
                    boxShadow: "0 0 12px rgba(212, 175, 106, 0.75)",
                  }}
                  className="absolute block rounded-full"
                />
              ))}
            </div>
          )}

          {/* STAGE 5 BACKGROUND: Twin Sheer Ivory-and-Gold Mughal Archway Curtains */}
          <motion.div
            aria-hidden="true"
            animate={
              hasCurtainsStarted
                ? { scale: 1.08, opacity: 1 }
                : { scale: 1, opacity: hasFlapLifted ? 0.92 : 0 }
            }
            transition={{ duration: 1.05, ease: SILK_EASE }}
            className="pointer-events-none absolute inset-0 z-20 flex items-stretch justify-center overflow-hidden"
          >
            {/* Left Archway Curtain */}
            <motion.div
              animate={hasCurtainsStarted ? { x: "-100%" } : { x: "0%" }}
              transition={{ duration: 1.05, ease: SILK_EASE }}
              className="relative h-full w-1/2 overflow-hidden bg-gradient-to-r from-[#EFE5CD]/94 via-[#FBF8F1]/90 to-[#F3E9D1]/84 backdrop-blur-[2px] border-r border-[#D4AF6A]/65"
            >
              <div
                className="absolute inset-0 opacity-35"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(212,175,106,0.16) 0px, rgba(255,253,248,0.65) 16px, rgba(180,152,102,0.18) 32px)",
                }}
              />
              {/* Delicate Gold Filigree Arch Half & Corner Vines */}
              <svg viewBox="0 0 230 820" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <path
                  d="M228 16 C188 26, 154 68, 122 108 C92 146, 54 188, 28 242 V820"
                  fill="none"
                  stroke="#D4AF6A"
                  strokeWidth="2.2"
                />
                <path
                  d="M228 32 C192 42, 162 82, 132 120 C102 158, 66 196, 40 248 V820"
                  fill="none"
                  stroke="#D4AF6A"
                  strokeWidth="0.9"
                  strokeDasharray="4 4"
                />
              </svg>
              <div className="absolute left-1 top-3 opacity-75">
                <EnvelopeCornerSprig className="w-28 h-28" />
              </div>
              <div className="absolute left-1 bottom-4 opacity-75">
                <EnvelopeCornerSprig flipY className="w-28 h-28" />
              </div>
            </motion.div>

            {/* Right Archway Curtain */}
            <motion.div
              animate={hasCurtainsStarted ? { x: "100%" } : { x: "0%" }}
              transition={{ duration: 1.05, ease: SILK_EASE }}
              className="relative h-full w-1/2 overflow-hidden bg-gradient-to-l from-[#EFE5CD]/94 via-[#FBF8F1]/90 to-[#F3E9D1]/84 backdrop-blur-[2px] border-l border-[#D4AF6A]/65"
            >
              <div
                className="absolute inset-0 opacity-35"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(90deg, rgba(180,152,102,0.18) 0px, rgba(255,253,248,0.65) 16px, rgba(212,175,106,0.16) 32px)",
                }}
              />
              <svg viewBox="0 0 230 820" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <path
                  d="M2 16 C42 26, 76 68, 108 108 C138 146, 176 188, 202 242 V820"
                  fill="none"
                  stroke="#D4AF6A"
                  strokeWidth="2.2"
                />
                <path
                  d="M2 32 C38 42, 68 82, 98 120 C128 158, 164 196, 190 248 V820"
                  fill="none"
                  stroke="#D4AF6A"
                  strokeWidth="0.9"
                  strokeDasharray="4 4"
                />
              </svg>
              <div className="absolute right-1 top-3 opacity-75">
                <EnvelopeCornerSprig flipX className="w-28 h-28" />
              </div>
              <div className="absolute right-1 bottom-4 opacity-75">
                <EnvelopeCornerSprig flipX flipY className="w-28 h-28" />
              </div>
            </motion.div>
          </motion.div>

          {/* STAGE 1–3 FOREGROUND: 3D Perspective Deep-Emerald Velvet Envelope */}
          <div className="relative z-30 flex h-full w-full items-center justify-center px-5">
            <motion.div
              animate={
                hasCurtainsStarted
                  ? { y: "45vh", scale: 1.06, opacity: 0 }
                  : { y: "0vh", scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.78, ease: SILK_EASE }}
              style={{ perspective: "1400px" }}
              className="relative w-full max-w-[368px]"
            >
              {/* Physical 3D Envelope Shell */}
              <div
                style={{ transformStyle: "preserve-3d" }}
                className="relative h-[456px] w-full rounded-[26px] border border-[#D4AF6A]/80 bg-[#0E3A2B] bg-gradient-to-b from-[#144533] via-[#0E3A2B] to-[#08261B] shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
              >
                {/* Double Antique-Gold Hairline Border Inside Envelope */}
                <div className="pointer-events-none absolute inset-[6px] rounded-[21px] border border-[#D4AF6A]/55 z-10" />

                {/* Corner Sage-Green Botanical Sprigs */}
                <div className="pointer-events-none absolute top-2 left-2 z-10">
                  <EnvelopeCornerSprig className="w-16 h-16" />
                </div>
                <div className="pointer-events-none absolute top-2 right-2 z-10">
                  <EnvelopeCornerSprig flipX className="w-16 h-16" />
                </div>
                <div className="pointer-events-none absolute bottom-2 left-2 z-30">
                  <EnvelopeCornerSprig flipY className="w-16 h-16" />
                </div>
                <div className="pointer-events-none absolute bottom-2 right-2 z-30">
                  <EnvelopeCornerSprig flipX flipY className="w-16 h-16" />
                </div>

                {/* Inner Pocket Gold Radiant Glow (visible once 3D flap flips past 60deg) */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    hasFlapLifted
                      ? { opacity: 1, scale: 1.04 }
                      : { opacity: 0, scale: 0.9 }
                  }
                  transition={{ duration: 0.55, delay: hasFlapLifted ? 0.25 : 0, ease: "easeOut" }}
                  style={{
                    background:
                      "radial-gradient(circle at 50% 42%, #FFF3D1 0%, #E5C17B 42%, rgba(14,58,43,0) 78%)",
                  }}
                  className="pointer-events-none absolute inset-x-4 top-6 h-56 z-0 rounded-full blur-md"
                />

                {/* Top Edge of Inner Ivory-and-Gold Invitation Card Sliding Slightly Upward */}
                <motion.div
                  aria-hidden="true"
                  animate={
                    hasFlapLifted
                      ? { y: -38, opacity: 1 }
                      : { y: 18, opacity: 0 }
                  }
                  transition={{ duration: 0.72, delay: hasFlapLifted ? 0.28 : 0, ease: SILK_EASE }}
                  className="pointer-events-none absolute inset-x-6 top-16 h-48 z-10 rounded-t-[18px] border-2 border-[#D4AF6A] bg-gradient-to-b from-[#FBF8F1] via-[#F7EFE0] to-[#EADCB8] px-4 pt-4 text-center shadow-[0_-10px_28px_rgba(255,243,209,0.45)]"
                >
                  <div className="mx-auto h-full w-full rounded-t-[12px] border border-[#144533]/25 pt-3">
                    <p
                      dir="rtl"
                      className="font-arabic text-lg text-[#144533]"
                    >
                      {weddingConfig.verses.bismillahArabic}
                    </p>
                    <p className="mt-1 font-sans text-[9.5px] font-semibold tracking-[0.22em] uppercase text-[#9A7638]">
                      In the Name of Allah
                    </p>
                  </div>
                </motion.div>

                {/* Lower Emerald Pocket Cover (masked visually over the lower half of the inner card) */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] z-20 overflow-hidden rounded-b-[26px] border-t border-[#D4AF6A]/60 bg-gradient-to-b from-[#0E3A2B] via-[#0B3023] to-[#072219]">
                  {/* Subtle Lower Pocket Diagonal Seam Highlights */}
                  <svg viewBox="0 0 368 250" className="h-full w-full opacity-45" preserveAspectRatio="none">
                    <path d="M0 0 L184 96 L368 0" fill="none" stroke="#D4AF6A" strokeWidth="1" />
                  </svg>
                </div>

                {/* STAGE 3: Hinged 3D Top Emerald Triangular Flap (rotates 0deg -> 180deg) */}
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={hasFlapLifted ? { rotateX: 180 } : { rotateX: 0 }}
                  transition={{ duration: 0.85, ease: SILK_EASE }}
                  style={{
                    transformOrigin: "top center",
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-[50%] z-30"
                >
                  {/* Flap Front Face (Emerald Silk Triangle) */}
                  <div
                    style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                    className="absolute inset-0"
                  >
                    <svg viewBox="0 0 368 228" className="h-full w-full drop-shadow-[0_12px_22px_rgba(0,0,0,0.48)]" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="emeraldFlapFront" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#17513C" />
                          <stop offset="100%" stopColor="#0E3A2B" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M1 22 C1 9, 9 1, 22 1 H346 C359 1, 367 9, 367 22 V32 L184 218 L1 32 Z"
                        fill="url(#emeraldFlapFront)"
                        stroke="#D4AF6A"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M12 24 V30 L184 205 L356 30 V24"
                        fill="none"
                        stroke="#FBF8F1"
                        strokeOpacity="0.28"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>

                  {/* Flap Back Face (Warm Ivory & Gold Mughal Lattice Inner Lining) */}
                  <div
                    style={{
                      transform: "rotateX(180deg)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                    className="absolute inset-0"
                  >
                    <svg viewBox="0 0 368 228" className="h-full w-full" preserveAspectRatio="none">
                      <defs>
                        <pattern id="mughalLiningPattern" width="28" height="28" patternUnits="userSpaceOnUse">
                          <path d="M14 2 L26 14 L14 26 L2 14 Z" fill="none" stroke="#D4AF6A" strokeOpacity="0.38" strokeWidth="0.8" />
                          <circle cx="14" cy="14" r="1.5" fill="#D4AF6A" fillOpacity="0.45" />
                        </pattern>
                      </defs>
                      <path
                        d="M1 22 C1 9, 9 1, 22 1 H346 C359 1, 367 9, 367 22 V32 L184 218 L1 32 Z"
                        fill="#FBF8F1"
                        stroke="#D4AF6A"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M10 10 H358 V30 L184 206 L10 30 Z"
                        fill="url(#mughalLiningPattern)"
                      />
                    </svg>
                  </div>
                </motion.div>

                {/* STAGE 1–2: Horizontal Emerald Satin Ribbon Halves Tied Across Center Seam */}
                <div className="pointer-events-none absolute inset-x-0 top-[46%] -translate-y-1/2 z-40 flex h-8 overflow-visible">
                  <motion.div
                    animate={
                      isOpening
                        ? { x: -165, rotate: -8, opacity: 0 }
                        : { x: 0, rotate: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.48, ease: SILK_EASE }}
                    className="h-full w-1/2 border-y border-[#D4AF6A]/80 bg-gradient-to-r from-[#0B3022] via-[#1B5741] to-[#144533] shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                  />
                  <motion.div
                    animate={
                      isOpening
                        ? { x: 165, rotate: 8, opacity: 0 }
                        : { x: 0, rotate: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.48, ease: SILK_EASE }}
                    className="h-full w-1/2 border-y border-[#D4AF6A]/80 bg-gradient-to-l from-[#0B3022] via-[#1B5741] to-[#144533] shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                  />
                </div>

                {/* STAGE 1–2: Top Arabic Bismillah on Upper Flap (fades down at tap) */}
                <motion.div
                  animate={
                    isOpening
                      ? { opacity: 0, y: 18 }
                      : { opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.4, ease: SILK_EASE }}
                  className="pointer-events-none absolute inset-x-6 top-8 z-40 text-center"
                >
                  <p
                    dir="rtl"
                    style={{ color: "#E6C682" }}
                    className="font-arabic text-2xl sm:text-[26px] leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
                  >
                    {weddingConfig.verses.bismillahArabic}
                  </p>
                </motion.div>

                {/* STAGE 1–2: Center Embossed Ivory-and-Gold Wax Seal + Champagne Shockwave */}
                <div className="absolute left-1/2 top-[46%] z-50 -translate-x-1/2 -translate-y-1/2">
                  {/* Champagne-Gold Shockwave Ring on Tap */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 1, opacity: 0 }}
                    animate={
                      isOpening
                        ? { scale: [1, 2.3], opacity: [0.9, 0] }
                        : { scale: 1, opacity: 0 }
                  }
                    transition={{ duration: 0.48, ease: "easeOut" }}
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#E6C682]"
                  />

                  {/* Wax Seal Sparks Burst on Tap */}
                  {isOpening && !shouldReduceMotion && (
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                        const rad = (deg * Math.PI) / 180;
                        return (
                          <motion.span
                            key={deg}
                            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                            animate={{
                              x: Math.cos(rad) * 52,
                              y: Math.sin(rad) * 52,
                              scale: 0,
                              opacity: 0,
                            }}
                            transition={{ duration: 0.45, ease: "easeOut" }}
                            className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF3D1]"
                          />
                        );
                      })}
                    </div>
                  )}

                  {/* Stationary hit target so click/tap detection is rock-solid while emblem pulses */}
                  <button
                    type="button"
                    onClick={handleTriggerOpen}
                    disabled={isOpening}
                    aria-label="Break wax seal to open Owais and Fatima Wedding Invitation"
                    className="relative h-20 w-20 cursor-pointer rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E6C682]/80"
                  >
                    <motion.div
                      animate={
                        isOpening
                          ? { scale: [1, 1.25, 1.4], opacity: 0 }
                          : shouldReduceMotion
                            ? { scale: 1, opacity: 1 }
                            : { scale: [1, 1.05, 1], opacity: 1 }
                      }
                      transition={
                        isOpening
                          ? { duration: 0.46, ease: SILK_EASE }
                          : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
                      }
                      className="pointer-events-none h-full w-full"
                      style={{
                        filter: "drop-shadow(0 0 18px rgba(212, 175, 106, 0.52))",
                      }}
                    >
                      <WaxSealEmblem />
                    </motion.div>
                  </button>
                </div>

                {/* STAGE 1–2: Couple Names, Subtitle & CTA Pill on Lower Velvet Pocket */}
                <motion.div
                  animate={
                    isOpening
                      ? { opacity: 0, y: 18 }
                      : { opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.4, ease: SILK_EASE }}
                  className="pointer-events-none absolute inset-x-4 bottom-7 z-40 flex flex-col items-center text-center"
                >
                  <h1
                    style={{
                      color: "#FBF8F1",
                      textShadow: "0 2px 14px rgba(0, 0, 0, 0.65), 0 0 20px rgba(212, 175, 106, 0.28)",
                    }}
                    className="font-script text-[44px] sm:text-[48px] leading-[1.2] px-2"
                  >
                    {weddingConfig.couple.groomFirstName}{" "}
                    <span style={{ color: "#E6C682" }} className="text-[34px]">
                      &amp;
                    </span>{" "}
                    {weddingConfig.couple.brideFirstName}
                  </h1>

                  <p className="mt-1 font-sans text-[10.5px] font-medium tracking-[0.2em] uppercase text-[#D8E5DD]">
                    NIKAH &amp; DAWAT-E-WALIMA • 10 &amp; 11 JAN 2027
                  </p>

                  {/* Interactive Tap-to-Open Pill Button with Periodic Sheen */}
                  <button
                    type="button"
                    onClick={handleTriggerOpen}
                    disabled={isOpening}
                    className="pointer-events-auto relative mt-4 inline-flex flex-col items-center justify-center overflow-hidden rounded-full border border-[#D4AF6A] bg-gradient-to-b from-[#FBF8F1] to-[#EFE5CD] px-8 py-2.5 text-center shadow-[0_10px_26px_rgba(0,0,0,0.45)] hover:brightness-105 active:scale-95 transition-transform cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#E6C682]"
                  >
                    {!shouldReduceMotion && !isOpening && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ x: ["-130%", "220%"] }}
                        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.0, ease: "easeInOut" }}
                        className="pointer-events-none absolute inset-y-0 left-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                      />
                    )}
                    <span
                      style={{ color: "#0E3A2B" }}
                      className="relative z-10 font-script text-[28px] leading-[1.05]"
                    >
                      Tap to Open
                    </span>
                    <span className="relative z-10 font-sans text-[9.5px] font-semibold tracking-[0.2em] uppercase text-[#2D5D46]">
                      With Wedding Nasheed
                    </span>
                  </button>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* STAGE 4: Full-Viewport GPU 2D Canvas Particle Burst */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-40 h-full w-full"
          />

          {/* STAGE 5 PEAK (~1.85s): Dreamy Champagne-Gold Bokeh Glow Veil */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={
              hasCurtainsStarted
                ? { opacity: [0, 0.8, 0] }
                : { opacity: 0 }
            }
            transition={{ duration: 0.9, delay: hasCurtainsStarted ? 0.25 : 0, times: [0, 0.52, 1], ease: "easeInOut" }}
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(255, 243, 209, 0.95) 0%, rgba(229, 193, 123, 0.72) 48%, rgba(251, 248, 241, 0.35) 100%)",
            }}
            className="pointer-events-none fixed inset-0 z-40"
          />

          {/* Top-Right Audio Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleAudio();
            }}
            aria-label={audioEnabled ? "Mute Wedding Nasheed" : "Play Wedding Nasheed"}
            className="fixed top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-lg border border-[#FBF8F1]/55 bg-[#0E3A2B]/90 backdrop-blur-md text-[#FBF8F1] shadow-[0_4px_16px_rgba(0,0,0,0.45)] hover:bg-[#144533] transition-colors cursor-pointer"
          >
            {audioEnabled ? (
              <Volume2 className="w-4 h-4 animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#D4AF6A]" />
            )}
          </button>

          {/* Subtle Skip Button (0.4s after tap) */}
          {showSkip && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.65, y: 0 }}
              whileHover={{ opacity: 1 }}
              onClick={finishRevealNow}
              aria-label="Skip opening reveal animation"
              className="fixed bottom-6 right-5 z-50 inline-flex items-center gap-1 rounded-full border border-[#D4AF6A]/65 bg-[#0E3A2B]/85 px-4 py-1.5 font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#FBF8F1] backdrop-blur-md shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C682]"
            >
              <span>Skip</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#E6C682]" />
            </motion.button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
