import React from 'react';
import { 
  Car, 
  Hotel, 
  MapPin, 
  ShieldCheck, 
  DollarSign, 
  Compass,
  Sparkles,
  PhoneCall
} from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: Car,
      title: 'Luxury Transport Fleet',
      desc: 'Travel in late-model Toyota Grand Cabins, Coasters, and Prado 4x4s with experienced mountain drivers.'
    },
    {
      icon: Hotel,
      title: 'Handpicked Deluxe Stays',
      desc: 'Partnered with premium family resorts & boutique hotels offering clean hot water, mountain views, and top heating.'
    },
    {
      icon: MapPin,
      title: 'Native Local Guides',
      desc: 'Our guides are natives of Hunza, Skardu & Kashmir, offering deep local stories, hidden spots, and warm hospitality.'
    },
    {
      icon: ShieldCheck,
      title: 'Uncompromised Safety',
      desc: 'First aid trained crew, satellite phone coordination, oxygen cylinders, and emergency back-up vehicles.'
    },
    {
      icon: DollarSign,
      title: '100% Price Transparency',
      desc: 'No sudden fuel surcharges or hidden fees. All meals, toll taxes, and inclusions clearly documented.'
    },
    {
      icon: Compass,
      title: 'Tailored Private Tours',
      desc: 'Customized dates, private family jeeps, and tailored romantic honeymoon setups on demand.'
    }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>The Parinda Befikr Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            Why Travelers Choose Us
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            We take care of every detail so you can experience Northern Pakistan with zero worries.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-950/80 border border-slate-800 p-8 rounded-3xl hover:border-red-500/50 transition-all duration-300 group hover:-translate-y-1.5 shadow-xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600 to-amber-600 flex items-center justify-center text-white mb-6 shadow-lg shadow-red-600/20 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold font-heading text-white group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
