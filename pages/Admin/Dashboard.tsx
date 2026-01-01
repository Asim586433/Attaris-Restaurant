
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  LayoutDashboard, 
  Utensils, 
  CalendarCheck, 
  Settings, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X as CloseIcon,
  LogOut
} from 'lucide-react';
import { ReservationStatus, MenuItem } from '../../types';

const AdminDashboard: React.FC = () => {
  const { 
    isAdmin, 
    logout, 
    reservations, 
    updateReservationStatus, 
    menu, 
    addMenuItem, 
    deleteMenuItem,
    settings,
    updateSettings
  } = useApp();
  const [activeTab, setActiveTab] = useState<'reservations' | 'menu' | 'settings'>('reservations');

  if (!isAdmin) {
    return (
      <div className="pt-32 flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Admin Access Required</h2>
        <p className="text-slate-500">Please log in to access the dashboard.</p>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-400 flex flex-col shrink-0">
        <div className="p-8 border-b border-slate-800">
          <h2 className="text-xl font-serif font-bold text-white">Admin Panel</h2>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('reservations')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'reservations' ? 'bg-amber-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <CalendarCheck size={18} /> Reservations
          </button>
          <button 
            onClick={() => setActiveTab('menu')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'menu' ? 'bg-amber-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Utensils size={18} /> Menu Manager
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === 'settings' ? 'bg-amber-600 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <Settings size={18} /> Site Settings
          </button>
        </nav>
        <div className="p-4 mt-auto border-t border-slate-800">
          <button 
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-10 overflow-auto">
        {activeTab === 'reservations' && (
          <div className="animate-in fade-in duration-500">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h1 className="text-3xl font-serif font-bold text-slate-900">Reservations</h1>
                <p className="text-slate-500">Manage incoming booking requests</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-400">Guest</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-400">Party Size</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-400">Date & Time</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-400">Status</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {reservations.map(res => (
                    <tr key={res.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900">{res.name}</div>
                        <div className="text-xs text-slate-500">{res.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded text-xs font-bold">{res.guests} People</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-slate-700">{res.date}</div>
                        <div className="text-xs text-slate-500">{res.time}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          res.status === ReservationStatus.CONFIRMED ? 'bg-green-100 text-green-700' :
                          res.status === ReservationStatus.PENDING ? 'bg-amber-100 text-amber-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {res.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {res.status === ReservationStatus.PENDING && (
                            <>
                              <button 
                                onClick={() => updateReservationStatus(res.id, ReservationStatus.CONFIRMED)}
                                className="p-1.5 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                              >
                                <Check size={16} />
                              </button>
                              <button 
                                onClick={() => updateReservationStatus(res.id, ReservationStatus.CANCELLED)}
                                className="p-1.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                              >
                                <CloseIcon size={16} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {reservations.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-20 text-center text-slate-400 italic">No reservations found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="animate-in fade-in duration-500">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h1 className="text-3xl font-serif font-bold text-slate-900">Menu Manager</h1>
                <p className="text-slate-500">Create and edit dishes</p>
              </div>
              <button 
                onClick={() => {
                  const name = prompt('Dish Name:');
                  if (name) addMenuItem({
                    id: Math.random().toString(36).substr(2, 9),
                    name,
                    description: 'New dish description...',
                    price: 25,
                    category: 'Main Courses',
                    image: 'https://picsum.photos/400/300',
                    isChefRecommendation: false,
                    dietaryLabels: []
                  });
                }}
                className="bg-amber-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-amber-700 transition-all flex items-center gap-2 shadow-lg shadow-amber-600/20"
              >
                <Plus size={20} /> Add New Dish
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menu.map(item => (
                <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all group">
                  <div className="h-40 relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <button className="p-2 bg-white text-slate-900 rounded-full hover:bg-amber-600 hover:text-white transition-colors"><Edit3 size={18} /></button>
                      <button 
                        onClick={() => deleteMenuItem(item.id)}
                        className="p-2 bg-white text-red-600 rounded-full hover:bg-red-600 hover:text-white transition-colors"
                      ><Trash2 size={18} /></button>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-slate-900">{item.name}</h3>
                      <span className="text-amber-600 font-bold">${item.price}</span>
                    </div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-3">{item.category}</p>
                    <p className="text-sm text-slate-500 line-clamp-2">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="animate-in fade-in duration-500 max-w-4xl">
            <h1 className="text-3xl font-serif font-bold text-slate-900 mb-2">Site Settings</h1>
            <p className="text-slate-500 mb-10">Customize the look and feel of your restaurant website</p>
            
            <div className="space-y-12">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Brand Identity</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Restaurant Name</label>
                    <input 
                      type="text" 
                      value={settings.brandName}
                      onChange={e => updateSettings({...settings, brandName: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Primary Color</label>
                    <div className="flex gap-3 items-center">
                      <input 
                        type="color" 
                        value={settings.primaryColor}
                        onChange={e => updateSettings({...settings, primaryColor: e.target.value})}
                        className="w-12 h-12 rounded-lg cursor-pointer overflow-hidden border-none"
                      />
                      <span className="text-slate-500 font-mono text-sm uppercase">{settings.primaryColor}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Hero Content</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Hero Headline</label>
                    <input 
                      type="text" 
                      value={settings.heroTitle}
                      onChange={e => updateSettings({...settings, heroTitle: e.target.value})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Hero Sub-headline</label>
                    <textarea 
                      value={settings.heroSubtitle}
                      onChange={e => updateSettings({...settings, heroSubtitle: e.target.value})}
                      rows={3}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-4">Contact & Hours</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Email</label>
                    <input type="text" value={settings.email} onChange={e => updateSettings({...settings, email: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Phone</label>
                    <input type="text" value={settings.phone} onChange={e => updateSettings({...settings, phone: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Address</label>
                    <input type="text" value={settings.address} onChange={e => updateSettings({...settings, address: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
