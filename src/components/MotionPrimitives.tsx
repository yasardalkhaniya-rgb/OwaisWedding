import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

export const SILK_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Mobile-safe viewport configuration:
 * - once: true guarantees elements never disappear or blink to blank during fast scrolling.
 * - amount: "some" guarantees tall mobile cards always trigger immediately on entry.
 */
export const SAFE_VIEWPORT = {
  once: true,
  amount: "some" as const,
  margin: "0px 0px -30px 0px",
};

interface SlideInFromSideProps {
  children: React.ReactNode;
  direction?: "left" | "right";
  delay?: number;
  className?: string;
  id?: string;
  immediate?: boolean;
}

/**
 * Unmistakable side-gliding entrance (x: ±85 -> 0) using GPU transform + opacity only.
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
  const offsetX = direction === "left" ? -85 : 85;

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
            viewport: SAFE_VIEWPORT,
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
  direction?: "left" | "right" | "up";
  delay?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  immediate?: boolean;
}

/**
 * Smooth flying / gliding reveal for Great Vibes calligraphy headings.
 * NEVER uses clipPath, filter: blur(), or transparent text fills so headings
 * remain 100% solid and visible across mobile Chromium & Safari.
 */
export const ScriptInkReveal: React.FC<ScriptInkRevealProps> = ({
  children,
  direction = "up",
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

  const startX = direction === "left" ? -85 : direction === "right" ? 85 : 0;
  const startY = direction === "up" ? 32 : 0;

  return (
    <MotionTag
      initial={{
        opacity: 0,
        x: startX,
        y: startY,
        scale: 0.92,
      }}
      {...(immediate
        ? {
            animate: {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
            },
          }
        : {
            whileInView: {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
            },
            viewport: SAFE_VIEWPORT,
          })}
      transition={{ duration: 0.9, ease: SILK_EASE, delay }}
      style={{ willChange: "transform, opacity" }}
      className={className}
    >
      {children}
    </MotionTag>
  );
};

interface FadeBlurInOutProps {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  delay?: number;
  className?: string;
  immediate?: boolean;
}

/**
 * GPU-accelerated fade + directional glide (with horizontal AnimatePresence crossfade support).
 * Never uses filter: blur() so mobile compositing stays crisp and reliable.
 */
export const FadeBlurInOut: React.FC<FadeBlurInOutProps> = ({
  children,
  direction = "up",
  delay = 0,
  className = "",
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const xStart = direction === "left" ? -30 : direction === "right" ? 30 : 0;
  const yStart = direction === "up" ? 24 : direction === "down" ? -24 : 0;
  const xExit = direction === "left" ? 30 : direction === "right" ? -30 : 0;
  const yExit = direction === "left" || direction === "right" ? 0 : -14;

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: xStart, y: yStart }}
      {...(immediate
        ? { animate: { opacity: 1, x: 0, y: 0 } }
        : {
            whileInView: { opacity: 1, x: 0, y: 0 },
            viewport: SAFE_VIEWPORT,
          })}
      exit={{ opacity: 0, x: xExit, y: yExit }}
      transition={{ duration: 0.55, ease: SILK_EASE, delay }}
      style={{ willChange: "transform, opacity" }}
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
  fromSide?: "left" | "right" | "bottom";
}

const makeStaggerParentVariants = (): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
});

const makeStaggerChildVariants = (fromSide: "left" | "right" | "bottom"): Variants => ({
  hidden: {
    opacity: 0,
    x: fromSide === "left" ? -28 : fromSide === "right" ? 28 : 0,
    y: fromSide === "bottom" ? 18 : 10,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.65, ease: SILK_EASE },
  },
});

/**
 * Orchestrates cascading text blocks cleanly (0.12s stagger per line).
 * Uses SAFE_VIEWPORT so tall cards never stall invisible.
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
      variants={makeStaggerParentVariants()}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : {
            whileInView: "visible",
            viewport: SAFE_VIEWPORT,
          })}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const StaggerLineItem: React.FC<{
  children: React.ReactNode;
  className?: string;
  fromSide?: "left" | "right" | "bottom";
}> = ({ children, className = "", fromSide = "bottom" }) => {
  const shouldReduceMotion = useReducedMotion();
  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div variants={makeStaggerChildVariants(fromSide)} className={className}>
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
  "top-left": { x: -45, y: -45, rotate: -10 },
  "top-right": { x: 45, y: -45, rotate: 10 },
  "bottom-left": { x: -45, y: 45, rotate: 10 },
  "bottom-right": { x: 45, y: 45, rotate: -10 },
} as const;

/**
 * Diagonal flying entrance resting into a smooth infinite float or pendulum lantern sway.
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
            viewport: SAFE_VIEWPORT,
          })}
      transition={{ duration: 0.85, ease: SILK_EASE, delay }}
      className={className}
    >
      <motion.div
        animate={
          pendulum
            ? { rotate: [-3, 3, -3] }
            : { y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] }
        }
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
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
 * 14 lightweight drifting gold flakes, ivory petals, and sage leaves.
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
