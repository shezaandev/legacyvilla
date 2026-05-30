import { Amenity, Review, Attraction, FAQItem, GalleryItem, QuickStat } from './types';

export const QUICK_STATS: QuickStat[] = [
  {
    id: 'stat1',
    icon: '🏠',
    title: '7 BHK',
    label: 'Entire Villa · Exclusively Yours',
    subLabel: 'Unmatched scale and absolute privacy'
  },
  {
    id: 'stat2',
    icon: '🌊',
    title: 'Private Pool',
    label: 'Garden & Lake Views',
    subLabel: 'Cleaned daily with lounge sunbeds'
  },
  {
    id: 'stat3',
    icon: '⭐',
    title: '4.3/5 Rating',
    label: '400+ Verified Reviews',
    subLabel: 'Trust established by 5-star feedback'
  },
  {
    id: 'stat4',
    icon: '👨‍👩‍👧',
    title: '400+ Families Hosted',
    label: 'Since Our First Guest',
    subLabel: 'Leaving with heartwarming memories'
  }
];

export const AMENITIES: Amenity[] = [
  {
    id: 'amenity1',
    icon: '🛏️',
    title: '7 AC Bedrooms',
    description: 'Each with ensuite bathroom, cozy king beds & flat-screen smart TV'
  },
  {
    id: 'amenity2',
    icon: '🏊',
    title: 'Private Swimming Pool',
    description: 'Outdoor pool with pristine crystal coordinates, lush garden, and direct lake views'
  },
  {
    id: 'amenity3',
    icon: '🍽️',
    title: 'In-House Dining',
    description: 'Full delicious veg & non-veg menu, elegant welcome drinks, and dedicated room service'
  },
  {
    id: 'amenity4',
    icon: '🌄',
    title: 'Panoramic Views',
    description: 'Wake up to the refreshing Sahyadri hills and spectacular Lonavala Lake views'
  },
  {
    id: 'amenity5',
    icon: '👶',
    title: "Children's Playground",
    description: 'Safe, secure, and thoughtfully dedicated grass play zone for kids'
  },
  {
    id: 'amenity6',
    icon: '🅿️',
    title: 'Free Private Parking',
    description: 'Spacious secure double gated parking accommodating multiple family vehicles'
  },
  {
    id: 'amenity7',
    icon: '📶',
    title: 'Free High-Speed WiFi',
    description: 'Flawlessly fast internet coverage throughout the interior and terraces'
  },
  {
    id: 'amenity8',
    icon: '🍳',
    title: 'Fully Equipped Kitchen',
    description: 'Fridge, stove, oven, microwave, high-end crockery & dining cutlery'
  },
  {
    id: 'amenity9',
    icon: '🧺',
    title: 'Daily Housekeeping',
    description: 'Crisp fresh linens, fluffy soft towels, with supplementary laundry on demand'
  },
  {
    id: 'amenity10',
    icon: '🌿',
    title: 'Garden & Rooftop',
    description: 'Scenic outdoor lounging chairs, alfresco patio dining, and premium BBQ setup'
  },
  {
    id: 'amenity11',
    icon: '🎲',
    title: 'Indoor Board Games',
    description: 'Rich selection of curated table fun & indoor entertainment for families'
  },
  {
    id: 'amenity12',
    icon: '🔐',
    title: '24/7 Shield Security',
    description: 'Perimeter CCTV cameras, multi-point fire extinguishers, and first-aid kits'
  },
  {
    id: 'amenity13',
    icon: '🚗',
    title: 'Car Rental Assistance',
    description: 'Instant local ride arrangement and chauffeur coordination on demand'
  },
  {
    id: 'amenity14',
    icon: '🎉',
    title: 'Event & Celebrations',
    description: 'Host memorable birthdays, elegant anniversaries, and elite corporate retreats'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal1',
    category: 'pool',
    title: 'Azure Private Swimming Pool',
    image: '/images/pool-azure.jpg'
  },
  {
    id: 'gal2',
    category: 'bedrooms',
    title: 'Luxury King Suite with White Linen',
    image: '/images/bedroom-suite.jpg'
  },
  {
    id: 'gal3',
    category: 'dining',
    title: 'In-Villa Elegant Dining Set up',
    image: '/images/dining-setup.jpg'
  },
  {
    id: 'gal4',
    category: 'views',
    title: 'Panoramic Hillside Valley Sunrise',
    image: '/images/valley-view-terrace.jpg'
  },
  {
    id: 'gal5',
    category: 'common',
    title: 'Spacious Living Lounge Room',
    image: '/images/living-lounge.jpg'
  },
  // Extra elements for rich masonry look
  {
    id: 'gal6',
    category: 'pool',
    title: 'Lounge Sunbeds by Poolside',
    image: '/images/pool-lounge.jpg'
  },
  {
    id: 'gal7',
    category: 'bedrooms',
    title: 'Deluxe Second Bedroom with Balcony View',
    image: '/images/bedroom-deluxe.jpg'
  },
  {
    id: 'gal8',
    category: 'views',
    title: 'Sahyadri Hills Monsoon Green Landscape',
    image: '/images/hills-monsoon.jpg'
  },
  {
    id: 'gal9',
    category: 'dining',
    title: 'Gourmet Local Marathi Cuisine Breakfast',
    image: '/images/marathi-breakfast.jpg'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev1',
    stars: 5,
    name: 'Verified Google Guest',
    platform: 'Google',
    text: '"Homely and best for family stay. The owner is extra caring and ensured our comfortable stay. The caretaker would appear on every call to help out. Overall, good property!"'
  },
  {
    id: 'rev2',
    stars: 5,
    name: 'Verified Google Guest',
    platform: 'Google',
    text: '"Booked the entire villa — it looks just like the pics shared. Well maintained, lovely staff, especially the Manager Naresh. Whatever you require or order, it\'s at your service. Food was simply delicious — both veg and non-veg. Will surely visit again!"'
  },
  {
    id: 'rev3',
    stars: 5,
    name: 'Travel Agent, Regular Guest',
    platform: 'Travel Agent',
    text: '"Amongst the top 3 villas in Lonavala. Awesome food, excellent hospitality. I have never received a single complaint from our customers — all are giving awesome reviews. Top hygiene and cleanliness. Food is too good!"'
  },
  {
    id: 'rev4',
    stars: 4,
    name: 'Verified TripAdvisor Guest',
    platform: 'TripAdvisor',
    text: '"The service was good. Place was great. There is a swimming pool for kids to enjoy. Good rooms with balcony. Will be back on my next visit to Lonavala."'
  },
  {
    id: 'rev5',
    stars: 5,
    name: 'Verified Booking.com Guest',
    platform: 'Booking.com',
    text: '"Comfort, staff, location — everything was top notch. The exceptional service by the staff is what makes Legacy Villa truly stand out. Spotlessly maintained and great value."'
  }
];

export const ATTRACTIONS: Attraction[] = [
  {
    id: 'att1',
    name: 'Bhushi Dam',
    distance: '1.7 km',
    driveTime: '5 min drive',
    description: 'Iconic dam steps that overflow in monsoon; a Lonavala favourite',
    image: '/images/attraction-bhushi-dam.jpg'
  },
  {
    id: 'att2',
    name: "Lion's Point",
    distance: '7 km',
    driveTime: '15 min drive',
    description: 'Highest point in Lonavala with panoramic Sahyadri valley views',
    image: '/images/attraction-lions-point.jpg'
  },
  {
    id: 'att3',
    name: "Tiger's Point (Tiger's Leap)",
    distance: '7 km',
    driveTime: '15 min drive',
    description: 'Dramatic cliff-edge viewpoint, stunning and majestic during monsoon',
    image: '/images/attraction-tigers-point.jpg'
  },
  {
    id: 'att4',
    name: 'Karla & Bhaja Caves',
    distance: '10–12 km',
    driveTime: '20 min drive',
    description: 'Ancient Buddhist rock-cut caves with incredible historic architecture',
    image: '/images/attraction-karla-caves.jpg'
  },
  {
    id: 'att5',
    name: 'Pawna Lake',
    distance: '15 km',
    driveTime: '25 min drive',
    description: 'Serene lakeside camping, pristine waters, and peaceful boating spots',
    image: '/images/attraction-pawna-lake.jpg'
  },
  {
    id: 'att6',
    name: 'Della Adventure Park',
    distance: 'Nearby',
    driveTime: 'Short drive',
    description: "India's largest extreme adventure park with over 70+ exciting activities",
    image: '/images/attraction-della-park.jpg'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'Can we book the entire villa exclusively?',
    answer: 'Yes! Legacy Villa is available for exclusive full-property bookings only. Your group gets complete privacy — absolutely no shared spaces with other guests or strangers during your stay.'
  },
  {
    id: 'faq2',
    question: 'How many guests can Legacy Villa accommodate?',
    answer: 'The villa features 7 independent fully air-conditioned bedrooms and can comfortably accommodate 14 to 20+ guests depending on bedding arrangements. Contact us directly for helper mattresses or large group rates.'
  },
  {
    id: 'faq3',
    question: 'Is food available at the villa?',
    answer: 'Yes! We house an expert chef and cooking squad who prepare delicious, localized vegetarian and non-vegetarian menus. Welcome drinks are on the house, and breakfast in bed or prompt room service are fully available.'
  },
  {
    id: 'faq4',
    question: 'What are the check-in and check-out times?',
    answer: 'Standard check-in begins at 12:00 PM and check-out is by 11:00 AM. Early check-in and late checkout can gladly be arranged depending on adjacent guest schedules — please connect with us in advance!'
  },
  {
    id: 'faq5',
    question: 'Is the swimming pool private?',
    answer: 'Absolutely. The pristine outdoor swimming pool is exclusively reserved for you and your group. It resides right adjacent to our scenic lawn views of the lake.'
  },
  {
    id: 'faq6',
    question: 'What is the cancellation policy?',
    answer: 'Free, stress-free cancellation is fully supported up to 30 days before your check-in date. Bookings revoked within 30 days of arrival are fully non-refundable, though dates can sometimes be shifted based on special humanitarian appeals.'
  },
  {
    id: 'faq7',
    question: 'How far is Legacy Villa from Mumbai and Pune?',
    answer: 'Legacy Villa is highly accessible: approximately 2 hours 12 minutes (95 km) beautiful drive from Chhatrapati Shivaji Maharaj International Airport in Mumbai, and 1 hour 52 minutes (68 km) drive from Pune Airport.'
  },
  {
    id: 'faq8',
    question: 'Is parking available?',
    answer: 'Yes, secure free private parking is available on-site for multiple vehicles, protected behind our secure perimeter gated entry.'
  },
  {
    id: 'faq9',
    question: 'Are pets allowed?',
    answer: 'To ensure perfect hygiene & allergens control for consecutive family bookings, pets are currently not permitted at Legacy Villa.'
  },
  {
    id: 'faq10',
    question: 'How do I make a booking?',
    answer: 'Simply call or WhatsApp our manager directly at +91 99609 76955. We confirm villa availability instantly in standard times and walk you through easy secure direct bank or UPI payment. No middlemen, margins, or extra platform booking fees!'
  }
];
