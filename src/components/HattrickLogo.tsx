import React, { useState } from "react";
import fayyoLogoThemed from "../assets/images/fayyo_cafe_logo_themed_1796908475003.jpg";
import fayyoLogoLight from "../assets/images/fayyo_cafe_logo_light_1796908475953.jpg";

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
  const [imageError, setImageError] = useState(false);

  // Exact 3:2 proportioned sizing so the official Fayyo Café emblem never distorts or crops
  const logoBadgeSizeClass = {
    xs: "h-9 w-[54px] rounded-lg",
    sm: "h-12 w-[72px] sm:h-14 sm:w-[84px] rounded-xl",
    md: "h-16 w-[96px] min-[400px]:h-[76px] min-[400px]:w-[114px] sm:h-[80px] sm:w-[120px] md:h-[84px] md:w-[126px] lg:h-[96px] lg:w-[144px] rounded-2xl",
    lg: "h-24 w-[144px] sm:h-28 sm:w-[168px] md:h-32 md:w-[192px] rounded-2xl",
    xl: "h-32 w-[192px] sm:h-40 sm:w-[240px] rounded-3xl",
    hero: "h-40 w-[240px] sm:h-52 sm:w-[312px] rounded-3xl",
  }[size];

  const titleSizeClass = {
    xs: "text-sm tracking-tight",
    sm: "text-base sm:text-lg tracking-tight",
    md: "text-[21px] min-[400px]:text-[25px] sm:text-[28px] md:text-[30px] lg:text-[36px] tracking-tight",
    lg: "text-2xl sm:text-3xl md:text-4xl tracking-tight",
    xl: "text-3xl sm:text-4xl lg:text-5xl tracking-tight",
    hero: "text-4xl sm:text-5xl lg:text-6xl tracking-tight",
  }[size];

  const locationSizeClass = {
    xs: "text-[7px] tracking-[0.14em]",
    sm: "text-[8px] sm:text-[10px] tracking-[0.16em]",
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

  const primaryLogoSrc = theme === "light" ? fayyoLogoLight : fayyoLogoThemed;
  const fallbackLogoSrc =
    theme === "light"
      ? "/assets/aistudio/fayyo_logo_light.jpg"
      : "/assets/aistudio/fayyo_logo_themed.jpg";

  const badgeFrameClass =
    theme === "light"
      ? "bg-[#faf7f2] border-2 border-[#c9982e]/60 shadow-[0_6px_18px_rgba(18,43,28,0.16)]"
      : "bg-[#123924] border-2 border-[#E5BE57]/65 ring-1 ring-[#42bd6c]/30 shadow-[0_8px_26px_rgba(0,0,0,0.52)]";

  // Official Fayyo Café Emblem preserved in exact 3:2 proportions with zero cropping
  const LogoEmblem = (
    <div
      className={`relative aspect-[3/2] ${logoBadgeSizeClass} ${badgeFrameClass} overflow-hidden shrink-0 select-none transition-all duration-300 group-hover:scale-[1.03] group-hover:border-[#E5BE57]/90 group-hover:shadow-[0_10px_30px_rgba(229,190,87,0.26)] flex items-center justify-center`}
    >
      <img
        src={!imageError ? primaryLogoSrc : fallbackLogoSrc}
        alt="Fayyo Café Official Logo"
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="w-full h-full object-contain"
      />
    </div>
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

  // Refined high-contrast brand typography colors
  const textColorTitle = theme === "light" ? "text-[#122b1c]" : "text-[#FFFDF9]";
  const textColorLocation = theme === "light" ? "text-[#2d824d]" : "text-[#E5BE57]";
  const dividerColor = theme === "light" ? "bg-[#c9982e]/60" : "bg-[#E5BE57]/55";

  if (variant === "vertical") {
    return (
      <div
        onClick={onClick}
        className={`flex flex-col items-center text-center group cursor-pointer select-none ${className}`}
      >
        {LogoEmblem}

        <span
          className={`font-serif font-extrabold mt-3.5 transition-colors group-hover:text-[#F7E6B8] leading-none ${titleSizeClass} ${textColorTitle}`}
        >
          Fayyo Café
        </span>

        {showLocation && (
          <div className="flex items-center justify-center gap-2.5 mt-2">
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

  // Horizontal Brand Lockup:
  // [ FAYYO CAFÉ EMBLEM ]  Fayyo Café
  //                        HAWASSA, ETHIOPIA
  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center ${gapClass} group cursor-pointer select-none min-w-0 ${className}`}
    >
      {LogoEmblem}

      <div className="flex flex-col justify-center min-w-0">
        <span
          className={`font-serif font-extrabold transition-colors group-hover:text-[#F7E6B8] leading-[1.08] whitespace-nowrap ${titleSizeClass} ${textColorTitle}`}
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
