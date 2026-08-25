import React from 'react';
import { Clock, MapPin, Users, Flame, ArrowRight } from 'lucide-react';

export function EventPosters({ games, onJoinGame }) {
  const posterBgs = [
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <div className="mb-14">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF5500]/20 text-[#FF5500] border border-[#FF5500]/40 text-xs font-black uppercase tracking-wider mb-2">
            <Flame className="w-3.5 h-3.5" /> LIVE MATCH POSTERS
          </div>
          <h2 className="text-display-heading text-slate-900 tracking-tighter">
            LIVE MATCH POSTERS
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Event-grade match experiences open for player entry tonight across Bangalore.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {games.slice(0, 3).map((g, idx) => {
          const bg = posterBgs[idx % posterBgs.length];
          const spotsLeft = g.required_players - g.current_players;

          return (
            <div
              key={g.game_id}
              className="group relative rounded-3xl overflow-hidden min-h-[420px] p-6 bg-[#0A0F1D] text-white shadow-2xl border border-slate-800 flex flex-col justify-between"
            >
              <img
                src={bg}
                alt={g.title}
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-[#0A0F1D]/50 to-transparent" />

              {/* Top Banner Bar */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="bg-[#FF5500] text-white font-display text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-wider">
                  {g.sport_name}
                </span>
                <span className="bg-slate-900/90 backdrop-blur-md text-amber-400 font-mono text-[11px] font-bold px-3 py-1 rounded-lg border border-slate-700 flex items-center gap-1">
                  <Flame className="w-3 h-3 text-[#FF5500]" /> {spotsLeft} SPOTS LEFT
                </span>
              </div>

              {/* Poster Body */}
              <div className="relative z-10 my-auto py-6">
                <p className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#FF5500]" /> {g.start_time} - {g.end_time}
                </p>

                <h3 className="font-display text-2xl font-black text-white leading-tight uppercase tracking-tight mt-2">
                  {g.title}
                </h3>

                <p className="text-xs text-slate-300 flex items-center gap-1 mt-2 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#FF5500]" /> {g.venue_name}
                </p>
              </div>

              {/* Poster Footer CTA */}
              <div className="relative z-10 pt-4 border-t border-white/20 flex items-center justify-between">
                <div className="text-xs font-bold text-slate-300">
                  <span>{g.current_players}/{g.required_players} Registered</span>
                </div>

                <button
                  onClick={() => onJoinGame && onJoinGame(g)}
                  className="btn-primary text-xs py-2.5 px-5 rounded-xl font-black shadow-lg shadow-[#FF5500]/30 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                >
                  <span>JOIN</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
