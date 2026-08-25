import React from 'react';
import { Play, ArrowRight, Activity, Flame, Shield, MapPin } from 'lucide-react';

export function CinematicHero({ onFindGame, onExploreSportsCity }) {
  return (
    <div className="relative min-h-[85vh] rounded-3xl overflow-hidden bg-[#0A0F1D] text-white border border-slate-800 shadow-2xl mb-12 flex flex-col justify-between p-6 sm:p-12">
      
      {/* Full-bleed Dark Sports Media Photography Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1600&q=80"
          alt="SportsConnect Stadium"
          className="w-full h-full object-cover object-center opacity-40 scale-105 hover:scale-100 transition-transform duration-1000"
        />
        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F1D] via-[#0A0F1D]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-transparent to-transparent" />
      </div>

      {/* Top Live Ticker Badge Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-xs font-extrabold uppercase tracking-wider">
          <span className="live-dot" />
          <span>SPORTSCONNECT BHARAT • LIVE ECOSYSTEM</span>
        </div>

        {/* Live Counters */}
        <div className="flex items-center gap-4 text-xs font-mono font-bold text-slate-300 bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-slate-800">
          <span className="flex items-center gap-1.5"><span className="text-[#FF5500]">●</span> 24 Games Happening</span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="hidden sm:flex items-center gap-1.5"><span className="text-amber-400">●</span> 8 Tournaments</span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="hidden md:flex items-center gap-1.5"><span className="text-emerald-400">●</span> 142 Players Online</span>
        </div>
      </div>

      {/* Center Hero Content with Oversized Display Typography */}
      <div className="relative z-10 my-auto py-12 max-w-4xl">
        <div className="space-y-2">
          <div className="inline-block px-3 py-1 rounded bg-[#FF5500]/20 text-[#FF5500] border border-[#FF5500]/40 text-xs font-black tracking-widest uppercase mb-2">
            🇮🇳 YOUR GULLY. YOUR GAME. YOUR PEOPLE.
          </div>

          <h1 className="text-display-giant text-white leading-none tracking-tighter">
            FROM GULLY <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5500] via-amber-400 to-[#FF5500]">
              TO STADIUM
            </span>
          </h1>

          <p className="text-lg sm:text-2xl text-slate-300 font-medium tracking-tight pt-4 max-w-2xl">
            Find your next match. Find compatible players. Reserve verified pitches across Bangalore.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-8">
          <button
            onClick={onFindGame}
            className="btn-primary text-base py-4 px-8 rounded-2xl font-black shadow-xl shadow-[#FF5500]/40 flex items-center justify-center gap-3 group"
          >
            <span>PLAY NOW</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onExploreSportsCity}
            className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/20 text-base py-4 px-8 rounded-2xl font-extrabold flex items-center justify-center gap-2 transition-all"
          >
            <MapPin className="w-5 h-5 text-[#FF5500]" />
            <span>EXPLORE SPORTS CITY</span>
          </button>
        </div>
      </div>

      {/* Bottom Live Activity Strip */}
      <div className="relative z-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400 font-medium">
        <div className="flex items-center gap-3">
          <Shield className="w-4 h-4 text-emerald-400" />
          <span>Rule-Based Player Chemistry • Automated Team Balancing • Zero AI Predictions</span>
        </div>

        <div className="text-slate-300 font-bold uppercase tracking-wider flex items-center gap-1">
          <span>Bangalore Sports Network</span>
          <span className="text-[#FF5500]">→</span>
        </div>
      </div>

    </div>
  );
}
