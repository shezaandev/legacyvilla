export interface Amenity {
  id: string;
  icon: string; // Emoji character or Lucide icon name
  title: string;
  description: string;
}

export interface Review {
  id: string;
  stars: number;
  name: string;
  platform: 'Google' | 'TripAdvisor' | 'Booking.com' | 'Travel Agent';
  text: string;
}

export interface Attraction {
  id: string;
  name: string;
  distance: string;
  driveTime: string;
  description: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  category: 'pool' | 'bedrooms' | 'dining' | 'views' | 'common' | 'all';
  title: string;
  image: string;
}

export interface QuickStat {
  id: string;
  icon: string;
  label: string;
  subLabel: string;
  title: string;
}
