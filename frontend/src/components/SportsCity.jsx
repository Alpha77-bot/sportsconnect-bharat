import React, { useState } from 'react';
import { MapPin, Flame, Zap, Activity, Users, ChevronRight } from 'lucide-react';

export function SportsCity({ onSelectArea }) {
  const neighborhoods = [
    { name: 'INDIRANAGAR', status: '🔥 Most Active', games: 14, courts: 18, sport: '⚽ Football & 🏸 Badminton' },
    { name: 'KORAMANGALA', status: '⚡ 8 Games Tonight', games: 8, courts: 12, sport: '🏀 Basketball & 🏏 Cricket' },
    { name: 'HSR LAYOUT', status: '🏸 12 Courts Open', games: 11, courts: 16, sport: '🏸 Badminton & ⚽ Football' },
    { name: 'WHITEFIELD', status: '🏏 10 Pickup Games', games: 10, courts: 14, sport: '🎾 Tennis & ⚽ Football' },
    { name: 'JAYANAGAR', status: '⭐ Heritage Sports', games: 6, courts: 10, sport: '🏀 Basketball & 🏸 Badminton' },
    { name: 'MALLESHWARAM', status: '🏆 League Hub', games: 9, courts: 11, sport: '🏏 Box Cricket & 🎾 Tennis' }
  ];

  return (
    <div className="mb-12 bg-[#0F172A] text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden border border-slate-800">
      
      {/* Decorative Radial Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6B00]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 relative z-10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/40 text-xs font-bold mb-2">
            <Activity className="w-3.5 h-3.5 animate-pulse" />
            <span>BANGALORE DIGITAL SPORTS CITY</span>
          </div>
          <h2 className="text-3xl font-black tracking-tight text-white">SPORTS CITY</h2>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            Live sports activity map across 20+ Bangalore neighborhoods.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono font-bold bg-slate-800 px-4 py-2 rounded-xl border border-slate-700">
          <span className="live-dot" />
          <span>24 Active Sports Hubs</span>
        </div>
      </div>

      {/* Visual Activity Map Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 relative z-10">
        {neighborhoods.map((area, idx) => (
          <div
            key={idx}
            onClick={() => onSelectArea && onSelectArea(area.name)}
            className="bg-slate-800/90 border border-slate-700 rounded-2xl p-5 hover:border-[#FF6B00] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-black text-white text-sm tracking-wider flex items-center gap-1.5 group-hover:text-[#FF6B00] transition-colors">
                  <MapPin className="w-4 h-4 text-[#FF6B00]" />
                  <span>{area.name}</span>
                </span>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-slate-900 text-amber-400 border border-slate-700">
                  {area.status}
                </span>
              </div>

              <p className="text-xs text-slate-400 font-medium mb-3">{area.sport}</p>
            </div>

            <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-300 font-bold">
              <span>{area.games} Active Matches</span>
              <span className="flex items-center gap-1 text-[#FF6B00] group-hover:translate-x-1 transition-transform">
                Explore <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
