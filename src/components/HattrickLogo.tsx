import React, { useState } from "react";

interface HattrickLogoProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "hero";
  theme?: "dark" | "light" | "auto";
  showAmharic?: boolean;
  showLocation?: boolean;
  className?: string;
  onClick?: () => void;
  variant?: "horizontal" | "vertical" | "icon-only";
}

export const HattrickLogo: React.FC<HattrickLogoProps> = ({
  size = "md",
  theme = "dark",
  showAmharic = true,
  showLocation = true,
  className = "",
  onClick,
  variant = "horizontal",
}) => {
  const [imageError, setImageError] = useState(false);

  // Exact sizing mappings for the circular soccer ball & coffee bean emblem (1:1 aspect ratio)
  const iconSizeClass = {
    xs: "w-6 h-6",
    sm: "w-8 h-8 sm:w-9 sm:h-9",
    md: "w-10 h-10 sm:w-12 sm:h-12",
    lg: "w-14 h-14 sm:w-20 sm:h-20",
    xl: "w-20 h-20 sm:w-32 sm:h-32",
    hero: "w-28 h-28 sm:w-48 sm:h-48"
  }[size];

  const titleSizeClass = {
    xs: "text-[10px] tracking-[0.03em]",
    sm: "text-xs sm:text-base tracking-[0.04em]",
    md: "text-xs sm:text-lg lg:text-xl tracking-[0.03em] sm:tracking-[0.05em]",
    lg: "text-sm sm:text-2xl lg:text-3xl tracking-[0.03em] sm:tracking-[0.05em]",
    xl: "text-xl sm:text-4xl lg:text-5xl tracking-[0.04em] sm:tracking-[0.05em]",
    hero: "text-2xl sm:text-5xl lg:text-6xl tracking-[0.04em] sm:tracking-[0.05em]"
  }[size];

  const amharicSizeClass = {
    xs: "text-[10px] sm:text-sm font-extrabold",
    sm: "text-xs sm:text-lg font-extrabold",
    md: "text-xs sm:text-2xl lg:text-3xl font-black",
    lg: "text-sm sm:text-3xl lg:text-4xl font-black",
    xl: "text-2xl sm:text-5xl lg:text-6xl font-black",
    hero: "text-3xl sm:text-6xl lg:text-7xl font-black"
  }[size];

  const locationSizeClass = {
    xs: "text-[6px] tracking-[0.1em]",
    sm: "text-[7px] sm:text-[9px] tracking-[0.12em]",
    md: "text-[7px] sm:text-[10px] tracking-[0.12em] sm:tracking-[0.16em]",
    lg: "text-[9px] sm:text-sm tracking-[0.14em] sm:tracking-[0.18em]",
    xl: "text-xs sm:text-base tracking-[0.16em] sm:tracking-[0.2em]",
    hero: "text-sm sm:text-lg tracking-[0.18em] sm:tracking-[0.22em]"
  }[size];

  // Exact Soccer Ball & Coffee Bean Emblem Artwork from Hero Section
  const BeanIcon = (
    <div className={`relative ${iconSizeClass} shrink-0 select-none group-hover:scale-105 transition-transform duration-300 flex items-center justify-center`}>
      {!imageError ? (
        <img
          src="/assets/aistudio/hattrick_emblem_cropped.png"
          alt="Fayo Cafe Soccer Ball Emblem"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="w-full h-full object-contain filter drop-shadow-[0_4px_14px_rgba(0,0,0,0.5)]"
        />
      ) : (
        /* Fallback asset */
        <img
          src="/assets/aistudio/logo_714966a9.jpg"
          alt="Fayo Cafe Soccer Ball Emblem"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain rounded-full filter drop-shadow-[0_4px_14px_rgba(0,0,0,0.5)]"
        />
      )}
    </div>
  );

  if (variant === "icon-only") {
    return (
      <div onClick={onClick} className={`cursor-pointer inline-flex items-center justify-center ${className}`}>
        {BeanIcon}
      </div>
    );
  }

  // Text color mapping
  const textColorTitle = theme === "light" ? "text-[#2C170E]" : "text-white";
  const textColorAmharic = theme === "light" ? "text-[#2C170E]" : "text-[#E5BE57]";
  const textColorLocation = theme === "light" ? "text-[#3D2214]" : "text-stone-300";

  if (variant === "vertical") {
    return (
      <div
        onClick={onClick}
        className={`flex flex-col items-center text-center group cursor-pointer select-none ${className}`}
      >
        {BeanIcon}

        {/* Row 1: English Title */}
        <h1 className={`font-black font-sans uppercase mt-3 transition-colors group-hover:text-amber-400 leading-tight ${titleSizeClass} ${textColorTitle}`}>
          FAYO CAFE
        </h1>

        {/* Row 2: Amharic + Location */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-4 mt-1">
          {showAmharic && (
            <span className={`font-black font-serif tracking-normal leading-none ${amharicSizeClass} ${textColorAmharic}`}>
              ፋዮ ካፌ
            </span>
          )}

          {showLocation && (
            <span className={`font-bold font-sans uppercase leading-none ${locationSizeClass} ${textColorLocation}`}>
              HAWASSA, ETHIOPIA
            </span>
          )}
        </div>
      </div>
    );
  }

  // Horizontal Format Lockup matching the reference:
  // [ EMBLEM ]  FAYO CAFE
  //             ፋዮ ካፌ  HAWASSA, ETHIOPIA
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-2 sm:gap-3.5 group cursor-pointer select-none min-w-0 ${className}`}
    >
      {BeanIcon}

      <div className="flex flex-col justify-center min-w-0">
        {/* ROW 1: English Title */}
        <h1 className={`font-black font-sans uppercase transition-colors group-hover:text-amber-400 leading-tight truncate ${titleSizeClass} ${textColorTitle}`}>
          FAYO CAFE
        </h1>

        {/* ROW 2: Amharic Script + Hawassa Location Side by Side */}
        <div className="flex items-center gap-1.5 sm:gap-3 mt-0.5 min-w-0">
          {showAmharic && (
            <span className={`font-black font-serif tracking-normal leading-none shrink-0 ${amharicSizeClass} ${textColorAmharic}`}>
              ፋዮ ካፌ
            </span>
          )}

          {showLocation && (
            <span className={`hidden sm:inline font-bold font-sans uppercase leading-none truncate ${locationSizeClass} ${textColorLocation}`}>
              HAWASSA, ETHIOPIA
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default HattrickLogo;
