import React from 'react';
import { Compass, ArrowRight, MapPin } from 'lucide-react';

interface FeaturedDestinationsProps {
  onSelectDestination: (destination: string) => void;
}

export const DESTINATIONS_LIST = [
  {
    name: 'Hunza Valley',
    tagline: 'Kingdom of Apricots & Passu Peaks',
    image: '/passu_cones_highway.jpg',
    packagesCount: '5+ Packages',
    highlight: 'Attabad Lake & Passu Cones'
  },
  {
    name: 'Skardu',
    tagline: 'Heart of Baltistan & Shangrila Lakes',
    image: '/skardu_shangrila_lake.jpg',
    packagesCount: '4+ Packages',
    highlight: 'Katpana Desert & Shigar Fort'
  },
  {
    name: 'Fairy Meadows',
    tagline: 'At the foot of Killer Mountain Nanga Parbat',
    image: '/fairy_meadows_reflection.jpg',
    packagesCount: '3+ Packages',
    highlight: 'Raikot Jeep & Beyal Camp Trek'
  },
  {
    name: 'Deosai Plains',
    tagline: 'Land of Giants & Sheosar Alpine Lake',
    image: '/sheosar_lake_wildflowers.jpg',
    packagesCount: '3+ Packages',
    highlight: 'Sheosar Lake Wildflowers & Wild Horses'
  },
  {
    name: 'Swat & Kalam',
    tagline: 'Switzerland of the East',
    image: '/swat_kalam_mahodand.jpg',
    packagesCount: '4+ Packages',
    highlight: 'Malam Jabba Ski & Mahodand'
  },
  {
    name: 'Kashmir',
    tagline: 'Paradise on Earth & Neelum Valley',
    image: '/arang_kel_kashmir_cottages.jpg',
    packagesCount: '4+ Packages',
    highlight: 'Arang Kel Meadow & Sharda'
  },
  {
    name: 'Naran Kaghan',
    tagline: 'Saif-ul-Malook & Babusar Highway',
    image: '/naran_kaghan_highway.jpg',
    packagesCount: '3+ Packages',
    highlight: 'Babusar Pass & River Rafting'
  },
  {
    name: 'Khunjerab Pass',
    tagline: 'World Highest Paved Border & ATM',
    image: '/khunjerab_pass_border.jpg',
    packagesCount: '3+ Packages',
    highlight: '15,397 ft High Pass'
  }
];

export const FeaturedDestinations: React.FC<FeaturedDestinationsProps> = ({
  onSelectDestination
}) => {
  return (
    <section id="destinations" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>Breathtaking Horizons</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
              Featured Destinations
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
              Explore Northern Pakistan’s pristine valleys, glacier-fed lakes, and mighty mountain passes with complete peace of mind.
            </p>
          </div>
        </div>

        {/* Grid of Destinations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESTINATIONS_LIST.map((dest, idx) => (
            <div
              key={idx}
              onClick={() => onSelectDestination(dest.name)}
              className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-xl border border-slate-800 hover:border-red-500/50 transition-all duration-300 transform hover:-translate-y-1.5"
            >
              {/* Image */}
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

              {/* Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-400 text-[10px] font-bold border border-white/10 uppercase tracking-wider">
                  {dest.packagesCount}
                </span>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10 flex flex-col justify-end">
                <div className="flex items-center gap-1.5 text-red-400 text-xs font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{dest.highlight}</span>
                </div>
                <h3 className="text-xl font-bold font-heading text-white group-hover:text-amber-300 transition-colors">
                  {dest.name}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-1 mt-1 font-light">
                  {dest.tagline}
                </p>

                <div className="mt-4 flex items-center gap-1 text-xs font-bold text-red-400 group-hover:text-red-300 group-hover:translate-x-1 transition-all">
                  <span>VIEW PACKAGES</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
