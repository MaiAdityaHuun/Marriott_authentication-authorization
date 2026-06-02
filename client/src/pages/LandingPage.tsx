import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Menu, User, LogOut, MapPin, Star } from 'lucide-react';
import { login, register, logout, getUser, isLoggedIn } from '../services/authService';

// Sample featured hotels for UI
const FEATURED = [
  { name: 'JW Marriott Mumbai', city: 'Mumbai', stars: 5, price: '₹12,000', img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80' },
  { name: 'Westin Chennai', city: 'Chennai', stars: 5, price: '₹9,500', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80' },
  { name: 'Sheraton Hyderabad', city: 'Hyderabad', stars: 5, price: '₹8,000', img: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80' },
  { name: 'Courtyard Bengaluru', city: 'Bengaluru', stars: 4, price: '₹6,500', img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80' },
];

const CITIES = ['Mumbai', 'Delhi', 'Bengaluru', 'Goa', 'Chennai', 'Hyderabad'];

export default function LandingPage() {
  const [showAuth, setShowAuth] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const user = getUser();
  const loggedIn = isLoggedIn();

  const handleLogout = () => {
    logout();
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-white font-sans">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-marriott-navy rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-marriott-navy font-bold text-xl tracking-widest hidden sm:block">
                MARRIOTT
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {['Stays', 'Offers', 'Bonvoy', 'More'].map((item) => (
                <span key={item} className="text-gray-600 hover:text-marriott-navy font-medium text-sm cursor-pointer transition">
                  {item}
                </span>
              ))}
            </div>

            {/* Auth */}
            <div className="hidden md:flex items-center gap-3">
              {loggedIn ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-gray-600 flex items-center gap-1">
                    <User size={16} />
                    {user?.name}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1 text-sm text-gray-600 hover:text-marriott-navy border border-gray-200 px-3 py-1.5 rounded-lg transition"
                  >
                    <LogOut size={14} />
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuth(true)}
                  className="border border-marriott-navy text-marriott-navy px-4 py-1.5 text-sm font-medium rounded hover:bg-marriott-navy hover:text-white transition"
                >
                  Sign In
                </button>
              )}
            </div>

            {/* Mobile */}
            <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
            {['Stays', 'Offers', 'Bonvoy'].map((item) => (
              <div key={item} className="text-gray-600 font-medium py-2">{item}</div>
            ))}
            {loggedIn ? (
              <button onClick={handleLogout} className="text-red-500 font-medium py-2">Sign Out</button>
            ) : (
              <button onClick={() => { setShowAuth(true); setMobileOpen(false); }} className="w-full bg-marriott-navy text-white py-2 rounded-lg text-sm font-medium">
                Sign In
              </button>
            )}
          </div>
        )}
      </nav>

      {/* HERO */}
      <div
        className="relative min-h-[85vh] flex items-center justify-center"
        style={{
          backgroundImage: 'linear-gradient(to bottom, rgba(28,43,75,0.65) 0%, rgba(28,43,75,0.45) 60%, rgba(28,43,75,0.75) 100%), url(https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="text-center px-4 max-w-3xl mx-auto">
          <p className="text-marriott-gold text-sm font-semibold tracking-widest uppercase mb-4">Marriott Bonvoy</p>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Find Your Perfect Stay
          </h1>
          <p className="text-white/80 text-lg mb-10">
            173 Marriott properties across India — luxury redefined
          </p>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl p-4 shadow-2xl flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder="Where are you going?"
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/30"
            />
            <input
              type="date"
              className="border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/30"
            />
            <button
              onClick={() => { if (!loggedIn) setShowAuth(true); }}
              className="bg-marriott-navy text-white px-8 py-3 rounded-xl font-medium hover:bg-opacity-90 transition"
            >
              Search
            </button>
          </div>

          {/* Logged in message */}
          {loggedIn && (
            <div className="mt-4 bg-white/20 backdrop-blur text-white text-sm px-4 py-2 rounded-full inline-block">
              ✅ Welcome back, {user?.name}! You can now book hotels.
            </div>
          )}
        </div>
      </div>

      {/* CITY LINKS */}
      <div className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-lg font-semibold text-marriott-navy mb-4">Popular Destinations</h2>
          <div className="flex flex-wrap gap-3">
            {CITIES.map((city) => (
              <button
                key={city}
                className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 hover:bg-marriott-navy hover:text-white transition shadow-sm border border-gray-200"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FEATURED HOTELS */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-marriott-navy">Featured Properties</h2>
          <span className="text-sm text-marriott-gold font-medium cursor-pointer hover:underline">View all →</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED.map((hotel) => (
            <div
              key={hotel.name}
              onClick={() => { if (!loggedIn) setShowAuth(true); }}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition cursor-pointer group"
            >
              <div className="aspect-video overflow-hidden bg-gray-200">
                <img
                  src={hotel.img}
                  alt={hotel.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-marriott-navy text-sm leading-tight mb-1 group-hover:text-marriott-gold transition">
                  {hotel.name}
                </h3>
                <div className="flex items-center gap-1 text-gray-500 text-xs mb-2">
                  <MapPin size={11} />
                  {hotel.city}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5">
                    {Array.from({ length: hotel.stars }).map((_, i) => (
                      <Star key={i} size={11} className="text-marriott-gold fill-marriott-gold" />
                    ))}
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-400">From</div>
                    <div className="text-marriott-navy font-bold text-sm">{hotel.price}/night</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BRAND STRIP */}
      <div className="bg-marriott-navy py-10 mt-8">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-white text-lg font-semibold mb-6">Our Brands in India</h2>
          <div className="flex flex-wrap justify-center gap-8 text-white/70 text-sm font-medium">
            {['JW Marriott', 'Le Méridien', 'Sheraton', 'Westin', 'Courtyard', 'Marriott Hotels'].map((brand) => (
              <span key={brand} className="hover:text-marriott-gold transition cursor-pointer">{brand}</span>
            ))}
          </div>
        </div>
      </div>

      {/* AUTH POPUP */}
      {showAuth && <AuthPopup onClose={() => setShowAuth(false)} navigate={navigate} />}
    </div>
  );
}

function AuthPopup({ onClose, navigate }: { onClose: () => void; navigate: (path: string) => void }) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        const result = await login(email, password);
        if (result.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          onClose();
          window.location.reload();
        }
      } else {
        await register(name, email, password);
        onClose();
        window.location.reload();
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-marriott-gold rounded flex items-center justify-center">
              <span className="text-white font-bold">M</span>
            </div>
            <h2 className="text-xl font-bold text-marriott-navy">
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition">
            <X size={22} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aditya Kumar"
                required
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/30 focus:border-marriott-navy transition"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/30 focus:border-marriott-navy transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              required
              className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/30 focus:border-marriott-navy transition"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-marriott-navy text-white py-3 rounded-xl font-semibold hover:bg-opacity-90 transition disabled:opacity-50"
          >
            {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500">
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}
              className="text-marriott-gold font-semibold hover:underline"
            >
              {mode === 'login' ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
