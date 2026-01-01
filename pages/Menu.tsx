
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const Menu: React.FC = () => {
  const { menu } = useApp();
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(menu.map(item => item.category))];
  const filteredMenu = activeCategory === 'All' ? menu : menu.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-16">
          <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">The Experience</span>
          <h1 className="text-5xl font-serif font-bold text-slate-900 mt-4 mb-6">Our Menu</h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            A celebration of seasonal ingredients and master craftsmanship. Every dish tells a story of tradition reimagined.
          </p>
        </header>

        {/* Categories Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat 
                ? 'bg-amber-600 text-white shadow-lg' 
                : 'bg-white text-slate-600 hover:bg-amber-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16">
          {filteredMenu.map(item => (
            <div key={item.id} className="flex flex-col sm:flex-row gap-6 items-start p-4 hover:bg-white rounded-2xl transition-all">
              <div className="w-full sm:w-32 h-32 shrink-0 overflow-hidden rounded-xl">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow w-full">
                <div className="flex justify-between items-start border-b border-dotted border-slate-300 pb-2 mb-2">
                  <h3 className="text-xl font-serif font-bold text-slate-900 flex items-center gap-2">
                    {item.name}
                    {item.isChefRecommendation && <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">Recommended</span>}
                  </h3>
                  <span className="text-amber-600 font-bold text-lg">${item.price}</span>
                </div>
                <p className="text-slate-500 text-sm leading-relaxed mb-3">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.dietaryLabels.map(label => (
                    <span key={label} className="text-[9px] uppercase font-bold text-slate-400 tracking-tighter">
                      • {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-10 bg-white rounded-3xl text-center shadow-sm border border-slate-100">
          <p className="text-slate-500 italic mb-4">"Food for us is an act of love and respect."</p>
          <p className="text-sm font-bold text-slate-400">Please inform your server of any allergies before ordering.</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
