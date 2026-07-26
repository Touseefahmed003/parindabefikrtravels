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

      {/* Text */}
      <div className="flex flex-col justify-center">

        {/* Company Name */}
        <h1
          className={currentSize.title}
          style={{
            fontFamily: "'League Spartan', sans-serif",
            fontWeight: 800,
            color: "#FFFFFF",
            lineHeight: "0.82",
            letterSpacing: "-0.5px",
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          PARINDA
          <br />
          BEFIKR
        </h1>

        {/* Travels Badge */}
        <div
          className="inline-flex items-center justify-center mt-2 w-fit rounded-xl px-3 py-1"
          style={{
            background:
              "linear-gradient(90deg,#ff2d20 0%,#ff5b00 50%,#ff8400 100%)",
            boxShadow: "0 4px 12px rgba(255,90,0,.35)",
          }}
        >
          <span
            className={currentSize.badge}
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "1px",
            }}
          >
            TRAVELS
          </span>
        </div>

        {/* Tagline */}
        {showTagline && (
          <span
            className={currentSize.tagline}
            style={{
              fontFamily: "'Poppins', sans-serif",
              fontStyle: "italic",
              fontWeight: 600,
              color: "#d90606",
              marginTop: "6px",
              letterSpacing: "0.3px",
            }}
          >
            Udd Chalo Befikr!
          </span>
        )}
      </div>
    </div>
  );
};