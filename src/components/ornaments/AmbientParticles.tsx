import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ParticleSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  color: string;
  shape: "diamond" | "sequin";
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: "8%", size: 5, duration: 9, delay: 0, driftX: 16, color: "#4B74C2", shape: "diamond" },
  { id: 2, left: "18%", size: 4, duration: 11, delay: 1.5, driftX: -12, color: "#E2CCA5", shape: "sequin" },
  { id: 3, left: "27%", size: 6, duration: 10, delay: 3.2, driftX: 18, color: "#CBD2DC", shape: "diamond" },
  { id: 4, left: "38%", size: 4, duration: 12.5, delay: 0.7, driftX: -14, color: "#C6A87C", shape: "sequin" },
  { id: 5, left: "48%", size: 5, duration: 9.8, delay: 2.1, driftX: 10, color: "#5E83CC", shape: "sequin" },
  { id: 6, left: "61%", size: 4, duration: 11.4, delay: 4.0, driftX: -18, color: "#E2CCA5", shape: "diamond" },
  { id: 7, left: "72%", size: 6, duration: 10.2, delay: 1.2, driftX: 14, color: "#CBD2DC", shape: "sequin" },
  { id: 8, left: "83%", size: 5, duration: 13, delay: 2.8, driftX: -10, color: "#4B74C2", shape: "diamond" },
  { id: 9, left: "92%", size: 4, duration: 9.5, delay: 0.4, driftX: -15, color: "#D9BCB4", shape: "sequin" },
  { id: 10, left: "14%", size: 5, duration: 12, delay: 5.1, driftX: 14, color: "#C6A87C", shape: "diamond" },
  { id: 11, left: "54%", size: 4, duration: 10.8, delay: 6.0, driftX: -12, color: "#A6B9C8", shape: "sequin" },
  { id: 12, left: "78%", size: 5, duration: 11.8, delay: 3.6, driftX: 12, color: "#E2CCA5", shape: "diamond" },
];

export const AmbientParticles: React.FC<{ variant?: "dark" | "light" }> = ({
  variant = "light",
}) => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
    >
      {PARTICLES.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: "105%", x: 0, opacity: 0, rotate: 0, scale: 0.7 }}
          animate={{
            y: ["104%", "-8%"],
            x: [0, p.driftX, -p.driftX * 0.5, p.driftX * 0.6],
            opacity: [0, variant === "dark" ? 0.65 : 0.5, variant === "dark" ? 0.55 : 0.45, 0],
            rotate: [0, 180, 360],
            scale: [0.7, 1, 0.85],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            borderRadius: p.shape === "sequin" ? "9999px" : "1.5px",
            boxShadow: `0 0 8px ${p.color}66`,
          }}
          className="absolute bottom-0 block"
        />
      ))}
    </div>
  );
};
