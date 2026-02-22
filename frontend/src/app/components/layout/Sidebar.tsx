import React, { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { 
  Home, 
  Calendar, 
  FileText, 
  Settings, 
  Users, 
  ShoppingBag, 
  BarChart2, 
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { cn } from '../../../lib/utils';

interface SidebarProps {
  role: 'resident' | 'staff';
}

export function Sidebar({ role }: SidebarProps) {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const residentLinks = [
    { name: 'Dashboard', path: '/resident/dashboard', icon: Home },
    { name: 'Meal Plan', path: '/resident/meals', icon: Calendar },
    { name: 'Medical Reports', path: '/resident/medical', icon: FileText },
    { name: 'Preferences', path: '/resident/preferences', icon: Settings },
  ];

  const staffLinks = [
    { name: 'Dashboard', path: '/staff/dashboard', icon: Home },
    { name: 'Residents', path: '/staff/residents', icon: Users },
    { name: 'Inventory', path: '/staff/inventory', icon: ShoppingBag },
    { name: 'Reports', path: '/staff/reports', icon: BarChart2 },
  ];

  const links = role === 'resident' ? residentLinks : staffLinks;

  return (
    <>
      {/* Mobile Toggle */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-white z-40 border-b border-gray-200 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2FA7A0] to-[#2C3E50] flex items-center justify-center">
            <span className="text-white font-bold text-lg">F</span>
          </div>
          <span className="font-poppins font-bold text-xl text-[#2C3E50]">Flavor Fit</span>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="text-[#2C3E50]">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Sidebar */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-[#EAF6F5] transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:h-screen flex flex-col",
        isOpen ? "translate-x-0" : "-translate-x-full pt-16 md:pt-0"
      )}>
        <div className="p-6 hidden md:flex items-center gap-2 border-b border-[#EAF6F5]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2FA7A0] to-[#2C3E50] flex items-center justify-center">
            <span className="text-white font-bold text-lg">F</span>
          </div>
          <span className="font-poppins font-bold text-xl text-[#2C3E50]">Flavor Fit</span>
        </div>

        <div className="flex-1 py-6 overflow-y-auto">
          <div className="px-4 mb-2 text-xs font-semibold text-[#6C7A89] uppercase tracking-wider">
            Menu
          </div>
          <nav className="space-y-1 px-2">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-colors",
                    isActive
                      ? "bg-[#EAF6F5] text-[#2FA7A0]"
                      : "text-[#6C7A89] hover:bg-[#F8FAFC] hover:text-[#2C3E50]"
                  )}
                >
                  <Icon className={cn("mr-3 h-5 w-5", isActive ? "text-[#2FA7A0]" : "text-[#94A3B8] group-hover:text-[#6C7A89]")} />
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-[#EAF6F5]">
          <Link
            to="/login"
            className="flex items-center px-4 py-3 text-sm font-medium text-[#6C7A89] hover:text-red-500 rounded-xl hover:bg-red-50 transition-colors"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Sign Out
          </Link>
        </div>
      </div>
      
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
