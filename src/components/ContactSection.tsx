import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Clock, 
  Globe, 
  Instagram, 
  Facebook, 
  Youtube
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    destination: 'Hunza Valley',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', destination: 'Hunza Valley', message: '' });
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Mail className="w-3.5 h-3.5 text-amber-400" />
            <span>24/7 Global Desk</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-white tracking-tight">
            Get In Touch With Us
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Have a question or planning a private group tour? Send us a message or connect directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Form */}
          <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
            <h3 className="text-2xl font-bold font-heading text-white mb-6">
              Send Us A Message
            </h3>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-center space-y-2 animate-in zoom-in duration-200">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h4 className="text-lg font-bold text-white">Thank You! Message Received</h4>
                <p className="text-xs text-slate-300">
                  Our travel specialist will contact you within 15 minutes via WhatsApp / Phone.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Dr. Salman Ahmed"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+92 300 0000000"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@gmail.com"
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                    Interested Destination
                  </label>
                  <select
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="Hunza Valley">Hunza Valley</option>
                    <option value="Skardu">Skardu</option>
                    <option value="Fairy Meadows">Fairy Meadows</option>
                    <option value="Deosai Plains">Deosai Plains</option>
                    <option value="Swat & Kalam">Swat &amp; Kalam</option>
                    <option value="Kashmir">Kashmir</option>
                    <option value="Naran Kaghan">Naran Kaghan</option>
                    <option value="Custom Private Tour">Custom Private Tour</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-400 mb-1">
                    Message / Tour Details
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about expected travel dates, group size, or special requests..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-red-600/25 transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>SUBMIT ENQUIRY</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Contact Info & Maps */}
          <div className="space-y-6">
            
            {/* Quick Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="tel:+923417451712"
                className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-red-500/50 transition-all block"
              >
                <Phone className="w-6 h-6 text-red-500 mb-2" />
                <span className="text-xs text-slate-400 uppercase font-bold block">Helpline</span>
                <span className="text-sm font-bold text-white block mt-0.5">+92 341 7451712</span>
              </a>

              <a
                href="https://wa.me/923417451712"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 transition-all block"
              >
                <Send className="w-6 h-6 text-emerald-400 mb-2" />
                <span className="text-xs text-slate-400 uppercase font-bold block">Instant WhatsApp</span>
                <span className="text-sm font-bold text-emerald-400 block mt-0.5">Start Chat Now</span>
              </a>
            </div>

            {/* Office Locations */}
            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-6 space-y-4">
              <h4 className="text-lg font-bold font-heading text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-red-500" />
                Headquarters &amp; Regional Offices
              </h4>

              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-amber-400 block text-sm">Islamabad Office (HQ)</strong>
                  <span>Suite 402, Blue Area, Jinnah Avenue, Islamabad, Pakistan</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-amber-400 block text-sm">Lahore Regional Office</strong>
                  <span>Plot 18-C, MM Alam Road, Gulberg III, Lahore, Pakistan</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <strong className="text-amber-400 block text-sm">Skardu Operations Hub</strong>
                  <span>Main Bazaar, Near Serena Shigar Road, Skardu, Gilgit-Baltistan</span>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder */}
            <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden h-56 relative shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.528340173256!2d73.0551!3d33.7182!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfd07891722f%3A0x6059515c3bdb0150!2sBlue%20Area%2C%20Islamabad!5e0!3m2!1sen!2spk!4v1680000000000!5m2!1sen!2spk"
                className="w-full h-full border-0 grayscale opacity-80 contrast-125"
                loading="lazy"
                title="Office Location Map"
              />
              <div className="absolute top-3 left-3 bg-black/80 px-3 py-1 rounded-full text-[10px] font-bold text-amber-400 border border-white/10">
                Islamabad HQ Location
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
