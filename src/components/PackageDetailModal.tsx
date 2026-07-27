import React, { useState } from 'react';
import { TourPackage } from '../types';
import { 
  X, 
  Clock, 
  Users, 
  MapPin, 
  CheckCircle2, 
  XCircle, 
  Star, 
  Calendar, 
  Phone, 
  ShieldCheck, 
  Sparkles,
  ChevronRight,
  Send
} from 'lucide-react';

interface PackageDetailModalProps {
  pkg: TourPackage | null;
  onClose: () => void;
  onBookNow: (pkgId: string) => void;
}

export const PackageDetailModal: React.FC<PackageDetailModalProps> = ({
  pkg,
  onClose,
  onBookNow
}) => {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'inclusions' | 'gallery'>('itinerary');

  if (!pkg) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-5xl w-full max-h-[95vh] overflow-hidden flex flex-col shadow-2xl relative my-auto">
        
        {/* Header Image & Title Banner */}
        <div className="relative h-40 sm:h-48 flex-shrink-0">
          <img
            src={pkg.image}
            alt={pkg.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white transition-colors border border-white/20 z-10"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase tracking-wider shadow-md">
              {pkg.destination}
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-md">
              {pkg.difficulty} Trek
            </span>
          </div>

          {/* Banner Details */}
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold mb-1">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{pkg.rating} ({pkg.reviewCount} verified reviews)</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold font-heading tracking-tight">
              {pkg.title}
            </h2>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-xs sm:text-sm text-slate-200 font-medium">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-red-400" /> {pkg.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="w-4 h-4 text-amber-400" /> Group Size: {pkg.groupSize}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-emerald-400" /> Next Batch: {pkg.nextDeparture}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3 pt-1 flex-shrink-0">
          <button
            onClick={() => setActiveTab('itinerary')}
            className={`px-3 py-1 text-[11px] sm:text-xs font-semibold transition-all border-b-2 -mb-px ${
              activeTab === 'itinerary'
                ? 'border-red-600 text-red-600 dark:text-red-400'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Day-By-Day Itinerary
          </button>
          <button
            onClick={() => setActiveTab('inclusions')}
            className={`px-5 py-3 text-xs sm:text-sm font-bold transition-all border-b-2 -mb-px ${
              activeTab === 'inclusions'
                ? 'border-red-600 text-red-600 dark:text-red-400'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Inclusions &amp; Exclusions
          </button>
          <button
            onClick={() => setActiveTab('gallery')}
            className={`px-5 py-3 text-xs sm:text-sm font-bold transition-all border-b-2 -mb-px ${
              activeTab === 'gallery'
                ? 'border-red-600 text-red-600 dark:text-red-400'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Photo Gallery
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-8 overflow-y-auto flex-1 space-y-8 text-slate-800 dark:text-slate-200">
          {activeTab === 'itinerary' && (
            <div className="space-y-6">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pkg.description}
              </p>

              <div className="space-y-4">
                <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-red-500" />
                  Detailed Tour Itinerary
                </h3>

                <div className="relative border-l-2 border-red-500/30 pl-6 ml-3 space-y-6">
                  {pkg.itinerary.map((item) => (
                    <div key={item.day} className="relative">
                      {/* Timeline Dot */}
                      <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-red-600 border-2 border-white dark:border-slate-900" />
                      <span className="inline-block px-2.5 py-0.5 rounded bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-400 text-xs font-bold uppercase mb-1">
                        Day {item.day}
                      </span>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'inclusions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Included */}
              <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800/40 rounded-2xl p-5">
                <h3 className="text-base font-bold text-emerald-800 dark:text-emerald-400 flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  What is Included in Price
                </h3>
                <ul className="space-y-2.5">
                  {pkg.includedServices.map((inc, i) => (
                    <li key={i} className="text-xs sm:text-sm flex items-start gap-2 text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Excluded */}
              <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800/40 rounded-2xl p-5">
                <h3 className="text-base font-bold text-rose-800 dark:text-rose-400 flex items-center gap-2 mb-4">
                  <XCircle className="w-5 h-5 text-rose-600" />
                  What is Excluded
                </h3>
                <ul className="space-y-2.5">
                  {pkg.excludedServices.map((exc, i) => (
                    <li key={i} className="text-xs sm:text-sm flex items-start gap-2 text-slate-700 dark:text-slate-300">
                      <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'gallery' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pkg.gallery.map((imgUrl, i) => (
                <div key={i} className="h-48 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
                  <img src={imgUrl} alt={`${pkg.title} shot ${i}`} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Pricing & Instant Booking Action */}
        <div className="px-5 py-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 flex-shrink-0">
          <div>
            <span className="text-[11px] text-slate-500 dark:text-slate-400 block font-medium">
              Total Package Cost per person
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl font-extrabold font-heading text-slate-900 dark:text-white">
                PKR {pkg.pricePKR.toLocaleString()}
              </span>
              {pkg.origPricePKR && (
                <span className="text-xs text-slate-400 line-through">
                  PKR {pkg.origPricePKR.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <a
              href={`https://wa.me/923417451712?text=Hi%20Parinda%20Befikr%20Travels!%20I%20am%20interested%20in%20${encodeURIComponent(pkg.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors flex items-center justify-center shadow-md"
              title="WhatsApp Inquiry"
            >
              <Send className="w-5 h-5" />
            </a>

            <button
              onClick={() => {
                onClose();
                onBookNow(pkg.id);
              }}
              className="flex-1 sm:flex-none px-8 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold text-sm tracking-wide shadow-lg shadow-red-600/25 flex items-center justify-center gap-2"
            >
              <span>PROCEED TO BOOKING</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
