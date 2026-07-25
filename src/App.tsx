import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedDestinations } from './components/FeaturedDestinations';
import { TourPackages } from './components/TourPackages';
import { UpcomingTrips } from './components/UpcomingTrips';
import { AboutUs } from './components/AboutUs';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { FloatingControls } from './components/FloatingControls';
import { LoadingScreen } from './components/LoadingScreen';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(true);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<string | undefined>(undefined);
  const [filterDestination, setFilterDestination] = useState<string>('All Destinations');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleOpenBookingModal = (packageId?: string) => {
    if (packageId) {
      setSelectedPackageId(packageId);
    }
    setBookingModalOpen(true);
  };

  const handleDestinationSelect = (destName: string) => {
    setFilterDestination(destName);
    setActiveSection('packages');
    const packagesElem = document.getElementById('packages');
    if (packagesElem) {
      packagesElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHeroSearch = (dest: string, month: string) => {
    if (dest) {
      setFilterDestination(dest);
    }
    setActiveSection('packages');
  };

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-red-500 selection:text-white transition-colors duration-300">
      
      {/* Sticky Top Glass Navigation */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenBookingModal={handleOpenBookingModal}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Hero Section */}
      <Hero
        onSearch={handleHeroSearch}
        onOpenBookingModal={() => handleOpenBookingModal()}
        onViewPackages={() => {
          setActiveSection('packages');
          document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Featured Destinations Grid */}
      <FeaturedDestinations onSelectDestination={handleDestinationSelect} />

      {/* All Tour Packages with Search & Filters */}
      <TourPackages
        onOpenBookingModal={handleOpenBookingModal}
        initialDestination={filterDestination}
      />

      {/* Upcoming Fixed Group Departures */}
      <UpcomingTrips onOpenBookingModal={handleOpenBookingModal} />

      {/* Why Choose Us Pillars */}
      <WhyChooseUs />

      {/* About Us & Leadership */}
      <AboutUs />

      {/* Lightbox Photo Gallery */}
      <Gallery />

      {/* Verified Reviews & Video Testimonials */}
      <Testimonials />

      {/* Frequently Asked Questions */}
      <FAQSection />

      {/* Contact Section & Map */}
      <ContactSection />

      {/* Footer */}
      <Footer
        setActiveSection={setActiveSection}
        onOpenBookingModal={() => handleOpenBookingModal()}
      />

      {/* Floating Controls (WhatsApp + Back To Top) */}
      <FloatingControls />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        selectedPackageId={selectedPackageId}
      />

    </div>
  );
}
