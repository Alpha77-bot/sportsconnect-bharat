import React from 'react';
import { Zap, Trophy, Flame, Shield, ChevronRight } from 'lucide-react';

export function GullyArenaSplit({ onSelectMode }) {
  return (
    <div className="mb-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* LEFT: GULLY MODE */}
      <div
        onClick={() => onSelectMode && onSelectMode('gully')}
        className="group relative rounded-3xl overflow-hidden min-h-[380px] p-8 sm:p-10 bg-gradient-to-br from-amber-950 via-slate-900 to-[#0A0F1D] text-white border border-amber-500/30 shadow-xl cursor-pointer hover:border-amber-500 transition-all flex flex-col justify-between"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80"
            alt="Gully Pickup Match"
            className="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-black uppercase tracking-wider mb-4">
            <Zap className="w-3.5 h-3.5" /> CASUAL PICKUP & COMMUNITY
          </div>
          <h2 className="text-display-heading text-white tracking-tighter">
            GULLY MODE
          </h2>
          <p className="text-sm text-slate-300 font-medium mt-2 max-w-sm">
            Just want to play? Join instant local pickup games, friendly matches, and emergency player rescues.
          </p>
        </div>

        <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between">
          <div className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">
            ● 14 Pickup Games Open
          </div>
          <span className="btn-primary text-xs py-2.5 px-4 rounded-xl flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            ENTER GULLY <ChevronRight className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* RIGHT: ARENA MODE */}
      <div
        onClick={() => onSelectMode && onSelectMode('arena')}
        className="group relative rounded-3xl overflow-hidden min-h-[380px] p-8 sm:p-10 bg-gradient-to-br from-[#0F172A] via-slate-900 to-[#0A0F1D] text-white border border-slate-700 shadow-xl cursor-pointer hover:border-[#FF5500] transition-all flex flex-col justify-between"
      >
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80"
            alt="Arena Tournament"
            className="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        </div>

        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-black uppercase tracking-wider mb-4">
            <Trophy className="w-3.5 h-3.5" /> COMPETITIVE & LEAGUES
          </div>
          <h2 className="text-display-heading text-white tracking-tighter">
            ARENA MODE
          </h2>
          <p className="text-sm text-slate-300 font-medium mt-2 max-w-sm">
            Ready to compete? Official city leagues, team rankings, Sports Passport achievements, and knockout brackets.
          </p>
        </div>

        <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between">
          <div className="text-xs font-extrabold text-emerald-400 uppercase tracking-wider">
            ● 8 City Leagues Active
          </div>
          <span className="bg-white text-slate-900 hover:bg-slate-100 text-xs font-extrabold py-2.5 px-4 rounded-xl flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            ENTER ARENA <ChevronRight className="w-4 h-4" />
          </span>
        </div>
      </div>

    </div>
  );
}
