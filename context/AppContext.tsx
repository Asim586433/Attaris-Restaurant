
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  MenuItem, 
  SiteSettings, 
  BlogPost, 
  Testimonial, 
  FAQ, 
  Reservation, 
  ReservationStatus 
} from '../types';
import { 
  INITIAL_SETTINGS, 
  INITIAL_MENU, 
  INITIAL_BLOG, 
  INITIAL_TESTIMONIALS, 
  INITIAL_FAQS 
} from '../constants';

interface AppContextType {
  settings: SiteSettings;
  updateSettings: (s: SiteSettings) => void;
  menu: MenuItem[];
  addMenuItem: (item: MenuItem) => void;
  updateMenuItem: (item: MenuItem) => void;
  deleteMenuItem: (id: string) => void;
  blog: BlogPost[];
  addBlogPost: (post: BlogPost) => void;
  updateBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
  testimonials: Testimonial[];
  faqs: FAQ[];
  reservations: Reservation[];
  addReservation: (res: Omit<Reservation, 'id' | 'status' | 'createdAt'>) => void;
  updateReservationStatus: (id: string, status: ReservationStatus) => void;
  isAdmin: boolean;
  login: () => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial data from localStorage if available
  const [settings, setSettings] = useState<SiteSettings>(() => {
    const saved = localStorage.getItem('attaris_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [menu, setMenu] = useState<MenuItem[]>(() => {
    const saved = localStorage.getItem('attaris_menu');
    return saved ? JSON.parse(saved) : INITIAL_MENU;
  });

  const [blog, setBlog] = useState<BlogPost[]>(() => {
    const saved = localStorage.getItem('attaris_blog');
    return saved ? JSON.parse(saved) : INITIAL_BLOG;
  });

  const [testimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [faqs] = useState<FAQ[]>(INITIAL_FAQS);

  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('attaris_reservations');
    return saved ? JSON.parse(saved) : [];
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('attaris_is_admin') === 'true';
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('attaris_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('attaris_menu', JSON.stringify(menu));
  }, [menu]);

  useEffect(() => {
    localStorage.setItem('attaris_blog', JSON.stringify(blog));
  }, [blog]);

  useEffect(() => {
    localStorage.setItem('attaris_reservations', JSON.stringify(reservations));
  }, [reservations]);

  const login = () => {
    setIsAdmin(true);
    localStorage.setItem('attaris_is_admin', 'true');
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('attaris_is_admin');
  };

  const addMenuItem = (item: MenuItem) => setMenu([...menu, item]);
  const updateMenuItem = (item: MenuItem) => setMenu(menu.map(m => m.id === item.id ? item : m));
  const deleteMenuItem = (id: string) => setMenu(menu.filter(m => m.id !== id));

  const addBlogPost = (post: BlogPost) => setBlog([...blog, post]);
  const updateBlogPost = (post: BlogPost) => setBlog(blog.map(b => b.id === post.id ? post : b));
  const deleteBlogPost = (id: string) => setBlog(blog.filter(b => b.id !== id));

  const addReservation = (res: Omit<Reservation, 'id' | 'status' | 'createdAt'>) => {
    const newRes: Reservation = {
      ...res,
      id: Math.random().toString(36).substr(2, 9),
      status: ReservationStatus.PENDING,
      createdAt: new Date().toISOString()
    };
    setReservations([newRes, ...reservations]);
  };

  const updateReservationStatus = (id: string, status: ReservationStatus) => {
    setReservations(reservations.map(r => r.id === id ? { ...r, status } : r));
  };

  const updateSettings = (s: SiteSettings) => setSettings(s);

  return (
    <AppContext.Provider value={{
      settings, updateSettings,
      menu, addMenuItem, updateMenuItem, deleteMenuItem,
      blog, addBlogPost, updateBlogPost, deleteBlogPost,
      testimonials, faqs,
      reservations, addReservation, updateReservationStatus,
      isAdmin, login, logout
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
