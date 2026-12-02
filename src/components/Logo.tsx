import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showTagline?: boolean;
  variant?: "light" | "dark" | "auto";
}

export const Logo: React.FC<LogoProps> = ({
  className = "",
  size = "md",
  showTagline = true,
}) => {
  const sizeMap = {
    sm: {
      logo: "h-10",
      title: "text-lg",
      badge: "text-[9px]",
      tagline: "text-[11px]",
    },
    md: {
      logo: "h-14",
      title: "text-3xl",
      badge: "text-[11px]",
      tagline: "text-sm",
    },
    lg: {
      logo: "h-20",
      title: "text-4xl",
      badge: "text-xs",
      tagline: "text-base",
    },
    xl: {
      logo: "h-28",
      title: "text-5xl",
      badge: "text-sm",
      tagline: "text-lg",
    },
  };

  const currentSize = sizeMap[size];

  return (
    <div
      className={`flex items-center gap-3 select-none ${className}`}
    >
      {/* Logo */}
      <img
        src="/logo.png"
        alt="Parinda Befikr Travels"
        className={`${currentSize.logo} w-auto object-contain`}
      />

    </div>
  );
};