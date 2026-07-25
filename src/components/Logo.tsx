import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  variant?: 'light' | 'dark' | 'auto';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showTagline = true,
  variant = 'auto'
}) => {
  const sizeMap = {
    sm: { height: 'h-10', text: 'text-xs', title: 'text-sm' },
    md: { height: 'h-14', text: 'text-sm', title: 'text-base' },
    lg: { height: 'h-20', text: 'text-base', title: 'text-xl' },
    xl: { height: 'h-28', text: 'text-lg', title: 'text-2xl' }
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none group cursor-pointer ${className}`}>
      {/* SVG Emblem matching the uploaded logo */}
      <div className={`relative flex-shrink-0 ${currentSize.height} aspect-[4/3]`}>
        <svg
          viewBox="0 0 320 220"
          className="w-full h-full drop-shadow-md transition-transform duration-300 group-hover:scale-105"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="birdGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="50%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#991B1B" />
            </linearGradient>
            <linearGradient id="goldTip" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#FACC15" />
            </linearGradient>
          </defs>

          {/* Flying Red Bird */}
          <g transform="translate(10, 0)">
            {/* Wing Gold Tail Flames */}
            <path d="M 190 65 Q 220 50 240 45 Q 225 62 205 72 Z" fill="url(#goldTip)" />
            <path d="M 195 72 Q 225 65 245 60 Q 225 78 200 82 Z" fill="#F59E0B" />

            {/* Back Wing */}
            <path d="M 175 60 C 185 30 210 10 230 5 C 220 30 200 55 180 75 Z" fill="#DC2626" />
            <path d="M 185 45 C 200 20 225 10 240 8 C 225 28 205 50 190 68 Z" fill="url(#goldTip)" />

            {/* Front Main Wing Spread */}
            <path d="M 160 80 C 165 40 195 10 215 0 C 205 35 185 70 168 85 Z" fill="url(#birdGradient)" />

            {/* Body */}
            <path d="M 145 75 Q 120 78 105 92 Q 95 100 88 102 Q 100 106 120 106 Q 160 106 180 118 Q 160 110 140 100 Q 120 95 135 85 Z" fill="url(#birdGradient)" />

            {/* Beak */}
            <polygon points="90,95 70,103 88,102" fill="#FACC15" />

            {/* Eye */}
            <circle cx="100" cy="98" r="3" fill="#000" />
            <circle cx="101" cy="97" r="1" fill="#FFF" />

            {/* Tail Feathers */}
            <path d="M 175 118 Q 210 120 245 105 Q 215 125 180 125 Z" fill="url(#goldTip)" />
          </g>

          {/* Black Brush Banner */}
          <path
            d="M 15 135 Q 80 128 160 130 Q 240 125 305 138 Q 295 160 308 180 Q 240 188 160 185 Q 80 192 12 178 Q 8 155 15 135 Z"
            fill="#0F172A"
          />

          {/* Banner Text: PARINDA BEFIKR TRAVELS */}
          <text
            x="160"
            y="163"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="Outfit, sans-serif"
            fontWeight="900"
            fontSize="16.5"
            letterSpacing="1"
          >
            PARINDA BEFIKR TRAVELS
          </text>

          {/* Tagline: Udd Chalo Befikr! */}
          {showTagline && (
            <text
              x="160"
              y="210"
              textAnchor="middle"
              fill="#DC2626"
              fontFamily="Caveat, cursive"
              fontWeight="bold"
              fontSize="24"
            >
              Udd Chalo Befikr!
            </text>
          )}
        </svg>
      </div>

      {/* Typography Label */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5">
          <span className={`font-black tracking-tight font-heading uppercase text-slate-900 dark:text-white ${currentSize.title}`}>
            Parinda Befikr
          </span>
          <span className="bg-gradient-to-r from-red-600 to-amber-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded tracking-wider uppercase">
            Travels
          </span>
        </div>
        {showTagline && (
          <span className={`font-script text-red-600 dark:text-red-400 font-bold ${currentSize.text} -mt-1`}>
            Udd Chalo Befikr!
          </span>
        )}
      </div>
    </div>
  );
};
