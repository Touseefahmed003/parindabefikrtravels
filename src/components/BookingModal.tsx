import React, { useState, useEffect } from 'react';
import { TOUR_PACKAGES } from '../data/travelData';
import { BookingFormData, TourPackage } from '../types';
import { Logo } from './Logo';
import { 
  X, 
  Calendar, 
  Users, 
  MapPin, 
  Phone, 
  Mail, 
  CreditCard, 
  Send, 
  CheckCircle2, 
  Sparkles,
  Download,
  ShieldCheck
} from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackageId?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  selectedPackageId
}) => {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    email: '',
    cnic: '',
    departureCity: 'Islamabad',
    packageId: selectedPackageId || TOUR_PACKAGES[0].id,
    travelersCount: 2,
    travelDate: '2026-08-15',
    specialRequests: ''
  });

  const [confirmed, setConfirmed] = useState(false);
  const [refCode, setRefCode] = useState('');

  useEffect(() => {
    if (selectedPackageId) {
      setFormData((prev) => ({ ...prev, packageId: selectedPackageId }));
    }
  }, [selectedPackageId]);

  if (!isOpen) return null;

  const currentPackage = TOUR_PACKAGES.find((p) => p.id === formData.packageId) || TOUR_PACKAGES[0];
  const totalPrice = currentPackage.pricePKR * formData.travelersCount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedCode = `PBT-${Math.floor(100000 + Math.random() * 900000)}`;
    setRefCode(generatedCode);
    setConfirmed(true);
  };

  const getWhatsAppMessage = () => {
    const msg = `*NEW BOOKING RESERVATION - PARINDA BEFIKR TRAVELS*
----------------------------------------
*Ref Code:* ${refCode}
*Package:* ${currentPackage.title}
*Guest Name:* ${formData.fullName}
*Phone:* ${formData.phone}
*Email:* ${formData.email || 'N/A'}
*CNIC:* ${formData.cnic || 'N/A'}
*Departure City:* ${formData.departureCity}
*Travelers:* ${formData.travelersCount} Persons
*Travel Date:* ${formData.travelDate}
*Total Cost:* PKR ${totalPrice.toLocaleString()}
----------------------------------------
*Special Requests:* ${formData.specialRequests || 'None'}

Please confirm my advance deposit details!`;

    return `https://wa.me/923417451712?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative my-auto">
        
        {/* Header */}
        <div className="bg-slate-950 text-white p-6 border-b border-slate-800 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <Logo size="sm" showTagline={false} />
            <div>
              <h3 className="text-lg font-bold font-heading">Book Tour Reservation</h3>
              <p className="text-xs text-slate-400">Parinda Befikr Travels • 100% Guaranteed Seats</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-slate-800 dark:text-slate-200">
          {confirmed ? (
            /* Confirmation Slip View */
            <div className="space-y-6 text-center animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mx-auto border-2 border-emerald-500">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 font-extrabold text-xs tracking-wider uppercase border border-amber-500/30">
                  RESERVATION CODE: {refCode}
                </span>
                <h3 className="text-2xl font-extrabold font-heading text-slate-900 dark:text-white mt-3">
                  Booking Pre-Reserved Successfully!
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-md mx-auto">
                  Thank you, <strong>{formData.fullName}</strong>. Your seat hold for <strong>{currentPackage.title}</strong> is active.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 text-left space-y-3 text-xs">
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                  <span className="text-slate-400 font-medium">Selected Tour:</span>
                  <strong className="text-slate-900 dark:text-white font-bold">{currentPackage.title}</strong>
                </div>
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                  <span className="text-slate-400 font-medium">Departure City:</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold">{formData.departureCity}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                  <span className="text-slate-400 font-medium">Travel Date:</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold">{formData.travelDate}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                  <span className="text-slate-400 font-medium">Travelers Count:</span>
                  <span className="text-slate-800 dark:text-slate-200 font-semibold">{formData.travelersCount} Persons</span>
                </div>
                <div className="flex justify-between pt-1 text-sm">
                  <span className="font-bold text-slate-900 dark:text-white">Total Amount:</span>
                  <span className="font-extrabold text-red-600 dark:text-red-400 text-base">
                    PKR {totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3">
                <a
                  href={getWhatsAppMessage()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 text-xs tracking-wider uppercase"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Confirmation Slip to WhatsApp</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold py-3 rounded-2xl text-xs"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Package Selection */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                  Select Tour Package *
                </label>
                <select
                  value={formData.packageId}
                  onChange={(e) => setFormData({ ...formData, packageId: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 font-semibold"
                >
                  {TOUR_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.title} (PKR {pkg.pricePKR.toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>

              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Full Name as on CNIC"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 0341 7451712"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="email@domain.com"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    CNIC Number (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.cnic}
                    onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
                    placeholder="e.g. 35202-0000000-0"
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>

              {/* Travel Preferences */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    Departure City *
                  </label>
                  <select
                    value={formData.departureCity}
                    onChange={(e) => setFormData({ ...formData, departureCity: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    <option value="Islamabad">Islamabad / Rawalpindi</option>
                    <option value="Lahore">Lahore</option>
                    <option value="Karachi">Karachi (By Air/Train)</option>
                    <option value="Peshawar">Peshawar</option>
                    <option value="Multan">Multan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    Travelers Count *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    required
                    value={formData.travelersCount}
                    onChange={(e) => setFormData({ ...formData, travelersCount: parseInt(e.target.value) || 1 })}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                    Expected Travel Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.travelDate}
                    onChange={(e) => setFormData({ ...formData, travelDate: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                  Special Requests / Dietary / Room Requirements
                </label>
                <textarea
                  rows={2}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  placeholder="e.g. Separate family room, vegetable meals only, anniversary setup..."
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                />
              </div>

              {/* Price Calculation Bar */}
              <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-600 dark:text-slate-300 block font-medium">Estimated Total Price:</span>
                  <span className="text-xs text-slate-400">({formData.travelersCount} Travelers × PKR {currentPackage.pricePKR.toLocaleString()})</span>
                </div>
                <span className="text-2xl font-extrabold font-heading text-red-600 dark:text-red-400">
                  PKR {totalPrice.toLocaleString()}
                </span>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-700 hover:to-amber-700 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-2xl shadow-xl shadow-red-600/30 transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>CONFIRM &amp; GENERATE RESERVATION SLIP</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
