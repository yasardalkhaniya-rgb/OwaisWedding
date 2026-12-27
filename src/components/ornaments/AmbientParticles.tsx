import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface PearlOrb {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  color: string;
  kind: "pearl" | "sparkle";
}

const PEARL_ORBS: PearlOrb[] = [
  { id: 1, left: "7%", size: 7, duration: 10.5, delay: 0, driftX: 16, color: "#FAF7F4", kind: "pearl" },
  { id: 2, left: "16%", size: 4, duration: 12, delay: 1.4, driftX: -12, color: "#E2CCA5", kind: "sparkle" },
  { id: 3, left: "26%", size: 9, duration: 11, delay: 3.1, driftX: 18, color: "#CBD2DC", kind: "pearl" },
  { id: 4, left: "36%", size: 4, duration: 13.5, delay: 0.6, driftX: -14, color: "#E2CCA5", kind: "sparkle" },
  { id: 5, left: "47%", size: 6, duration: 10, delay: 2.0, driftX: 10, color: "#99AEC0", kind: "pearl" },
  { id: 6, left: "58%", size: 5, duration: 12.2, delay: 4.1, driftX: -16, color: "#E2CCA5", kind: "sparkle" },
  { id: 7, left: "69%", size: 8, duration: 11.4, delay: 1.1, driftX: 14, color: "#FAF7F4", kind: "pearl" },
  { id: 8, left: "79%", size: 5, duration: 13, delay: 2.9, driftX: -10, color: "#5E83CC", kind: "sparkle" },
  { id: 9, left: "89%", size: 7, duration: 10.2, delay: 0.3, driftX: -14, color: "#D9BCB4", kind: "pearl" },
  { id: 10, left: "12%", size: 6, duration: 12.6, delay: 5.0, driftX: 14, color: "#FAF7F4", kind: "pearl" },
  { id: 11, left: "52%", size: 4, duration: 11.2, delay: 5.8, driftX: -12, color: "#CBD2DC", kind: "sparkle" },
  { id: 12, left: "84%", size: 6, duration: 11.9, delay: 3.4, driftX: 12, color: "#E2CCA5", kind: "pearl" },
];

export const AmbientParticles: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
    >
      {PEARL_ORBS.map((orb) => (
        <motion.span
          key={orb.id}
          initial={{ y: "106%", x: 0, opacity: 0, scale: 0.7 }}
          animate={{
            y: ["105%", "-10%"],
            x: [0, orb.driftX, -orb.driftX * 0.5, orb.driftX * 0.6],
            opacity: [0, 0.72, 0.58, 0],
            scale: [0.7, 1, 0.85],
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
              orb.kind === "pearl"
                ? `radial-gradient(circle at 32% 32%, #FFFFFF 0%, ${orb.color} 68%, rgba(255,255,255,0.2) 100%)`
                : orb.color,
            borderRadius: orb.kind === "pearl" ? "9999px" : "2px",
            boxShadow: `0 0 10px ${orb.color}77`,
          }}
          className="absolute bottom-0 block"
        />
      ))}
    </div>
  );
};
