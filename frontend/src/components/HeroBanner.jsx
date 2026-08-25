import React from 'react';
import { ArrowRight, Trophy, Users, ShieldCheck, MapPin, Zap } from 'lucide-react';

export function HeroBanner({ onExploreVenues, onFindGame }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white shadow-xl mb-10 max-h-[560px]">
      
      {/* Decorative Glow Accents */}
      <div className="absolute top-0 right-1/3 w-80 h-80 bg-[#FF6B00]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* LEFT COLUMN */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Country Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-bold text-slate-200">
            <span>🇮🇳</span>
            <span className="tracking-wide uppercase text-[11px]">SPORTS IN INDIA</span>
          </div>

          {/* Large Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            From <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#F59E0B]">Gully to Stadium</span>
          </h1>

          {/* Supporting Text */}
          <p className="text-lg sm:text-xl font-semibold text-slate-300">
            Find players. Discover venues. Build your game.
          </p>

          <p className="text-xs sm:text-sm text-slate-400 max-w-xl font-normal leading-relaxed">
            India's premier sports-tech platform to book FIFA 7v7 turfs, box cricket grounds, match with nearby players, and balance teams with smart ratings.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onFindGame}
              className="btn-primary text-sm px-6 py-3 font-bold rounded-xl flex items-center gap-2 shadow-lg shadow-[#FF6B00]/30"
            >
              <span>Find a Game</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreVenues}
              className="btn-secondary text-sm px-6 py-3 font-bold rounded-xl border border-slate-600 bg-slate-800/80 text-white hover:bg-slate-800"
            >
              Explore Venues
            </button>
          </div>

          {/* Social Proof Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-700/60 max-w-lg">
            <div>
              <p className="text-xl font-extrabold text-white">12,000+</p>
              <p className="text-[11px] text-slate-400 font-medium">Active Players</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-[#FF6B00]">450+</p>
              <p className="text-[11px] text-slate-400 font-medium">Verified Turfs</p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-emerald-400">98.4%</p>
              <p className="text-[11px] text-slate-400 font-medium">Match Fulfillment</p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN — Visual Sports Graphic Card */}
        <div className="lg:col-span-5 hidden lg:block">
          <div className="relative">
            
            {/* Main Visual Card */}
            <div className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-800/90 shadow-2xl p-4">
              <div className="h-64 rounded-xl overflow-hidden relative bg-gradient-to-tr from-[#0F172A] to-[#1E3A8A] flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80"
                  alt="Sports Turf Arena"
                  className="w-full h-full object-cover opacity-85 hover:scale-105 transition-all duration-500"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />

                {/* Overlay Badge */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-slate-900/90 backdrop-blur-md p-3 rounded-xl border border-slate-700">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#FF6B00] flex items-center justify-center text-white font-bold text-sm">
                      🏏
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">Matchday Live Arena</p>
                      <p className="text-[10px] text-slate-400">Box Cricket & 7v7 Turfs Active</p>
                    </div>
                  </div>
                  <span className="badge-verified">VERIFIED</span>
                </div>
              </div>

              {/* Match Card Preview */}
              <div className="mt-3 p-3 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-white">5v5 Football Turf Match</p>
                  <p className="text-[10px] text-slate-400">ABC Sports Arena • Indiranagar</p>
                </div>
                <span className="bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/40 px-2 py-0.5 rounded text-[10px] font-bold">
                  8/10 Joined
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
