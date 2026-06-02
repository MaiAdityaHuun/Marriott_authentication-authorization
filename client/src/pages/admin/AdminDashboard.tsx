import { Hotel, CalendarCheck, Users, TrendingUp, ArrowUpRight } from 'lucide-react';

const STATS = [
  { label: 'Total Hotels', value: '173', change: '+2 this month', icon: Hotel, color: 'bg-blue-500', light: 'bg-blue-50', text: 'text-blue-500' },
  { label: 'Total Bookings', value: '—', change: 'Connect backend', icon: CalendarCheck, color: 'bg-emerald-500', light: 'bg-emerald-50', text: 'text-emerald-500' },
  { label: 'Registered Users', value: '—', change: 'Connect backend', icon: Users, color: 'bg-violet-500', light: 'bg-violet-50', text: 'text-violet-500' },
  { label: 'Revenue', value: '—', change: 'Connect backend', icon: TrendingUp, color: 'bg-marriott-gold', light: 'bg-yellow-50', text: 'text-yellow-600' },
];

const RECENT = [
  { id: 'BK001', user: 'Rahul Sharma', hotel: 'JW Marriott Mumbai', checkIn: '2026-06-05', amount: '₹45,000', status: 'Confirmed' },
  { id: 'BK002', user: 'Priya Singh', hotel: 'Westin Chennai', checkIn: '2026-06-08', amount: '₹28,000', status: 'Pending' },
  { id: 'BK003', user: 'Amit Patel', hotel: 'Sheraton Hyderabad', checkIn: '2026-06-10', amount: '₹32,000', status: 'Confirmed' },
  { id: 'BK004', user: 'Sneha Verma', hotel: 'Courtyard Bengaluru', checkIn: '2026-06-12', amount: '₹18,000', status: 'Cancelled' },
];

const STATUS_STYLE: Record<string, string> = {
  Confirmed: 'bg-emerald-100 text-emerald-700',
  Pending: 'bg-amber-100 text-amber-700',
  Cancelled: 'bg-red-100 text-red-600',
};

export default function AdminDashboard() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-marriott-navy">Dashboard</h2>
        <p className="text-gray-500 text-sm mt-1">Overview of Marriott India operations</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {STATS.map(({ label, value, change, icon: Icon, color, light, text }) => (
          <div key={label} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-11 h-11 ${light} rounded-xl flex items-center justify-center`}>
                <Icon size={20} className={text} />
              </div>
              <ArrowUpRight size={16} className="text-gray-300" />
            </div>
            <div className="text-3xl font-bold text-marriott-navy mb-1">{value}</div>
            <div className="text-gray-500 text-xs font-medium">{label}</div>
            <div className="text-gray-400 text-xs mt-1">{change}</div>
          </div>
        ))}
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-semibold text-marriott-navy">Recent Bookings</h3>
          <span className="text-xs text-marriott-gold font-medium cursor-pointer hover:underline">View all →</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-50">
                <th className="text-left py-3 px-6 text-gray-400 font-medium text-xs uppercase tracking-wider">Booking ID</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium text-xs uppercase tracking-wider">Guest</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium text-xs uppercase tracking-wider">Property</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium text-xs uppercase tracking-wider">Check In</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium text-xs uppercase tracking-wider">Amount</th>
                <th className="text-left py-3 px-4 text-gray-400 font-medium text-xs uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {RECENT.map((b) => (
                <tr key={b.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                  <td className="py-4 px-6 font-semibold text-marriott-navy">{b.id}</td>
                  <td className="py-4 px-4 text-gray-700">{b.user}</td>
                  <td className="py-4 px-4 text-gray-600">{b.hotel}</td>
                  <td className="py-4 px-4 text-gray-500">{b.checkIn}</td>
                  <td className="py-4 px-4 font-semibold text-gray-700">{b.amount}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${STATUS_STYLE[b.status]}`}>
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 border-t border-gray-50">
          <p className="text-xs text-gray-400">* Sample data — connect backend to see real bookings</p>
        </div>
      </div>
    </div>
  );
}
