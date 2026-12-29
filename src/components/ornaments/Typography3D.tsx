import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface Animated3DTextProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  dir?: "rtl" | "ltr";
  immediate?: boolean;
}

/**
 * 3D Perspective Typography Reveal.
 * Tilts gracefully in 3D space (rotateX + depth translation) as sections scroll into view.
 */
export const Animated3DText: React.FC<Animated3DTextProps> = ({
  children,
  className = "",
  delay = 0,
  as = "div",
  dir,
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = motion[as];

  if (shouldReduceMotion) {
    const PlainTag = as;
    return (
      <PlainTag dir={dir} className={className}>
        {children}
      </PlainTag>
    );
  }

  return (
    <div className="perspective-900">
      <MotionTag
        dir={dir}
        initial={{ opacity: 0, y: 24, rotateX: 34, scale: 0.96 }}
        {...(immediate
          ? { animate: { opacity: 1, y: 0, rotateX: 0, scale: 1 } }
          : {
              whileInView: { opacity: 1, y: 0, rotateX: 0, scale: 1 },
              viewport: { once: true, amount: 0.14 },
            })}
        transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className={className}
      >
        {children}
      </MotionTag>
    </div>
  );
};

/**
 * Wavy Dotted & Forest Diamond Filigree Divider inspired by luxury Islamic invites.
 */
export const WavyScrollDivider: React.FC = () => (
  <div className="relative z-20 mx-auto my-2 flex w-full max-w-[310px] items-center justify-center py-4">
    <svg viewBox="0 0 320 26" className="w-full h-6" fill="none" aria-hidden="true">
      <path
        d="M8 13 Q 40 3, 72 13 T 136 13"
        stroke="#B8924A"
        strokeOpacity="0.6"
        strokeWidth="1.2"
        strokeDasharray="3 5"
        strokeLinecap="round"
      />
      <path
        d="M184 13 Q 216 23, 248 13 T 312 13"
        stroke="#B8924A"
        strokeOpacity="0.6"
        strokeWidth="1.2"
        strokeDasharray="3 5"
        strokeLinecap="round"
      />
      <path
        d="M160 6 L167 13 L160 20 L153 13 Z"
        fill="#1A4A34"
        stroke="#B8924A"
        strokeWidth="1.15"
      />
      <circle cx="144" cy="13" r="1.5" fill="#1A4A34" opacity="0.7" />
      <circle cx="176" cy="13" r="1.5" fill="#1A4A34" opacity="0.7" />
    </svg>
  </div>
);
