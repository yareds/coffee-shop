import React from "react";

export const FAYYO_LOGO_WHITE_TEXT_SRC = "/assets/fayyo-coffee-logo-dark.png";
export const FAYYO_LOGO_GREEN_TEXT_SRC = "/assets/fayyo-coffee-logo-light.png";
export const FAYYO_LOGO_SRC = FAYYO_LOGO_WHITE_TEXT_SRC;

interface FayyoStandaloneLogoProps {
  className?: string;
  alt?: string;
  theme?: "dark" | "light";
}

/**
 * Renders the standalone Fayyo Coffee transparent PNG logo
 * without distorting or adding any enclosing border, circle, badge, or frame.
 * Preserves the exact native proportions of the traditional Ethiopian ceramic cup,
 * warm rising steam, and FAYYO COFFEE typography with stylized coffee-bean O's.
 */
export const FayyoStandaloneLogo: React.FC<FayyoStandaloneLogoProps> = ({
  className = "h-24",
  alt = "Fayyo Coffee",
  theme = "dark",
}) => {
  const src = theme === "light" ? FAYYO_LOGO_GREEN_TEXT_SRC : FAYYO_LOGO_WHITE_TEXT_SRC;

  return (
    <span className={`inline-flex items-center justify-center shrink-0 select-none ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        draggable={false}
        className="h-full w-auto object-contain pointer-events-none select-none"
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
  // Responsive heights for the standalone Fayyo Coffee logo artwork
  const logoHeightClass = {
    xs: "h-12",
    sm: "h-[78px] sm:h-[88px]",
    md: "h-[92px] min-[360px]:h-[100px] min-[400px]:h-[108px] sm:h-[114px] md:h-[120px] lg:h-[134px]",
    lg: "h-44 sm:h-52 md:h-56",
    xl: "h-52 sm:h-64",
    hero: "h-60 sm:h-72",
  }[size];

  const titleSizeClass = {
    xs: "text-[15px] tracking-normal",
    sm: "text-[17px] sm:text-[19px] tracking-normal",
    md: "text-[18px] min-[360px]:text-[20px] min-[400px]:text-[22px] sm:text-[26px] md:text-[29px] lg:text-[34px] tracking-normal",
    lg: "text-[24px] sm:text-[29px] md:text-[34px] tracking-normal",
    xl: "text-[29px] sm:text-[35px] lg:text-[42px] tracking-normal",
    hero: "text-[35px] sm:text-[42px] lg:text-[50px] tracking-normal",
  }[size];

  const locationSizeClass = {
    xs: "text-[6.5px] tracking-[0.13em]",
    sm: "text-[8.5px] sm:text-[9.5px] tracking-[0.15em]",
    md: "text-[8.5px] min-[360px]:text-[9px] min-[400px]:text-[9.5px] sm:text-[10px] md:text-[11px] tracking-[0.15em] min-[400px]:tracking-[0.17em] sm:tracking-[0.2em]",
    lg: "text-[10px] sm:text-[11px] md:text-xs tracking-[0.18em]",
    xl: "text-[11px] sm:text-xs tracking-[0.2em]",
    hero: "text-xs sm:text-sm tracking-[0.22em]",
  }[size];

  const gapClass = {
    xs: "gap-2.5",
    sm: "gap-3 sm:gap-3.5",
    md: "gap-3 min-[360px]:gap-3.5 min-[400px]:gap-4 sm:gap-4 md:gap-[18px] lg:gap-5",
    lg: "gap-4 sm:gap-6",
    xl: "gap-5 sm:gap-7",
    hero: "gap-6 sm:gap-8",
  }[size];

  const resolvedTheme = theme === "light" ? "light" : "dark";

  // Standalone Fayyo Coffee logo — pure white #FFFFFF text on dark surfaces, no enclosing border/circle/frame
  const LogoEmblem = (
    <FayyoStandaloneLogo
      theme={resolvedTheme}
      className={`${logoHeightClass} transition-transform duration-300 group-hover:scale-[1.03]`}
      alt="Fayyo Coffee"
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
          className={`font-script font-normal transition-colors leading-[1.12] whitespace-nowrap pr-1.5 ${titleSizeClass} ${textColorTitle} ${textHoverTitle}`}
        >
          Fayyo Coffee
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
