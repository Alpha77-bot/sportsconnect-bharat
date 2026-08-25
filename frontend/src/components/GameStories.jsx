import React from 'react';
import { Clock, MapPin, Users, ChevronRight, Flame } from 'lucide-react';

export function GameStories({ games, onJoinGame }) {
  const storyBackgrounds = [
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80'
  ];

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>📸 Live Game Stories</span>
            <span className="badge-saffron">Trending Pickup Matches</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">Full-bleed event experiences happening tonight in Bangalore.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {games.slice(0, 3).map((game, idx) => {
          const bg = storyBackgrounds[idx % storyBackgrounds.length];
          const spotsLeft = game.required_players - game.current_players;

          return (
            <div key={game.game_id} className="relative rounded-3xl overflow-hidden h-96 shadow-lg group border border-slate-200">
              
              {/* Full-bleed Background Image */}
              <img
                src={bg}
                alt={game.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              {/* Top Tag & Spots Counter */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                <span className="bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-sm">
                  {game.sport_name}
                </span>
                <span className="bg-[#FF6B00] text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg shadow-sm flex items-center gap-1">
                  <Flame className="w-3 h-3" /> {spotsLeft} SPOTS LEFT
                </span>
              </div>

              {/* Bottom Event Story Details */}
              <div className="absolute bottom-4 left-4 right-4 z-10 space-y-3">
                <div>
                  <p className="text-xs font-bold text-amber-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Today • {game.start_time} - {game.end_time}
                  </p>
                  <h3 className="text-xl font-black text-white leading-tight mt-1 drop-shadow-md">
                    {game.title}
                  </h3>
                  <p className="text-xs text-slate-300 flex items-center gap-1 mt-1 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" /> {game.venue_name}
                  </p>
                </div>

                {/* Player Avatars & Join CTA */}
                <div className="pt-3 border-t border-white/20 flex items-center justify-between">
                  <div className="flex items-center -space-x-2">
                    {[...Array(Math.min(4, game.current_players))].map((_, i) => (
                      <div key={i} className="w-7 h-7 rounded-full bg-slate-900 text-white font-bold text-[10px] flex items-center justify-center border-2 border-white">
                        P{i+1}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => onJoinGame && onJoinGame(game)}
                    className="btn-primary text-xs px-4 py-2 font-bold rounded-xl shadow-md shadow-[#FF6B00]/40"
                  >
                    Join Match
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
