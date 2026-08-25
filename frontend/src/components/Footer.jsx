import React from 'react';
import { Shield, MapPin, Phone, Mail, Globe } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#FF6B00] flex items-center justify-center font-bold text-white text-base">
                🏏
              </div>
              <span className="font-black text-lg text-white">SportsConnect Bharat</span>
            </div>
            <p className="text-xs text-slate-400 font-normal leading-relaxed">
              Discover sports venues, book turfs, and connect with local players near you across India.
            </p>
            <div className="flex items-center gap-2 pt-1 text-xs text-slate-400">
              <span>🇮🇳</span>
              <span>Made for Indian Sports Enthusiasts</span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-3">Product</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Find Players</a></li>
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Discover Venues</a></li>
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Community Games</a></li>
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Tournament Leagues</a></li>
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Court Analytics</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Contact Support</a></li>
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#FF6B00] transition-colors">Partner With Us</a></li>
            </ul>
          </div>

          {/* Support / Contact */}
          <div className="space-y-2 text-xs">
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-3">Customer Support</h4>
            <p className="flex items-center gap-2 text-slate-400">
              <Mail className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>support@sportsconnect.in</span>
            </p>
            <p className="flex items-center gap-2 text-slate-400">
              <Phone className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>+91 1800-SPORTS-BHARAT</span>
            </p>
            <p className="flex items-center gap-2 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>Indiranagar, Bangalore, Karnataka</span>
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© 2026 SportsConnect Bharat. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-400">Privacy</a>
            <a href="#" className="hover:text-slate-400">Terms</a>
            <a href="#" className="hover:text-slate-400">Security</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
