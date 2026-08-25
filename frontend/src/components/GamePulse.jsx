import React, { useState, useEffect } from 'react';
import { Flame, Activity } from 'lucide-react';
import { api } from '../api';

export function GamePulse() {
  const [pulseData, setPulseData] = useState({
    football_games: 12,
    cricket_games: 7,
    badminton_courts: 18,
    basketball_games: 3
  });

  useEffect(() => {
    api.getGamePulse()
      .then((data) => setPulseData(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="mb-10">
      <div className="flex items-center gap-2 mb-4">
        <Flame className="w-5 h-5 text-[#FF6B00] animate-bounce" />
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider">
          GAME PULSE — BANGALORE
        </h3>
        <span className="live-dot ml-1" />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl">
            ⚽
          </div>
          <div>
            <p className="text-xs font-black text-slate-900">Football</p>
            <p className="text-[11px] text-slate-500 font-medium">{pulseData.football_games} games happening</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl">
            🏏
          </div>
          <div>
            <p className="text-xs font-black text-slate-900">Cricket</p>
            <p className="text-[11px] text-[#FF6B00] font-bold">{pulseData.cricket_games} looking for players</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl">
            🏸
          </div>
          <div>
            <p className="text-xs font-black text-slate-900">Badminton</p>
            <p className="text-[11px] text-emerald-600 font-bold">{pulseData.badminton_courts} courts available</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl">
            🏀
          </div>
          <div>
            <p className="text-xs font-black text-slate-900">Basketball</p>
            <p className="text-[11px] text-slate-500 font-medium">{pulseData.basketball_games} starting soon</p>
          </div>
        </div>

      </div>
    </div>
  );
}
