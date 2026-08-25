import React from 'react';
import { Zap, Trophy, Shield, Users, Flame } from 'lucide-react';

export function GullyArenaToggle({ currentMode, setMode }) {
  return (
    <div className="mb-10 bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-lg font-black text-slate-900 tracking-tight">Choose Your Playing Experience</h3>
          <p className="text-xs text-slate-500 font-medium">Switch between casual pickup games and competitive leagues.</p>
        </div>

        <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200 w-full sm:w-auto">
          <button
            onClick={() => setMode('gully')}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
              currentMode === 'gully'
                ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/30'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Zap className="w-4 h-4" /> Gully Mode
          </button>

          <button
            onClick={() => setMode('arena')}
            className={`flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2 ${
              currentMode === 'arena'
                ? 'bg-[#0F172A] text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-400" /> Arena Mode
          </button>
        </div>
      </div>

      {/* Mode Banner Info */}
      <div className={`p-4 rounded-2xl border text-xs flex items-center justify-between ${
        currentMode === 'gully' 
          ? 'bg-amber-50/60 border-amber-200 text-amber-900' 
          : 'bg-slate-900 text-white border-slate-700'
      }`}>
        {currentMode === 'gully' ? (
          <div>
            <span className="font-black text-amber-800 uppercase tracking-wider block mb-0.5">⚡ GULLY MODE ACTIVE</span>
            <span>Casual pickup matches, friendly games, nearby players, and last-minute substitute rescues.</span>
          </div>
        ) : (
          <div>
            <span className="font-black text-amber-400 uppercase tracking-wider block mb-0.5">🏆 ARENA MODE ACTIVE</span>
            <span>Competitive matches, official city leagues, Sports Passport achievements, and leaderboards.</span>
          </div>
        )}
      </div>
    </div>
  );
}
