import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Hotel, CalendarCheck, Users, LogOut, Bell, Settings } from 'lucide-react';
import { logout, getUser } from '../../services/authService';

const NAV = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/hotels', label: 'Hotels', icon: Hotel },
  { to: '/admin/bookings', label: 'Bookings', icon: CalendarCheck },
  { to: '/admin/users', label: 'Users', icon: Users },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex bg-gray-50">

      {/* SIDEBAR */}
      <aside className="w-64 bg-marriott-navy flex flex-col shrink-0 shadow-xl">

        {/* Logo */}
        <div className="px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-marriott-gold rounded flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-lg tracking-wider">M</span>
            </div>
            <div>
              <div className="text-white font-bold text-sm tracking-widest">MARRIOTT</div>
              <div className="text-white/50 text-xs tracking-wide">Admin Portal</div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-marriott-gold text-white shadow-lg shadow-marriott-gold/20'
                    : 'text-white/60 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-4 py-4 border-t border-white/10 space-y-1">
          <div className="px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-marriott-gold/30 rounded-full flex items-center justify-center">
                <span className="text-marriott-gold font-bold text-sm">{user?.name?.charAt(0)}</span>
              </div>
              <div>
                <div className="text-white text-xs font-semibold">{user?.name}</div>
                <div className="text-white/40 text-xs">Administrator</div>
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-sm font-medium text-white/60 hover:bg-white/10 hover:text-white transition"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top Bar */}
        <header className="bg-white border-b border-gray-100 px-8 py-4 flex items-center justify-between shadow-sm">
          <div>
            <h1 className="text-marriott-navy font-bold text-lg tracking-wide">Marriott Admin</h1>
            <p className="text-gray-400 text-xs">Manage your properties and bookings</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 hover:bg-gray-100 rounded-xl transition">
              <Bell size={18} className="text-gray-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-marriott-gold rounded-full"></span>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-xl transition">
              <Settings size={18} className="text-gray-500" />
            </button>
            <div className="w-9 h-9 bg-marriott-navy rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">{user?.name?.charAt(0)}</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
