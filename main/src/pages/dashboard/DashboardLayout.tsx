import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  Hexagon, LayoutDashboard, Headphones, Target, Share2,
  BarChart3, Settings, ChevronLeft, ChevronRight, LogOut
} from 'lucide-react';

const navItems = [
  { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/dashboard' },
  { icon: <Headphones size={20} />, label: 'CustomerOS', path: '/dashboard/customer-os' },
  { icon: <Target size={20} />, label: 'LeadOS', path: '/dashboard/lead-os' },
  { icon: <Share2 size={20} />, label: 'SocialOS', path: '/dashboard/social-os' },
  { icon: <BarChart3 size={20} />, label: 'AnalyticsOS', path: '/dashboard/analytics-os' },
  {
    icon: <Hexagon size={20} />, label: 'NexusCore', path: '#',
    badge: 'Soon', disabled: true
  },
  { icon: <Settings size={20} />, label: 'Settings', path: '/dashboard/settings' },
];

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <div className="flex h-screen bg-[#080C14] overflow-hidden">
      {/* Sidebar */}
      <aside className={`flex flex-col border-r border-white/[0.06] bg-[#0A0F18] transition-all duration-300 ${
        collapsed ? 'w-[72px]' : 'w-[260px]'
      }`}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-5 h-[72px] border-b border-white/[0.04]">
          <div className="relative flex-shrink-0">
            <Hexagon className="w-7 h-7 text-[#00E5FF]" strokeWidth={2} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-[#00E5FF] rounded-full" />
            </div>
          </div>
          {!collapsed && <span className="font-syne font-bold text-white text-lg">NexusOps</span>}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item, i) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={i}
                to={item.disabled ? '#' : item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group relative ${
                  item.disabled
                    ? 'text-gray-600 cursor-not-allowed'
                    : isActive
                    ? 'bg-[#00E5FF]/10 text-[#00E5FF]'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {!collapsed && (
                  <>
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-gray-500">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="border-t border-white/[0.04] p-3">
          {!collapsed ? (
            <div className="flex items-center gap-3 px-3 py-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00E5FF]/20 to-[#FFB800]/20 flex items-center justify-center flex-shrink-0">
                <span className="font-syne font-bold text-sm">AR</span>
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">Alex Rivera</p>
                <p className="text-xs text-gray-500">Growth Plan</p>
              </div>
              <Link to="/" className="ml-auto text-gray-500 hover:text-gray-300">
                <LogOut size={16} />
              </Link>
            </div>
          ) : (
            <div className="flex justify-center py-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00E5FF]/20 to-[#FFB800]/20 flex items-center justify-center">
                <span className="font-syne font-bold text-xs">AR</span>
              </div>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-full flex items-center justify-center gap-2 mt-2 py-2 text-gray-500 hover:text-gray-300 text-xs transition-colors"
          >
            {collapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /> <span>Collapse</span></>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
