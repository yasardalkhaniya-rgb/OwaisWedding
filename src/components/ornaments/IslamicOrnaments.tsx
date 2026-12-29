import React from "react";

interface OrnamentProps {
  className?: string;
}

/**
 * 8-fold & 16-fold Mughal-Andalusian Khatam Geometric Rosette.
 * Styled in Royal Forest Green, Ivory Cream, and Warm Antique Zari Gold.
 */
export const MughalKhatamRosette: React.FC<
  OrnamentProps & { tone?: "gold" | "silver" | "slate" | "forest" }
> = ({ className = "w-48 h-48", tone = "forest" }) => {
  const strokePrimary =
    tone === "silver"
      ? "#FAF6EB"
      : tone === "slate"
        ? "#225C42"
        : tone === "forest"
          ? "#1A4A34"
          : "#B8924A";
  const strokeSecondary =
    tone === "silver"
      ? "#D4B679"
      : tone === "slate"
        ? "#B8924A"
        : tone === "forest"
          ? "#B8924A"
          : "#387156";

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="120"
        cy="120"
        r="112"
        stroke={strokePrimary}
        strokeWidth="0.65"
        strokeDasharray="3 5"
        opacity="0.7"
      />
      <circle cx="120" cy="120" r="102" stroke={strokePrimary} strokeWidth="0.8" opacity="0.55" />
      <circle cx="120" cy="120" r="76" stroke={strokeSecondary} strokeWidth="0.65" opacity="0.45" />

      <g opacity="0.85">
        <rect x="52" y="52" width="136" height="136" stroke={strokePrimary} strokeWidth="0.9" />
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

      {Array.from({ length: 8 }).map((_, idx) => {
        const angle = (idx * Math.PI) / 4;
        const x = 120 + Math.cos(angle) * 96;
        const y = 120 + Math.sin(angle) * 96;
        return <circle key={idx} cx={x} cy={y} r="1.9" fill={strokePrimary} opacity="0.85" />;
      })}

      <circle cx="120" cy="120" r="18" stroke={strokePrimary} strokeWidth="0.9" opacity="0.9" />
      <circle cx="120" cy="120" r="5" fill={strokeSecondary} opacity="0.85" />
    </svg>
  );
};

/**
 * Botanical Leaf, White Rose & Berry Sprig in Forest Green & Ivory.
 */
export const BotanicalZariSprig: React.FC<
  OrnamentProps & { variant?: "groom" | "bride" | "dual"; flip?: boolean }
> = ({ className = "w-32 h-32", variant = "dual", flip = false }) => {
  const stemColor = variant === "bride" ? "#387156" : "#1A4A34";
  const primaryLeaf =
    variant === "bride" ? "#2E6A4E" : variant === "groom" ? "#153D2B" : "#1A4A34";
  const secondaryLeaf =
    variant === "bride" ? "#5A8E74" : variant === "groom" ? "#2E6A4E" : "#4A8066";
  const rosePetal = variant === "bride" ? "#FFFDF8" : "#FAF6EB";
  const roseStroke = variant === "bride" ? "#B8924A" : "#C9A86A";

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${flip ? "-scale-x-100" : ""}`}
      aria-hidden="true"
    >
      <path
        d="M14 146 C38 118, 62 96, 86 68 C108 42, 126 24, 146 14"
        stroke={stemColor}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M42 116 C64 112, 88 106, 114 92"
        stroke={stemColor}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M72 84 C68 58, 72 38, 84 18"
        stroke={stemColor}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.85"
      />

      <g>
        <path
          d="M52 108 C42 94, 48 76, 66 72 C64 90, 62 102, 52 108 Z"
          fill={primaryLeaf}
          fillOpacity="0.4"
          stroke={primaryLeaf}
          strokeWidth="1"
        />
        <path d="M52 106 L62 78" stroke={stemColor} strokeWidth="0.7" opacity="0.8" />

        <path
          d="M84 70 C92 52, 110 46, 126 52 C114 68, 98 74, 84 70 Z"
          fill={secondaryLeaf}
          fillOpacity="0.38"
          stroke={primaryLeaf}
          strokeWidth="1"
        />
        <path d="M86 69 L118 55" stroke={stemColor} strokeWidth="0.7" opacity="0.8" />

        <path
          d="M108 44 C104 28, 114 16, 128 14 C126 28, 120 38, 108 44 Z"
          fill={primaryLeaf}
          fillOpacity="0.35"
          stroke={secondaryLeaf}
          strokeWidth="0.95"
        />

        <path
          d="M86 104 C98 112, 116 112, 128 100 C116 92, 100 94, 86 104 Z"
          fill={secondaryLeaf}
          fillOpacity="0.34"
          stroke={primaryLeaf}
          strokeWidth="0.95"
        />
      </g>

      {/* Ivory White Roses */}
      <g>
        <circle cx="34" cy="126" r="10" fill={rosePetal} stroke={roseStroke} strokeWidth="0.9" />
        <path d="M29 125 C31 121, 37 121, 39 126 C36 130, 31 130, 30 126" stroke={roseStroke} strokeWidth="0.8" />
        <circle cx="118" cy="28" r="7.5" fill={rosePetal} stroke={roseStroke} strokeWidth="0.8" />
        <circle cx="75" cy="34" r="3" fill={rosePetal} stroke={roseStroke} strokeWidth="0.7" />
        <circle cx="122" cy="88" r="2.6" fill={roseStroke} opacity="0.9" />
        <circle cx="144" cy="14" r="3" fill={rosePetal} stroke={roseStroke} strokeWidth="0.75" />
      </g>
    </svg>
  );
};

/**
 * Forest Green Drapery Valance & White Rose Corner framing arches (from uploaded card).
 */
export const ForestDraperyCorner: React.FC<OrnamentProps & { flip?: boolean }> = ({
  className = "w-36 h-40",
  flip = false,
}) => (
  <svg
    viewBox="0 0 180 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${flip ? "-scale-x-100" : ""}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="forestSilkDrape" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#143D2B" />
        <stop offset="55%" stopColor="#1F563D" />
        <stop offset="100%" stopColor="#0E2C1E" />
      </linearGradient>
    </defs>

    {/* Softly draped Forest Green Silk Curtain Fold */}
    <path
      d="M0 0 H155 C115 24, 72 52, 48 92 C32 120, 24 158, 18 192 L0 192 Z"
      fill="url(#forestSilkDrape)"
      opacity="0.9"
    />
    <path
      d="M0 0 C55 24, 96 18, 150 4 C105 32, 62 56, 36 102 C22 126, 16 154, 12 184"
      stroke="#E6D5B2"
      strokeWidth="1"
      strokeOpacity="0.55"
    />
    <path
      d="M16 0 C44 38, 32 90, 10 156"
      stroke="#2E7151"
      strokeWidth="1.2"
      strokeOpacity="0.65"
    />

    {/* Trailing Forest Greenery & Ivory White Roses */}
    <path d="M18 32 C48 48, 86 42, 124 22" stroke="#184732" strokeWidth="1.3" />
    <ellipse cx="76" cy="38" rx="9" ry="4.5" transform="rotate(-18 76 38)" fill="#296449" />
    <ellipse cx="102" cy="30" rx="8" ry="4" transform="rotate(-28 102 30)" fill="#387D5E" />
    <ellipse cx="44" cy="72" rx="10" ry="4.5" transform="rotate(64 44 72)" fill="#235A41" />
    <ellipse cx="32" cy="108" rx="9" ry="4" transform="rotate(75 32 108)" fill="#387D5E" />

    <circle cx="34" cy="24" r="14" fill="#FFFDF8" stroke="#C9A86A" strokeWidth="1" />
    <circle cx="34" cy="24" r="8" fill="#FAF4E6" stroke="#D4B679" strokeWidth="0.8" />
    <circle cx="56" cy="40" r="10" fill="#FFFDF8" stroke="#C9A86A" strokeWidth="0.9" />
    <circle cx="20" cy="50" r="9.5" fill="#FAF4E6" stroke="#C9A86A" strokeWidth="0.85" />
    <circle cx="62" cy="16" r="6" fill="#FFFDF8" stroke="#C9A86A" strokeWidth="0.7" />
  </svg>
);

/**
 * Hanging Ivory-Gold Fanus Lantern on Forest Silk Cord (sways subtly).
 */
export const HangingFanusLantern: React.FC<OrnamentProps & { reverse?: boolean }> = ({
  className = "w-11 h-28",
  reverse = false,
}) => (
  <div className={`${reverse ? "animate-lantern-sway-alt" : "animate-lantern-sway"} inline-block`}>
    <svg
      viewBox="0 0 64 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="lanternGlowOrb" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7DC" stopOpacity="0.98" />
          <stop offset="55%" stopColor="#E7C57D" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#B8924A" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Hanging Silk Chain */}
      <line x1="32" y1="0" x2="32" y2="56" stroke="#B8924A" strokeWidth="1.4" strokeDasharray="3 2" />
      <circle cx="32" cy="59" r="3.5" stroke="#B8924A" strokeWidth="1.2" fill="#FFFDF8" />

      {/* Lantern Glow Halo */}
      <circle cx="32" cy="94" r="24" fill="url(#lanternGlowOrb)" />

      {/* Dome Cap */}
      <path d="M20 74 C22 65, 28 62, 32 62 C36 62, 42 65, 44 74 Z" fill="#B8924A" stroke="#113525" strokeWidth="0.9" />
      <rect x="16" y="74" width="32" height="4" rx="1.5" fill="#174531" stroke="#D4B679" strokeWidth="0.8" />

      {/* Illuminated Glass Lattice */}
      <path
        d="M18 78 L46 78 L42 114 L22 114 Z"
        fill="#FFF8E2"
        fillOpacity="0.88"
        stroke="#B8924A"
        strokeWidth="1.3"
      />
      <path d="M32 78 V114 M24 78 L26 114 M40 78 L38 114" stroke="#B8924A" strokeWidth="0.85" />
      <ellipse cx="32" cy="95" rx="4.5" ry="7" fill="#FFE69A" opacity="0.9" />

      {/* Base & Forest Silk Tassel */}
      <path d="M20 114 H44 L37 122 H27 Z" fill="#174531" stroke="#D4B679" strokeWidth="0.9" />
      <circle cx="32" cy="126" r="2.5" fill="#B8924A" />
      <path d="M32 128 L27 148 H37 Z" fill="#1B4D38" stroke="#D4B679" strokeWidth="0.7" />
    </svg>
  </div>
);

/**
 * Grand Ivory & Forest Gold Mosque Skyline anchored at base (matching uploaded invite 00:04 & 00:56).
 */
export const IvoryMosqueSkyline: React.FC<OrnamentProps & { darkCanvas?: boolean }> = ({
  className = "w-full h-36",
  darkCanvas = false,
}) => {
  const domeFill = darkCanvas ? "#1A4A34" : "#F3EBD8";
  const domeStroke = darkCanvas ? "#D4B679" : "#C4A76D";
  const archFill = darkCanvas ? "#0E291D" : "#E5D8BC";

  return (
    <svg
      viewBox="0 0 420 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      {/* Side Minarets */}
      {[42, 108, 312, 378].map((x, idx) => {
        const h = idx === 1 || idx === 2 ? 42 : 58;
        return (
          <g key={x}>
            <rect x={x - 5} y={h + 18} width="10" height={150 - h - 18} fill={domeFill} stroke={domeStroke} strokeWidth="0.8" />
            <path d={`M${x - 7} ${h + 18} Q${x} ${h + 4} ${x + 7} ${h + 18} Z`} fill={domeFill} stroke={domeStroke} strokeWidth="0.9" />
            <line x1={x} y1={h} x2={x} y2={h + 8} stroke={domeStroke} strokeWidth="1" />
            <circle cx={x} cy={h - 2} r="2" fill={domeStroke} />
          </g>
        );
      })}

      {/* Side Domes */}
      <path d="M122 106 C122 82, 166 82, 166 106 Z" fill={domeFill} stroke={domeStroke} strokeWidth="0.95" />
      <path d="M254 106 C254 82, 298 82, 298 106 Z" fill={domeFill} stroke={domeStroke} strokeWidth="0.95" />
      <line x1="144" y1="74" x2="144" y2="88" stroke={domeStroke} strokeWidth="1" />
      <line x1="276" y1="74" x2="276" y2="88" stroke={domeStroke} strokeWidth="1" />

      {/* Central Majestic Onion Dome */}
      <path
        d="M158 102 C156 64, 192 46, 210 28 C228 46, 264 64, 262 102 Z"
        fill={domeFill}
        stroke={domeStroke}
        strokeWidth="1.2"
      />
      <line x1="210" y1="10" x2="210" y2="28" stroke={domeStroke} strokeWidth="1.2" />
      <path d="M207 14 C209 11, 213 11, 214 14" stroke={domeStroke} strokeWidth="1.1" />

      {/* Mosque Facade & Scalloped Archways */}
      <rect x="64" y="102" width="292" height="48" fill={domeFill} stroke={domeStroke} strokeWidth="1" />
      {[84, 122, 162, 210, 258, 298, 336].map((cx, i) => {
        const isCenter = i === 3;
        const w = isCenter ? 28 : 16;
        const top = isCenter ? 112 : 118;
        return (
          <path
            key={cx}
            d={`M${cx - w / 2} 150 V${top + 10} C${cx - w / 2} ${top + 2}, ${cx} ${top - 2}, ${cx} ${top - 4} C${cx} ${top - 2}, ${cx + w / 2} ${top + 2}, ${cx + w / 2} ${top + 10} V150 Z`}
            fill={archFill}
            stroke={domeStroke}
            strokeWidth="0.85"
          />
        );
      })}
    </svg>
  );
};

/**
 * Forest Green & Ivory Bandhgala Clasp Seal.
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
      stroke="#FAF6EB"
      strokeWidth="1.15"
      fill="#113525"
    />
    <rect
      x="14"
      y="14"
      width="36"
      height="36"
      rx="3"
      transform="rotate(45 32 32)"
      stroke="#D4B679"
      strokeWidth="1"
      fill="#0B2419"
      fillOpacity="0.82"
    />
    <rect
      x="21"
      y="25"
      width="22"
      height="14"
      rx="2.5"
      stroke="#FAF6EB"
      strokeWidth="1.1"
      fill="#1B4D38"
    />
    <circle cx="32" cy="32" r="2.4" fill="#FAF6EB" />
    <circle cx="25.5" cy="32" r="1.2" fill="#D4B679" />
    <circle cx="38.5" cy="32" r="1.2" fill="#D4B679" />
  </svg>
);

/**
 * Mughal Scalloped Arch Header SVG.
 */
export const MughalScallopedArch: React.FC<OrnamentProps & { strokeColor?: string }> = ({
  className = "w-full h-16",
  strokeColor = "#B8924A",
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
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      d="M22 68 C36 68, 46 56, 62 56 C78 56, 88 42, 108 42 C126 42, 138 28, 158 28 C168 28, 175 18, 180 12 C185 18, 192 28, 202 28 C222 28, 234 42, 252 42 C272 42, 282 56, 298 56 C314 56, 324 68, 338 68"
      stroke={strokeColor}
      strokeWidth="0.75"
      strokeOpacity="0.65"
    />
  </svg>
);

/**
 * Forest Green & Ivory Jaali Geometric Divider.
 */
export const JaaliDivider: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const lineColor = dark ? "#D4B679" : "#1A4A34";
  const diamondFill = dark ? "#225C42" : "#113525";
  const diamondStroke = dark ? "#FAF6EB" : "#B8924A";

  return (
    <div className="flex items-center justify-center gap-3 w-full max-w-[260px] mx-auto" aria-hidden="true">
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to right, transparent, ${lineColor})`,
          opacity: dark ? 0.55 : 0.35,
        }}
      />
      <svg viewBox="0 0 28 16" className="w-7 h-4 shrink-0" fill="none">
        <path d="M14 2 L21 8 L14 14 L7 8 Z" fill={diamondFill} stroke={diamondStroke} strokeWidth="1" />
        <circle cx="3" cy="8" r="1.2" fill={lineColor} opacity="0.75" />
        <circle cx="25" cy="8" r="1.2" fill={lineColor} opacity="0.75" />
      </svg>
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(to left, transparent, ${lineColor})`,
          opacity: dark ? 0.55 : 0.35,
        }}
      />
    </div>
  );
};
