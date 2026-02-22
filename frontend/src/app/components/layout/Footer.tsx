import React from 'react';
import { Link } from 'react-router';

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#EAF6F5] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2FA7A0] to-[#2C3E50] flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="font-poppins font-bold text-xl text-[#2C3E50]">Flavor Fit</span>
            </Link>
            <p className="text-[#6C7A89] text-sm mt-4 max-w-xs">
              Personalized Meals. Smarter Care. Revolutionizing healthcare nutrition with AI-driven insights.
            </p>
          </div>
          
          <div>
            <h3 className="font-poppins font-semibold text-[#2C3E50] mb-4">Product</h3>
            <ul className="space-y-2">
              <li><Link to="/features" className="text-[#6C7A89] hover:text-[#2FA7A0] transition-colors text-sm">Features</Link></li>
              <li><Link to="/about" className="text-[#6C7A89] hover:text-[#2FA7A0] transition-colors text-sm">About Us</Link></li>
              <li><Link to="/sora" className="text-[#6C7A89] hover:text-[#2FA7A0] transition-colors text-sm">Sora AI</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-poppins font-semibold text-[#2C3E50] mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link to="/reports" className="text-[#6C7A89] hover:text-[#2FA7A0] transition-colors text-sm">Waste Reports</Link></li>
              <li><Link to="/medical" className="text-[#6C7A89] hover:text-[#2FA7A0] transition-colors text-sm">Medical Analysis</Link></li>
              <li><Link to="/contact" className="text-[#6C7A89] hover:text-[#2FA7A0] transition-colors text-sm">Support</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-poppins font-semibold text-[#2C3E50] mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="text-[#6C7A89] text-sm">support@flavorfit.com</li>
              <li className="text-[#6C7A89] text-sm">+1 (555) 123-4567</li>
              <li className="text-[#6C7A89] text-sm">123 Health Way, Wellness City</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#EAF6F5] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#6C7A89] text-sm">© 2026 Flavor Fit. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-[#6C7A89] hover:text-[#2FA7A0] text-sm">Privacy Policy</Link>
            <Link to="/terms" className="text-[#6C7A89] hover:text-[#2FA7A0] text-sm">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
