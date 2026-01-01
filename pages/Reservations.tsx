
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Users, Clock, CheckCircle, Loader2 } from 'lucide-react';

const Reservations: React.FC = () => {
  const { addReservation, settings } = useApp();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    specialRequests: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Send to Formspree
      const response = await fetch("https://formspree.io/f/xrebbqpg", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          subject: `New Reservation Request from ${formData.name}`,
          ...formData
        })
      });

      if (response.ok) {
        // Also update local CMS for admin dashboard visibility
        addReservation(formData);
        setIsSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        alert("There was an error submitting your reservation. Please try again or call us.");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("There was an error submitting your reservation. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-12 rounded-3xl shadow-2xl text-center animate-in zoom-in duration-500">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Reservation Requested!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Thank you, {formData.name}. We've received your request for {formData.guests} guests on {formData.date} at {formData.time}. 
            Our host will confirm your booking via email shortly.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-colors"
          >
            Make Another Reservation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <span className="text-amber-600 font-bold tracking-widest uppercase text-sm">Join Us</span>
            <h1 className="text-5xl font-serif font-bold text-slate-900 mt-4 mb-6">Book Your Table</h1>
            <p className="text-slate-500 leading-relaxed mb-10 text-lg">
              We look forward to welcoming you to {settings.brandName}. For groups larger than 10, please contact us directly via phone.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm">
                <div className="bg-amber-100 text-amber-600 p-3 rounded-xl h-fit"><Clock size={24} /></div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Dinner Service</h4>
                  <p className="text-sm text-slate-500">Every day from {settings.openingHours.mondayFriday}</p>
                </div>
              </div>
              <div className="flex gap-6 p-6 bg-white rounded-2xl shadow-sm">
                <div className="bg-amber-100 text-amber-600 p-3 rounded-xl h-fit"><Calendar size={24} /></div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Private Events</h4>
                  <p className="text-sm text-slate-500">Host your special occasions in our exclusive VIP lounge.</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  placeholder="john@example.com"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  placeholder="+1 (555) 000-0000"
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Number of Guests</label>
                <select 
                  value={formData.guests}
                  onChange={e => setFormData({...formData, guests: parseInt(e.target.value)})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  disabled={isLoading}
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Preferred Date</label>
                <input 
                  required
                  type="date" 
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  disabled={isLoading}
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Preferred Time</label>
                <input 
                  required
                  type="time" 
                  value={formData.time}
                  onChange={e => setFormData({...formData, time: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Special Requests (Optional)</label>
              <textarea 
                value={formData.specialRequests}
                onChange={e => setFormData({...formData, specialRequests: e.target.value})}
                rows={4}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none transition-all"
                placeholder="Birthdays, allergies, or window seating preferences..."
                disabled={isLoading}
              />
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-amber-600 text-white py-5 rounded-2xl font-bold text-lg hover:bg-amber-700 transition-all shadow-xl shadow-amber-600/20 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Processing...
                </>
              ) : (
                "Request Reservation"
              )}
            </button>
            <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-widest font-bold">
              Instant confirmation is subject to availability
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Reservations;
