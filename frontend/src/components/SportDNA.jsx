import React from 'react';
import { Shield, Zap, Activity, CheckCircle2 } from 'lucide-react';

export function SportDNA({ user }) {
  return (
    <div className="mb-12 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>🧬 YOUR SPORT DNA</span>
            <span className="badge-saffron">Player Archetype Index</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">Calculated from your match history, player feedback, and win statistics.</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-xl border border-emerald-200">
          <Shield className="w-4 h-4 text-emerald-600" />
          <span>96% Trust Score</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Sport Affinity Percentages */}
        <div className="space-y-4">
          <p className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Sport Affinity & Play Volume</p>
          
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-800 mb-1">
                <span>⚽ FOOTBALL</span>
                <span className="text-[#FF6B00]">82% Affinity</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-[#FF6B00] h-full rounded-full" style={{ width: '82%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-800 mb-1">
                <span>🏏 CRICKET</span>
                <span className="text-amber-500">61% Affinity</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: '61%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-800 mb-1">
                <span>🏸 BADMINTON</span>
                <span className="text-emerald-600">44% Affinity</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '44%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Archetype Metrics */}
        <div className="space-y-4">
          <p className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Play Style & Team Role</p>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase">PLAY STYLE</p>
              <p className="text-sm font-extrabold text-slate-900 mt-1">Aggressive Playmaker</p>
              <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                <div className="bg-[#FF6B00] h-full rounded-full" style={{ width: '85%' }} />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase">TEAM ROLE</p>
              <p className="text-sm font-extrabold text-slate-900 mt-1">Tactical Defender</p>
              <div className="w-full bg-slate-200 rounded-full h-1.5 mt-2">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '75%' }} />
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase">CONSISTENCY</p>
              <p className="text-sm font-extrabold text-emerald-600 mt-1">Excellent (94%)</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 uppercase">FAIR PLAY</p>
              <p className="text-sm font-extrabold text-[#FF6B00] mt-1">★ 4.9 Sportsmanship</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
