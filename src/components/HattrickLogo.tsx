import React from "react";

export const FAYYO_LOGO_WHITE_TEXT_SRC = "/assets/fayyo-logo-white-text.png";
export const FAYYO_LOGO_GREEN_TEXT_SRC = "/assets/aistudio/Brown_Coffee_Shop_Logo__1__3f326527.png";
export const FAYYO_LOGO_SRC = FAYYO_LOGO_WHITE_TEXT_SRC;

interface FayyoStandaloneLogoProps {
  className?: string;
  alt?: string;
  theme?: "dark" | "light";
}

/**
 * Renders the exact standalone Fayyo Café transparent PNG logo
 * without distorting or adding any enclosing border, circle, badge, or frame.
 * Tightly frames only the non-empty artwork bounds (1200x1920 within the 3000x3000 canvas)
 * at an exact 1:1 natural scale so the logo stays large, crisp, and proportional.
 * Uses pure white (#FFFFFF) FAYYO CAFE text on dark backgrounds and original green text on light backgrounds.
 */
export const FayyoStandaloneLogo: React.FC<FayyoStandaloneLogoProps> = ({
  className = "h-24",
  alt = "Fayyo Café",
  theme = "dark",
}) => {
  const src = theme === "light" ? FAYYO_LOGO_GREEN_TEXT_SRC : FAYYO_LOGO_WHITE_TEXT_SRC;

  return (
    <span
      className={`relative inline-block aspect-[5/8] overflow-hidden shrink-0 select-none ${className}`}
    >
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        draggable={false}
        className="absolute max-w-none w-[250%] h-[156.25%] -left-[75%] -top-[25.42%] pointer-events-none select-none"
      />
    </span>
  );
};

interface HattrickLogoProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "hero";
  theme?: "dark" | "light" | "auto";
  showLocation?: boolean;
  className?: string;
  onClick?: () => void;
  variant?: "horizontal" | "vertical" | "icon-only";
}

export const HattrickLogo: React.FC<HattrickLogoProps> = ({
  size = "md",
  theme = "dark",
  showLocation = true,
  className = "",
  onClick,
  variant = "horizontal",
}) => {
  // Responsive heights for the standalone 5:8 Fayyo Café logo artwork
  const logoHeightClass = {
    xs: "h-11",
    sm: "h-16 sm:h-[72px]",
    md: "h-[78px] min-[360px]:h-[84px] min-[400px]:h-[92px] sm:h-[98px] md:h-[104px] lg:h-[116px]",
    lg: "h-40 sm:h-44 md:h-48",
    xl: "h-48 sm:h-56",
    hero: "h-56 sm:h-64",
  }[size];

  const titleSizeClass = {
    xs: "text-sm tracking-tight",
    sm: "text-lg sm:text-xl tracking-tight",
    md: "text-[21px] min-[360px]:text-[23px] min-[400px]:text-[26px] sm:text-[29px] md:text-[31px] lg:text-[36px] tracking-tight",
    lg: "text-2xl sm:text-3xl md:text-4xl tracking-tight",
    xl: "text-3xl sm:text-4xl lg:text-5xl tracking-tight",
    hero: "text-4xl sm:text-5xl lg:text-6xl tracking-tight",
  }[size];

  const locationSizeClass = {
    xs: "text-[7px] tracking-[0.14em]",
    sm: "text-[9px] sm:text-[10.5px] tracking-[0.16em]",
    md: "text-[9.5px] min-[400px]:text-[10.5px] sm:text-[11px] md:text-xs tracking-[0.16em] min-[400px]:tracking-[0.18em] sm:tracking-[0.22em]",
    lg: "text-[11px] sm:text-xs md:text-sm tracking-[0.2em]",
    xl: "text-xs sm:text-sm tracking-[0.22em]",
    hero: "text-sm sm:text-base tracking-[0.24em]",
  }[size];

  const gapClass = {
    xs: "gap-2",
    sm: "gap-2.5 sm:gap-3",
    md: "gap-2.5 min-[400px]:gap-3 sm:gap-3.5 md:gap-4",
    lg: "gap-3.5 sm:gap-5",
    xl: "gap-4 sm:gap-6",
    hero: "gap-5 sm:gap-7",
  }[size];

  const resolvedTheme = theme === "light" ? "light" : "dark";

  // Standalone unmodified-layout Fayyo Café logo — pure white #FFFFFF text on dark surfaces, no enclosing border/circle/frame
  const LogoEmblem = (
    <FayyoStandaloneLogo
      theme={resolvedTheme}
      className={`${logoHeightClass} transition-transform duration-300 group-hover:scale-[1.03]`}
      alt="Fayyo Café"
    />
  );

  if (variant === "icon-only") {
    return (
      <div
        onClick={onClick}
        className={`group cursor-pointer inline-flex items-center justify-center ${className}`}
      >
        {LogoEmblem}
      </div>
    );
  }

  // High-contrast pure white (#FFFFFF) brand title on dark surfaces
  const textColorTitle = resolvedTheme === "light" ? "text-[#1a3e29]" : "text-white";
  const textHoverTitle = resolvedTheme === "light" ? "group-hover:text-[#1e6a2a]" : "group-hover:text-[#F7E6B8]";
  const textColorLocation = resolvedTheme === "light" ? "text-[#2d824d]" : "text-[#D8B86A]";
  const dividerColor = resolvedTheme === "light" ? "bg-[#2d824d]/45" : "bg-[#D8B86A]/55";

  if (variant === "vertical") {
    return (
      <div
        onClick={onClick}
        className={`flex flex-col items-center text-center group cursor-pointer select-none ${className}`}
      >
        {LogoEmblem}

        {showLocation && (
          <div className="flex items-center justify-center gap-2.5 mt-3">
            <span className={`h-px w-5 sm:w-7 ${dividerColor}`} aria-hidden="true" />
            <span
              className={`font-sans font-bold uppercase leading-none ${locationSizeClass} ${textColorLocation}`}
            >
              HAWASSA, ETHIOPIA
            </span>
            <span className={`h-px w-5 sm:w-7 ${dividerColor}`} aria-hidden="true" />
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center ${gapClass} group cursor-pointer select-none min-w-0 ${className}`}
    >
      {LogoEmblem}

      <div className="flex flex-col justify-center min-w-0">
        <span
          className={`font-serif font transition-colors leading-[1.08] whitespace-nowrap ${titleSizeClass} ${textColorTitle} ${textHoverTitle}`}
        >
          Fayyo Café
        </span>

        {showLocation && (
          <span
            className={`font-sans font-bold uppercase leading-none mt-1 sm:mt-1.5 whitespace-nowrap ${locationSizeClass} ${textColorLocation}`}
          >
            HAWASSA, ETHIOPIA
          </span>
        )}
      </div>
    </div>
  );
};

export default HattrickLogo;
