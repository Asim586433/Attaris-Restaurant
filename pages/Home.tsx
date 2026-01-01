
import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Star, ChevronRight, Users, Trophy, Leaf } from 'lucide-react';

const Home: React.FC = () => {
  const { settings, menu, testimonials } = useApp();
  const recommended = menu.filter(item => item.isChefRecommendation).slice(0, 3);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-serif font-bold leading-tight mb-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
              {settings.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 mb-10 leading-relaxed font-light animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
              {settings.heroSubtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-14 duration-1000 delay-300">
              <Link 
                to="/reservations" 
                className="bg-amber-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-amber-700 transition-all text-center"
              >
                Book a Table
              </Link>
              <Link 
                to="/menu" 
                className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-slate-900 transition-all text-center"
              >
                View Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <span className="text-3xl font-serif font-bold text-amber-600 mb-1">15+</span>
              <span className="text-sm text-slate-500 font-medium uppercase tracking-wider">Years of Service</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-3xl font-serif font-bold text-amber-600 mb-1">12k+</span>
              <span className="text-sm text-slate-500 font-medium uppercase tracking-wider">Happy Diners</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-3xl font-serif font-bold text-amber-600 mb-1">4.9/5</span>
              <span className="text-sm text-slate-500 font-medium uppercase tracking-wider">Average Rating</span>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="text-3xl font-serif font-bold text-amber-600 mb-1">3</span>
              <span className="text-sm text-slate-500 font-medium uppercase tracking-wider">Master Chefs</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=80&w=1000" 
                alt="Chef at work" 
                className="rounded-2xl shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-6 -right-6 bg-amber-600 text-white p-8 rounded-2xl z-20 hidden lg:block">
                <p className="text-2xl font-serif italic font-bold">"Passion in every plate."</p>
                <p className="text-sm opacity-80 mt-2">— Executive Chef Adrian Attaris</p>
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-amber-100 rounded-full z-0"></div>
            </div>
            <div>
              <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">Our Story</span>
              <h2 className="text-4xl font-serif font-bold text-slate-900 mt-4 mb-6">Culinary Excellence Rooted in Heritage</h2>
              <p className="text-slate-600 leading-relaxed mb-8 text-lg">
                Founded in 2008, Attaris was born from a dream to combine traditional Mediterranean techniques with modern innovation. Our kitchen is a laboratory of flavor where we respect the ingredients and honor the earth.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex gap-4">
                  <div className="bg-amber-50 p-3 rounded-lg h-fit text-amber-600"><Leaf size={24} /></div>
                  <div>
                    <h4 className="font-bold text-slate-900">Farm-to-Table</h4>
                    <p className="text-sm text-slate-500">100% locally sourced organic ingredients.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-amber-50 p-3 rounded-lg h-fit text-amber-600"><Trophy size={24} /></div>
                  <div>
                    <h4 className="font-bold text-slate-900">Award Winning</h4>
                    <p className="text-sm text-slate-500">Voted Best Boutique Restaurant 2023.</p>
                  </div>
                </div>
              </div>
              <Link to="/about" className="inline-flex items-center text-amber-600 font-bold hover:translate-x-1 transition-transform">
                Read Our Full Story <ChevronRight className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Highlights */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">Our Menu</span>
          <h2 className="text-4xl font-serif font-bold text-slate-900 mt-4 mb-4">Chef's Recommendations</h2>
          <p className="text-slate-500 max-w-2xl mx-auto mb-16">
            Explore our most beloved signature dishes, crafted with precision and artistry by our culinary team.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recommended.map(item => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group">
                <div className="h-64 overflow-hidden relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    Chef's Choice
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-serif font-bold text-slate-900">{item.name}</h3>
                    <span className="text-amber-600 font-bold text-lg">${item.price}</span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6 h-12 overflow-hidden">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.dietaryLabels.map(label => (
                      <span key={label} className="text-[10px] uppercase font-bold text-slate-400 border border-slate-200 px-2 py-0.5 rounded">
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <Link to="/menu" className="bg-slate-900 text-white px-10 py-4 rounded-full font-bold hover:bg-slate-800 transition-colors inline-block">
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">Testimonials</span>
            <h2 className="text-4xl font-serif font-bold text-slate-900 mt-4">What Our Guests Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map(t => (
              <div key={t.id} className="bg-slate-50 p-10 rounded-2xl relative">
                <div className="flex gap-1 text-amber-500 mb-6">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-xl text-slate-700 italic font-serif leading-relaxed mb-8">
                  "{t.comment}"
                </p>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-bold text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-500 uppercase tracking-widest">{t.source}</p>
                  </div>
                  <div className="text-slate-200">
                    <Users size={48} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA Block */}
      <section className="py-20 bg-amber-600">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">Ready to Reserve Your Table?</h2>
          <p className="text-xl opacity-90 mb-10 font-light">
            We are usually fully booked during weekend dinner hours. We recommend making your reservation at least 48 hours in advance.
          </p>
          <Link to="/reservations" className="bg-white text-amber-600 px-12 py-5 rounded-full text-xl font-bold hover:bg-slate-50 transition-all shadow-2xl">
            Book Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
