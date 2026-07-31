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
    pricePKR: 30000,
    origPricePKR: 40000,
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
  destinationGallery: [

{
id:"1",

name:"Rakaposhi View Point",

image:"/rakaposhi_hunza_mountain.jpg",

shortDescription:"View the majestic Rakaposhi Peak from KKH."
},

{
id:"2",

name:"Attabad Lake",

image:"/hunza_attabad_lake.jpg",

shortDescription:"Enjoy boating in crystal clear turquoise water."
},

{
id:"3",

name:"Passu Cones",

image:"/hunza_passu_cones.jpg",

shortDescription:"Most photographed mountain in Pakistan."
},

{
id:"4",

name:"Baltit Fort",

image:"/baltit_fort_hunza.jpg",

shortDescription:"700-year-old historical fort."
},

{
id:"5",

name:"Altit Fort",

image:"/baltit_fort_hunza.jpg",

shortDescription:"Oldest settlement of Hunza."
},

{
id:"6",

name:"Hussaini Bridge",

image:"/passu_cones_highway.jpg",

shortDescription:"World famous suspension bridge."
}

],
    highlights: [
      'Attabad Lake Boating & Jet Skiing',
      'Iconic Passu Cones & Hussaini Suspension Bridge',
      'Historical Baltit & Altit Forts',
      'Naltar Valley,Strangi,Blue Lakes',
      'Pak-China Border',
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
    transport: 'Luxury Coaster / Grand Cabin',
accommodation: '3 & 4 Star Hotels',
meals: 'Breakfast + Dinner',
meetingPoint: 'Daewoo Terminal Islamabad',
bestSeason: 'April - October',
elevation: '15,397 ft',
cancellationPolicy: 'Free cancellation 7 days before departure',
thingsToCarry: [
  'Warm Jacket',
  'Hiking Shoes',
  'Sunglasses',
  'Power Bank',
  'Original CNIC'
],
    featured: true,
    itinerary: [
      { day: 1, title: 'Departure from Islamabad / Lahore to Naran or Chilas', description: 'Meet up at midnight, travel via Hazara Motorway and Naran / Babusar Top. Check-in at Chilas hotel for dinner and rest.' },
      { day: 2, title: 'Drive to Hunza Valley via Rakaposhi Viewpoint', description: 'Stop at the junction of 3 world-famous mountain ranges. Arrive in Karimabad, witness Rakaposhi peak, and visit Altit Fort.' },
      { day: 3, title: 'Attabad Lake, Passu Cones & Hussaini Bridge', description: 'Enjoy boating in Attabad Lake, cross the Hussaini Suspension Bridge, take photos at Passu Cathedral, and return for music night.' },
      { day: 4, title: 'Day Trip to Khunjerab Pass (World Highest Paved Border)', description: 'Drive along KKH to Pak-China Border at 15,397 ft. Spot marmots and ibex along the Karakoram National Park.' },
      { day: 5, title: 'Baltit Fort & Eagle’s Nest Sunset', description: 'Explore 700-year-old Baltit Fort in Karimabad bazaar. Drive to Duikar for breathtaking sunset views over Hunza river.' },
      { day: 6, title: 'Return Journey to Islamabad', description: 'Breakfast, check-out, and travel back via Babusar / Abbottabad with sweet memories. Reach Islamabad by late evening.' }
    ],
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
    '/skardu_katpana_cold_desert.jpg',
    '/shigar_fort.jpg',
    '/satpara_lake.jpg',
    '/upper_kachura.jpg',
    '/manthoka_waterfall.jpg'
  ],

  destinationGallery: [
    {
      id: 1,
      name: 'Shangrila Lake',
      image: '/skardu_shangrila_lake.jpg',
      shortDescription:
        'The famous heart-shaped lake surrounded by lush gardens and mountains.'
    },
    {
      id: 2,
      name: 'Katpana Cold Desert',
      image: '/skardu_katpana_cold_desert.jpg',
      shortDescription:
        'One of the world’s highest cold deserts, famous for white sand dunes.'
    },
    {
      id: 3,
      name: 'Shigar Fort',
      image: '/shigar_fort.jpg',
      shortDescription:
        'A beautifully restored 400-year-old palace showcasing Baltistan heritage.'
    },
    {
      id: 4,
      name: 'Satpara Lake',
      image: '/satpara_lake.jpg',
      shortDescription:
        'Crystal-clear alpine lake supplying water to Skardu Valley.'
    }
  ],

  highlights: [
    'Shangrila Resort & Lower Kachura Lake',
    'Katpana Cold Desert & Quad Biking',
    'Upper Kachura Lake Boating',
    'Shigar Fort & Historic Palace',
    'Manthoka Waterfall',
    'Satpara Lake',
    'Skardu Bazaar Shopping'
  ],

  includedServices: [
    'Luxury Grand Cabin / Coaster Transport',
    '3 & 4 Star Hotel Accommodation',
    'Daily Breakfast & Dinner',
    'Professional Tour Guide',
    'Bonfire Night',
    'Photography Assistance',
    'All Toll Taxes & Parking',
    'Basic First Aid'
  ],

  excludedServices: [
    'Lunch & Personal Meals',
    'Quad Bike Charges',
    'Boating Tickets',
    'Personal Expenses',
    'Travel Insurance',
    'Any Item Not Mentioned'
  ],

  thingsToCarry: [
    'Warm Jacket',
    'Comfortable Shoes',
    'Sunglasses',
    'Power Bank',
    'Personal Medicines',
    'Water Bottle',
    'Camera',
    'National ID Card'
  ],

  cancellationPolicy:
    'Cancellation 10 days before departure: 70% refund. 5–9 days: 50% refund. Less than 5 days: No refund.',

  difficulty: 'Easy',

  groupSize: '10 - 18 Persons',

  nextDeparture: 'Aug 10, 2026',

  transport: 'Luxury Grand Cabin / Coaster',

  accommodation: '3 & 4 Star Hotels',

  meals: 'Breakfast + Dinner',

  elevation: '7,316 ft',

  bestSeason: 'May - October',

  description:
    'Discover the breathtaking beauty of Baltistan with an unforgettable journey through Skardu. Explore the iconic Shangrila Resort, Upper & Lower Kachura Lakes, Katpana Cold Desert, historic Shigar Fort, Manthoka Waterfall, and Satpara Lake while enjoying comfortable accommodation, delicious local cuisine, and spectacular mountain scenery.',

  featured: true,

  itinerary: [
    {
      day: 1,
      title: 'Islamabad to Chilas / Jaglot',
      description:
        'Depart early morning via Hazara Motorway and Karakoram Highway. Overnight stay in Chilas or Jaglot.'
    },
    {
      day: 2,
      title: 'Arrival in Skardu & Shangrila Lake',
      description:
        'Travel to Skardu, visit Lower Kachura (Shangrila Lake), enjoy lakeside views and hotel check-in.'
    },
    {
      day: 3,
      title: 'Upper Kachura Lake & Katpana Desert',
      description:
        'Explore Upper Kachura Lake, optional boating, then visit Katpana Cold Desert for sunset photography.'
    },
    {
      day: 4,
      title: 'Shigar Valley & Historic Fort',
      description:
        'Visit the magnificent Shigar Fort, Amburiq Mosque, Blind Lake and explore traditional Balti culture.'
    },
    {
      day: 5,
      title: 'Manthoka Waterfall & Khaplu',
      description:
        'Full-day excursion to Manthoka Waterfall and Khaplu Fort with scenic mountain landscapes.'
    },
    {
      day: 6,
      title: 'Satpara Lake & Local Market',
      description:
        'Visit Satpara Lake, explore Skardu Bazaar, shop for gemstones, handicrafts and dry fruits.'
    },
    {
      day: 7,
      title: 'Return to Islamabad',
      description:
        'Depart early morning and travel back to Islamabad with unforgettable memories of Baltistan.'
    }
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
    '/fm_morning.jpg',
    '/beyal_camp.jpg',
    '/raikot_bridge.jpg',
    '/tattoo_village.jpg'
  ],

  destinationGallery: [
    {
      id: 1,
      name: 'Fairy Meadows',
      image: '/fairy_meadows_reflection.jpg',
      shortDescription:
        'A breathtaking alpine meadow offering panoramic views of Nanga Parbat.'
    },
    {
      id: 2,
      name: 'Nanga Parbat View Point',
      image: '/fairy_meadows_nanga_parbat.jpg',
      shortDescription:
        'Enjoy spectacular views of the world’s ninth-highest mountain.'
    },
    {
      id: 3,
      name: 'Beyal Camp',
      image: '/beyal_camp.jpg',
      shortDescription:
        'A peaceful campsite surrounded by pine forests and glaciers.'
    },
    {
      id: 4,
      name: 'Raikot Bridge',
      image: '/raikot_bridge.jpg',
      shortDescription:
        'Starting point for the thrilling jeep safari to Fairy Meadows.'
    }
  ],

  highlights: [
    'Thrilling Raikot Bridge Jeep Safari',
    'Tattoo Village Adventure',
    '3-Hour Trek through Pine Forest',
    'Fairy Meadows Wooden Cottages',
    'Nanga Parbat Base Camp View',
    'Beyal Camp Hiking',
    'Milky Way Stargazing',
    'Bonfire Night'
  ],

  includedServices: [
    'Luxury Transport',
    '4x4 Jeep Transfers',
    'Wooden Cottage Accommodation',
    'Breakfast, Lunch & Dinner',
    'Professional Mountain Guide',
    'Main Luggage Porter',
    'Bonfire Night',
    'Basic First Aid'
  ],

  excludedServices: [
    'Horse Riding Charges',
    'Personal Snacks',
    'Travel Insurance',
    'Extra Beverages',
    'Personal Expenses',
    'Anything Not Mentioned'
  ],

  thingsToCarry: [
    'Warm Jacket',
    'Hiking Shoes',
    'Raincoat',
    'Power Bank',
    'Torch',
    'Personal Medicines',
    'Water Bottle',
    'CNIC'
  ],

  cancellationPolicy:
    'Cancellation 10 days before departure: 70% refund. 5–9 days: 50% refund. Less than 5 days before departure: No refund.',

  difficulty: 'Moderate',

  groupSize: '8 - 15 Persons',

  nextDeparture: 'Aug 12, 2026',

  transport: 'Luxury Coaster + 4x4 Jeeps',

  accommodation: 'Wooden Cottages / Heated Camps',

  meals: 'Breakfast + Lunch + Dinner',

  elevation: '10,800 ft',

  bestSeason: 'May - September',

  description:
    'Experience the magical beauty of Fairy Meadows, one of Pakistan’s most scenic alpine destinations. Journey through the thrilling Raikot jeep track, trek beneath towering pine forests, stay in cozy wooden cottages, and witness the majestic Nanga Parbat—the Killer Mountain—standing proudly before you. This adventure combines mountain trekking, breathtaking landscapes, and unforgettable nights under a sky full of stars.',

  featured: true,

  itinerary: [
    {
      day: 1,
      title: 'Islamabad to Raikot Bridge',
      description:
        'Departure from Islamabad via Hazara Motorway and Karakoram Highway. Overnight stay near Raikot Bridge.'
    },
    {
      day: 2,
      title: 'Jeep Safari & Trek to Fairy Meadows',
      description:
        'Ride the famous 4x4 jeep track to Tattoo Village followed by a scenic 3-hour trek through pine forests to Fairy Meadows.'
    },
    {
      day: 3,
      title: 'Beyal Camp & Nanga Parbat Viewpoint',
      description:
        'Morning hike to Beyal Camp with stunning views of Nanga Parbat and Raikot Glacier before returning to Fairy Meadows.'
    },
    {
      day: 4,
      title: 'Return Trek & Drive to Chilas',
      description:
        'Descend back to Tattoo Village, jeep ride to Raikot Bridge, then continue to Chilas for overnight stay.'
    },
    {
      day: 5,
      title: 'Return to Islamabad',
      description:
        'Travel back via the Karakoram Highway, arriving in Islamabad with unforgettable mountain memories.'
    }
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
    '/arang_kel_kashmir_cottages.jpg',
    '/keran_neelum_river.jpg',
    '/dhani_waterfall.jpg',
    '/sharda_peeth.jpg',
    '/taobat.jpg',
    '/kutton_waterfall.jpg'
  ],

  destinationGallery: [
    {
      id: 1,
      name: 'Arang Kel',
      image: '/arang_kel_kashmir_cottages.jpg',
      shortDescription:
        'A breathtaking alpine village famous for its wooden cottages and lush green meadows.'
    },
    {
      id: 2,
      name: 'Keran',
      image: '/keran_neelum_river.jpg',
      shortDescription:
        'A beautiful riverside destination overlooking the Neelum River and the Line of Control.'
    },
    {
      id: 3,
      name: 'Sharda',
      image: '/sharda_peeth.jpg',
      shortDescription:
        'Historic town known for the ancient Sharda Peeth ruins and scenic river views.'
    },
    {
      id: 4,
      name: 'Taobat',
      image: '/taobat.jpg',
      shortDescription:
        'The northernmost tourist destination of Neelum Valley with untouched natural beauty.'
    }
  ],

  highlights: [
    'Kutton Waterfall',
    'Dhani Waterfall',
    'Keran Border View',
    'Sharda Peeth Ruins',
    'Arang Kel Chairlift',
    'Arang Kel Village Trek',
    'Taobat Jeep Safari',
    'Bonfire & Musical Night'
  ],

  includedServices: [
    'Luxury Coaster / Grand Cabin Transport',
    'Hotel Accommodation',
    'Daily Breakfast',
    'Traditional Kashmiri Dinner',
    'Professional Tour Guide',
    'Bonfire Night',
    'Photography Assistance',
    'Basic First Aid'
  ],

  excludedServices: [
    'Chairlift Tickets',
    'Taobat Jeep Charges',
    'Lunch',
    'Personal Expenses',
    'Travel Insurance',
    'Anything Not Mentioned'
  ],

  thingsToCarry: [
    'Warm Jacket',
    'Comfortable Shoes',
    'Raincoat',
    'Power Bank',
    'Sunglasses',
    'Personal Medicines',
    'Water Bottle',
    'CNIC'
  ],

  cancellationPolicy:
    'Cancellation 10 days before departure: 70% refund. 5–9 days before departure: 50% refund. Less than 5 days before departure: No refund.',

  difficulty: 'Easy',

  groupSize: '15 - 24 Persons',

  nextDeparture: 'Aug 14, 2026',

  transport: 'Luxury Coaster / Grand Cabin',

  accommodation: 'Riverside Hotels',

  meals: 'Breakfast + Dinner',

  elevation: '8,379 ft',

  bestSeason: 'April - October',

  description:
    'Escape to the breathtaking Neelum Valley of Azad Kashmir, where crystal-clear rivers, lush green mountains, waterfalls, and charming wooden villages create a true paradise. Visit Keran, Sharda, Arang Kel, and Taobat while enjoying scenic landscapes, comfortable accommodation, and authentic Kashmiri hospitality.',

  featured: false,

  itinerary: [
    {
      day: 1,
      title: 'Islamabad to Keran',
      description:
        'Travel via Muzaffarabad, visit Dhani Waterfall and Kutton Waterfall before reaching Keran for an overnight stay.'
    },
    {
      day: 2,
      title: 'Sharda & Arang Kel',
      description:
        'Visit the historic Sharda Peeth ruins, enjoy the chairlift ride, and hike to the beautiful Arang Kel village.'
    },
    {
      day: 3,
      title: 'Taobat Excursion',
      description:
        'Jeep safari to Taobat, explore the stunning landscapes where the Neelum River flows through untouched valleys, followed by a bonfire evening.'
    },
    {
      day: 4,
      title: 'Return to Islamabad',
      description:
        'Stop for shopping in Muzaffarabad, then continue your journey back to Islamabad with unforgettable memories.'
    }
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
    '/deosai_plains_horses.jpg',
    '/rama_meadows.jpg',
    '/satpara_lake.jpg',
    '/bara_pani.jpg',
    '/himalayan_brown_bear.jpg'
  ],

  destinationGallery: [
    {
      id: 1,
      name: 'Sheosar Lake',
      image: '/sheosar_lake_wildflowers.jpg',
      shortDescription:
        'A crystal-clear alpine lake surrounded by colorful wildflowers and snow-capped peaks.'
    },
    {
      id: 2,
      name: 'Deosai National Park',
      image: '/deosai_plains_horses.jpg',
      shortDescription:
        'The Land of Giants, famous for vast grasslands, wildlife, and breathtaking landscapes.'
    },
    {
      id: 3,
      name: 'Rama Meadows',
      image: '/rama_meadows.jpg',
      shortDescription:
        'A lush green meadow in Astore Valley offering spectacular mountain scenery.'
    },
    {
      id: 4,
      name: 'Satpara Lake',
      image: '/satpara_lake.jpg',
      shortDescription:
        'A peaceful alpine lake near Skardu with crystal-clear blue water.'
    }
  ],

  highlights: [
    'Land of Giants (13,500 ft Plateau)',
    'Sheosar Lake',
    'Rama Meadows',
    'Bara Pani',
    'Kala Pani',
    'Himalayan Brown Bear Spotting',
    'Luxury Glamping',
    'Star Gazing Experience'
  ],

  includedServices: [
    'Luxury Transport',
    '4x4 Mountain Jeeps',
    'Hotel + Luxury Glamping',
    'Breakfast, Lunch & Dinner',
    'Professional Tour Guide',
    'Wildlife Guide',
    'High Altitude Medical Kit',
    'Bonfire Night'
  ],

  excludedServices: [
    'Fishing Permit',
    'Sleeping Bag Rental',
    'Personal Expenses',
    'Travel Insurance',
    'Extra Snacks',
    'Anything Not Mentioned'
  ],

  thingsToCarry: [
    'Warm Jacket',
    'Hiking Shoes',
    'Rain Jacket',
    'Sunglasses',
    'Power Bank',
    'Torch',
    'Personal Medicines',
    'CNIC'
  ],

  cancellationPolicy:
    'Cancellation 10 days before departure: 70% refund. 5–9 days before departure: 50% refund. Less than 5 days before departure: No refund.',

  difficulty: 'Moderate',

  groupSize: '8 - 14 Persons',

  nextDeparture: 'Aug 18, 2026',

  transport: 'Luxury Coaster + 4x4 Jeeps',

  accommodation: 'Luxury Glamping + Hotels',

  meals: 'Breakfast + Lunch + Dinner',

  elevation: '13,500 ft',

  bestSeason: 'July - September',

  description:
    'Explore the breathtaking Deosai National Park, known as the Land of Giants. Experience endless alpine grasslands, colorful wildflowers, Sheosar Lake, Himalayan Brown Bears, Rama Meadows, and unforgettable nights beneath one of the clearest star-filled skies in Pakistan.',

  featured: true,

  itinerary: [
    {
      day: 1,
      title: 'Islamabad to Chilas',
      description:
        'Travel via Hazara Motorway and Babusar Pass (season permitting) to Chilas for an overnight stay.'
    },
    {
      day: 2,
      title: 'Astore Valley & Rama Meadows',
      description:
        'Drive into the beautiful Astore Valley, explore Rama Meadows and enjoy the peaceful alpine surroundings.'
    },
    {
      day: 3,
      title: 'Deosai National Park & Sheosar Lake',
      description:
        'Enter Deosai Plains, visit Sheosar Lake, Bara Pani and Kala Pani while spotting marmots and Himalayan wildlife.'
    },
    {
      day: 4,
      title: 'Deosai Exploration & Skardu',
      description:
        'Morning exploration of Deosai Plateau before descending to Skardu, visiting Satpara Lake and local markets.'
    },
    {
      day: 5,
      title: 'Return Journey',
      description:
        'Drive back through the Karakoram Highway, enjoying scenic mountain landscapes before overnight stay.'
    },
    {
      day: 6,
      title: 'Arrival in Islamabad',
      description:
        'Return to Islamabad with unforgettable memories of Pakistan’s highest plateau.'
    }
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
    '/kalam_snow_peaks.jpg',
    '/malam_jabba.jpg',
    '/ushu_forest.jpg',
    '/matiltan_waterfall.jpg',
    '/white_palace_swat.jpg',
    '/mingora_bazaar.jpg'
  ],

  destinationGallery: [
    {
      id: 1,
      name: 'Mahodand Lake',
      image: '/swat_kalam_mahodand.jpg',
      shortDescription:
        'A breathtaking alpine lake famous for boating, trout fishing, and crystal-clear turquoise water.'
    },
    {
      id: 2,
      name: 'Malam Jabba',
      image: '/malam_jabba.jpg',
      shortDescription:
        'Pakistan’s premier ski resort featuring chairlifts, zipline, and mountain adventures.'
    },
    {
      id: 3,
      name: 'Ushu Forest',
      image: '/ushu_forest.jpg',
      shortDescription:
        'A dense cedar forest offering peaceful walks, glaciers, and fresh mountain air.'
    },
    {
      id: 4,
      name: 'Matiltan Waterfall',
      image: '/matiltan_waterfall.jpg',
      shortDescription:
        'A beautiful waterfall surrounded by snow-covered peaks and lush green valleys.'
    }
  ],

  highlights: [
    'Malam Jabba Ski Resort',
    'Chairlift & Zipline',
    'Mahodand Lake',
    'Boating Experience',
    'Ushu Forest',
    'Matiltan Waterfall',
    'White Palace Swat',
    'Mingora Bazaar Shopping'
  ],

  includedServices: [
    'Luxury AC Coaster / Grand Cabin',
    '3-Star Hotel Accommodation',
    'Breakfast & Dinner',
    'Mahodand Jeep Transfer',
    'Professional Tour Guide',
    'Bonfire Night',
    'Photography Assistance',
    'Basic First Aid Kit'
  ],

  excludedServices: [
    'Chairlift Tickets',
    'Zipline Charges',
    'Lunch',
    'Personal Shopping',
    'Travel Insurance',
    'Anything Not Mentioned'
  ],

  thingsToCarry: [
    'Warm Jacket',
    'Comfortable Shoes',
    'Raincoat',
    'Sunglasses',
    'Power Bank',
    'Personal Medicines',
    'Water Bottle',
    'Original CNIC'
  ],

  cancellationPolicy:
    'Cancellation 10 days before departure: 70% refund. 5–9 days before departure: 50% refund. Less than 5 days before departure: No refund.',

  difficulty: 'Easy',

  groupSize: '16 - 26 Persons',

  nextDeparture: 'Aug 20, 2026',

  transport: 'Luxury AC Coaster / Grand Cabin',

  accommodation: '3-Star Riverside Hotels',

  meals: 'Breakfast + Dinner',

  elevation: '9,400 ft',

  bestSeason: 'April - October',

  description:
    'Discover the breathtaking beauty of Swat Valley, often called the Switzerland of Pakistan. Visit Malam Jabba Ski Resort, explore the lush Ushu Forest, enjoy boating at Mahodand Lake, witness the beauty of Matiltan Waterfall, and experience the vibrant culture of Mingora while staying in comfortable riverside hotels.',

  featured: false,

  itinerary: [
    {
      day: 1,
      title: 'Islamabad to Swat',
      description:
        'Travel via Swat Motorway, visit White Palace Swat and Fizagat Park before checking into your riverside hotel.'
    },
    {
      day: 2,
      title: 'Malam Jabba & Kalam',
      description:
        'Enjoy the famous chairlift, zipline and mountain scenery at Malam Jabba before driving through Bahrain to Kalam Valley.'
    },
    {
      day: 3,
      title: 'Mahodand Lake Adventure',
      description:
        'Take a thrilling jeep ride through Ushu Forest to Mahodand Lake. Visit Matiltan Waterfall, enjoy boating, trout fish, and breathtaking alpine scenery.'
    },
    {
      day: 4,
      title: 'Return to Islamabad',
      description:
        'Visit Mingora Bazaar for shopping before returning to Islamabad with unforgettable memories of Swat Valley.'
    }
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
    '/naran_kaghan_valley_road.jpg',
    '/saif_ul_malook.jpg',
    '/babusar_top.jpg',
    '/lulusar_lake.jpg',
    '/kunhar_river.jpg',
    '/kiwai_waterfall.jpg'
  ],

  destinationGallery: [
    {
      id: 1,
      name: 'Lake Saif-ul-Malook',
      image: '/saif_ul_malook.jpg',
      shortDescription:
        'A legendary alpine lake surrounded by snow-capped mountains and crystal-clear waters.'
    },
    {
      id: 2,
      name: 'Babusar Top',
      image: '/babusar_top.jpg',
      shortDescription:
        'One of Pakistan’s highest mountain passes offering breathtaking panoramic views.'
    },
    {
      id: 3,
      name: 'Lulusar Lake',
      image: '/lulusar_lake.jpg',
      shortDescription:
        'A serene turquoise lake located on the scenic Babusar Pass route.'
    },
    {
      id: 4,
      name: 'Kunhar River',
      image: '/kunhar_river.jpg',
      shortDescription:
        'A beautiful glacier-fed river famous for rafting and riverside scenery.'
    }
  ],

  highlights: [
    'Lake Saif-ul-Malook',
    'Babusar Top',
    'Lulusar Lake',
    'Kunhar River',
    'Siri Paye Meadows',
    'Kiwai Waterfall',
    'River Rafting',
    'Photography Stops'
  ],

  includedServices: [
    'Luxury AC Coaster / Grand Cabin',
    'Hotel Accommodation',
    'Breakfast & Dinner',
    'Saif-ul-Malook Jeep Transfer',
    'Professional Tour Guide',
    'Bonfire Night',
    'Photography Assistance',
    'Basic First Aid Kit'
  ],

  excludedServices: [
    'Horse Riding Charges',
    'River Rafting',
    'Lunch',
    'Personal Shopping',
    'Travel Insurance',
    'Anything Not Mentioned'
  ],

  thingsToCarry: [
    'Warm Jacket',
    'Comfortable Shoes',
    'Raincoat',
    'Sunglasses',
    'Power Bank',
    'Water Bottle',
    'Personal Medicines',
    'Original CNIC'
  ],

  cancellationPolicy:
    'Cancellation 10 days before departure: 70% refund. 5–9 days before departure: 50% refund. Less than 5 days before departure: No refund.',

  difficulty: 'Easy',

  groupSize: '15 - 30 Persons',

  nextDeparture: 'Aug 22, 2026',

  transport: 'Luxury AC Coaster / Grand Cabin',

  accommodation: 'Hotel in Main Naran Bazaar',

  meals: 'Breakfast + Dinner',

  elevation: '13,690 ft',

  bestSeason: 'May - September',

  description:
    'Experience one of Pakistan’s most famous mountain destinations. Visit the magical Lake Saif-ul-Malook, enjoy the breathtaking Babusar Top, admire the beauty of Lulusar Lake, explore the Kunhar River and create unforgettable memories in the heart of Kaghan Valley.',

  featured: false,

  itinerary: [
    {
      day: 1,
      title: 'Islamabad to Naran',
      description:
        'Travel via Balakot and Kaghan Valley with scenic stops at Kiwai Waterfall and the Kunhar River before checking into your hotel in Naran.'
    },
    {
      day: 2,
      title: 'Saif-ul-Malook & Babusar Top',
      description:
        'Take a jeep ride to the famous Lake Saif-ul-Malook, then continue towards Lulusar Lake and Babusar Top for spectacular mountain views.'
    },
    {
      day: 3,
      title: 'Return to Islamabad',
      description:
        'Visit scenic viewpoints along the Kaghan Valley, enjoy shopping in Naran Bazaar, and return to Islamabad with unforgettable memories.'
    }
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
    '/rainbow_lake_minimarg.jpg',
    '/rama_meadows.jpg',
    '/rama_lake.jpg',
    '/burzil_pass.jpg',
    '/minimarg_valley.jpg',
    '/domel_valley.jpg',
    '/chillam_village.jpg',
    '/astore_pine_forest.jpg'
  ],

  destinationGallery: [
    {
      id: 1,
      name: 'Rainbow Lake',
      image: '/rainbow_lake_minimarg.jpg',
      shortDescription:
        'A mesmerizing alpine lake famous for its crystal-clear water and colorful mountain reflections.'
    },
    {
      id: 2,
      name: 'Rama Meadows',
      image: '/rama_meadows.jpg',
      shortDescription:
        'A lush green meadow surrounded by pine forests and breathtaking mountain scenery.'
    },
    {
      id: 3,
      name: 'Burzil Pass',
      image: '/burzil_pass.jpg',
      shortDescription:
        'A historic high-altitude mountain pass connecting Astore Valley with Minimarg.'
    },
    {
      id: 4,
      name: 'Minimarg Valley',
      image: '/minimarg_valley.jpg',
      shortDescription:
        'One of Pakistan’s hidden gems, offering untouched landscapes, rivers, and peaceful valleys.'
    }
  ],

  highlights: [
    'Rainbow Lake',
    'Burzil Pass',
    'Minimarg Valley',
    'Rama Meadows',
    'Rama Lake',
    'Domel Valley',
    'Chillam Village',
    'Off-Road 4x4 Adventure'
  ],

  includedServices: [
    'Luxury 4x4 Land Cruiser',
    'Guest House Accommodation',
    'Breakfast, Lunch & Dinner',
    'Professional Expedition Guide',
    'NOC & Security Permits',
    'Bonfire Night',
    'Photography Assistance',
    'Basic First Aid Kit'
  ],

  excludedServices: [
    'Personal Expenses',
    'Travel Insurance',
    'Warm Clothing Rental',
    'Horse Riding Charges',
    'Tips & Gratuities',
    'Anything Not Mentioned'
  ],

  thingsToCarry: [
    'Warm Jacket',
    'Hiking Shoes',
    'Raincoat',
    'Power Bank',
    'Torch',
    'Sunglasses',
    'Personal Medicines',
    'Original CNIC'
  ],

  cancellationPolicy:
    'Cancellation 10 days before departure: 70% refund. 5–9 days before departure: 50% refund. Less than 5 days before departure: No refund.',

  difficulty: 'Moderate',

  groupSize: '8 - 12 Persons',

  nextDeparture: 'Aug 25, 2026',

  transport: 'Luxury 4x4 Land Cruiser',

  accommodation: 'Premium Guest Houses',

  meals: 'Breakfast + Lunch + Dinner',

  elevation: '13,808 ft',

  bestSeason: 'June - September',

  description:
    'Journey into Pakistan’s hidden paradise with an unforgettable adventure through Astore Valley, Rama Meadows, Burzil Pass, Minimarg Valley, and the spectacular Rainbow Lake. Experience untouched alpine landscapes, dense pine forests, crystal-clear lakes, and thrilling off-road adventures.',

  featured: true,

  itinerary: [
    {
      day: 1,
      title: 'Islamabad to Chilas',
      description:
        'Depart from Islamabad via Hazara Motorway and Babusar Pass (season permitting). Enjoy scenic mountain landscapes before overnight stay in Chilas.'
    },
    {
      day: 2,
      title: 'Astore Valley & Rama Meadows',
      description:
        'Drive into Astore Valley, visit the breathtaking Rama Meadows and Rama Lake, explore the surrounding pine forests, and stay overnight.'
    },
    {
      day: 3,
      title: 'Burzil Pass & Rainbow Lake',
      description:
        'Cross the spectacular Burzil Pass and enter Minimarg Valley. Explore the magnificent Rainbow Lake and enjoy the untouched beauty of the region.'
    },
    {
      day: 4,
      title: 'Minimarg, Domel & Chillam',
      description:
        'Visit Domel Valley and Chillam Village, discover remote landscapes, rivers, and picturesque mountain scenery before returning to Astore.'
    },
    {
      day: 5,
      title: 'Return Journey',
      description:
        'Drive back through the Karakoram Highway with scenic photography stops and overnight stay at Chilas or Besham.'
    },
    {
      day: 6,
      title: 'Arrival in Islamabad',
      description:
        'Return to Islamabad with unforgettable memories of Pakistan’s hidden alpine paradise.'
    }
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
    name: 'Mr Touseef Ahmed',
    role: 'Founder & Managing Director',
    bio: 'Passionate traveller with over 7+ years of experience leading expeditions across Karakoram and Himalayas.',
    image: 'Touseef.jpg',
    experienceYears: 7,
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
