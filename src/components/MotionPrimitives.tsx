import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

export const SILK_EASE = [0.22, 1, 0.36, 1] as const;

interface SlideInFromSideProps {
  children: React.ReactNode;
  direction?: "left" | "right";
  delay?: number;
  className?: string;
  id?: string;
  immediate?: boolean;
}

/**
 * Slides elements smoothly from off-side (x: ±70) using SILK_EASE.
 * Re-animates seamlessly as guests scroll into/out of view (once: false).
 */
export const SlideInFromSide: React.FC<SlideInFromSideProps> = ({
  children,
  direction = "left",
  delay = 0,
  className = "",
  id,
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const offsetX = direction === "left" ? -70 : 70;

  if (shouldReduceMotion) {
    return (
      <div id={id} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      id={id}
      initial={{ x: offsetX, opacity: 0 }}
      {...(immediate
        ? { animate: { x: 0, opacity: 1 } }
        : {
            whileInView: { x: 0, opacity: 1 },
            viewport: { once: false, amount: 0.2 },
          })}
      transition={{ duration: 0.85, ease: SILK_EASE, delay }}
      style={{ willChange: "transform, opacity" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ScriptInkRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  immediate?: boolean;
}

/**
 * Left-to-right calligraphy sweep reveal for Great Vibes headings.
 * Leaves subtle generous negative inset margins so tall ascenders, swashes,
 * and descenders of Great Vibes never clip cleanly.
 */
export const ScriptInkReveal: React.FC<ScriptInkRevealProps> = ({
  children,
  delay = 0,
  className = "",
  as = "div",
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = motion[as];

  if (shouldReduceMotion) {
    const PlainTag = as;
    return <PlainTag className={className}>{children}</PlainTag>;
  }

  return (
    <MotionTag
      initial={{
        clipPath: "inset(-22% 105% -22% -10%)",
        opacity: 0.2,
        filter: "blur(4px)",
      }}
      {...(immediate
        ? {
            animate: {
              clipPath: "inset(-22% -10% -22% -10%)",
              opacity: 1,
              filter: "blur(0px)",
            },
          }
        : {
            whileInView: {
              clipPath: "inset(-22% -10% -22% -10%)",
              opacity: 1,
              filter: "blur(0px)",
            },
            viewport: { once: false, amount: 0.25 },
          })}
      transition={{ duration: 1.15, ease: SILK_EASE, delay }}
      style={{ willChange: "clip-path, opacity, filter" }}
      className={className}
    >
      {children}
    </MotionTag>
  );
};

interface FadeBlurInOutProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "none";
  delay?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * Cinematic fade & blur resolve, with clean exit support for AnimatePresence transitions.
 */
export const FadeBlurInOut: React.FC<FadeBlurInOutProps> = ({
  children,
  direction = "up",
  delay = 0,
  className = "",
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const yStart = direction === "up" ? 22 : direction === "down" ? -22 : 0;

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yStart, filter: "blur(6px)" }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0, filter: "blur(0px)" } }
        : {
            whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
            viewport: { once: false, amount: 0.25 },
          })}
      exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
      transition={{ duration: 0.65, ease: SILK_EASE, delay }}
      style={{ willChange: "transform, opacity, filter" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerTextLinesProps {
  children: React.ReactNode;
  className?: string;
  immediate?: boolean;
}

const staggerParentVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.1,
    },
  },
};

const staggerChildVariants: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(3px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: SILK_EASE },
  },
};

/**
 * Orchestrates cascading text blocks cleanly (0.14s stagger per line).
 */
export const StaggerTextLines: React.FC<StaggerTextLinesProps> = ({
  children,
  className = "",
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={staggerParentVariants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : {
            whileInView: "visible",
            viewport: { once: false, amount: 0.22 },
          })}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerLineItem: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = "",
}) => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div variants={staggerChildVariants} className={className}>
      {children}
    </motion.div>
  );
};

interface FlyingElementProps {
  children: React.ReactNode;
  from: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  delay?: number;
  className?: string;
  immediate?: boolean;
  pendulum?: boolean;
}

const FLY_OFFSETS = {
  "top-left": { x: -42, y: -34, rotate: -8 },
  "top-right": { x: 42, y: -34, rotate: 8 },
  "bottom-left": { x: -42, y: 34, rotate: 8 },
  "bottom-right": { x: 42, y: 34, rotate: -8 },
} as const;

/**
 * Curved diagonal flying entrance resting into a gentle infinite float or pendulum sway.
 */
export const FlyingElement: React.FC<FlyingElementProps> = ({
  children,
  from,
  delay = 0,
  className = "",
  immediate = false,
  pendulum = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const origin = FLY_OFFSETS[from];

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ x: origin.x, y: origin.y, rotate: origin.rotate, scale: 0.85, opacity: 0 }}
      {...(immediate
        ? { animate: { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 } }
        : {
            whileInView: { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 },
            viewport: { once: false, amount: 0.15 },
          })}
      transition={{ duration: 0.9, ease: SILK_EASE, delay }}
      className={className}
    >
      <motion.div
        animate={
          pendulum
            ? { rotate: [-2.5, 2.5, -2.5] }
            : { y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] }
        }
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: pendulum ? "top center" : "center center" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

interface DriftingParticle {
  id: number;
  startX: string;
  driftX: number;
  size: number;
  duration: number;
  delay: number;
  kind: "gold" | "petal" | "leaf";
  rotateStart: number;
}

const DRIFT_PARTICLES: DriftingParticle[] = [
  { id: 1, startX: "10%", driftX: 34, size: 7, duration: 12, delay: 0, kind: "gold", rotateStart: 0 },
  { id: 2, startX: "24%", driftX: -28, size: 9, duration: 14.5, delay: 1.8, kind: "petal", rotateStart: 25 },
  { id: 3, startX: "39%", driftX: 40, size: 6, duration: 11.5, delay: 3.2, kind: "leaf", rotateStart: -20 },
  { id: 4, startX: "55%", driftX: -32, size: 8, duration: 13.8, delay: 0.6, kind: "petal", rotateStart: 40 },
  { id: 5, startX: "72%", driftX: 26, size: 6, duration: 12.6, delay: 2.5, kind: "gold", rotateStart: 10 },
  { id: 6, startX: "86%", driftX: -38, size: 9, duration: 15, delay: 4.1, kind: "leaf", rotateStart: -35 },
  { id: 7, startX: "16%", driftX: 30, size: 5, duration: 13.2, delay: 5.4, kind: "gold", rotateStart: 15 },
  { id: 8, startX: "48%", driftX: -24, size: 8, duration: 14.2, delay: 6.2, kind: "petal", rotateStart: 50 },
  { id: 9, startX: "64%", driftX: 36, size: 7, duration: 11.8, delay: 3.9, kind: "leaf", rotateStart: -15 },
  { id: 10, startX: "92%", driftX: -34, size: 7, duration: 13.4, delay: 1.2, kind: "petal", rotateStart: 30 },
  { id: 11, startX: "31%", driftX: 28, size: 5, duration: 14.8, delay: 7.0, kind: "gold", rotateStart: 0 },
  { id: 12, startX: "78%", driftX: -30, size: 8, duration: 12.9, delay: 4.8, kind: "petal", rotateStart: 20 },
  { id: 13, startX: "6%", driftX: 32, size: 7, duration: 15.2, delay: 2.9, kind: "leaf", rotateStart: -40 },
  { id: 14, startX: "60%", driftX: -26, size: 6, duration: 13.6, delay: 5.7, kind: "gold", rotateStart: 12 },
];

/**
 * 14 GPU-friendly floating petals, sage micro-leaves & gold shimmer flakes drifting
 * diagonally downward with soft top/bottom opacity fades.
 */
export const AmbientFloatingPetals: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-20">
      {DRIFT_PARTICLES.map((p) => {
        const shapeStyle =
          p.kind === "petal"
            ? {
                width: p.size,
                height: p.size * 1.35,
                borderRadius: "65% 35% 65% 35%",
                background: "radial-gradient(circle at 30% 30%, #FFFDF8 0%, #EFE2C4 85%)",
                boxShadow: "0 0 8px rgba(250,246,235,0.45)",
              }
            : p.kind === "leaf"
              ? {
                  width: p.size * 0.85,
                  height: p.size * 1.5,
                  borderRadius: "0 85% 0 85%",
                  background: "linear-gradient(135deg, #3A7257 0%, #1F513A 100%)",
                  opacity: 0.65,
                }
              : {
                  width: p.size,
                  height: p.size,
                  borderRadius: "9999px",
                  background: "radial-gradient(circle at 35% 35%, #FFFDF7 0%, #D4B679 75%)",
                  boxShadow: "0 0 10px rgba(212,182,121,0.65)",
                };

        return (
          <motion.span
            key={p.id}
            initial={{ top: "-6%", opacity: 0, x: 0, rotate: p.rotateStart }}
            animate={{
              top: ["-6%", "104%"],
              x: [0, p.driftX, p.driftX * 0.4, p.driftX * 1.15],
              rotate: [p.rotateStart, p.rotateStart + 95, p.rotateStart + 180],
              opacity: [0, 0.52, 0.44, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              left: p.startX,
              willChange: "transform, top, opacity",
              ...shapeStyle,
            }}
            className="absolute block"
          />
        );
      })}
    </div>
  );
};
