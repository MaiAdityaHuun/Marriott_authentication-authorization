import { useState } from 'react';
import { Search, Ban, Trash2, ShieldCheck } from 'lucide-react';

const USERS = [
  { id: 'U001', name: 'Rahul Sharma', email: 'rahul@example.com', bookings: 3, joined: '2026-01-15', role: 'user', status: 'Active' },
  { id: 'U002', name: 'Priya Singh', email: 'priya@example.com', bookings: 1, joined: '2026-02-20', role: 'user', status: 'Active' },
  { id: 'U003', name: 'Amit Patel', email: 'amit@example.com', bookings: 5, joined: '2026-03-10', role: 'user', status: 'Blocked' },
  { id: 'U004', name: 'Sneha Verma', email: 'sneha@example.com', bookings: 2, joined: '2026-04-05', role: 'user', status: 'Active' },
  { id: 'U005', name: 'Aditya Kumar', email: 'aditya2026@gmail.com', bookings: 0, joined: '2026-06-01', role: 'admin', status: 'Active' },
];

const COLORS = ['bg-marriott-navy', 'bg-violet-600', 'bg-emerald-600', 'bg-amber-500', 'bg-rose-500'];

export default function AdminUsers() {
  const [search, setSearch] = useState('');

  const filtered = USERS.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-marriott-navy">Users</h2>
        <p className="text-gray-500 text-sm mt-1">Manage all registered users</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="relative mb-6">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-marriott-navy/20"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['User', 'Email', 'Role', 'Bookings', 'Joined', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left py-3 px-4 text-gray-400 font-medium text-xs uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((user, i) => (
                <tr key={user.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 ${COLORS[i % COLORS.length]} rounded-full flex items-center justify-center shrink-0`}>
                        <span className="text-white font-bold text-sm">{user.name.charAt(0)}</span>
                      </div>
                      <span className="font-semibold text-marriott-navy">{user.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-500 text-xs">{user.email}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${user.role === 'admin' ? 'bg-marriott-navy text-white' : 'bg-gray-100 text-gray-600'}`}>
                      {user.role === 'admin' ? (
                        <span className="flex items-center gap-1"><ShieldCheck size={11} /> Admin</span>
                      ) : 'User'}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{user.bookings}</td>
                  <td className="py-4 px-4 text-gray-400 text-xs">{user.joined}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${user.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-600'}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    {user.role !== 'admin' && (
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 hover:bg-amber-50 text-amber-400 hover:text-amber-600 rounded-lg transition" title="Block">
                          <Ban size={14} />
                        </button>
                        <button className="p-1.5 hover:bg-red-50 text-red-400 hover:text-red-600 rounded-lg transition" title="Delete">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-400 mt-4">* Sample data — connect backend to see real users</p>
      </div>
    </div>
  );
}
