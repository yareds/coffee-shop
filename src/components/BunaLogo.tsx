import React from "react";
import HattrickLogo from "./HattrickLogo";

interface BunaLogoProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  theme?: "dark" | "light";
  variant?: "horizontal" | "vertical" | "icon-only";
  showTagline?: boolean;
  className?: string;
  onClick?: () => void;
}

export const BunaLogo: React.FC<BunaLogoProps> = ({
  size = "md",
  theme = "dark",
  variant = "horizontal",
  showTagline = true,
  className = "",
  onClick,
}) => {
  return (
    <HattrickLogo
      size={size}
      theme={theme}
      variant={variant}
      showLocation={showTagline}
      className={className}
      onClick={onClick}
    />
  );
};

export default BunaLogo;
