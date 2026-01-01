
export enum ReservationStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED'
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isChefRecommendation: boolean;
  dietaryLabels: string[]; // e.g., 'Vegan', 'Gluten-Free'
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: ReservationStatus;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  status: 'draft' | 'published';
  slug: string;
}

export interface SiteSettings {
  brandName: string;
  primaryColor: string;
  secondaryColor: string;
  logo: string;
  address: string;
  phone: string;
  email: string;
  openingHours: {
    mondayFriday: string;
    saturday: string;
    sunday: string;
  };
  socialLinks: {
    instagram: string;
    facebook: string;
    tripadvisor: string;
  };
  heroTitle: string;
  heroSubtitle: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  source: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}
