import React from 'react';
import { Link, useLocation } from 'react-router';
import { cn } from '../../../lib/utils';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Features', path: '/features' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#EAF6F5] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2FA7A0] to-[#2C3E50] flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="font-poppins font-bold text-2xl text-[#2C3E50]">Flavor Fit</span>
            </Link>
          </div>
          
          <div className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "font-inter text-sm font-medium transition-colors hover:text-[#2FA7A0]",
                  location.pathname === link.path ? "text-[#2FA7A0]" : "text-[#6C7A89]"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 ml-4">
              <Link 
                to="/login"
                className="font-inter text-sm font-medium text-[#2FA7A0] hover:text-[#2C3E50] px-4 py-2 border border-[#2FA7A0] rounded-full hover:bg-[#EAF6F5] transition-colors"
              >
                Login
              </Link>
              <Link 
                to="/signup"
                className="font-inter text-sm font-medium text-white bg-[#F4A261] hover:bg-[#e08e4d] px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-all"
              >
                Get Started
              </Link>
            </div>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-[#6C7A89] hover:text-[#2FA7A0] focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-[#EAF6F5]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "block px-3 py-2 rounded-md text-base font-medium",
                  location.pathname === link.path 
                    ? "text-[#2FA7A0] bg-[#EAF6F5]" 
                    : "text-[#6C7A89] hover:text-[#2FA7A0] hover:bg-[#EAF6F5]"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="mt-4 flex flex-col space-y-2 px-3">
              <Link 
                to="/login"
                className="w-full text-center font-inter text-sm font-medium text-[#2FA7A0] border border-[#2FA7A0] rounded-full py-2 hover:bg-[#EAF6F5]"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
              <Link 
                to="/signup"
                className="w-full text-center font-inter text-sm font-medium text-white bg-[#F4A261] rounded-full py-2 hover:bg-[#e08e4d]"
                onClick={() => setIsOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
