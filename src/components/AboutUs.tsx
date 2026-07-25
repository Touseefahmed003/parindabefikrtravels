import React from 'react';
import { TEAM_MEMBERS } from '../data/travelData';
import { Logo } from './Logo';
import { 
  ShieldCheck, 
  Target, 
  Eye, 
  Award, 
  Heart, 
  Users, 
  Sparkles,
  PhoneCall
} from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>About Parinda Befikr Travels</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight leading-tight">
              Redefining Travel Across <span className="text-red-600">Northern Pakistan</span>
            </h2>

            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-4 leading-relaxed">
              Founded on the principle of <strong>"Udd Chalo Befikr!"</strong> (Fly Carefree!), Parinda Befikr Travels is a premier licensed travel agency dedicated to curating luxury, hassle-free, and safe mountain expeditions across Gilgit-Baltistan, Azad Kashmir, and Khyber Pakhtunkhwa.
            </p>

            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
              We eliminate all travel anxieties — providing late-model 4x4 vehicles, verified family hotels, certified local tour leaders, and round-the-clock emergency assistance so you can focus entirely on creating lifelong memories.
            </p>

            {/* Core Values Bullets */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <ShieldCheck className="w-6 h-6 text-red-600 mb-2" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">100% Safety &amp; Comfort</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Certified mountain drivers &amp; 24/7 guest support.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <Heart className="w-6 h-6 text-amber-500 mb-2" />
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">Family &amp; Solo Friendly</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Respectful environment tailored for families &amp; solo females.</p>
              </div>
            </div>
          </div>

          {/* Right Visual Card with Logo */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800">
              <img
                src="/rakaposhi_hunza_mountain.jpg"
                alt="Hunza Valley Rakaposhi Peak"
                className="w-full h-[450px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/10 text-white">
                <Logo size="md" showTagline={true} />
                <p className="text-xs text-slate-300 mt-3 font-light leading-relaxed">
                  "Our mission is to share the heavenly beauty of Pakistan with the world while maintaining international standards of luxury and hospitality."
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 hover:border-red-500/50 transition-all">
            <Target className="w-10 h-10 text-red-600 mb-4" />
            <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white">Our Mission</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              To deliver world-class travel experiences across Pakistan with utmost safety, transparent pricing, and personalized care.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 hover:border-red-500/50 transition-all">
            <Eye className="w-10 h-10 text-amber-500 mb-4" />
            <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white">Our Vision</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              To be the most trusted international tourism ambassador for Pakistan, setting global benchmarks in sustainable eco-tourism.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 hover:border-red-500/50 transition-all">
            <Award className="w-10 h-10 text-emerald-500 mb-4" />
            <h3 className="text-xl font-bold font-heading text-slate-900 dark:text-white">Our Commitment</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              We guarantee no hidden costs, guaranteed departures, and authentic local cultural engagements with Indigenous mountain guides.
            </p>
          </div>
        </div>

        {/* Meet Our Leadership */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white">
              Meet Our Expedition Leadership
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2">
              Seasoned mountaineers, guest managers, and local experts dedicated to your comfort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-lg p-6 flex flex-col items-center text-center group hover:border-red-500/50 transition-all"
              >
                <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-red-500/30 mb-4 shadow-md">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h4 className="text-lg font-bold font-heading text-slate-900 dark:text-white">{member.name}</h4>
                <span className="text-xs font-semibold text-red-600 dark:text-red-400 uppercase tracking-wider mt-0.5">{member.role}</span>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">{member.bio}</p>
                <span className="mt-4 px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-[10px] font-bold text-slate-700 dark:text-slate-300">
                  {member.experienceYears}+ Years Mountain Experience
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
