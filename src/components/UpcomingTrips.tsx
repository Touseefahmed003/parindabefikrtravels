import React from 'react';
import { UPCOMING_TRIPS } from '../data/travelData';
import { 
  Calendar, 
  Users, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  CheckCircle, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface UpcomingTripsProps {
  onOpenBookingModal: (packageId: string) => void;
}

export const UpcomingTrips: React.FC<UpcomingTripsProps> = ({ onOpenBookingModal }) => {
  return (
    <section id="upcoming" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
              <Calendar className="w-3.5 h-3.5" />
              <span>Live Tour Calendar</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
              Upcoming Fixed Group Departures
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Join our guaranteed small-group fixed departures from Islamabad, Lahore, and Karachi. Limited seats left per batch!
            </p>
          </div>
        </div>

        {/* Trips Table / Cards */}
        <div className="space-y-4">
          {UPCOMING_TRIPS.map((trip) => {
            const seatsPercent = Math.round(((trip.totalSeats - trip.availableSeats) / trip.totalSeats) * 100);

            return (
              <div
                key={trip.id}
                className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 sm:p-6 hover:border-red-500/50 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6 group shadow-lg"
              >
                {/* Left Section: Date & Name */}
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-b from-red-600 to-amber-600 text-white p-3 sm:p-4 rounded-xl flex flex-col items-center justify-center min-w-[80px] text-center shadow-md">
                    <Calendar className="w-5 h-5 mb-1" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {trip.departureDate.split(',')[0]}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                        GUARANTEED DEPARTURE
                      </span>
                      <span className="text-slate-400 text-xs flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-red-400" /> {trip.destination}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold font-heading text-white group-hover:text-amber-300 transition-colors">
                      {trip.packageName}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mt-2">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-500" /> {trip.durationDays} Days / {trip.durationDays - 1} Nights
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-red-500" /> Departs From: <strong className="text-white">{trip.departureCity}</strong>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Center Section: Seats Progress */}
                <div className="w-full md:w-48 bg-slate-900 p-3 rounded-xl border border-slate-800/80">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-400 font-medium">Seats Availability</span>
                    <span className="text-red-400 font-bold">{trip.availableSeats} Left</span>
                  </div>

                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-red-500 to-amber-500 h-full transition-all duration-500"
                      style={{ width: `${seatsPercent}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 block text-right">
                    {trip.totalSeats - trip.availableSeats} of {trip.totalSeats} seats booked
                  </span>
                </div>

                {/* Right Section: Price & Book CTA */}
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-slate-800">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-medium">Price per person</span>
                    <div className="text-xl sm:text-2xl font-extrabold font-heading text-white">
                      PKR {trip.pricePKR.toLocaleString()}
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenBookingModal(trip.packageId)}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-red-600/20 transition-all flex items-center gap-2"
                  >
                    <span>RESERVE SEAT</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
