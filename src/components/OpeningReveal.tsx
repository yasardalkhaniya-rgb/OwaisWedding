import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

interface OpeningRevealProps {
  isOpen: boolean;
  audioEnabled: boolean;
  onToggleAudio: () => void;
  onStartAudio: () => void;
  onCurtainsPart?: () => void;
  onEnter: () => void;
}

const SERENE_EASE = [0.25, 0.1, 0.25, 1] as const;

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
  { id: 1, left: "11%", top: "22%", size: 4.5, duration: 9.5, delay: 0, driftX: 12 },
  { id: 2, left: "24%", top: "70%", size: 4, duration: 11, delay: 1.4, driftX: -10 },
  { id: 3, left: "38%", top: "16%", size: 5, duration: 10.2, delay: 0.8, driftX: 9 },
  { id: 4, left: "62%", top: "82%", size: 4, duration: 11.4, delay: 2.1, driftX: -12 },
  { id: 5, left: "76%", top: "28%", size: 5, duration: 9.8, delay: 0.5, driftX: -9 },
  { id: 6, left: "87%", top: "64%", size: 5, duration: 10.8, delay: 1.8, driftX: 11 },
  { id: 7, left: "18%", top: "84%", size: 4, duration: 11.6, delay: 2.8, driftX: 13 },
  { id: 8, left: "83%", top: "15%", size: 4.5, duration: 10.4, delay: 1.1, driftX: -14 },
];

interface SlowPetalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  flutterAmp: number;
  flutterFreq: number;
  phase: number;
  alpha: number;
  age: number;
  life: number;
  kind: "petal" | "mote";
  softBlur: boolean;
}

/**
 * Corner Sage Botanical Sprig SVG tinted in forest sage & antique gold.
 */
const EnvelopeCornerSprig: React.FC<{ flipX?: boolean; flipY?: boolean; className?: string }> = ({
  flipX = false,
  flipY = false,
  className = "w-16 h-16",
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
    <path
      d="M48 4 C56 4, 62 8, 69 11 C77 14, 83 20, 86 28 C90 36, 93 41, 92 49 C92 57, 88 64, 84 71 C80 79, 73 84, 65 87 C57 90, 52 93, 45 92 C37 91, 30 88, 23 83 C16 78, 10 71, 8 63 C5 55, 4 49, 6 41 C8 33, 12 25, 18 19 C24 12, 32 8, 40 6 C43 5, 45 4, 48 4 Z"
      fill="url(#waxIvoryGoldGrad)"
      stroke="#FFFDF8"
      strokeWidth="1.2"
    />
    <circle cx="48" cy="48" r="32" fill="#144533" fillOpacity="0.92" stroke="#F4E6C5" strokeWidth="1.5" />
    <circle cx="48" cy="48" r="28" stroke="#D4AF6A" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.85" />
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
 * Vertical Antique-Gold Mughal Embroidery Border along curtain inner meeting edges.
 */
const CurtainZariEdgeTrim: React.FC<{ side: "left" | "right" }> = ({ side }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 36 840"
    preserveAspectRatio="none"
    className={`pointer-events-none absolute top-0 bottom-0 h-full w-7 ${
      side === "left" ? "right-0" : "left-0"
    }`}
    style={{
      transform: side === "right" ? "scaleX(-1)" : undefined,
    }}
  >
    <defs>
      <pattern id={`curtainZari_${side}`} width="36" height="60" patternUnits="userSpaceOnUse">
        <path
          d="M34 0 V60 M28 0 Q19 15 28 30 Q19 45 28 60"
          fill="none"
          stroke="#D4AF6A"
          strokeWidth="1.2"
          opacity="0.85"
        />
        <path
          d="M23 15 L15 22.5 L23 30 L15 37.5 L23 45"
          fill="none"
          stroke="#FFE6A3"
          strokeWidth="0.95"
          opacity="0.72"
        />
        <circle cx="15" cy="22.5" r="1.4" fill="#FFE6A3" opacity="0.8" />
        <circle cx="15" cy="37.5" r="1.4" fill="#FFE6A3" opacity="0.8" />
        <circle cx="28" cy="30" r="1.6" fill="#D4AF6A" opacity="0.9" />
      </pattern>
    </defs>
    <rect x="0" y="0" width="36" height="840" fill={`url(#curtainZari_${side})`} />
  </svg>
);

/**
 * Braided Antique-Gold Velvet Curtain Waist Tassel Tieback.
 */
const CurtainWaistTassel: React.FC<{ side: "left" | "right" }> = ({ side }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 64 110"
    fill="none"
    className={`pointer-events-none absolute top-[51%] h-24 w-14 opacity-90 drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] ${
      side === "left" ? "right-2" : "left-2"
    }`}
    style={{
      transform: side === "right" ? "scaleX(-1)" : undefined,
    }}
  >
    {/* Braided Gold Cord Swoop */}
    <path
      d="M0 14 C22 18, 40 24, 48 34"
      stroke="#D4AF6A"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M0 14 C22 18, 40 24, 48 34"
      stroke="#FFE6A3"
      strokeWidth="1"
      strokeDasharray="3 3"
    />
    {/* Filigree Cap & Knot */}
    <circle cx="48" cy="37" r="5" fill="#D4AF6A" stroke="#FFF3D1" strokeWidth="0.9" />
    <path
      d="M42 42 C42 39, 54 39, 54 42 L57 54 H39 Z"
      fill="#C9A255"
      stroke="#FFE6A3"
      strokeWidth="0.9"
    />
    {/* Silk & Gold Fringe Strands */}
    <g stroke="#E6C682" strokeWidth="1.25" strokeLinecap="round" opacity="0.9">
      <line x1="41" y1="55" x2="39" y2="96" />
      <line x1="44" y1="55" x2="43" y2="101" />
      <line x1="47" y1="55" x2="47" y2="104" />
      <line x1="50" y1="55" x2="51" y2="103" />
      <line x1="53" y1="55" x2="55" y2="99" />
      <line x1="55.5" y1="55" x2="58" y2="93" />
    </g>
    <circle cx="48" cy="54" r="2.2" fill="#FFF3D1" />
  </svg>
);

const VELVET_PLEATS_BG =
  "repeating-linear-gradient(90deg, #09221A 0px, #124030 14px, #184E3B 25px, #0D3326 37px, #0A291F 49px, #134433 61px, #09221A 74px)";

/**
 * Unhurried, Heartfelt Envelope & Royal Velvet Curtain Reveal (~5.85s Total):
 * - Layer 1 (underneath in App.tsx): Live rendered Ivory Hero Invitation Page (always opacity: 1)
 * - Layer 1.5 (z-[35]): Warm Golden Sunlight Vignette melting off Hero as curtains open
 * - Layer 2 (z-40): Twin Pleated Emerald Velvet Curtains + Gold Zari Trim + Center Seam Glow (#FFE6A3)
 * - Layer 3 (z-50): Luxury Emerald & Gold Envelope (with 3D hinged flap, light pocket spill, smooth descent)
 * - Layer 4 (z-[60]): Slow-Motion Jasmine Petals & Golden Light Dust <canvas>
 */
export const OpeningReveal: React.FC<OpeningRevealProps> = ({
  isOpen,
  audioEnabled,
  onToggleAudio,
  onStartAudio,
  onCurtainsPart,
  onEnter,
}) => {
  const [isOpening, setIsOpening] = useState(false);
  const [showSkip, setShowSkip] = useState(false);
  // 0 = idle, 1 = Beat 1 (seal+text), 2 = Beat 2a (3D flap lift), 3 = Beat 2b (envelope exit & seam light), 4 = Beat 3-4 (grand curtain parting)
  const [beat, setBeat] = useState<0 | 1 | 2 | 3 | 4>(0);
  const shouldReduceMotion = useReducedMotion();

  const isOpeningRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const particlesRef = useRef<SlowPetalParticle[]>([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const stopCanvasLoop = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    particlesRef.current = [];
  };

  // Strict body & html scroll lock while reveal overlay is mounted; restore cleanly on unmount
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

  // Reset cleanly if Replay Opening Cover is triggered
  useEffect(() => {
    if (!isOpen) {
      isOpeningRef.current = false;
      setIsOpening(false);
      setShowSkip(false);
      setBeat(0);
    } else {
      clearAllTimers();
      stopCanvasLoop();
    }
    return () => {
      clearAllTimers();
      stopCanvasLoop();
    };
  }, [isOpen]);

  const ensureCanvasTick = () => {
    if (rafRef.current !== null) return;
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

    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      const frameScale = dt * 60;

      ctx.clearRect(0, 0, width, height);

      let anyAlive = false;
      for (const p of particlesRef.current) {
        p.age += dt;
        if (p.age >= p.life) continue;
        anyAlive = true;

        p.vy += p.gravity * frameScale;
        p.vx *= Math.pow(0.992, frameScale);
        p.x += (p.vx + Math.sin(p.age * p.flutterFreq + p.phase) * p.flutterAmp) * frameScale;
        p.y += p.vy * frameScale;
        p.rotation += p.rotSpeed * frameScale;

        const ratio = p.age / p.life;
        const fadeIn = ratio < 0.14 ? ratio / 0.14 : 1;
        const fadeOut = ratio > 0.68 ? Math.max(0, 1 - (ratio - 0.68) / 0.32) : 1;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha * fadeIn * fadeOut;

        if (p.softBlur) {
          ctx.filter = "blur(0.8px)";
        }

        if (p.kind === "petal") {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.56, p.size, 0, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(251, 248, 241, 0.92)";
          ctx.fill();
          ctx.strokeStyle = "rgba(212, 175, 106, 0.42)";
          ctx.lineWidth = 0.65;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fillStyle = "#FFE6A3";
          ctx.shadowColor = "rgba(255, 230, 163, 0.8)";
          ctx.shadowBlur = 8;
          ctx.fill();
        }

        ctx.restore();
      }

      if (anyAlive) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  };

  // Wave 1 (~1.95s): delicate petals & golden light dust floating gently upward from the opened envelope
  const emitEnvelopeRiseWave = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const mouthX = width / 2;
    const mouthY = height * 0.43;

    const wave1: SlowPetalParticle[] = Array.from({ length: 7 }, (_, i) => {
      const isPetal = i % 2 === 0;
      const spread = (i - 3) * 0.22;
      return {
        x: mouthX + (Math.random() - 0.5) * 64,
        y: mouthY + (Math.random() - 0.5) * 14,
        vx: spread * 0.9,
        vy: -(1.1 + Math.random() * 0.95),
        gravity: 0.016,
        size: isPetal ? 7.5 + Math.random() * 3.5 : 2.6 + Math.random() * 2.2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.025,
        flutterAmp: 0.35 + Math.random() * 0.45,
        flutterFreq: 1.5 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        alpha: isPetal ? 0.88 : 0.82,
        age: 0,
        life: 3.1 + Math.random() * 0.7,
        kind: isPetal ? "petal" : "mote",
        softBlur: i === 0,
      };
    });

    particlesRef.current.push(...wave1);
    ensureCanvasTick();
  };

  // Wave 2 (~2.85s): 13 slow-motion ivory jasmine petals & golden light motes drifting calmly across viewport (~20 total)
  const emitCurtainDriftWave = () => {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const wave2: SlowPetalParticle[] = Array.from({ length: 13 }, (_, i) => {
      const isPetal = i % 3 !== 2;
      const fromCenter = i < 5;
      return {
        x: fromCenter ? width * (0.36 + Math.random() * 0.28) : width * (0.12 + Math.random() * 0.76),
        y: fromCenter ? height * (0.18 + Math.random() * 0.34) : -12 - Math.random() * 40,
        vx: (Math.random() - 0.5) * 0.55,
        vy: 0.65 + Math.random() * 0.7,
        gravity: 0.008,
        size: isPetal ? 7.5 + Math.random() * 4.5 : 2.4 + Math.random() * 2.2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.022,
        flutterAmp: 0.4 + Math.random() * 0.55,
        flutterFreq: 1.3 + Math.random() * 1.0,
        phase: Math.random() * Math.PI * 2,
        alpha: isPetal ? 0.84 : 0.78,
        age: 0,
        life: 2.75 + Math.random() * 0.3,
        kind: isPetal ? "petal" : "mote",
        softBlur: i % 5 === 0,
      };
    });

    particlesRef.current.push(...wave2);
    ensureCanvasTick();
  };

  const finishRevealNow = () => {
    clearAllTimers();
    stopCanvasLoop();
    document.body.style.overflow = "";
    document.body.style.overflowY = "";
    document.documentElement.style.overflowY = "";
    onCurtainsPart?.();
    onEnter();
  };

  const handleTriggerOpen = () => {
    if (isOpeningRef.current) return;
    isOpeningRef.current = true;
    setIsOpening(true);

    // Beat 1: Start Wedding Nasheed synchronously inside tap handler (with 1.8s swell in App.tsx)
    onStartAudio();

    if (shouldReduceMotion) {
      setBeat(4);
      onCurtainsPart?.();
      timersRef.current.push(window.setTimeout(finishRevealNow, 800));
      return;
    }

    // Beat 1 (0.0s - 1.1s): Wax seal halo + gentle text fade-down
    setBeat(1);

    // Quiet Skip -> pill at 0.6s after tap
    timersRef.current.push(
      window.setTimeout(() => {
        setShowSkip(true);
      }, 600),
    );

    // Beat 2a (1.0s - 2.3s): Slow 1.3s 3D Envelope Flap Lift + warm inner golden spill
    timersRef.current.push(
      window.setTimeout(() => {
        setBeat(2);
      }, 1000),
    );

    // First slow-motion jasmine petals & gold dust float upward from opened envelope
    timersRef.current.push(
      window.setTimeout(() => {
        emitEnvelopeRiseWave();
      }, 1950),
    );

    // Beat 2b (2.1s - 3.0s): Graceful Envelope Descent leaving closed velvet curtains + glowing center seam
    timersRef.current.push(
      window.setTimeout(() => {
        setBeat(3);
      }, 2100),
    );

    // Slow-motion viewport petals/motes begin drifting calmly as curtains prepare to part
    timersRef.current.push(
      window.setTimeout(() => {
        emitCurtainDriftWave();
      }, 2850),
    );

    // Beat 3 (3.05s - 5.55s after 0.15s sacred pause): Grand Velvet Curtain Parting onto live Hero Page
    timersRef.current.push(
      window.setTimeout(() => {
        setBeat(4);
        onCurtainsPart?.();
      }, 3050),
    );

    // Beat 4 (5.85s): Seamless hand-off & clean unmount restoring normal page scrolling
    timersRef.current.push(
      window.setTimeout(() => {
        finishRevealNow();
      }, 5850),
    );
  };

  const hasFlapLifted = beat >= 2;
  const hasEnvelopeExited = beat >= 3;
  const hasCurtainsParted = beat >= 4;

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-reveal-shell"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: SERENE_EASE } }}
          className="fixed inset-0 z-40 h-[100dvh] w-full overflow-hidden bg-transparent"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding Invitation Opening Envelope"
        >
          {/* LAYER 1.5 (z-[35]): Warm Golden Sunlight Vignette glowing onto revealed Hero Page & melting to 0 */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={
              hasCurtainsParted
                ? { opacity: [0.45, 0.32, 0] }
                : { opacity: 0 }
            }
            transition={{ duration: 2.2, times: [0, 0.35, 1], ease: SERENE_EASE }}
            style={{
              background:
                "radial-gradient(circle at 50% 44%, rgba(255, 243, 209, 0.9) 0%, rgba(229, 193, 123, 0.55) 48%, rgba(16, 47, 33, 0.18) 100%)",
            }}
            className="pointer-events-none fixed inset-0 z-[35]"
          />

          {/* LAYER 2 (z-40): Twin Pleated Emerald Velvet Curtains (closed seamlessly at second 0) */}
          <div className="pointer-events-none fixed inset-0 z-40 flex h-full w-full items-stretch justify-center overflow-hidden">
            {/* Golden Seam Light Behind Meeting Line during parting */}
            <motion.div
              aria-hidden="true"
              animate={
                hasCurtainsParted
                  ? { opacity: [0.7, 0.35, 0], scaleX: [1, 2.2, 2.8] }
                  : hasEnvelopeExited
                    ? { opacity: 0.55, scaleX: 1 }
                    : { opacity: 0.12, scaleX: 1 }
              }
              transition={{ duration: hasCurtainsParted ? 1.15 : 0.75, ease: SERENE_EASE }}
              style={{
                background:
                  "radial-gradient(ellipse at 50% 50%, rgba(255, 230, 163, 0.95) 0%, rgba(255, 230, 163, 0.4) 42%, transparent 72%)",
              }}
              className="pointer-events-none absolute inset-y-0 left-1/2 w-24 -translate-x-1/2 blur-md"
            />

            {/* LEFT PLEATED EMERALD VELVET CURTAIN */}
            <motion.div
              initial={{ x: "0%", scaleX: 1, skewX: 0 }}
              animate={
                shouldReduceMotion
                  ? hasCurtainsParted
                    ? { opacity: 0 }
                    : { opacity: 1 }
                  : hasCurtainsParted
                    ? {
                        x: ["0%", "-46%", "-102%"],
                        scaleX: [1, 0.92, 0.85],
                        skewX: [0, -3, 0],
                      }
                    : { x: "0%", scaleX: 1, skewX: 0 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.8, ease: SERENE_EASE }
                  : { duration: 2.5, times: [0, 0.45, 1], ease: SERENE_EASE }
              }
              style={{
                transformOrigin: "left center",
                backgroundImage: VELVET_PLEATS_BG,
                boxShadow: "inset -16px 0 34px rgba(212, 175, 106, 0.18), 8px 0 28px rgba(0,0,0,0.45)",
              }}
              className="pointer-events-auto relative h-full w-[calc(50%+1px)] overflow-hidden border-r-[2px] border-[#D4AF6A]/85"
            >
              {/* Soft Velvet Vertical Depth & Highlight Veil */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,22,16,0.38) 0%, rgba(255,248,225,0.06) 36%, rgba(8,28,20,0.22) 72%, rgba(4,16,11,0.48) 100%)",
                }}
              />
              {/* Fine Velvet Specular Highlight Band */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  background:
                    "radial-gradient(ellipse at 35% 35%, rgba(158, 196, 173, 0.16) 0%, transparent 62%)",
                }}
              />
              <CurtainZariEdgeTrim side="left" />
              <CurtainWaistTassel side="left" />
            </motion.div>

            {/* RIGHT PLEATED EMERALD VELVET CURTAIN */}
            <motion.div
              initial={{ x: "0%", scaleX: 1, skewX: 0 }}
              animate={
                shouldReduceMotion
                  ? hasCurtainsParted
                    ? { opacity: 0 }
                    : { opacity: 1 }
                  : hasCurtainsParted
                    ? {
                        x: ["0%", "46%", "102%"],
                        scaleX: [1, 0.92, 0.85],
                        skewX: [0, 3, 0],
                      }
                    : { x: "0%", scaleX: 1, skewX: 0 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.8, ease: SERENE_EASE }
                  : { duration: 2.5, times: [0, 0.45, 1], ease: SERENE_EASE }
              }
              style={{
                transformOrigin: "right center",
                backgroundImage: VELVET_PLEATS_BG,
                boxShadow: "inset 16px 0 34px rgba(212, 175, 106, 0.18), -8px 0 28px rgba(0,0,0,0.45)",
              }}
              className="pointer-events-auto relative h-full w-[calc(50%+1px)] overflow-hidden border-l-[2px] border-[#D4AF6A]/85"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(6,22,16,0.38) 0%, rgba(255,248,225,0.06) 36%, rgba(8,28,20,0.22) 72%, rgba(4,16,11,0.48) 100%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  background:
                    "radial-gradient(ellipse at 65% 35%, rgba(158, 196, 173, 0.16) 0%, transparent 62%)",
                }}
              />
              <CurtainZariEdgeTrim side="right" />
              <CurtainWaistTassel side="right" />
            </motion.div>

            {/* Golden Center Seam Sacred Glow (brightens right before parting over closed curtains) */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.18 }}
              animate={
                hasCurtainsParted
                  ? { opacity: 0 }
                  : hasEnvelopeExited
                    ? { opacity: 0.92 }
                    : { opacity: 0.18 }
              }
              transition={{ duration: hasCurtainsParted ? 0.55 : 0.75, ease: SERENE_EASE }}
              style={{
                background:
                  "radial-gradient(ellipse at 50% 48%, rgba(255, 230, 163, 0.78) 0%, rgba(255, 230, 163, 0.25) 35%, transparent 68%)",
              }}
              className="pointer-events-none absolute inset-y-0 left-1/2 w-24 -translate-x-1/2 blur-sm"
            />
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.25 }}
              animate={
                hasCurtainsParted
                  ? { opacity: 0 }
                  : hasEnvelopeExited
                    ? { opacity: 0.95 }
                    : { opacity: 0.25 }
              }
              transition={{ duration: hasCurtainsParted ? 0.45 : 0.7, ease: SERENE_EASE }}
              className="pointer-events-none absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFE6A3] to-transparent shadow-[0_0_16px_2px_rgba(255,230,163,0.75)]"
            />

            {/* Subtle Ambient Golden Sparkles Drifting Slowly Over Closed Velvet Curtains */}
            {!shouldReduceMotion && (
              <motion.div
                aria-hidden="true"
                animate={{ opacity: hasCurtainsParted ? 0 : 1 }}
                transition={{ duration: 0.8, ease: SERENE_EASE }}
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                {AMBIENT_MOTES.map((mote) => (
                  <motion.span
                    key={mote.id}
                    initial={{ opacity: 0, y: 0, x: 0 }}
                    animate={{
                      opacity: [0, 0.62, 0.32, 0],
                      y: [0, -40],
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
                      background: "radial-gradient(circle, #FFF3D1 0%, #FFE6A3 62%, transparent 100%)",
                      boxShadow: "0 0 10px rgba(255, 230, 163, 0.65)",
                    }}
                    className="absolute block rounded-full"
                  />
                ))}
              </motion.div>
            )}
          </div>

          {/* LAYER 3 (z-50): Luxury Emerald & Gold Envelope resting gently over the closed curtains */}
          <div className="pointer-events-none fixed inset-0 z-50 flex h-full w-full items-center justify-center px-5">
            <motion.div
              animate={
                shouldReduceMotion
                  ? hasEnvelopeExited || hasCurtainsParted
                    ? { opacity: 0 }
                    : { opacity: 1 }
                  : hasEnvelopeExited
                    ? { y: 120, scale: 0.95, opacity: 0 }
                    : { y: 0, scale: 1, opacity: 1 }
              }
              transition={{ duration: shouldReduceMotion ? 0.6 : 0.9, ease: SERENE_EASE }}
              style={{ perspective: "1400px" }}
              className="relative w-full max-w-[368px]"
            >
              {/* Physical 3D Emerald Velvet Envelope Shell */}
              <div
                style={{ transformStyle: "preserve-3d" }}
                className="relative h-[456px] w-full rounded-[26px] border border-[#D4AF6A]/85 bg-[#0E3A2B] bg-gradient-to-b from-[#144533] via-[#0E3A2B] to-[#08261B] shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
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

                {/* Soft Golden Light Spilling Upward From Inside Opened Envelope (Beat 2) */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={
                    hasFlapLifted
                      ? { opacity: 0.95, scale: 1.05 }
                      : { opacity: 0, scale: 0.92 }
                  }
                  transition={{ duration: 1.05, delay: hasFlapLifted ? 0.2 : 0, ease: SERENE_EASE }}
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 44%, #FFF6D6 0%, #FFE6A3 32%, rgba(212,175,106,0.35) 56%, rgba(14,58,43,0) 78%)",
                  }}
                  className="pointer-events-none absolute inset-x-3 -top-6 h-72 z-10 rounded-full blur-md"
                />

                {/* Warm Ivory Inner Lining Inside Pocket Cavity */}
                <motion.div
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hasFlapLifted ? 0.95 : 0 }}
                  transition={{ duration: 0.65, ease: SERENE_EASE }}
                  className="pointer-events-none absolute inset-x-5 top-10 h-44 z-10 rounded-t-[16px] border border-[#D4AF6A]/65 bg-gradient-to-b from-[#FFF3D1] via-[#F7EAD0] to-[#144533]/40"
                />

                {/* Lower Velvet Pocket Body (Lower 55%) */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] z-20 overflow-hidden rounded-b-[26px] border-t border-[#D4AF6A]/60 bg-gradient-to-b from-[#0E3A2B] via-[#0B3023] to-[#072219]">
                  <div
                    className="h-full w-full opacity-[0.08]"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 12px 12px, #D4AF6A 1px, transparent 0)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                </div>

                {/* BEAT 2: Slow 3D Hinged Emerald Triangular Flap (1.0s - 2.3s, duration 1.3s) */}
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={
                    hasFlapLifted && !shouldReduceMotion
                      ? { rotateX: 180 }
                      : { rotateX: 0 }
                  }
                  transition={{ duration: 1.3, ease: SERENE_EASE }}
                  style={{
                    transformOrigin: "top center",
                    transformStyle: "preserve-3d",
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-[50%] z-30"
                >
                  {/* Flap Front Face (Deep Emerald Velvet Triangle with Gold Border) */}
                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="absolute inset-0"
                  >
                    <svg viewBox="0 0 368 228" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_12px_22px_rgba(0,0,0,0.5)]">
                      <defs>
                        <linearGradient id="emeraldVelvetFlapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#174D3A" />
                          <stop offset="65%" stopColor="#103B2C" />
                          <stop offset="100%" stopColor="#0A2B1F" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 26 C0 11.6, 11.6 0, 26 0 H342 C356.4 0, 368 11.6, 368 26 V36 L184 218 L0 36 Z"
                        fill="url(#emeraldVelvetFlapGrad)"
                      />
                      <path
                        d="M4 34 L184 215 L364 34"
                        fill="none"
                        stroke="#D4AF6A"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M12 31 L184 205 L356 31"
                        fill="none"
                        stroke="#F4E6C5"
                        strokeWidth="0.6"
                        strokeDasharray="3 4"
                        opacity="0.7"
                      />
                    </svg>
                  </div>

                  {/* Flap Back Face (Warm Ivory & Gold Mughal Lattice Inner Lining) */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateX(180deg)",
                    }}
                    className="absolute inset-0"
                  >
                    <svg viewBox="0 0 368 228" preserveAspectRatio="none" className="h-full w-full">
                      <defs>
                        <pattern id="mughalLatticeLining" width="24" height="24" patternUnits="userSpaceOnUse">
                          <path
                            d="M12 0 L24 12 L12 24 L0 12 Z"
                            fill="none"
                            stroke="#D4AF6A"
                            strokeWidth="0.8"
                            opacity="0.48"
                          />
                          <circle cx="12" cy="12" r="2" fill="#D4AF6A" opacity="0.35" />
                        </pattern>
                      </defs>
                      <path
                        d="M0 26 C0 11.6, 11.6 0, 26 0 H342 C356.4 0, 368 11.6, 368 26 V36 L184 218 L0 36 Z"
                        fill="#F8EED8"
                        stroke="#D4AF6A"
                        strokeWidth="1.6"
                      />
                      <path
                        d="M10 10 H358 V30 L184 206 L10 30 Z"
                        fill="url(#mughalLatticeLining)"
                      />
                    </svg>
                  </div>
                </motion.div>

                {/* Horizontal Emerald Satin Ribbon Halves (fade gracefully on tap) */}
                <div className="pointer-events-none absolute inset-x-0 top-[46%] -translate-y-1/2 z-40 flex h-8 overflow-visible">
                  <motion.div
                    animate={
                      isOpening
                        ? { x: -155, rotate: -6, opacity: 0 }
                        : { x: 0, rotate: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.9, ease: SERENE_EASE }}
                    className="h-full w-1/2 border-y border-[#D4AF6A]/80 bg-gradient-to-r from-[#0B3022] via-[#1B5741] to-[#144533] shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                  />
                  <motion.div
                    animate={
                      isOpening
                        ? { x: 155, rotate: 6, opacity: 0 }
                        : { x: 0, rotate: 0, opacity: 1 }
                    }
                    transition={{ duration: 0.9, ease: SERENE_EASE }}
                    className="h-full w-1/2 border-y border-[#D4AF6A]/80 bg-gradient-to-l from-[#0B3022] via-[#1B5741] to-[#144533] shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                  />
                </div>

                {/* BEAT 1 (0.0s - 0.85s): Top Arabic Bismillah softly fades downward */}
                <motion.div
                  animate={
                    isOpening
                      ? { opacity: 0, y: 14 }
                      : { opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.85, ease: SERENE_EASE }}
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

                {/* BEAT 1 (0.0s - 1.0s): Golden Wax Seal radiates halo & slowly dissolves */}
                <div className="pointer-events-auto absolute left-1/2 top-[46%] z-50 -translate-x-1/2 -translate-y-1/2">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 1, opacity: 0 }}
                    animate={
                      isOpening
                        ? { scale: [1, 1.95], opacity: [0.85, 0] }
                        : { scale: 1, opacity: 0 }
                    }
                    transition={{ duration: 1.0, ease: SERENE_EASE }}
                    className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#FFE6A3]"
                  />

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
                          ? { scale: 1.18, opacity: 0 }
                          : shouldReduceMotion
                            ? { scale: 1, opacity: 1 }
                            : { scale: [1, 1.05, 1], opacity: 1 }
                      }
                      transition={
                        isOpening
                          ? { duration: 1.0, ease: SERENE_EASE }
                          : { duration: 3.0, repeat: Infinity, ease: "easeInOut" }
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

                {/* BEAT 1 (0.0s - 0.85s): Couple Names, Subtitle & CTA Pill fade gently downward */}
                <motion.div
                  animate={
                    isOpening
                      ? { opacity: 0, y: 14 }
                      : { opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.85, ease: SERENE_EASE }}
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
                        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2.2, ease: "easeInOut" }}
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

          {/* LAYER 4 (z-[60]): Slow-Motion Jasmine Petals & Golden Light Dust <canvas> */}
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[60] h-full w-full"
          />

          {/* Top-Right Audio Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleAudio();
            }}
            aria-label={audioEnabled ? "Mute Wedding Nasheed" : "Play Wedding Nasheed"}
            className="pointer-events-auto fixed top-4 right-4 z-[70] flex h-10 w-10 items-center justify-center rounded-lg border border-[#FBF8F1]/55 bg-[#0E3A2B]/90 backdrop-blur-md text-[#FBF8F1] shadow-[0_4px_16px_rgba(0,0,0,0.45)] hover:bg-[#144533] transition-colors cursor-pointer"
          >
            {audioEnabled ? (
              <Volume2 className="w-4 h-4 animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#D4AF6A]" />
            )}
          </button>

          {/* Quiet Skip Pill (0.6s after tap) */}
          {showSkip && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.65, y: 0 }}
              whileHover={{ opacity: 1 }}
              onClick={finishRevealNow}
              aria-label="Skip opening reveal animation"
              className="pointer-events-auto fixed bottom-6 right-5 z-[70] inline-flex items-center gap-1 rounded-full border border-[#D4AF6A]/65 bg-[#0E3A2B]/85 px-4 py-1.5 font-sans text-[11px] font-medium tracking-[0.16em] uppercase text-[#FBF8F1] backdrop-blur-md shadow-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C682]"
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
