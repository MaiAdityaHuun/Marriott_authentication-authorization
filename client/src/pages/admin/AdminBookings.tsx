import { useState } from 'react';
import { Search } from 'lucide-react';

const BOOKINGS = [
  { id: 'BK001', user: 'Rahul Sharma', hotel: 'JW Marriott Mumbai', checkIn: '2026-06-05', checkOut: '2026-06-08', amount: '₹45,000', status: 'Confirmed' },
  { id: 'BK002', user: 'Priya Singh', hotel: 'Westin Chennai', checkIn: '2026-06-08', checkOut: '2026-06-10', amount: '₹28,000', status: 'Pending' },
  { id: 'BK003', user: 'Amit Patel', hotel: 'Sheraton Hyderabad', checkIn: '2026-06-10', checkOut: '2026-06-13', amount: '₹32,000', status: 'Confirmed' },
  { id: 'BK004', user: 'Sneha Verma', hotel: 'Courtyard Bengaluru', checkIn: '2026-06-12', checkOut: '2026-06-14', amount: '₹18,000', status: 'Cancelled' },
  { id: 'BK005', user: 'Mohit Kumar', hotel: 'Fairfield Pune', checkIn: '2026-06-15', checkOut: '2026-06-17', amount: '₹12,000', status: 'Pending' },
];

const STATUS_STYLE: Record<string, string> = {
  Confirmed: 'bg-emerald-100 text-emerald-700',
  Pending: 'bg-amber-100 text-amber-700',
  Cancelled: 'bg-red-100 text-red-600',
};

export default function AdminBookings() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filtered = BOOKINGS.filter(b => {
    const matchSearch = b.user.toLowerCase().includes(search.toLowerCase()) ||
      b.hotel.toLowerCase().includes(search.toLowerCase()) ||
      b.id.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || b.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-marriott-navy">Bookings</h2>
        <p className="text-gray-500 text-sm mt-1">View and manage all hotel bookings</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by ID, guest or hotel..."
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/20"
            />
          </div>
          <div className="flex gap-2">
            {['All', 'Confirmed', 'Pending', 'Cancelled'].map(s => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${filter === s ? 'bg-marriott-navy text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Booking ID', 'Guest', 'Property', 'Check In', 'Check Out', 'Amount', 'Status', 'Action'].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-gray-400 font-medium text-xs uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                  <td className="py-4 px-4 font-semibold text-marriott-navy">{b.id}</td>
                  <td className="py-4 px-4 text-gray-700">{b.user}</td>
                  <td className="py-4 px-4 text-gray-600 text-xs">{b.hotel}</td>
                  <td className="py-4 px-4 text-gray-500 text-xs">{b.checkIn}</td>
                  <td className="py-4 px-4 text-gray-500 text-xs">{b.checkOut}</td>
                  <td className="py-4 px-4 font-semibold text-gray-700">{b.amount}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLE[b.status]}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    {b.status !== 'Cancelled' && (
                      <button className="text-xs text-red-400 hover:text-red-600 hover:underline transition">Cancel</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-400 mt-4">* Sample data — connect backend to see real bookings</p>
      </div>
    </div>
  );
}
