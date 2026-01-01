
import { MenuItem, SiteSettings, BlogPost, Testimonial, FAQ, ReservationStatus } from './types';

export const INITIAL_SETTINGS: SiteSettings = {
  brandName: "Attaris Restaurant",
  primaryColor: "#B8860B", // DarkGoldenRod
  secondaryColor: "#1E293B", // Slate 800
  logo: "https://picsum.photos/200/200?random=1",
  address: "123 Gourmet Avenue, Culinary District, NY 10001",
  phone: "+1 (555) 123-4567",
  email: "reservations@attaris.com",
  openingHours: {
    mondayFriday: "12:00 PM - 10:00 PM",
    saturday: "11:00 AM - 11:00 PM",
    sunday: "11:00 AM - 9:00 PM"
  },
  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tripadvisor: "https://tripadvisor.com"
  },
  heroTitle: "Experience the Art of Premium Dining",
  heroSubtitle: "From the finest locally sourced ingredients to an atmosphere of pure elegance, discover why Attaris is the heart of gourmet excellence."
};

export const INITIAL_MENU: MenuItem[] = [
  {
    id: "1",
    name: "Truffle Ribeye Steak",
    description: "30-day aged Prime Ribeye served with seasonal vegetables and black truffle butter.",
    price: 48,
    category: "Main Courses",
    image: "https://picsum.photos/600/400?random=10",
    isChefRecommendation: true,
    dietaryLabels: ["Gluten-Free"]
  },
  {
    id: "2",
    name: "Wild Mushroom Risotto",
    description: "Creamy Arborio rice with a medley of wild forest mushrooms and aged Parmesan.",
    price: 26,
    category: "Main Courses",
    image: "https://picsum.photos/600/400?random=11",
    isChefRecommendation: false,
    dietaryLabels: ["Vegetarian"]
  },
  {
    id: "3",
    name: "Seared Scallops",
    description: "Fresh Atlantic scallops with cauliflower purée and crispy pancetta bits.",
    price: 19,
    category: "Starters",
    image: "https://picsum.photos/600/400?random=12",
    isChefRecommendation: true,
    dietaryLabels: ["Seafood"]
  },
  {
    id: "4",
    name: "Burrata & Heirloom Tomato",
    description: "Creamy burrata cheese with colorful heirloom tomatoes, basil oil, and balsamic glaze.",
    price: 16,
    category: "Starters",
    image: "https://picsum.photos/600/400?random=13",
    isChefRecommendation: false,
    dietaryLabels: ["Vegetarian", "Gluten-Free"]
  }
];

export const INITIAL_BLOG: BlogPost[] = [
  {
    id: "1",
    title: "The Art of Wine Pairing",
    excerpt: "Discover the secrets of matching the perfect vintage with our signature dishes.",
    content: "Wine pairing is more than just white for fish and red for meat. It's about balance, acidity, and enhancing flavors...",
    image: "https://picsum.photos/800/600?random=20",
    date: "2024-05-15",
    status: 'published',
    slug: "art-of-wine-pairing"
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Jenkins",
    rating: 5,
    comment: "The best steak I've had in years. The truffle butter is absolutely divine!",
    source: "Google Reviews"
  },
  {
    id: "2",
    name: "Marcus Thorne",
    rating: 5,
    comment: "Excellent service and a truly warm atmosphere. Perfect for a quiet romantic dinner.",
    source: "TripAdvisor"
  }
];

export const INITIAL_FAQS: FAQ[] = [
  {
    id: "1",
    question: "Do you have vegan options?",
    answer: "Yes, we offer a variety of plant-based dishes. Look for the 'Vegan' label on our menu or ask your server for today's specials."
  },
  {
    id: "2",
    question: "Is there parking available?",
    answer: "We provide valet parking during dinner hours and there is a public parking garage just two blocks away."
  }
];
