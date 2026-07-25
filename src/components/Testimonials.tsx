import React, { useState } from 'react';
import { REVIEWS } from '../data/travelData';
import { Review } from '../types';
import { Star, Quote, CheckCircle, Play, X, Sparkles } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  return (
    <section id="testimonials" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Verified Guest Experiences</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            What Our Travelers Say
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Over 15,000+ satisfied guests have explored Pakistan with us. Read authentic stories from our community.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="bg-slate-950/80 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between shadow-xl relative hover:border-red-500/40 transition-all"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-slate-800/80" />

              <div>
                {/* Star Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic">
                  "{rev.text}"
                </p>

                {rev.videoUrl && (
                  <button
                    onClick={() => setActiveVideoUrl(rev.videoUrl!)}
                    className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-bold hover:bg-red-600 hover:text-white transition-all"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Watch Video Review</span>
                  </button>
                )}
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-slate-800/80">
                <img
                  src={rev.avatarUrl}
                  alt={rev.authorName}
                  className="w-12 h-12 rounded-full object-cover border-2 border-red-500/30"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold font-heading text-white text-base">{rev.authorName}</h4>
                    {rev.verifiedBooking && (
                      <CheckCircle className="w-4 h-4 text-emerald-400" title="Verified Tour Booking" />
                    )}
                  </div>
                  <span className="text-xs text-slate-400 block">
                    {rev.location} • <strong className="text-amber-400">{rev.tourName}</strong>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Modal Placeholder */}
      {activeVideoUrl && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="relative max-w-3xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 p-6">
            <button
              onClick={() => setActiveVideoUrl(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-white hover:bg-black"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-lg font-bold text-white mb-4">Guest Video Review</h3>
            <div className="aspect-video bg-slate-950 rounded-2xl flex items-center justify-center border border-slate-800">
              <iframe
                src={activeVideoUrl}
                title="Customer Review Video"
                className="w-full h-full rounded-2xl"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
