import React, { useState } from 'react';
import { Logo } from './Logo';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Instagram, 
  Facebook, 
  Youtube, 
  Heart,
  ShieldCheck
} from 'lucide-react';

interface FooterProps {
  setActiveSection: (sec: string) => void;
  onOpenBookingModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveSection, onOpenBookingModal }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setNewsletterEmail('');
      }, 4000);
    }
  };

  const handleNav = (id: string) => {
    setActiveSection(id);
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 text-white pt-20 pb-8 border-t border-slate-800 relative overflow-hidden">
      
      {/* Top CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-r from-red-900/80 via-slate-900 to-amber-950/80 border border-red-500/30 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative">
          <div>
            <span className="text-amber-400 font-script text-3xl font-bold block mb-1">
              "Udd Chalo Befikr!"
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold font-heading text-white">
              Ready to Explore Northern Pakistan?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-xl">
              Book your customized group or private expedition today with zero hassle and maximum comfort.
            </p>
          </div>

          <button
            onClick={onOpenBookingModal}
            className="flex-shrink-0 px-8 py-4 rounded-full bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold text-xs uppercase tracking-wider shadow-xl shadow-red-600/30 transition-all transform hover:scale-105"
          >
            BOOK YOUR TOUR NOW
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <Logo size="md" showTagline={true} />

            <p className="text-xs text-slate-400 leading-relaxed">
              Pakistan's leading luxury travel agency for Hunza, Skardu, Fairy Meadows, Kashmir, and Deosai Plains.
            </p>

            <div className="pt-2 text-xs font-bold text-amber-400 uppercase tracking-widest">
              Adventure | Comfort | Memories
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-full bg-slate-900 hover:bg-red-600 text-slate-300 hover:text-white transition-colors border border-slate-800">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-slate-900 hover:bg-red-600 text-slate-300 hover:text-white transition-colors border border-slate-800">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-slate-900 hover:bg-red-600 text-slate-300 hover:text-white transition-colors border border-slate-800">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-4 font-heading">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {['home', 'packages', 'upcoming', 'destinations', 'about', 'gallery', 'testimonials', 'faq', 'contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => handleNav(item)}
                    className="hover:text-red-400 transition-colors uppercase tracking-wide font-medium"
                  >
                    {item.replace('-', ' ')}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-4 font-heading">
              Contact Information
            </h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <span>+92 341 7451712 / +92 51 8888999</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>info@parindabefikr.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span>Suite 402, Blue Area, Jinnah Avenue, Islamabad, Pakistan</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-4 font-heading">
              Subscribe For Tour Discounts
            </h4>
            <p className="text-xs text-slate-400 mb-4">
              Get exclusive early-bird discounts on upcoming Hunza, Skardu &amp; Autumn tours.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="space-y-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl transition-all"
                >
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Parinda Befikr Travels. All Rights Reserved.</p>
          <div className="flex items-center gap-2">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current" />
            <span>for Northern Pakistan Tourism</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
