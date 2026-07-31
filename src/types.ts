export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TourPackage {
  id: string;
  title: string;
  destination: string;
  duration: string; // e.g. "5 Days / 4 Nights"
  durationDays: number;
  pricePKR: number;
  origPricePKR?: number;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  highlights: string[];
  includedServices: string[];
  excludedServices: string[];
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Strenuous';
  groupSize: string;
  nextDeparture: string;
  description: string;
  itinerary: ItineraryDay[];

majorDestinations?: {
  name: string;
  image: string;
  description: string;
}[];

featured?: boolean;
}

export interface UpcomingTrip {
  id: string;
  packageId: string;
  packageName: string;
  destination: string;
  departureDate: string; // e.g. "Aug 15, 2026"
  durationDays: number;
  availableSeats: number;
  totalSeats: number;
  departureCity: 'Islamabad' | 'Lahore' | 'Karachi' | 'Peshawar' | 'Multan';
  pricePKR: number;
  isGuaranteed: boolean;
}

export interface Review {
  id: string;
  authorName: string;
  location: string;
  tourName: string;
  rating: number;
  date: string;
  text: string;
  avatarUrl: string;
  videoUrl?: string;
  verifiedBooking: boolean;
}

export interface FAQItem {
  id: string;
  category: 'General' | 'Booking & Payment' | 'Safety & Transport' | 'What to Pack' | 'Custom Trips';
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  destination: string;
  imageUrl: string;
  category: 'Mountains' | 'Lakes' | 'Valleys' | 'Cultural' | 'Group Shots';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  experienceYears: number;
  phone?: string;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  email: string;
  cnic?: string;
  departureCity: string;
  packageId: string;
  travelersCount: number;
  travelDate: string;
  specialRequests?: string;
}

export interface FilterState {
  searchKeyword: string;
  destination: string;
  maxPrice: number;
  durationDays: string;
  difficulty: string;
}
