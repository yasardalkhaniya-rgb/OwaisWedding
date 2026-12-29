import React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MughalKhatamRosette } from "./IslamicOrnaments";

interface PearlOrb {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  color: string;
  depthBlur: string;
}

const GATE_PEARLS: PearlOrb[] = [
  { id: 1, left: "8%", size: 8, duration: 11, delay: 0, driftX: 18, color: "#FFFDF8", depthBlur: "blur-[0px]" },
  { id: 2, left: "18%", size: 5, duration: 13, delay: 1.5, driftX: -12, color: "#D4B679", depthBlur: "blur-[0.5px]" },
  { id: 3, left: "30%", size: 9, duration: 12, delay: 3.1, driftX: 20, color: "#FAF6EB", depthBlur: "blur-[0px]" },
  { id: 4, left: "46%", size: 6, duration: 10.5, delay: 2.2, driftX: 12, color: "#B8E0CA", depthBlur: "blur-[0px]" },
  { id: 5, left: "63%", size: 8, duration: 12.2, delay: 1.1, driftX: -16, color: "#FFFDF8", depthBlur: "blur-[0px]" },
  { id: 6, left: "78%", size: 5, duration: 14, delay: 2.8, driftX: -11, color: "#D4B679", depthBlur: "blur-[0.5px]" },
  { id: 7, left: "90%", size: 7, duration: 10.8, delay: 0.4, driftX: -15, color: "#FAF6EB", depthBlur: "blur-[0px]" },
];

const SCROLL_PETALS: PearlOrb[] = [
  { id: 1, left: "7%", size: 7, duration: 12, delay: 0, driftX: 14, color: "#225C42", depthBlur: "blur-[0px]" },
  { id: 2, left: "21%", size: 5, duration: 14, delay: 1.8, driftX: -12, color: "#B8924A", depthBlur: "blur-[0.5px]" },
  { id: 3, left: "38%", size: 6, duration: 13, delay: 3.2, driftX: 16, color: "#387156", depthBlur: "blur-[0px]" },
  { id: 4, left: "58%", size: 5, duration: 15, delay: 0.9, driftX: -14, color: "#B8924A", depthBlur: "blur-[0.5px]" },
  { id: 5, left: "76%", size: 8, duration: 11.5, delay: 2.4, driftX: 12, color: "#1A4A34", depthBlur: "blur-[0px]" },
  { id: 6, left: "91%", size: 6, duration: 13.6, delay: 1.1, driftX: -15, color: "#C9A86A", depthBlur: "blur-[0px]" },
];

export const FloatingPearlOrbs: React.FC<{ tone?: "gate" | "scroll" }> = ({ tone = "gate" }) => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  const orbs = tone === "gate" ? GATE_PEARLS : SCROLL_PETALS;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10">
      {orbs.map((orb) => (
        <motion.span
          key={orb.id}
          initial={{ top: "94%", x: 0, opacity: 0, scale: 0.7 }}
          animate={{
            top: ["94%", "-8%"],
            x: [0, orb.driftX, -orb.driftX * 0.5, orb.driftX * 0.6],
            opacity: tone === "gate" ? [0, 0.68, 0.5, 0] : [0, 0.32, 0.24, 0],
            scale: [0.7, 1.05, 0.85],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: orb.left,
            width: orb.size,
            height: orb.size,
            background:
              tone === "gate"
                ? `radial-gradient(circle at 32% 32%, #FFFFFF 0%, ${orb.color} 68%, rgba(255,255,255,0.2) 100%)`
                : `radial-gradient(circle at 32% 32%, #FFFDF8 0%, ${orb.color} 72%, rgba(26,74,52,0.12) 100%)`,
            boxShadow: `0 0 10px ${orb.color}55`,
          }}
          className={`absolute block rounded-full ${orb.depthBlur}`}
        />
      ))}
    </div>
  );
};

/**
 * Multi-depth CSS 3D & Scroll-Parallax Atmospheric Background for Forest Green & Ivory Scroll Canvas.
 */
export const Atmospheric3DBackdrop: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const yFarLayer = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yMidLayer = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const rotateRingX = useTransform(scrollYProgress, [0, 1], [58, 70]);
  const rotateRingZ = useTransform(scrollYProgress, [0, 1], [0, 120]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-0 h-dvh -mb-[100dvh] w-full overflow-hidden z-10 perspective-1400"
    >
      {/* Far 3D Astrolabe Khatam Geometry Plane in Subtle Forest Green */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                y: yFarLayer,
                rotateX: rotateRingX,
                rotateZ: rotateRingZ,
                transformStyle: "preserve-3d",
              }
        }
        className="absolute left-1/2 top-[22%] -translate-x-1/2 opacity-[0.075]"
      >
        <MughalKhatamRosette className="w-[420px] h-[420px]" tone="forest" />
      </motion.div>

      {/* Secondary Lower 3D Tilted Khatam Orbit in Antique Gold */}
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                y: yMidLayer,
                rotateX: -54,
                rotateZ: rotateRingZ,
                transformStyle: "preserve-3d",
              }
        }
        className="absolute left-1/2 top-[78%] -translate-x-1/2 opacity-[0.08]"
      >
        <MughalKhatamRosette className="w-[380px] h-[380px]" tone="gold" />
      </motion.div>

      {/* Soft Sculpted Sage-Mist Drift Across Top Arch */}
      <div className="animate-cloud-slow absolute -left-10 top-14 opacity-20">
        <svg viewBox="0 0 220 75" className="w-48 h-16" fill="none">
          <path
            d="M18 60 C10 60 6 52 12 45 C18 38 30 39 36 42 C42 26 64 20 82 30 C92 16 118 16 130 30 C144 26 164 34 166 48 C176 48 184 54 180 60 Z"
            fill="url(#forestMistLeft)"
          />
          <defs>
            <linearGradient id="forestMistLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFDF8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#2E6A4E" stopOpacity="0.18" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <FloatingPearlOrbs tone="scroll" />
    </div>
  );
};
