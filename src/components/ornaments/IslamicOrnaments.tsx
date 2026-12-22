import React from "react";

interface OrnamentProps {
  className?: string;
}

/**
 * 8-fold & 16-fold Mughal-Andalusian Khatam Geometric Rosette.
 * Hairline champagne gold & silver-pewter lattice inspired by Islamic architecture
 * and metallic zari threadwork.
 */
export const MughalKhatamRosette: React.FC<OrnamentProps & { tone?: "gold" | "silver" | "slate" }> = ({
  className = "w-48 h-48",
  tone = "gold",
}) => {
  const strokePrimary =
    tone === "silver" ? "#CBD2DC" : tone === "slate" ? "#7E94A6" : "#C6A87C";
  const strokeSecondary =
    tone === "silver" ? "#4B74C2" : tone === "slate" ? "#C6A87C" : "#7E94A6";

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer architectural guide rings */}
      <circle cx="120" cy="120" r="112" stroke={strokePrimary} strokeWidth="0.65" strokeDasharray="3 5" opacity="0.7" />
      <circle cx="120" cy="120" r="102" stroke={strokePrimary} strokeWidth="0.8" opacity="0.55" />
      <circle cx="120" cy="120" r="76" stroke={strokeSecondary} strokeWidth="0.65" opacity="0.45" />

      {/* 8-point Rub el Hizb rotated squares */}
      <g opacity="0.85">
        <rect
          x="52"
          y="52"
          width="136"
          height="136"
          stroke={strokePrimary}
          strokeWidth="0.9"
        />
        <rect
          x="52"
          y="52"
          width="136"
          height="136"
          transform="rotate(45 120 120)"
          stroke={strokePrimary}
          strokeWidth="0.9"
        />
      </g>

      {/* Secondary rotated 16-point star */}
      <g opacity="0.55">
        <rect
          x="68"
          y="68"
          width="104"
          height="104"
          transform="rotate(22.5 120 120)"
          stroke={strokeSecondary}
          strokeWidth="0.75"
        />
        <rect
          x="68"
          y="68"
          width="104"
          height="104"
          transform="rotate(67.5 120 120)"
          stroke={strokeSecondary}
          strokeWidth="0.75"
        />
      </g>

      {/* 8-petal Mughal cusped lotus core */}
      {Array.from({ length: 8 }).map((_, idx) => (
        <path
          key={idx}
          d="M120 56 C130 82, 132 100, 120 120 C108 100, 110 82, 120 56 Z"
          transform={`rotate(${idx * 45} 120 120)`}
          stroke={strokePrimary}
          strokeWidth="0.75"
          opacity="0.7"
        />
      ))}

      {/* Cardinal sapphire/gold seed dots */}
      {Array.from({ length: 8 }).map((_, idx) => {
        const angle = (idx * Math.PI) / 4;
        const x = 120 + Math.cos(angle) * 96;
        const y = 120 + Math.sin(angle) * 96;
        return <circle key={idx} cx={x} cy={y} r="1.9" fill={strokePrimary} opacity="0.85" />;
      })}

      <circle cx="120" cy="120" r="18" stroke={strokePrimary} strokeWidth="0.9" opacity="0.9" />
      <circle cx="120" cy="120" r="5" fill={strokeSecondary} opacity="0.8" />
    </svg>
  );
};

/**
 * Botanical Leaf & Berry Sprig Filigree.
 * Directly modeled on Owais's sapphire-cobalt & silver-pewter foliage embroidery
 * paired with Fatima's delicate champagne-dori trailing vines.
 */
export const BotanicalZariSprig: React.FC<
  OrnamentProps & { variant?: "groom" | "bride" | "dual"; flip?: boolean }
> = ({ className = "w-32 h-32", variant = "dual", flip = false }) => {
  const stemColor = variant === "bride" ? "#C6A87C" : "#B8C0CC";
  const primaryLeaf =
    variant === "bride" ? "#D9BCB4" : variant === "groom" ? "#3B63B0" : "#2F518F";
  const secondaryLeaf =
    variant === "bride" ? "#7E94A6" : variant === "groom" ? "#CBD2DC" : "#C6A87C";
  const berryColor =
    variant === "bride" ? "#C6A87C" : variant === "groom" ? "#5E83CC" : "#D9BCB4";

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? "-scale-x-100" : ""}`}
      aria-hidden="true"
    >
      {/* Main sweeping embroidered stem */}
      <path
        d="M16 144 C38 118, 62 96, 86 68 C108 42, 126 24, 146 14"
        stroke={stemColor}
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      <path
        d="M42 116 C64 112, 88 106, 114 92"
        stroke={stemColor}
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M72 84 C68 58, 72 38, 84 18"
        stroke={stemColor}
        strokeWidth="0.85"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Scalloped embroidered leaves (echoing the layered stitch veining on Owais's jacket) */}
      <g>
        <path
          d="M52 108 C42 94, 48 76, 66 72 C64 90, 62 102, 52 108 Z"
          fill={primaryLeaf}
          fillOpacity="0.22"
          stroke={secondaryLeaf}
          strokeWidth="1"
        />
        <path d="M52 106 L62 78" stroke={stemColor} strokeWidth="0.7" opacity="0.8" />

        <path
          d="M84 70 C92 52, 110 46, 126 52 C114 68, 98 74, 84 70 Z"
          fill={primaryLeaf}
          fillOpacity="0.26"
          stroke={primaryLeaf}
          strokeWidth="1"
        />
        <path d="M86 69 L118 55" stroke={stemColor} strokeWidth="0.7" opacity="0.8" />

        <path
          d="M108 44 C104 28, 114 16, 128 14 C126 28, 120 38, 108 44 Z"
          fill={secondaryLeaf}
          fillOpacity="0.2"
          stroke={secondaryLeaf}
          strokeWidth="0.95"
        />

        <path
          d="M86 104 C98 112, 116 112, 128 100 C116 92, 100 94, 86 104 Z"
          fill={primaryLeaf}
          fillOpacity="0.22"
          stroke={secondaryLeaf}
          strokeWidth="0.95"
        />
      </g>

      {/* Clustered berry/sequin buds */}
      <circle cx="75" cy="34" r="2.6" fill={berryColor} opacity="0.9" />
      <circle cx="83" cy="24" r="2.2" fill={secondaryLeaf} opacity="0.85" />
      <circle cx="91" cy="32" r="2.4" fill={primaryLeaf} opacity="0.85" />
      <circle cx="122" cy="88" r="2.5" fill={berryColor} opacity="0.9" />
      <circle cx="131" cy="83" r="2" fill={secondaryLeaf} opacity="0.8" />
      <circle cx="144" cy="14" r="2.8" fill={berryColor} opacity="0.95" />
    </svg>
  );
};

/**
 * Silver Bandhgala Clasp & Octagonal Khatam Seal.
 * Inspired by the silver rectangular metallic clasps down Owais's jacket placket.
 */
export const BandhgalaClaspSeal: React.FC<OrnamentProps> = ({ className = "w-14 h-14" }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="14"
      y="14"
      width="36"
      height="36"
      rx="3"
      stroke="#CBD2DC"
      strokeWidth="1.15"
      fill="#161D2B"
    />
    <rect
      x="14"
      y="14"
      width="36"
      height="36"
      rx="3"
      transform="rotate(45 32 32)"
      stroke="#C6A87C"
      strokeWidth="1"
      fill="#0F131B"
      fillOpacity="0.72"
    />
    <rect
      x="21"
      y="25"
      width="22"
      height="14"
      rx="2.5"
      stroke="#CBD2DC"
      strokeWidth="1.1"
      fill="#232D42"
    />
    <circle cx="32" cy="32" r="2.4" fill="#C6A87C" />
    <circle cx="25.5" cy="32" r="1.2" fill="#5E83CC" />
    <circle cx="38.5" cy="32" r="1.2" fill="#5E83CC" />
  </svg>
);

/**
 * Mughal Scalloped Arch Header SVG.
 * Echoes both the scalloped panel borders of Fatima's rosewater organza gown
 * and sunlit Mughal-Andalusian jaali arches.
 */
export const MughalScallopedArch: React.FC<OrnamentProps & { strokeColor?: string }> = ({
  className = "w-full h-16",
  strokeColor = "#C6A87C",
}) => (
  <svg
    viewBox="0 0 360 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M8 68 C24 68, 36 52, 54 52 C70 52, 82 36, 102 36 C122 36, 136 20, 156 20 C168 20, 174 10, 180 4 C186 10, 192 20, 204 20 C224 20, 238 36, 258 36 C278 36, 290 52, 306 52 C324 52, 336 68, 352 68"
      stroke={strokeColor}
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M22 68 C36 68, 46 56, 62 56 C78 56, 88 42, 108 42 C126 42, 138 28, 158 28 C168 28, 175 18, 180 12 C185 18, 192 28, 202 28 C222 28, 234 42, 252 42 C272 42, 282 56, 298 56 C314 56, 324 68, 338 68"
      stroke={strokeColor}
      strokeWidth="0.65"
      opacity="0.55"
    />
    <circle cx="180" cy="4" r="2.2" fill={strokeColor} />
  </svg>
);

/**
 * Architectural Jaali Geometric Divider.
 */
export const JaaliDivider: React.FC<OrnamentProps & { dark?: boolean }> = ({
  className = "w-full max-w-[260px] h-6 mx-auto",
  dark = false,
}) => {
  const line = dark ? "#C6A87C" : "#B59469";
  const jewel = dark ? "#5E83CC" : "#7E94A6";

  return (
    <svg viewBox="0 0 260 24" fill="none" className={className} aria-hidden="true">
      <line x1="8" y1="12" x2="104" y2="12" stroke={line} strokeWidth="0.75" opacity="0.6" />
      <line x1="156" y1="12" x2="252" y2="12" stroke={line} strokeWidth="0.75" opacity="0.6" />
      <path d="M116 12 L130 4 L144 12 L130 20 Z" stroke={line} strokeWidth="0.9" />
      <path d="M123 12 L130 8 L137 12 L130 16 Z" fill={jewel} fillOpacity="0.4" stroke={jewel} strokeWidth="0.7" />
      <circle cx="108" cy="12" r="1.5" fill={line} />
      <circle cx="152" cy="12" r="1.5" fill={line} />
    </svg>
  );
};
