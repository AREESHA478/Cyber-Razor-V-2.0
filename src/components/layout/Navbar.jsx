import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Search,
  Menu,
  LogOut,
  User,
  Clock,
  ChevronDown,
  Shield,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { useClock } from '../../hooks/useClock';
import { ROLES } from '../../utils/formatters';

export default function Navbar({ onOpenMobileMenu }) {
  const navigate = useNavigate();
  const { user, switchRole, logout } = useAuth();
  const { notifications, unreadCount, markAsRead } = useNotifications();
  const { formattedDate, formattedTime } = useClock();

  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const target =
      user?.role === ROLES.RESPONDER ? '/app/incidents' : '/app/monitoring';
    navigate(`${target}?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery('');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="no-print sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-white/8 bg-[#08090F]/90 px-4 backdrop-blur-md sm:px-6">
      {/* Left: Mobile Menu & Search */}
      <div className="flex flex-1 items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="rounded-lg border border-white/10 p-2 text-[#9298AC] hover:text-white lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <form onSubmit={handleSearchSubmit} className="relative hidden w-full max-w-md sm:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9298AC]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events, hostnames, MITRE IDs (Press Enter)..."
            className="w-full rounded-lg border border-white/10 bg-[#111522] py-1.5 pl-9 pr-3 text-sm text-white placeholder-[#9298AC] focus:border-[#3988FF] focus:outline-none"
          />
        </form>
      </div>

      {/* Right: Clock, Notifications, Profile */}
      <div className="flex items-center gap-3">
        {/* Live Date & Time */}
        <div className="hidden items-center gap-2 rounded-lg border border-white/8 bg-[#111522] px-3 py-1.5 text-xs md:flex">
          <Clock className="h-3.5 w-3.5 text-[#3988FF]" />
          <span className="text-[#9298AC]">{formattedDate}</span>
          <span className="font-mono font-semibold text-white">{formattedTime}</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotifOpen((v) => !v);
              setProfileOpen(false);
            }}
            className="relative rounded-lg border border-white/10 bg-[#111522] p-2 text-[#9298AC] hover:text-white transition-colors"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F05268] text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-white/10 bg-[#111522] p-3 shadow-2xl shadow-black/70">
              <div className="flex items-center justify-between border-b border-white/8 pb-2">
                <span className="text-xs font-semibold text-white">Recent Notifications</span>
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen(false);
                    navigate('/app/notifications');
                  }}
                  className="text-[11px] font-medium text-[#3988FF] hover:underline"
                >
                  View all
                </button>
              </div>
              <div className="mt-2 max-h-64 space-y-2 overflow-y-auto">
                {notifications.slice(0, 4).map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => markAsRead(n.id)}
                    className={`w-full rounded-lg border p-2.5 text-left transition-colors ${
                      n.read
                        ? 'border-white/5 bg-[#191F30]/50 opacity-75'
                        : 'border-[#3988FF]/30 bg-[#191F30]'
                    }`}
                  >
                    <p className="text-xs font-semibold text-white">{n.title}</p>
                    <p className="mt-0.5 text-[11px] text-[#9298AC] line-clamp-2">{n.message}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((v) => !v);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#111522] px-2.5 py-1.5 hover:border-[#3988FF]/40 transition-colors"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#5538DB] to-[#3988FF] text-xs font-bold text-white">
              {user?.avatarInitials || 'CR'}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold text-white leading-none">{user?.name}</p>
              <p className="mt-0.5 text-[10px] text-[#3988FF] leading-none">{user?.role}</p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-[#9298AC]" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-60 rounded-xl border border-white/10 bg-[#111522] p-2 shadow-2xl shadow-black/70">
              <div className="border-b border-white/8 px-3 py-2">
                <p className="text-xs font-semibold text-white">{user?.name}</p>
                <p className="text-[11px] text-[#9298AC] truncate">{user?.email}</p>
              </div>

              <div className="border-b border-white/8 py-2 px-2">
                <p className="mb-1 px-1 text-[10px] font-semibold uppercase tracking-wider text-[#9298AC]">
                  Switch Demo Role
                </p>
                {[ROLES.ADMIN, ROLES.ANALYST, ROLES.RESPONDER].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      switchRole(r);
                      setProfileOpen(false);
                    }}
                    className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-xs ${
                      user?.role === r
                        ? 'bg-[#5538DB]/25 text-white font-semibold'
                        : 'text-[#9298AC] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Shield className="h-3.5 w-3.5 text-[#3988FF]" />
                    {r}
                  </button>
                ))}
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate('/app/settings');
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-[#9298AC] hover:bg-white/5 hover:text-white"
                >
                  <User className="h-3.5 w-3.5" />
                  Profile &amp; Settings
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-[#F05268] hover:bg-[#F05268]/10"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
