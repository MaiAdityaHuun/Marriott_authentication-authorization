import { useState } from 'react';
import { Search, Plus, Pencil, Trash2, MapPin, Star } from 'lucide-react';

const HOTELS = [
  { id: 1, name: 'JW Marriott Mumbai', city: 'Mumbai', category: '5 Star', rooms: 24, status: 'Active', img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=200&q=80' },
  { id: 2, name: 'Westin Chennai', city: 'Chennai', category: '5 Star', rooms: 18, status: 'Active', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&q=80' },
  { id: 3, name: 'Courtyard Bengaluru', city: 'Bengaluru', category: '4 Star', rooms: 15, status: 'Active', img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=200&q=80' },
  { id: 4, name: 'Sheraton Hyderabad', city: 'Hyderabad', category: '5 Star', rooms: 20, status: 'Inactive', img: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=200&q=80' },
  { id: 5, name: 'Fairfield Pune', city: 'Pune', category: '3 Star', rooms: 12, status: 'Active', img: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=200&q=80' },
];

export default function AdminHotels() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  const filtered = HOTELS.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase()) ||
    h.city.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-marriott-navy">Hotels</h2>
          <p className="text-gray-500 text-sm mt-1">Manage all Marriott properties across India</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-marriott-navy text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-opacity-90 transition shadow-sm"
        >
          <Plus size={16} />
          Add Hotel
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="relative mb-6">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search hotels by name or city..."
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/20 focus:border-marriott-navy transition"
          />
        </div>

        {/* Hotel Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((hotel) => (
            <div key={hotel.id} className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition group">
              <div className="h-36 overflow-hidden bg-gray-100">
                <img src={hotel.img} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-marriott-navy text-sm leading-tight">{hotel.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ml-2 ${hotel.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                    {hotel.status}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-gray-400 text-xs mb-3">
                  <MapPin size={11} />
                  {hotel.city}
                  <span className="mx-1">·</span>
                  <Star size={11} className="text-marriott-gold fill-marriott-gold" />
                  {hotel.category}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{hotel.rooms} rooms</span>
                  <div className="flex gap-2">
                    <button className="p-1.5 hover:bg-blue-50 text-blue-400 hover:text-blue-600 rounded-lg transition">
                      <Pencil size={14} />
                    </button>
                    <button className="p-1.5 hover:bg-red-50 text-red-400 hover:text-red-600 rounded-lg transition">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-5">* Sample data — connect backend to see real hotels</p>
      </div>

      {/* Add Hotel Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <h2 className="text-lg font-bold text-marriott-navy mb-5">Add New Hotel</h2>
            <div className="space-y-3">
              <input placeholder="Hotel Name" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/20" />
              <input placeholder="City" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/20" />
              <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/20">
                <option>5 Star</option>
                <option>4 Star</option>
                <option>3 Star</option>
              </select>
              <input placeholder="Number of Rooms" type="number" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/20" />
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setShowModal(false)} className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl text-sm font-medium hover:bg-gray-50 transition">
                Cancel
              </button>
              <button onClick={() => setShowModal(false)} className="flex-1 bg-marriott-navy text-white py-3 rounded-xl text-sm font-semibold hover:bg-opacity-90 transition">
                Add Hotel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
