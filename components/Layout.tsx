
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Menu, X, Phone, Mail, Instagram, Facebook, Clock, MapPin, User } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { settings, isAdmin, logout } = useApp();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const activeClass = (path: string) => 
    location.pathname === path ? "text-amber-600 border-b-2 border-amber-600" : "text-slate-700 hover:text-amber-600 transition-colors";

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-serif font-bold tracking-tight text-slate-900">
              {settings.brandName.split(' ')[0]}
              <span className="text-amber-600">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map(link => (
              <Link key={link.path} to={link.path} className={`text-sm font-medium ${activeClass(link.path)}`}>
                {link.name}
              </Link>
            ))}
            {isAdmin ? (
              <div className="flex items-center space-x-4 pl-4 border-l border-slate-200">
                <Link to="/admin" className="text-sm font-semibold text-amber-600 hover:text-amber-700">Dashboard</Link>
                <button onClick={logout} className="text-xs text-slate-500 hover:text-red-500">Logout</button>
              </div>
            ) : (
              <Link to="/admin/login" className="text-slate-400 hover:text-slate-600">
                <User size={20} />
              </Link>
            )}
            <Link to="/reservations" className="bg-amber-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-amber-700 transition-all shadow-lg shadow-amber-600/20">
              Book a Table
            </Link>
          </div>

          {/* Mobile button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 focus:outline-none">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map(link => (
              <Link 
                key={link.path} 
                to={link.path} 
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/reservations" 
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-amber-600 text-white mt-4 px-3 py-4 rounded-lg font-bold"
            >
              Book a Table
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export const Footer: React.FC = () => {
  const { settings } = useApp();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-serif font-bold text-white mb-6">
              {settings.brandName}
            </h3>
            <p className="text-sm leading-relaxed mb-6">
              Defining culinary excellence through heritage, innovation, and a passion for premium ingredients. Join us for an unforgettable dining journey.
            </p>
            <div className="flex space-x-4">
              <a href={settings.socialLinks.instagram} className="hover:text-amber-600 transition-colors"><Instagram size={20} /></a>
              <a href={settings.socialLinks.facebook} className="hover:text-amber-600 transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/menu" className="hover:text-amber-600">Our Menu</Link></li>
              <li><Link to="/reservations" className="hover:text-amber-600">Reservations</Link></li>
              <li><Link to="/about" className="hover:text-amber-600">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-amber-600">Location</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Hours</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3"><Clock size={16} /> Mon-Fri: {settings.openingHours.mondayFriday}</li>
              <li className="flex items-center gap-3"><Clock size={16} /> Sat: {settings.openingHours.saturday}</li>
              <li className="flex items-center gap-3"><Clock size={16} /> Sun: {settings.openingHours.sunday}</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3"><MapPin size={18} className="shrink-0 text-amber-600" /> {settings.address}</li>
              <li className="flex items-center gap-3"><Phone size={18} className="text-amber-600" /> {settings.phone}</li>
              <li className="flex items-center gap-3"><Mail size={18} className="text-amber-600" /> {settings.email}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} {settings.brandName}. All Rights Reserved.</p>
          <div className="mt-4 space-x-6">
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
