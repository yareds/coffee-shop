import React, { useId } from "react";

interface FayyoSealSvgProps {
  theme?: "dark" | "light";
  showDisc?: boolean;
  className?: string;
}

/**
 * Pure, resolution-independent vector emblem for Fayyo Coffee.
 * Renders razor-sharp at any screen density or dimension without JPEG artifacts or distortion.
 */
export const FayyoSealSvg: React.FC<FayyoSealSvgProps> = ({
  theme = "dark",
  showDisc = false,
  className = "w-full h-full",
}) => {
  const uid = useId().replace(/:/g, "");
  const cupClipId = `fayyo-sini-clip-${uid}`;

  const isLight = theme === "light";
  const discFill = isLight ? "#faf7f2" : "#1a3e29";
  const ringColor = isLight ? "#B59142" : "#D8B86A";
  const steamColor = isLight ? "#C0A056" : "#D8B86A";
  const cupFill = "#F6F1E6";
  const cupStroke = isLight ? "#122b1c" : "#122b1c";
  const espressoFill = "#2B160F";
  const turquoise = isLight ? "#2A8F86" : "#2F9E95";
  const terracotta = isLight ? "#B24D33" : "#B85237";
  const wordmarkFill = isLight ? "#122b1c" : "#F6F1E6";
  const cafeTextFill = isLight ? "#9E7B2F" : "#D8B86A";

  // Helper for crisp 6-petal Ethiopian floral rosette
  const renderRosette = (cx: number, cy: number, scale = 1) => (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-7.5"
          rx="2.6"
          ry="4.8"
          fill={terracotta}
          transform={`rotate(${angle})`}
        />
      ))}
      <circle cx="0" cy="0" r="3.4" fill={turquoise} />
    </g>
  );

  // Helper for crisp Ethiopian turquoise & terracotta geometric diamond
  const renderDiamond = (cx: number, cy: number) => (
    <g transform={`translate(${cx} ${cy})`}>
      <polygon
        points="0,-11.5 9.5,0 0,11.5 -9.5,0"
        fill="none"
        stroke={turquoise}
        strokeWidth="2.5"
        strokeLinejoin="miter"
      />
      <polygon points="0,-5.8 4.8,0 0,5.8 -4.8,0" fill={terracotta} />
    </g>
  );

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Fayyo Coffee Official Logo"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      shapeRendering="geometricPrecision"
    >
      <defs>
        <clipPath id={cupClipId}>
          <path d="M 140 108 C 143 125 147 146 159 159 C 167 168 175 171 179 172 L 221 172 C 225 171 233 168 241 159 C 253 146 257 125 260 108 Z" />
        </clipPath>
      </defs>

      {/* Optional solid circular disc backing for standalone / high-contrast placements */}
      {showDisc && <circle cx="200" cy="200" r="196" fill={discFill} />}

      {/* Clean Minimal Circular Outer Ring */}
      <circle
        cx="200"
        cy="200"
        r="186"
        stroke={ringColor}
        strokeWidth="4.4"
        fill="none"
      />

      {/* Rising Aromatic Steam Wisps */}
      <g fill={steamColor}>
        <path d="M 193 88 C 197 79 197 73 192 66 C 188 60 189 53 193 48 C 191 54 192 59 196 65 C 201 72 200 81 193 88 Z" />
        <path d="M 205 86 C 211 76 211 68 205 59 C 200 52 201 44 206 38 C 203 45 204 51 209 58 C 215 67 214 78 205 86 Z" />
      </g>

      {/* Traditional Ethiopian Ceramic Coffee Cup (Sini / Cini) + Saucer */}
      <g>
        {/* Minimal Ceramic Saucer */}
        <ellipse
          cx="200"
          cy="176"
          rx="68"
          ry="13.5"
          fill={isLight ? cupFill : "none"}
          stroke={isLight ? cupStroke : cupFill}
          strokeWidth="3.2"
        />
        {!isLight && (
          <path
            d="M 134 177 C 148 190 252 190 266 177 C 248 184 152 184 134 177 Z"
            fill={cupFill}
          />
        )}
        {isLight && (
          <ellipse
            cx="200"
            cy="176"
            rx="46"
            ry="6.5"
            fill="none"
            stroke={cupStroke}
            strokeWidth="1.6"
            opacity="0.45"
          />
        )}

        {/* Petite Footed Ceramic Base */}
        <path
          d="M 177 168 L 175 177 C 185 181 215 181 225 177 L 223 168 Z"
          fill={cupFill}
          stroke={cupStroke}
          strokeWidth={isLight ? "2.8" : "2.2"}
          strokeLinejoin="round"
        />

        {/* Rounded Handleless Sini Cup Body */}
        <path
          d="M 140 108 C 143 125 147 146 159 159 C 167 168 175 171 179 172 L 221 172 C 225 171 233 168 241 159 C 253 146 257 125 260 108 Z"
          fill={cupFill}
        />

        {/* Traditional Ethiopian Turquoise & Terracotta Motif Band (Clipped to Cup Exterior) */}
        <g clipPath={`url(#${cupClipId})`}>
          {/* Fine turquoise neck accent line */}
          <path
            d="M 136 121 Q 200 129 264 121"
            stroke={turquoise}
            strokeWidth="2.2"
            fill="none"
          />
          {/* Upper & lower terracotta decorative band rules */}
          <path
            d="M 137 126 Q 200 134 263 126"
            stroke={terracotta}
            strokeWidth="2.3"
            fill="none"
          />
          <path
            d="M 142 157 Q 200 165 258 157"
            stroke={terracotta}
            strokeWidth="2.3"
            fill="none"
          />

          {/* Symmetrical Ethiopian Floral & Diamond Pattern */}
          {renderRosette(200, 144, 0.96)}
          {renderDiamond(171, 143)}
          {renderDiamond(229, 143)}
          {renderRosette(145, 140, 0.84)}
          {renderRosette(255, 140, 0.84)}
        </g>

        {/* Crisp Cup Body Contour */}
        <path
          d="M 140 108 C 143 125 147 146 159 159 C 167 168 175 171 179 172 L 221 172 C 225 171 233 168 241 159 C 253 146 257 125 260 108"
          fill="none"
          stroke={cupStroke}
          strokeWidth={isLight ? "3" : "2.2"}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Open Flared Top Rim & Freshly Brewed Ethiopian Coffee */}
        <ellipse
          cx="200"
          cy="108"
          rx="60"
          ry="13"
          fill={cupFill}
          stroke={cupStroke}
          strokeWidth={isLight ? "3.2" : "2.6"}
        />
        {/* Freshly Brewed Dark Coffee Crescent */}
        <path
          d="M 150 108.5 C 156 101 184 98 220 100.5 C 194 101.8 176 106.5 182 112.5 C 188 115.8 208 116.2 224 114.5 C 192 118.2 155 115.5 150 108.5 Z"
          fill={espressoFill}
        />
        {/* Subtle inner rim lip line */}
        <path
          d="M 145 111.5 C 162 119.5 238 119.5 255 111.5"
          fill="none"
          stroke={cupStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>

      {/* Main Brand Focal Point: "Fayyo" */}
      <text
        x="200"
        y="268"
        textAnchor="middle"
        fontFamily="'Playfair Display', Georgia, 'Times New Roman', serif"
        fontSize="95"
        fontWeight="800"
        letterSpacing="-0.015em"
        fill={wordmarkFill}
      >
        Fayyo
      </text>

      {/* Centered Subtitle: "— COFFEE —" */}
      <line
        x1="68"
        y1="319"
        x2="108"
        y2="319"
        stroke={cafeTextFill}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text
        x="200"
        y="328"
        dx="0.14em"
        textAnchor="middle"
        fontFamily="'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif"
        fontSize="25"
        fontWeight="700"
        letterSpacing="0.22em"
        fill={cafeTextFill}
      >
        COFFEE
      </text>
      <line
        x1="292"
        y1="319"
        x2="332"
        y2="319"
        stroke={cafeTextFill}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default FayyoSealSvg;
