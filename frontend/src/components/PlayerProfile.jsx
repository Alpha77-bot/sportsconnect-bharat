import React from 'react';
import { User, Shield, Star, Trophy, MapPin, Activity, Flame } from 'lucide-react';

export function PlayerProfile({ user }) {
  if (!user) return null;

  const prof = user.profile || {
    overall_rating: 4.6,
    matches_played: 18,
    matches_won: 12,
    skill_level: 'intermediate',
    playing_position: 'Defender / Midfielder',
    location_name: 'Bangalore, India'
  };

  const winRate = prof.matches_played > 0 ? Math.round((prof.matches_won / prof.matches_played) * 100) : 0;

  return (
    <div className="max-w-3xl mx-auto mb-12">
      
      {/* Profile Card */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md">
        
        <div className="flex flex-col sm:flex-row items-center gap-6">
          
          {/* Avatar */}
          <div className="w-20 h-20 rounded-2xl bg-[#0F172A] text-white font-black text-3xl flex items-center justify-center shadow-lg shrink-0">
            {user.full_name.charAt(0)}
          </div>

          {/* User Info */}
          <div className="text-center sm:text-left flex-1">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
              <span className="badge-saffron">{user.role.replace('_', ' ').toUpperCase()}</span>
              <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs font-bold border border-slate-200">
                {prof.skill_level.toUpperCase()}
              </span>
            </div>

            <h2 className="text-2xl font-black text-slate-900 mb-1">{user.full_name}</h2>
            <p className="text-xs text-slate-500 font-medium flex items-center justify-center sm:justify-start gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
              <span>{prof.location_name} • {user.email}</span>
            </p>
          </div>

        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-slate-100">
          
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Overall Rating</p>
            <div className="flex items-center justify-center gap-1 text-amber-500 font-black text-lg">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{prof.overall_rating || 4.5}</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Matches Played</p>
            <p className="text-lg font-black text-slate-900">{prof.matches_played}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Matches Won</p>
            <p className="text-lg font-black text-emerald-600">{prof.matches_won}</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Win Rate</p>
            <p className="text-lg font-black text-[#FF6B00]">{winRate}%</p>
          </div>

        </div>

      </div>

    </div>
  );
}
