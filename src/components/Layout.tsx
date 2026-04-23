import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutGrid, 
  Share2, 
  ShoppingBag, 
  User, 
  Menu, 
  Bell, 
  Settings,
  Tv,
  LogOut
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export default function Layout() {
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const { theme, colors } = useTheme();

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: colors.bg }}>
      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 z-50 border-r" style={{ backgroundColor: colors.surface, borderColor: colors.border }}>
        <div className="px-6 py-8">
          <span className="text-xl font-black tracking-tighter" style={{ color: colors.text }}>FlowCraft AI</span>
        </div>
        
        <div className="flex-1 space-y-1">
          <NavItem to="/dashboard" icon={<LayoutGrid size={20} />} label={t('nav.dashboard')} colors={colors} />
          <NavItem to="/workflows" icon={<Share2 size={20} />} label={t('nav.workflows')} colors={colors} />
          <NavItem to="/marketplace" icon={<ShoppingBag size={20} />} label={t('nav.marketplace')} colors={colors} />
          <NavItem to="/studio" icon={<Tv size={20} />} label={t('nav.studio')} colors={colors} />
        </div>

        <div className="p-6" style={{ backgroundColor: colors.surface, opacity: 0.8 }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full overflow-hidden border flex items-center justify-center" style={{ backgroundColor: colors.glow, borderColor: colors.primary }}>
              {user?.picture ? (
                <img src={user.picture} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <User size={20} style={{ color: colors.primary }} />
              )}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="font-bold text-xs truncate" style={{ color: colors.text }}>{user?.name || 'Director'}</span>
              <span className="text-[10px] uppercase tracking-widest" style={{ color: colors.textSecondary }}>{user?.provider === 'google' ? 'Google Auth' : 'Local Tier'}</span>
            </div>
          </div>
          <div className="space-y-1">
            <NavItem to="/settings" icon={<Settings size={20} />} label={t('nav.settings')} colors={colors} />
            <button 
              onClick={logout}
              className="w-full flex items-center px-6 py-3 transition-all duration-200"
              style={{ color: '#f87171' }}
            >
              <LogOut size={20} className="mr-3" />
              <span>{t('settings.logout') || 'Logout'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        {/* Top App Bar */}
        <header className="sticky top-0 z-40 flex justify-between items-center w-full px-6 py-3 border-b" style={{ backgroundColor: colors.surface, borderColor: colors.border, opacity: 0.95 }}>
          <div className="flex items-center gap-4">
            <button className="md:hidden" style={{ color: colors.primary }}>
              <Menu size={24} />
            </button>
            <span className="md:hidden text-xl font-black tracking-tighter" style={{ color: colors.text }}>FlowCraft AI</span>
            <div className="hidden md:block">
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: colors.primary }}>System Online</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-lg transition-colors" style={{ color: colors.textSecondary }}>
              <Bell size={20} />
            </button>
            <div className="w-8 h-8 rounded-full border flex items-center justify-center" style={{ backgroundColor: colors.glow, borderColor: colors.border }}>
              {user?.picture ? (
                <img src={user.picture} alt="User" />
              ) : (
                <User size={14} style={{ color: colors.primary }} />
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 pb-24 md:pb-8">
          <Outlet />
        </main>

        {/* Mobile Bottom Navigation */}
        <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm z-50 border flex justify-around items-center py-3" style={{ backgroundColor: colors.surface, borderColor: colors.border, opacity: 0.95 }}>
          <MobileNavItem to="/dashboard" icon={<LayoutGrid size={20} />} label={t('nav.dashboard')} colors={colors} />
          <MobileNavItem to="/workflows" icon={<Share2 size={20} />} label={t('nav.workflows')} colors={colors} />
          <MobileNavItem to="/marketplace" icon={<ShoppingBag size={20} />} label={t('nav.marketplace')} colors={colors} />
          <MobileNavItem to="/settings" icon={<Settings size={20} />} label={t('nav.settings')} colors={colors} />
        </nav>
      </div>
    </div>
  );
}

function NavItem({ to, icon, label, colors }: { to: string, icon: React.ReactNode, label: string, colors: any }) {
  return (
    <NavLink 
      to={to}
      className={({ isActive }) => cn(
        "flex items-center px-6 py-3 transition-all duration-200",
        isActive 
          ? "border-l-4 font-semibold" 
          : "hover:bg-white/5"
      )}
      style={({ isActive }) => ({
        color: isActive ? colors.primary : colors.textSecondary,
        borderColor: isActive ? colors.primary : 'transparent',
        backgroundColor: isActive ? `${colors.primary}15` : 'transparent'
      })}
    >
      <span className="mr-3">{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}

function MobileNavItem({ to, icon, label, colors }: { to: string, icon: React.ReactNode, label: string, colors: any }) {
  return (
    <NavLink 
      to={to}
      className={({ isActive }) => cn(
        "flex flex-col items-center justify-center transition-all duration-300",
        isActive ? "scale-110" : ""
      )}
      style={({ isActive }) => ({ 
        color: isActive ? colors.primary : colors.textSecondary 
      })}
    >
      {React.cloneElement(icon as React.ReactElement<any>, { strokeWidth: 2 })}
      <span className="text-[10px] font-bold uppercase tracking-widest mt-1">{label}</span>
    </NavLink>
  );
}