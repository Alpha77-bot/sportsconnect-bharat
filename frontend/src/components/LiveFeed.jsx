import React from 'react';
import { Flame, Zap, Trophy, Users, Activity, PlusCircle } from 'lucide-react';

export function LiveFeed() {
  const events = [
    { type: 'spots', text: '🔥 2 spots left in 5v5 Football', loc: 'Indiranagar • 7:00 PM', icon: Flame, color: 'text-amber-500 bg-amber-50' },
    { type: 'game', text: '🏸 New game created: Badminton Singles', loc: 'HSR Layout • 8:30 PM', icon: PlusCircle, color: 'text-emerald-600 bg-emerald-50' },
    { type: 'challenge', text: '⚡ Team challenge: Street Kings challenged Bangalore United', loc: 'Koramangala Turf', icon: Zap, color: 'text-purple-600 bg-purple-50' },
    { type: 'league', text: '🏆 Tournament registration opened: Bangalore Premier League', loc: '32 Teams Max', icon: Trophy, color: 'text-blue-600 bg-blue-50' },
    { type: 'players', text: '👋 4 players joined Koramangala Box Cricket Game', loc: 'Starts in 45m', icon: Users, color: 'text-[#FF6B00] bg-orange-50' }
  ];

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
          <span>WHAT'S HAPPENING AROUND YOU</span>
          <span className="live-dot" />
        </h3>
        <span className="text-xs text-slate-400 font-bold">Real-time Social Activity Feed</span>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
        {events.map((ev, idx) => {
          const Icon = ev.icon;
          return (
            <div
              key={idx}
              className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-xs shrink-0 flex items-center gap-3 min-w-[280px] sm:min-w-[320px] hover:border-slate-300 transition-all"
            >
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold shrink-0 ${ev.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900 leading-snug">{ev.text}</p>
                <p className="text-[10px] text-slate-500 font-medium">{ev.loc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
