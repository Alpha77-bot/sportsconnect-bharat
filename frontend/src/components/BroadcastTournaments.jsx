import React from 'react';
import { Trophy, Shield, Activity, Swords } from 'lucide-react';

export function BroadcastTournaments({ tournaments }) {
  const t = tournaments && tournaments.length > 0 ? tournaments[0] : {
    title: 'Bangalore Premier Football Cup 2026',
    format: 'Knockout Tournament',
    organizer_name: 'Anita Roy (City Tournaments)'
  };

  return (
    <div className="mb-16 bg-[#0A0F1D] text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
      
      {/* Decorative Stadium Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF5500]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 relative z-10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-500/20 text-amber-400 border border-amber-500/40 text-xs font-black uppercase tracking-wider mb-2">
            <Trophy className="w-3.5 h-3.5" /> SPORTS BROADCAST ARENA
          </div>
          <h2 className="text-display-heading text-white tracking-tighter">
            OFFICIAL CITY LEAGUES
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-medium">
            Live tournament scores, knockout brackets, and official standings.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono font-bold bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 text-amber-400">
          <span className="live-dot" />
          <span>KNOCKOUT STAGE LIVE</span>
        </div>
      </div>

      {/* Broadcast Score Bug Box */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 mb-8 relative z-10 shadow-xl">
        <div className="text-center mb-6">
          <span className="bg-slate-800 text-slate-300 text-[10px] font-mono font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {t.title} • QUARTER FINAL 1
          </span>
        </div>

        {/* Score Bug Display */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
          
          {/* Team 1 */}
          <div className="flex items-center gap-4 text-right">
            <div>
              <h3 className="font-display text-2xl font-black text-white uppercase">INDIRANAGAR STRIKERS</h3>
              <p className="text-xs text-emerald-400 font-bold">Captain: Rahul Sharma</p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-[#FF5500] text-white font-display font-black text-2xl flex items-center justify-center shadow-lg">
              3
            </div>
          </div>

          <div className="font-display font-black text-xl text-slate-500">VS</div>

          {/* Team 2 */}
          <div className="flex items-center gap-4 text-left">
            <div className="w-14 h-14 rounded-2xl bg-slate-800 text-white font-display font-black text-2xl flex items-center justify-center border border-slate-700 shadow-lg">
              1
            </div>
            <div>
              <h3 className="font-display text-2xl font-black text-white uppercase">KORAMANGALA WARRIORS</h3>
              <p className="text-xs text-slate-400 font-bold">Captain: Arjun Verma</p>
            </div>
          </div>

        </div>

        <div className="text-center mt-6 pt-4 border-t border-slate-800 text-xs font-mono font-bold text-slate-400">
          STATUS: <span className="text-emerald-400">FULL TIME</span> • Match MVP: Rahul Sharma (2 Goals)
        </div>
      </div>

    </div>
  );
}
