import { TourPackage, UpcomingTrip, Review, FAQItem, GalleryItem, TeamMember } from '../types';

export const ALL_DESTINATIONS = [
  'All Destinations',
  'Hunza Valley',
  'Skardu',
  'Fairy Meadows',
  'Nanga Parbat Base Camp',
  'Deosai Plains',
  'Swat & Kalam',
  'Kashmir',
  'Naran Kaghan',
  'Babusar Top',
  'Khunjerab Pass',
  'Astore & Minimarg'
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'hunza-valley-deluxe',
    title: 'Hunza Valley & Passu Cones Expedition',
    destination: 'Hunza Valley',
    duration: '6 Days / 5 Nights',
    durationDays: 6,
    pricePKR: 65000,
    origPricePKR: 78000,
    rating: 4.95,
    reviewCount: 142,
    image: '/passu_cones_highway.jpg',
    gallery: [
      '/passu_cones_highway.jpg',
      '/hunza_passu_cones.jpg',
      '/hunza_valley_karimabad.jpg',
      '/baltit_fort_hunza.jpg',
      '/hunza_attabad_lake.jpg',
      '/rakaposhi_hunza_mountain.jpg'
    ],
    highlights: [
      'Attabad Lake Boating & Jet Skiing',
      'Iconic Passu Cones & Hussaini Suspension Bridge',
      'Historical Baltit & Altit Forts',
      'Sunset at Eagle’s Nest Viewpoint (Duikar)',
      'Hussaini Bridge Adventure Walk'
    ],
    includedServices: [
      'Luxury Coaster / Prado Transport (Fuel + Tolls)',
      '3-Star & 4-Star Deluxe Hotel Stays',
      'Daily Breakfast & Barbecue Dinners',
      'Expert Local Tour Guide & Photographer',
      'First Aid & Emergency Support'
    ],
    excludedServices: [
      'Personal snacks & extra laundry',
      'Boating / Water sports tickets',
      'Tips for driver and guide'
    ],
    difficulty: 'Easy',
    groupSize: '12 - 20 Persons',
    nextDeparture: 'Aug 05, 2026',
    description: 'Experience the crown jewel of Northern Pakistan. Walk through ancient apricot orchards, sail on the turquoise waters of Attabad Lake, and witness the Majestic Passu Cones standing tall against the Karakoram sky.',
    featured: true,
    itinerary: [
      { day: 1, title: 'Departure from Islamabad / Lahore to Naran or Chilas', description: 'Meet up at midnight, travel via Hazara Motorway and Naran / Babusar Top. Check-in at Chilas hotel for dinner and rest.' },
      { day: 2, title: 'Drive to Hunza Valley via Rakaposhi Viewpoint', description: 'Stop at the junction of 3 world-famous mountain ranges. Arrive in Karimabad, witness Rakaposhi peak, and visit Altit Fort.' },
      { day: 3, title: 'Attabad Lake, Passu Cones & Hussaini Bridge', description: 'Enjoy boating in Attabad Lake, cross the Hussaini Suspension Bridge, take photos at Passu Cathedral, and return for music night.' },
      { day: 4, title: 'Day Trip to Khunjerab Pass (World Highest Paved Border)', description: 'Drive along KKH to Pak-China Border at 15,397 ft. Spot marmots and ibex along the Karakoram National Park.' },
      { day: 5, title: 'Baltit Fort & Eagle’s Nest Sunset', description: 'Explore 700-year-old Baltit Fort in Karimabad bazaar. Drive to Duikar for breathtaking sunset views over Hunza river.' },
      { day: 6, title: 'Return Journey to Islamabad', description: 'Breakfast, check-out, and travel back via Babusar / Abbottabad with sweet memories. Reach Islamabad by late evening.' }
    ]
  },
  {
    id: 'skardu-adventure',
    title: 'Skardu & Shangrila Lakes Gateway',
    destination: 'Skardu',
    duration: '7 Days / 6 Nights',
    durationDays: 7,
    pricePKR: 85000,
    origPricePKR: 98000,
    rating: 4.98,
    reviewCount: 188,
    image: '/skardu_shangrila_lake.jpg',
    gallery: [
      '/skardu_shangrila_lake.jpg',
      '/skardu_katpana_cold_desert.jpg'
    ],
    highlights: [
      'Shangrila Resort & Lower Kachura Lake',
      'Katpana Cold Desert Sand Dunes & Quad Biking',
      'Upper Kachura Lake Boating & Trout Tasting',
      'Mantoka Waterfall & Shigar Fort Palace',
      'Satpara Lake & Skardu Bazar Shopping'
    ],
    includedServices: [
      '4x4 Prado / Grand Cabin Transportation',
      'Premium Hotel / Resort Accommodation',
      'All Breakfasts & Traditional Dinners',
      'Bonfire & Cultural Musical Evening',
      'Jeep Track Transfers included'
    ],
    excludedServices: [
      'Quad Biking / Paragliding Fees',
      'Personal travel insurance',
      'Beverages and extra meals'
    ],
    difficulty: 'Easy',
    groupSize: '10 - 18 Persons',
    nextDeparture: 'Aug 10, 2026',
    description: 'Immerse yourself in Baltistan’s desert, lakes, and high peaks. Skardu offers an unforgettable mix of luxury resort comfort and wilderness beauty.',
    featured: true,
    itinerary: [
      { day: 1, title: 'Islamabad to Chilas / Skardu Route', description: 'Depart early morning via Jaglot-Skardu road or Babusar Top. Overnight stay in Chilas or Jaglot.' },
      { day: 2, title: 'Arrival in Skardu & Lower Kachura (Shangrila)', description: 'Arrive at the famous heart-shaped Shangrila Lake. Check-in, enjoy lake walk and dinner.' },
      { day: 3, title: 'Upper Kachura Lake & Katpana Desert Sunset', description: 'Hike to pristine Upper Kachura Lake. Evening dune walking in Katpana Cold Desert with sunset photos.' },
      { day: 4, title: 'Shigar Valley & 400-Year-Old Shigar Fort', description: 'Visit the historic Serena Shigar Fort palace, organic gardens, and Blind Lake.' },
      { day: 5, title: 'Manthoka Waterfall & Khaplu Fort Excursion', description: 'Marvel at Manthoka Waterfall cascading down granite cliffs, visit Khaplu Palace.' },
      { day: 6, title: 'Satpara Lake & Return Drive', description: 'Visit Satpara Lake dam, shop for dry fruits and gems in Skardu, start return trip.' },
      { day: 7, title: 'Arrival in Islamabad', description: 'Reach Islamabad by evening with lifelong memories of Baltistan.' }
    ]
  },
  {
    id: 'fairy-meadows-trek',
    title: 'Fairy Meadows & Nanga Parbat Base Camp Trek',
    destination: 'Fairy Meadows',
    duration: '5 Days / 4 Nights',
    durationDays: 5,
    pricePKR: 52000,
    origPricePKR: 62000,
    rating: 4.92,
    reviewCount: 96,
    image: '/fairy_meadows_reflection.jpg',
    gallery: [
      '/fairy_meadows_reflection.jpg',
      '/fairy_meadows_nanga_parbat.jpg',
      '/fm_morning.jpg'
    ],
    highlights: [
      'Thrilling Raikot Bridge 4x4 Jeep Safari',
      '3-Hour Pine Forest Trek to Fairy Meadows',
      'Unobstructed View of Nanga Parbat (8,126m Killer Mountain)',
      'Day Trek to Beyal Camp & Nanga Parbat Viewpoint',
      'Stargazing & Camping under Milky Way'
    ],
    includedServices: [
      'Dedicated 4x4 Willy Jeeps for Raikot-Tattoo',
      'Fairy Meadows Wooden Cottage / Heated Tents',
      'Porter service for main luggage',
      'All meals (Breakfast, Lunch, Dinner)',
      'Professional Mountain Guide'
    ],
    excludedServices: [
      'Horse riding fees (Optional for trek)',
      'Extra warm clothing rental',
      'Personal snacks'
    ],
    difficulty: 'Moderate',
    groupSize: '8 - 15 Persons',
    nextDeparture: 'Aug 12, 2026',
    description: 'Walk in the legend of Fairy Meadows, where lush green alpine pastures sit right at the foot of the mighty Nanga Parbat wall.',
    featured: true,
    itinerary: [
      { day: 1, title: 'Islamabad to Raikot Bridge', description: 'Overnight drive from Islamabad through KKH to Raikot Bridge.' },
      { day: 2, title: 'Jeep Safari to Tattoo Village & Trek to Fairy Meadows', description: 'Board legendary mountain jeeps for a thrilling cliff ride, followed by a scenic pine forest hike.' },
      { day: 3, title: 'Trek to Beyal Camp & Nanga Parbat Base Camp', description: 'Day trek through birch forests to Beyal Camp and Raikot Glacier viewpoint under Nanga Parbat.' },
      { day: 4, title: 'Descent to Tattoo & Drive to Chilas / Besham', description: 'Hike down to jeeps, drive back to Chilas/Besham for luxury hotel stay and hot bath.' },
      { day: 5, title: 'Return to Islamabad', description: 'Arrival back in Islamabad by late afternoon.' }
    ]
  },
  {
    id: 'kashmir-escape',
    title: 'Neelum Valley Kashmir & Arang Kel Escape',
    destination: 'Kashmir',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    pricePKR: 38000,
    origPricePKR: 45000,
    rating: 4.88,
    reviewCount: 110,
    image: '/arang_kel_kashmir_cottages.jpg',
    gallery: [
      '/arang_kel_kashmir_cottages.jpg'
    ],
    highlights: [
      'Kutton Waterfall & Dhani Waterfall',
      'Keran Border (View across Line of Control)',
      'Arang Kel Chairlift Ride & Village Walk',
      'Sharda Temple Ruins & River Neelum Views',
      'Taobat (Deepest point in Neelum Valley)'
    ],
    includedServices: [
      'Coaster Saloon / Grand Cabin Transport',
      'Riverside Hotel Stays in Keran & Sharda',
      'Breakfasts & Kashmir Special Dinners',
      'Bonfire & Musical Night',
      'Tour Manager Support'
    ],
    excludedServices: [
      'Chairlift / Dolly tickets',
      'Jeep ride to Taobat',
      'Personal expenses'
    ],
    difficulty: 'Easy',
    groupSize: '15 - 24 Persons',
    nextDeparture: 'Aug 14, 2026',
    description: 'Paradise on Earth. Experience lush green forests, crystal-clear Neelum River, and charming wooden architecture in Keran, Sharda, and Arang Kel.',
    featured: false,
    itinerary: [
      { day: 1, title: 'Islamabad to Keran via Muzaffarabad', description: 'Visit Dhani Waterfall, Kutton Waterfall, and check into Keran riverside hotel.' },
      { day: 2, title: 'Sharda Ruins & Arang Kel Village Trek', description: 'Visit 500 AD Sharda Peeth University ruins, take chairlift and hike to Arang Kel meadow.' },
      { day: 3, title: 'Day Excursion to Taobat', description: 'Jeep safari to Taobat where Neelum river enters Azad Kashmir. Bonfire night in Sharda.' },
      { day: 4, title: 'Return Journey to Islamabad', description: 'Shop for Kashmiri shawls and honey in Muzaffarabad, arrive Islamabad by evening.' }
    ]
  },
  {
    id: 'deosai-plains-expedition',
    title: 'Deosai Plains & Sheosar Lake Wilderness Expedition',
    destination: 'Deosai Plains',
    duration: '6 Days / 5 Nights',
    durationDays: 6,
    pricePKR: 72000,
    origPricePKR: 85000,
    rating: 4.96,
    reviewCount: 74,
    image: '/sheosar_lake_wildflowers.jpg',
    gallery: [
      '/sheosar_lake_wildflowers.jpg',
      '/deosai_plains_horses.jpg'
    ],
    highlights: [
      'Land of Giants (Deosai Plateau at 13,500 ft)',
      'Sheosar Lake (Heart-shaped Alpine Lake)',
      'Bara Pani & Kala Pani Golden Marmot Spotting',
      'Night Glamping with Star Stargazing',
      'Astore Valley & Rama Meadows Extension'
    ],
    includedServices: [
      'Specialized 4x4 Mountain Jeeps',
      'Luxury Glamping / Camp setup + Hotel Stay',
      'Meals cooked by wilderness chef',
      'Oxygen cylinder & high-altitude medical kit',
      'Local Wildlife Guide'
    ],
    excludedServices: [
      'Fishing equipment permits',
      'Personal sleeping bags (available on rent)',
      'Extra porter charges'
    ],
    difficulty: 'Moderate',
    groupSize: '8 - 14 Persons',
    nextDeparture: 'Aug 18, 2026',
    description: 'Ascend to the second highest plateau in the world. Deosai turns into a endless sea of colorful wildflowers during summer, inhabited by Himalayan Brown Bears.',
    featured: true,
    itinerary: [
      { day: 1, title: 'Islamabad to Chilas', description: 'Travel via Hazara Motorway and Babusar Pass to Chilas.' },
      { day: 2, title: 'Chilas to Astore & Rama Meadows', description: 'Drive into Astore Valley, visit serene Rama Lake and pine forests.' },
      { day: 3, title: 'Deosai Plateau Crossing & Sheosar Lake', description: 'Cross Deosai Gate, picnic at Sheosar Lake, witness Himalayan wildlife at Bara Pani.' },
      { day: 4, title: 'Skardu City & Satpara Lake', description: 'Descend into Skardu Valley, visit Satpara Lake and local bazar.' },
      { day: 5, title: 'Return Drive along Indus River', description: 'Drive along Jaglot-Skardu highway to Besham/Chilas.' },
      { day: 6, title: 'Arrival in Islamabad', description: 'Reach Islamabad by evening.' }
    ]
  },
  {
    id: 'swat-kalam-tour',
    title: 'Swat Valley, Kalam & Mahodand Lake Explorer',
    destination: 'Swat & Kalam',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    pricePKR: 35000,
    origPricePKR: 42000,
    rating: 4.89,
    reviewCount: 165,
    image: '/swat_kalam_mahodand.jpg',
    gallery: [
      '/swat_kalam_mahodand.jpg',
      '/swat_glacier_river.jpg',
      '/kalam_snow_peaks.jpg'
    ],
    highlights: [
      'Malam Jabba Ski Resort & Chairlift',
      'Dense Ushu Forest & Glacier Walk',
      'Mahodand Lake Boating & Trout Fish Feast',
      'Matiltan Waterfall & Paloga Valley',
      'Mingora Bazaar Swati Handcrafts'
    ],
    includedServices: [
      'AC Coaster / Saloon Transport',
      '3-Star Riverside Hotels in Kalam & Fizagat',
      'Daily Breakfasts & Dinners',
      'Local Jeep Ride to Mahodand',
      'Group Tour Leader'
    ],
    excludedServices: [
      'Malam Jabba Chairlift / Zipline tickets',
      'Personal shopping',
      'Lunch meals'
    ],
    difficulty: 'Easy',
    groupSize: '16 - 26 Persons',
    nextDeparture: 'Aug 20, 2026',
    description: 'The Switzerland of the East! Enjoy alpine forests, rushing Swat river, ziplining at Malam Jabba, and crystal clear Mahodand Lake in Kalam.',
    featured: false,
    itinerary: [
      { day: 1, title: 'Islamabad to Fizagat / Swat', description: 'Drive via Swat Expressway. Visit White Palace Swat and Fizagat park.' },
      { day: 2, title: 'Malam Jabba Zipline & Drive to Kalam', description: 'Enjoy chairlift and sports at Malam Jabba, drive along Swat river to Kalam Valley.' },
      { day: 3, title: 'Jeep Ride to Ushu Forest & Mahodand Lake', description: 'Explore thick cedar Ushu forest, Matiltan waterfall, and boating at Mahodand Lake.' },
      { day: 4, title: 'Return Journey to Islamabad', description: 'Shop for Swati shawls and emeralds in Mingora, return to Islamabad.' }
    ]
  },
  {
    id: 'naran-kaghan-tour',
    title: 'Naran Kaghan, Saif-ul-Malook & Babusar Top',
    destination: 'Naran Kaghan',
    duration: '3 Days / 2 Nights',
    durationDays: 3,
    pricePKR: 28000,
    origPricePKR: 35000,
    rating: 4.85,
    reviewCount: 210,
    image: '/naran_kaghan_highway.jpg',
    gallery: [
      '/naran_kaghan_highway.jpg',
      '/naran_kaghan_dudipatsar_lake.jpg',
      '/naran_kaghan_valley_road.jpg'
    ],
    highlights: [
      'Lake Saif-ul-Malook (Fairy Tale Lake)',
      'Siri Paye Meadows Jeep Ride',
      'Babusar Top Pass (13,690 ft)',
      'Lulusar Lake Viewpoint',
      'River Rafting on Kunhar River'
    ],
    includedServices: [
      'Coaster / Grand Cabin Transport',
      'Hotel Accommodation in Main Naran Bazaar',
      'Breakfasts & Dinners',
      'Saif-ul-Malook Jeep Fare',
      'Tour Manager'
    ],
    excludedServices: [
      'Rafting & Horse Riding Fees',
      'Midday lunches',
      'Personal shopping'
    ],
    difficulty: 'Easy',
    groupSize: '15 - 30 Persons',
    nextDeparture: 'Aug 22, 2026',
    description: 'The most popular short weekend gateway. Discover the legendary Lake Saif-ul-Malook, cool off along the Kunhar river, and cross Babusar Top.',
    featured: false,
    itinerary: [
      { day: 1, title: 'Islamabad to Naran via Balakot', description: 'Drive along River Kunhar, stop at Kiwai waterfall, check into Naran hotel.' },
      { day: 2, title: 'Saif-ul-Malook & Babusar Top', description: 'Morning jeep ride to Lake Saif-ul-Malook. Afternoon trip to Lulusar Lake and Babusar Top.' },
      { day: 3, title: 'Siri Paye Meadows & Return', description: 'Morning trip to Siri Paye meadows, start return journey to Islamabad.' }
    ]
  },
  {
    id: 'astore-minimarg-hidden',
    title: 'Astore, Minimarg & Rainbow Lake Hidden Gems',
    destination: 'Astore & Minimarg',
    duration: '6 Days / 5 Nights',
    durationDays: 6,
    pricePKR: 75000,
    origPricePKR: 88000,
    rating: 4.99,
    reviewCount: 52,
    image: '/rainbow_lake_minimarg.jpg',
    gallery: [
      '/rainbow_lake_minimarg.jpg'
    ],
    highlights: [
      'Rainbow Lake Minimarg (Pakistan’s Most Beautiful Lake)',
      'Burzil Pass (13,808 ft)',
      'Rama Meadows & Rama Lake Trek',
      'Domel & Chillam Village Excursions',
      'Untouched Pine Forests of Astore'
    ],
    includedServices: [
      '4x4 Land Cruiser Jeeps for whole trip',
      'NOC / Security Permits management',
      'Best available guest house stays',
      'All Meals & Evening Tea',
      'Professional Expedition Guide'
    ],
    excludedServices: [
      'Personal warm attire',
      'Gratuities'
    ],
    difficulty: 'Moderate',
    groupSize: '8 - 12 Persons',
    nextDeparture: 'Aug 25, 2026',
    description: 'An exclusive trip to Pakistan’s best-kept secret. Explore Rainbow Lake in Minimarg, cross Burzil Pass, and experience unmatched untouched tranquility.',
    featured: true,
    itinerary: [
      { day: 1, title: 'Islamabad to Chilas', description: 'Depart early, drive via Babusar Top to Chilas.' },
      { day: 2, title: 'Chilas to Astore & Rama Meadows', description: 'Drive into Astore, visit Rama Lake and night stay in Rama.' },
      { day: 3, title: 'Crossing Burzil Pass to Minimarg', description: 'Drive through high altitude pass to Minimarg valley, visit Rainbow Lake.' },
      { day: 4, title: 'Domel Valley & Chillam', description: 'Explore Domel near border area, return to Astore.' },
      { day: 5, title: 'Astore to Besham / Chilas', description: 'Drive back along Indus river highway.' },
      { day: 6, title: 'Arrival in Islamabad', description: 'Return to Islamabad.' }
    ]
  }
];

export const UPCOMING_TRIPS: UpcomingTrip[] = [
  {
    id: 'ut-01',
    packageId: 'hunza-valley-deluxe',
    packageName: 'Hunza Valley & Passu Cones Expedition',
    destination: 'Hunza Valley',
    departureDate: 'Aug 05, 2026',
    durationDays: 6,
    availableSeats: 4,
    totalSeats: 20,
    departureCity: 'Islamabad',
    pricePKR: 65000,
    isGuaranteed: true
  },
  {
    id: 'ut-02',
    packageId: 'skardu-adventure',
    packageName: 'Skardu & Shangrila Lakes Gateway',
    destination: 'Skardu',
    departureDate: 'Aug 10, 2026',
    durationDays: 7,
    availableSeats: 3,
    totalSeats: 18,
    departureCity: 'Lahore',
    pricePKR: 85000,
    isGuaranteed: true
  },
  {
    id: 'ut-03',
    packageId: 'fairy-meadows-trek',
    packageName: 'Fairy Meadows & Nanga Parbat Trek',
    destination: 'Fairy Meadows',
    departureDate: 'Aug 12, 2026',
    durationDays: 5,
    availableSeats: 6,
    totalSeats: 15,
    departureCity: 'Islamabad',
    pricePKR: 52000,
    isGuaranteed: true
  },
  {
    id: 'ut-04',
    packageId: 'kashmir-escape',
    packageName: 'Neelum Valley Kashmir & Arang Kel Escape',
    destination: 'Kashmir',
    departureDate: 'Aug 14, 2026',
    durationDays: 4,
    availableSeats: 8,
    totalSeats: 24,
    departureCity: 'Islamabad',
    pricePKR: 38000,
    isGuaranteed: true
  },
  {
    id: 'ut-05',
    packageId: 'deosai-plains-expedition',
    packageName: 'Deosai Plains & Sheosar Lake Expedition',
    destination: 'Deosai Plains',
    departureDate: 'Aug 18, 2026',
    durationDays: 6,
    availableSeats: 2,
    totalSeats: 14,
    departureCity: 'Islamabad',
    pricePKR: 72000,
    isGuaranteed: true
  },
  {
    id: 'ut-06',
    packageId: 'swat-kalam-tour',
    packageName: 'Swat Valley, Kalam & Mahodand Explorer',
    destination: 'Swat & Kalam',
    departureDate: 'Aug 20, 2026',
    durationDays: 4,
    availableSeats: 10,
    totalSeats: 26,
    departureCity: 'Peshawar',
    pricePKR: 35000,
    isGuaranteed: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-01',
    authorName: 'Dr. Hamza Shahzad',
    location: 'Lahore, Pakistan',
    tourName: 'Hunza Valley & Passu Cones Expedition',
    rating: 5,
    date: 'July 2026',
    text: 'Parinda Befikr Travels made our family Hunza trip an absolute breeze! The luxury Prado vehicles, prime hotel locations in Karimabad right in front of Rakaposhi, and our guide Salman were top-class. Truly lived up to "Udd Chalo Befikr!"',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    verifiedBooking: true
  },
  {
    id: 'rev-02',
    authorName: 'Ayesha & Bilal Khan',
    location: 'Islamabad, Pakistan',
    tourName: 'Skardu & Shangrila Lakes Gateway',
    rating: 5,
    date: 'June 2026',
    text: 'We booked our honeymoon trip to Skardu with Parinda Befikr. Everything was organized to perfection—from Shangrila resort bookings to the romantic Katpana desert sunset setup. Unmatched comfort and hospitality!',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    verifiedBooking: true
  },
  {
    id: 'rev-03',
    authorName: 'Zainab Fatima',
    location: 'Karachi, Pakistan',
    tourName: 'Fairy Meadows & Nanga Parbat Trek',
    rating: 5,
    date: 'June 2026',
    text: 'As a solo female traveler joining a group trip, safety was my priority. Parinda Befikr Travels team ensured extreme comfort, respect, and enthusiasm. Seeing Nanga Parbat up close was a dream come true!',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    verifiedBooking: true
  },
  {
    id: 'rev-04',
    authorName: 'Usman Ali',
    location: 'Multan, Pakistan',
    tourName: 'Deosai Plains & Sheosar Lake Expedition',
    rating: 5,
    date: 'May 2026',
    text: 'Deosai glamping under the stars with hot meals cooked fresh in the middle of nowhere was mind-blowing. Professional staff and reliable jeeps. Recommended 100%!',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    verifiedBooking: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'g1', title: 'Karakoram Highway & Passu Cones', destination: 'Hunza Valley', imageUrl: '/passu_cones_highway.jpg', category: 'Mountains' },
  { id: 'g2', title: 'Passu Cones Cathedral Ridge', destination: 'Hunza Valley', imageUrl: '/hunza_passu_cones.jpg', category: 'Mountains' },
  { id: 'g3', title: 'Shangrila Resort Heart Lake', destination: 'Skardu', imageUrl: '/skardu_shangrila_lake.jpg', category: 'Lakes' },
  { id: 'g4', title: 'Katpana Cold Desert Sunset', destination: 'Skardu', imageUrl: '/skardu_katpana_cold_desert.jpg', category: 'Valleys' },
  { id: 'g5', title: 'Nanga Parbat Reflection Lake', destination: 'Fairy Meadows', imageUrl: '/fairy_meadows_reflection.jpg', category: 'Lakes' },
  { id: 'g5b', title: 'Nanga Parbat Killer Mountain Peak', destination: 'Fairy Meadows', imageUrl: '/fairy_meadows_nanga_parbat.jpg', category: 'Mountains' },
  { id: 'g6', title: 'Sheosar Lake Wildflower Bloom', destination: 'Deosai Plains', imageUrl: '/sheosar_lake_wildflowers.jpg', category: 'Lakes' },
  { id: 'g6b', title: 'Wild Horses Grazing in Deosai Plains', destination: 'Deosai Plains', imageUrl: '/deosai_plains_horses.jpg', category: 'Valleys' },
  { id: 'g7', title: 'Arang Kel Meadow Village', destination: 'Kashmir', imageUrl: '/arang_kel_kashmir_cottages.jpg', category: 'Valleys' },
  { id: 'g8', title: 'Mahodand Lake Boating & Emerald Waters', destination: 'Swat & Kalam', imageUrl: '/swat_kalam_mahodand.jpg', category: 'Lakes' },
  { id: 'g9', title: 'Naran Valley Highway & Green Terraces', destination: 'Naran Kaghan', imageUrl: '/naran_kaghan_highway.jpg', category: 'Valleys' },
  { id: 'g9b', title: 'Lake Saif-ul-Malook & Alpine Peaks', destination: 'Naran Kaghan', imageUrl: '/naran_kaghan_dudipatsar_lake.jpg', category: 'Lakes' },
  { id: 'g10', title: 'Group Bonfire Night', destination: 'Hunza Valley', imageUrl: '/group_bonfire_night.jpg', category: 'Group Shots' },
  { id: 'g11', title: 'Rainbow Lake Minimarg', destination: 'Astore & Minimarg', imageUrl: '/rainbow_lake_minimarg.jpg', category: 'Lakes' },
  { id: 'g12', title: 'Karimabad Panoramic Hunza Valley', destination: 'Hunza Valley', imageUrl: '/hunza_valley_karimabad.jpg', category: 'Valleys' },
  { id: 'g13', title: 'Attabad Lake Turquoise Waters', destination: 'Hunza Valley', imageUrl: '/hunza_attabad_lake.jpg', category: 'Lakes' },
  { id: 'g14', title: 'Rakaposhi Peak Viewpoint', destination: 'Hunza Valley', imageUrl: '/rakaposhi_hunza_mountain.jpg', category: 'Mountains' },
  { id: 'g15', title: 'Baltit Fort Karimabad', destination: 'Hunza Valley', imageUrl: '/baltit_fort_hunza.jpg', category: 'Valleys' }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Booking & Payment',
    question: 'How do I confirm my booking with Parinda Befikr Travels?',
    answer: 'You can reserve your seat online by submitting our booking form or directly messaging our official WhatsApp at +92 341 7451712. A advance payment of 30% to 50% via Bank Transfer, JazzCash, or EasyPaisa confirms your slot, with the remaining balance due upon departure.'
  },
  {
    id: 'faq-2',
    category: 'Safety & Transport',
    question: 'What type of vehicles are used for Northern Pakistan tours?',
    answer: 'We deploy late-model Toyota Coaster Saloons / Grand Cabins for highways, and heavy-duty 4x4 Prado / Willy Jeeps driven by certified mountain drivers for off-road tracks like Fairy Meadows, Deosai, and Mahodand.'
  },
  {
    id: 'faq-3',
    category: 'What to Pack',
    question: 'What clothing and essentials should I bring for Northern Pakistan?',
    answer: 'Even in summer, mountain nights can get chilly. We recommend packing a warm jacket, comfortable waterproof trekking boots, sunglasses, sunblock, rain poncho, portable power bank, personal medications, and original CNIC / Passport.'
  },
  {
    id: 'faq-4',
    category: 'General',
    question: 'Is it safe for female solo travelers and families?',
    answer: 'A hundred percent! Family comfort and solo female safety are our highest priorities. All our group tours include experienced, courteous tour managers, family-friendly hotel environments, and dedicated assistance.'
  },
  {
    id: 'faq-5',
    category: 'Custom Trips',
    question: 'Can you customize private honeymoon or corporate family packages?',
    answer: 'Yes! We specialize in tailored private tours according to your dates, choice of luxury hotels (Serena, Shangrila, PC, Pearl Continental), private luxury Prado transport, and custom itineraries.'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Syed Hamza Ali',
    role: 'Founder & Managing Director',
    bio: 'Passionate mountaineer with over 12 years of experience leading expeditions across Karakoram and Himalayas.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    experienceYears: 12,
    phone: '+92 341 7451712'
  },
  {
    id: 'tm-2',
    name: 'Sarah Mehboob',
    role: 'Head of Operations & Guest Experience',
    bio: 'Ensures every guest enjoys luxury, comfort, and seamless hotel & transport logistics.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    experienceYears: 8
  },
  {
    id: 'tm-3',
    name: 'Salman Hunzai',
    role: 'Lead Expedition Guide & Photographer',
    bio: 'Native of Karimabad, Hunza. Expert trekker, cultural storyteller, and wildlife conservation enthusiast.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80',
    experienceYears: 10
  }
];

export const COMPANY_STATS = [
  { label: 'Happy Travelers', value: '15,000+' },
  { label: 'Tours Completed', value: '850+' },
  { label: 'Destinations', value: '25+' },
  { label: 'Customer Rating', value: '4.95 ★' }
];
