import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + 12;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-6 text-white selection:bg-red-500">
      <div className="flex flex-col items-center max-w-sm w-full text-center space-y-6 animate-in zoom-in-95 duration-500">
        
        {/* Animated Brand Logo */}
        <Logo size="xl" showTagline={true} />

        {/* Progress Bar */}
        <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800 p-0.5">
          <div
            className="bg-gradient-to-r from-red-600 via-amber-500 to-amber-300 h-full rounded-full transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
          Preparing Northern Pakistan Expeditions... {progress}%
        </span>
      </div>
    </div>
  );
};
