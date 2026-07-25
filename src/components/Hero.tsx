import React, { useState } from 'react';
import { COMPANY_STATS, ALL_DESTINATIONS } from '../data/travelData';
import { 
  Search, 
  MapPin, 
  Calendar, 
  ChevronRight, 
  ShieldCheck, 
  Star, 
  Compass,
  Sparkles
} from 'lucide-react';

interface HeroProps {
  onSearch: (destination: string, month: string) => void;
  onOpenBookingModal: () => void;
  onViewPackages: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onSearch,
  onOpenBookingModal,
  onViewPackages
}) => {
  const [selectedDest, setSelectedDest] = useState('All Destinations');
  const [selectedMonth, setSelectedMonth] = useState('Any Month');

  const months = ['Any Month', 'August 2026', 'September 2026', 'October 2026', 'Autumn Special'];

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(selectedDest === 'All Destinations' ? '' : selectedDest, selectedMonth === 'Any Month' ? '' : selectedMonth);
    onViewPackages();
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex flex-col justify-between overflow-hidden bg-slate-950">
      {/* Background Image with Dark Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/passu_cones_highway.jpg"
          alt="Hunza Valley Passu Cones Karakoram Highway"
          className="w-full h-full object-cover object-center scale-105 animate-pulse transition-transform duration-10000 opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-900/60" />
        <div className="absolute inset-0 bg-radial from-transparent via-slate-950/40 to-slate-950" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-bold uppercase tracking-wider mb-6 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Pakistan's #1 Luxury Travel Agency</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] font-heading">
            Explore Northern Pakistan with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-amber-400 to-amber-200">
              Parinda Befikr Travels
            </span>
          </h1>

          {/* Subheadline & Script Tagline */}
          <div className="mt-6 flex flex-col gap-2">
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl">
              Experience unforgettable adventures across Pakistan’s most breathtaking destinations.
              From Karakoram peaks to alpine lakes, fly worry-free with unmatched luxury and comfort.
            </p>
            <p className="font-script text-3xl sm:text-4xl text-amber-400 font-bold tracking-wide mt-1">
              "Udd Chalo Befikr!" — Fly Carefree!
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={onOpenBookingModal}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold text-sm tracking-wide shadow-xl shadow-red-600/30 flex items-center gap-3 transform hover:-translate-y-1 transition-all"
            >
              <Compass className="w-5 h-5" />
              <span>BOOK NOW</span>
            </button>

            <button
              onClick={onViewPackages}
              className="px-8 py-4 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700 hover:border-slate-500 flex items-center gap-2 backdrop-blur-md transition-all"
            >
              <span>View All Packages</span>
              <ChevronRight className="w-4 h-4 text-amber-400" />
            </button>
          </div>
        </div>

        {/* Quick Tour Finder Bar */}
        <div className="mt-12 lg:mt-16 bg-slate-900/90 border border-slate-800/80 rounded-2xl sm:rounded-full p-3 sm:p-2.5 backdrop-blur-xl shadow-2xl max-w-5xl">
          <form onSubmit={handleQuickSearch} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
            {/* Destination Selection */}
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl sm:rounded-full bg-slate-800/50 border border-slate-700/50">
              <MapPin className="w-5 h-5 text-red-500 flex-shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] uppercase font-bold text-slate-400">Destination</label>
                <select
                  value={selectedDest}
                  onChange={(e) => setSelectedDest(e.target.value)}
                  className="w-full bg-transparent text-white text-xs font-semibold focus:outline-none cursor-pointer"
                >
                  {ALL_DESTINATIONS.map((dest) => (
                    <option key={dest} value={dest} className="bg-slate-900 text-white">
                      {dest}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Travel Date */}
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl sm:rounded-full bg-slate-800/50 border border-slate-700/50">
              <Calendar className="w-5 h-5 text-amber-500 flex-shrink-0" />
              <div className="flex-1">
                <label className="block text-[10px] uppercase font-bold text-slate-400">Travel Month</label>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="w-full bg-transparent text-white text-xs font-semibold focus:outline-none cursor-pointer"
                >
                  {months.map((m) => (
                    <option key={m} value={m} className="bg-slate-900 text-white">
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl sm:rounded-full flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 transition-all"
            >
              <Search className="w-4 h-4" />
              <span>SEARCH TOURS</span>
            </button>
          </form>
        </div>
      </div>

      {/* Animated Stats Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 w-full">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
          {COMPANY_STATS.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-2">
              <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
