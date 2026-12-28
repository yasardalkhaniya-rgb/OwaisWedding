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

const PEARL_ORBS: PearlOrb[] = [
  { id: 1, left: "8%", size: 8, duration: 11, delay: 0, driftX: 18, color: "#FFFDF8", depthBlur: "blur-[0px]" },
  { id: 2, left: "16%", size: 4, duration: 13, delay: 1.5, driftX: -12, color: "#EAE0C8", depthBlur: "blur-[0.5px]" },
  { id: 3, left: "25%", size: 10, duration: 12, delay: 3.1, driftX: 20, color: "#FAF6EB", depthBlur: "blur-[0px]" },
  { id: 4, left: "34%", size: 5, duration: 14, delay: 0.7, driftX: -14, color: "#D6C59E", depthBlur: "blur-[0.5px]" },
  { id: 5, left: "46%", size: 7, duration: 10.5, delay: 2.2, driftX: 12, color: "#C4D2C7", depthBlur: "blur-[0px]" },
  { id: 6, left: "58%", size: 5, duration: 13.5, delay: 4.0, driftX: -16, color: "#EAE0C8", depthBlur: "blur-[0.5px]" },
  { id: 7, left: "69%", size: 9, duration: 11.8, delay: 1.1, driftX: 15, color: "#FAF6EB", depthBlur: "blur-[0px]" },
  { id: 8, left: "78%", size: 5, duration: 14.2, delay: 2.9, driftX: -11, color: "#7BA28C", depthBlur: "blur-[0.5px]" },
  { id: 9, left: "89%", size: 8, duration: 10.8, delay: 0.4, driftX: -15, color: "#EFE6D2", depthBlur: "blur-[0px]" },
  { id: 10, left: "13%", size: 6, duration: 13.1, delay: 5.2, driftX: 14, color: "#FAF6EB", depthBlur: "blur-[0.5px]" },
  { id: 11, left: "53%", size: 4, duration: 12.1, delay: 5.9, driftX: -12, color: "#C4D2C7", depthBlur: "blur-[0.5px]" },
  { id: 12, left: "84%", size: 7, duration: 12.4, delay: 3.5, driftX: 12, color: "#EAE0C8", depthBlur: "blur-[0px]" },
];

export const FloatingPearlOrbs: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-20">
      {PEARL_ORBS.map((orb) => (
        <motion.span
          key={orb.id}
          initial={{ y: "106%", x: 0, opacity: 0, scale: 0.7 }}
          animate={{
            y: ["105%", "-10%"],
            x: [0, orb.driftX, -orb.driftX * 0.5, orb.driftX * 0.6],
            opacity: [0, 0.72, 0.55, 0],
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
            background: `radial-gradient(circle at 32% 32%, #FFFFFF 0%, ${orb.color} 68%, rgba(255,255,255,0.2) 100%)`,
            boxShadow: `0 0 12px ${orb.color}88`,
          }}
          className={`absolute bottom-0 block rounded-full ${orb.depthBlur}`}
        />
      ))}
    </div>
  );
};

/**
 * Multi-depth CSS 3D & Scroll-Parallax Atmospheric Background in Dark Pista Green & Ivory.
 */
export const Atmospheric3DBackdrop: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const yFarLayer = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yMidLayer = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const rotateRingX = useTransform(scrollYProgress, [0, 1], [58, 70]);
  const rotateRingZ = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const moonScale = useTransform(scrollYProgress, [0, 0.35], [1, 0.85]);
  const moonOpacity = useTransform(scrollYProgress, [0, 0.4], [0.95, 0.25]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-0 h-dvh -mb-[100dvh] w-full overflow-hidden z-10 perspective-1400"
    >
      {/* Far 3D Astrolabe Khatam Geometry Plane */}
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
        className="absolute left-1/2 top-[22%] -translate-x-1/2 opacity-[0.16]"
      >
        <MughalKhatamRosette className="w-[420px] h-[420px]" tone="silver" />
      </motion.div>

      {/* Secondary Lower 3D Tilted Khatam Orbit */}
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
        className="absolute left-1/2 top-[78%] -translate-x-1/2 opacity-[0.14]"
      >
        <MughalKhatamRosette className="w-[380px] h-[380px]" tone="gold" />
      </motion.div>

      {/* Luminous Warm Ivory Moon & Sculpted Pista-Ivory Clouds */}
      <motion.div
        style={shouldReduceMotion ? undefined : { scale: moonScale, opacity: moonOpacity }}
        className="absolute right-4 top-10 opacity-80"
      >
        <div className="h-11 w-11 rounded-full bg-gradient-to-br from-[#FFFDF8] via-[#F4EEDB] to-[#D6C59E] shadow-[0_0_55px_rgba(244,238,219,0.58)]" />
      </motion.div>

      <div className="animate-cloud-slow absolute -left-10 top-14 opacity-25">
        <svg viewBox="0 0 220 75" className="w-48 h-16" fill="none">
          <path
            d="M18 60 C10 60 6 52 12 45 C18 38 30 39 36 42 C42 26 64 20 82 30 C92 16 118 16 130 30 C144 26 164 34 166 48 C176 48 184 54 180 60 Z"
            fill="url(#pistaCloudLeft)"
          />
          <defs>
            <linearGradient id="pistaCloudLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#8AA896" stopOpacity="0.16" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="animate-cloud-slower absolute -right-8 top-28 opacity-22">
        <svg viewBox="0 0 220 75" className="w-44 h-14" fill="none">
          <path
            d="M28 60 C18 60 14 52 20 45 C28 38 40 39 46 42 C54 26 76 20 94 30 C104 18 128 18 140 30 C154 26 172 34 174 48 C184 48 190 54 186 60 Z"
            fill="url(#pistaCloudRight)"
          />
          <defs>
            <linearGradient id="pistaCloudRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#46785E" stopOpacity="0.14" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <FloatingPearlOrbs />
    </div>
  );
};
