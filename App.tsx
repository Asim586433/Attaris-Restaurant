
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar, Footer } from './components/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Reservations from './pages/Reservations';
import Contact from './pages/Contact';
import AdminDashboard from './pages/Admin/Dashboard';
import AdminLogin from './pages/Admin/Login';

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/reservations" element={<Reservations />} />
              <Route path="/about" element={<div className="pt-40 text-center h-[80vh] flex flex-col items-center justify-center px-4"><h1 className="text-5xl font-serif font-bold mb-4">Our Heritage</h1><p className="max-w-2xl text-slate-500 leading-relaxed">Attaris was born out of a passion for high-quality, seasonal ingredients and a deep respect for culinary heritage. Our journey began in a small boutique kitchen with a simple mission: to make people happy through extraordinary food.</p></div>} />
              <Route path="/blog" element={<div className="pt-40 text-center h-[80vh] flex flex-col items-center justify-center px-4"><h1 className="text-5xl font-serif font-bold mb-4">Chef's Journal</h1><p className="max-w-2xl text-slate-500 leading-relaxed">Check back soon for stories from our kitchen, new seasonal recipes, and updates on our latest events.</p></div>} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/privacy" element={<div className="pt-40 px-8 max-w-3xl mx-auto pb-20"><h1 className="text-3xl font-bold mb-8">Privacy Policy</h1><p>We value your privacy...</p></div>} />
              <Route path="/terms" element={<div className="pt-40 px-8 max-w-3xl mx-auto pb-20"><h1 className="text-3xl font-bold mb-8">Terms & Conditions</h1><p>By using our service...</p></div>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
};

export default App;
