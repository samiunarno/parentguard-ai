import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ScanLine, 
  CheckSquare, 
  Calendar as CalendarIcon, 
  Briefcase, 
  Users, 
  Settings as SettingsIcon,
  ShieldCheck,
  Bell,
  Search,
  Menu,
  X,
  LogOut,
  ShieldAlert
} from 'lucide-react';
import { useState } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useAuth } from '../context/AuthContext';
import Chatbot from './Chatbot';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Overview', path: '/app/dashboard', icon: LayoutDashboard },
    { name: 'AI Scanner', path: '/app/scanner', icon: ScanLine },
    { name: 'Smart To-Do', path: '/app/tasks', icon: CheckSquare },
    { name: 'Family Calendar', path: '/app/calendar', icon: CalendarIcon },
    { name: 'Digital Backpack', path: '/app/backpack', icon: Briefcase },
    { name: 'Family & Access', path: '/app/family', icon: Users },
    { name: 'Settings', path: '/app/settings', icon: SettingsIcon },
  ];

  if (user?.role === 'admin' || user?.email === 'attendantarno@gmail.com') {
    navItems.push({ name: 'Admin', path: '/app/admin', icon: ShieldAlert });
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userInitials = user?.name ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'U';

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans text-[#111111] flex selection:bg-black selection:text-white">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-[#F5F5F5] border-r border-[#E5E5E5] text-[#333333] h-screen sticky top-0">
        <div className="h-16 flex items-center px-6 border-b border-[#E5E5E5] bg-white">
          <div className="w-6 h-6 rounded bg-black flex items-center justify-center mr-2 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-[14px] font-semibold text-black tracking-tight">ParentGuard</span>
        </div>
        
        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-0.5">
          <p className="px-3 text-[10px] font-mono text-[#999999] uppercase tracking-widest mb-3">Main Menu</p>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center px-3 py-2 text-[13px] font-medium rounded-lg transition-all duration-200 group",
                  isActive 
                    ? "bg-white text-black shadow-sm border border-[#E5E5E5]" 
                    : "text-[#666666] hover:bg-[#EBEBEB] hover:text-black border border-transparent"
                )}
              >
                <Icon className={cn("w-4 h-4 mr-3 transition-colors", isActive ? "text-black" : "text-[#999999] group-hover:text-black")} />
                {item.name}
              </Link>
            );
          })}
        </div>
        
        <div className="p-4 border-t border-[#E5E5E5] bg-[#F5F5F5]">
          <div className="flex items-center justify-between gap-3 p-2 rounded-lg hover:bg-[#EBEBEB] transition-colors cursor-pointer border border-transparent group">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-full bg-white border border-[#E5E5E5] flex items-center justify-center text-black font-mono text-[11px] shadow-sm flex-shrink-0">
                {userInitials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-black truncate">{user?.name || 'User'}</p>
                <p className="text-[11px] text-[#666666] truncate">{user?.email || 'user@example.com'}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="p-1.5 text-[#999999] hover:text-red-600 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
              title="Log out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-[#F5F5F5] border-r border-[#E5E5E5]">
            <div className="absolute top-0 right-0 -mr-12 pt-4">
              <button
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-black"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>
            <div className="h-16 flex items-center px-6 border-b border-[#E5E5E5] bg-white">
              <ShieldCheck className="w-6 h-6 text-black mr-2" />
              <span className="text-[15px] font-semibold text-black tracking-tight">ParentGuard</span>
            </div>
            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center px-4 py-3 text-[14px] font-medium rounded-lg transition-colors border",
                      isActive ? "bg-white text-black shadow-sm border-[#E5E5E5]" : "text-[#666666] hover:bg-[#EBEBEB] hover:text-black border-transparent"
                    )}
                  >
                    <Icon className="w-5 h-5 mr-4" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#FAFAFA]">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-[#E5E5E5] flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30">
          <div className="flex items-center flex-1">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden p-2 rounded-md text-[#666666] hover:text-black hover:bg-[#F5F5F5] focus:outline-none mr-4"
            >
              <Menu className="h-5 w-5" />
            </button>
            
            <div className="hidden sm:flex max-w-md w-full relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-[#999999]" />
              </div>
              <input
                type="text"
                className="block w-full pl-9 pr-3 py-1.5 border border-[#E5E5E5] rounded-md leading-5 bg-[#FAFAFA] placeholder-[#999999] focus:outline-none focus:bg-white focus:ring-1 focus:ring-black focus:border-black sm:text-[13px] transition-colors"
                placeholder="Search tasks, events, or documents..."
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-[#666666] hover:text-black hover:bg-[#F5F5F5] rounded-md transition-colors">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 block h-1.5 w-1.5 rounded-full bg-red-500 ring-2 ring-white" />
            </button>
            <div className="md:hidden w-8 h-8 rounded-full bg-white border border-[#E5E5E5] flex items-center justify-center text-black font-mono text-[11px] shadow-sm">
              {userInitials}
            </div>
            <button 
              onClick={handleLogout}
              className="md:hidden p-2 text-[#666666] hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 sm:p-8">
          <div className="max-w-5xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
      
      {/* AI Chatbot */}
      <Chatbot />
    </div>
  );
}
