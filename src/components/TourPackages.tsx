import React, { useState } from 'react';
import { TourPackage, FilterState } from '../types';
import { TOUR_PACKAGES, ALL_DESTINATIONS } from '../data/travelData';
import { PackageDetailModal } from './PackageDetailModal';
import { 
  Search, 
  Filter, 
  Clock, 
  Users, 
  MapPin, 
  Star, 
  CheckCircle2, 
  Calendar,
  Sparkles,
  ArrowRight,
  SlidersHorizontal
} from 'lucide-react';

interface TourPackagesProps {
  onOpenBookingModal: (packageId: string) => void;
  initialDestination?: string;
}

export const TourPackages: React.FC<TourPackagesProps> = ({
  onOpenBookingModal,
  initialDestination = 'All Destinations'
}) => {
  const [selectedDestination, setSelectedDestination] = useState<string>(initialDestination);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPkgForModal, setSelectedPkgForModal] = useState<TourPackage | null>(null);

  // Filter Logic
  const filteredPackages = TOUR_PACKAGES.filter((pkg) => {
    const matchesDest =
      selectedDestination === 'All Destinations' ||
      selectedDestination === 'All' ||
      pkg.destination.toLowerCase().includes(selectedDestination.toLowerCase()) ||
      pkg.title.toLowerCase().includes(selectedDestination.toLowerCase());

    const matchesDiff =
      selectedDifficulty === 'All' ||
      pkg.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();

    const matchesSearch =
      searchQuery === '' ||
      pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesDest && matchesDiff && matchesSearch;
  });

  return (
    <section id="packages" className="py-20 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 dark:bg-red-950/40 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Curated Northern Adventures</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading tracking-tight">
            Exclusive Tour Packages
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base mt-3">
            All-inclusive luxury group and private tours. Enjoy luxury stay, 4x4 mountain vehicles, professional guides, and zero hassle.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-4 sm:p-6 shadow-xl mb-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Hunza, Skardu, Fairy Meadows..."
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white pl-11 pr-4 py-3 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-red-500 border border-slate-200 dark:border-slate-700"
              />
            </div>

            {/* Destination Selector */}
            <div className="relative">
              <MapPin className="absolute left-4 top-3.5 w-4 h-4 text-red-500" />
              <select
                value={selectedDestination}
                onChange={(e) => setSelectedDestination(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white pl-11 pr-8 py-3 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-red-500 border border-slate-200 dark:border-slate-700 appearance-none cursor-pointer"
              >
                {ALL_DESTINATIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div className="relative">
              <SlidersHorizontal className="absolute left-4 top-3.5 w-4 h-4 text-amber-500" />
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white pl-11 pr-8 py-3 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-red-500 border border-slate-200 dark:border-slate-700 appearance-none cursor-pointer"
              >
                <option value="All">All Trek Difficulties</option>
                <option value="Easy">Easy (Family Friendly)</option>
                <option value="Moderate">Moderate Trek</option>
                <option value="Challenging">Challenging / Expedition</option>
              </select>
            </div>
          </div>
        </div>

        {/* Packages Grid */}
        {filteredPackages.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
            <p className="text-slate-500 dark:text-slate-400 text-base font-medium">
              No tour packages found matching your criteria.
            </p>
            <button
              onClick={() => {
                setSelectedDestination('All Destinations');
                setSelectedDifficulty('All');
                setSearchQuery('');
              }}
              className="mt-4 px-6 py-2.5 rounded-full bg-red-600 text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group hover:-translate-y-1"
              >
                {/* Package Card Image Banner */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

                  {/* Destination Tag */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-red-600/90 text-white text-[10px] font-bold uppercase tracking-wider shadow-md backdrop-blur-md">
                    {pkg.destination}
                  </span>

                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-400 text-xs font-bold border border-white/10">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{pkg.rating}</span>
                  </div>

                  {/* Duration Banner */}
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white text-xs font-semibold">
                    <span className="flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-md">
                      <Clock className="w-3.5 h-3.5 text-red-400" /> {pkg.duration}
                    </span>
                    <span className="flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-md">
                      <Users className="w-3.5 h-3.5 text-amber-400" /> {pkg.groupSize}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                      {pkg.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      Tour Highlights
                    </span>
                    <ul className="space-y-1.5">
                      {pkg.highlights.slice(0, 3).map((hl, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                          <span className="truncate">{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Pricing & Booking Trigger */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase text-slate-400 font-medium block">Starting From</span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-xl font-extrabold font-heading text-slate-900 dark:text-white">
                          PKR {pkg.pricePKR.toLocaleString()}
                        </span>
                        {pkg.origPricePKR && (
                          <span className="text-xs text-slate-400 line-through">
                            {pkg.origPricePKR.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedPkgForModal(pkg)}
                        className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors"
                      >
                        Itinerary
                      </button>

                      <button
                        onClick={() => onOpenBookingModal(pkg.id)}
                        className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white text-xs font-bold shadow-md shadow-red-600/20 transition-all flex items-center gap-1"
                      >
                        <span>BOOK</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Package Detail Modal Component */}
      <PackageDetailModal
        pkg={selectedPkgForModal}
        onClose={() => setSelectedPkgForModal(null)}
        onBookNow={(pkgId) => onOpenBookingModal(pkgId)}
      />
    </section>
  );
};
