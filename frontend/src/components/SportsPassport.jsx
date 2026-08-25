import React from 'react';
import { Shield, Star, Trophy, Award, CheckCircle2, Flame } from 'lucide-react';

export function SportsPassport({ user }) {
  const profile = user?.profile || {
    overall_rating: 4.8,
    matches_played: 32,
    matches_won: 21,
    trust_score: 96.0,
    skill_level: 'Advanced',
    location_name: 'Bangalore, India'
  };

  const winRate = profile.matches_played > 0 ? Math.round((profile.matches_won / profile.matches_played) * 100) : 0;

  const journeySteps = [
    { title: 'First Game', icon: '🥉', completed: true },
    { title: '10 Games Played', icon: '⚽', completed: profile.matches_played >= 10 },
    { title: '25 Veteran Matches', icon: '🔥', completed: profile.matches_played >= 25 },
    { title: 'First Tournament', icon: '🏆', completed: true },
    { title: '700+ Rating', icon: '⭐', completed: true }
  ];

  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Digital Sports Passport</h2>
          <p className="text-xs text-slate-500 font-medium">Your verified player identity, trust score, and match achievements.</p>
        </div>
        <span className="badge-saffron">VERIFIED PASSPORT</span>
      </div>

      <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-slate-700">
        
        {/* Decorative Glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[#FF6B00]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
          
          {/* Left Avatar & Rating */}
          <div className="md:col-span-4 flex flex-col items-center text-center p-4 rounded-2xl bg-slate-800/80 border border-slate-700">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#FF6B00] to-[#F59E0B] flex items-center justify-center text-white font-black text-3xl shadow-lg mb-3">
              {user?.full_name ? user.full_name.charAt(0) : 'A'}
            </div>
            <h3 className="text-xl font-extrabold text-white">{user?.full_name || 'Arjun Kumar'}</h3>
            <p className="text-xs text-[#FF6B00] font-bold">⚽ Football • Defender</p>
            <p className="text-xs text-slate-400 mt-1">{profile.location_name}</p>

            <div className="mt-4 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 w-full">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Skill Rating Index</p>
              <p className="text-2xl font-black text-amber-400">742 <span className="text-xs text-slate-400 font-normal">pts</span></p>
            </div>
          </div>

          {/* Center Stats & Trust Score */}
          <div className="md:col-span-8 space-y-6">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-800/90 p-3.5 rounded-xl border border-slate-700 text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Played</p>
                <p className="text-xl font-black text-white">{profile.matches_played}</p>
              </div>

              <div className="bg-slate-800/90 p-3.5 rounded-xl border border-slate-700 text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Won</p>
                <p className="text-xl font-black text-emerald-400">{profile.matches_won}</p>
              </div>

              <div className="bg-slate-800/90 p-3.5 rounded-xl border border-slate-700 text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Win Rate</p>
                <p className="text-xl font-black text-[#FF6B00]">{winRate}%</p>
              </div>
            </div>

            {/* Trust Score Breakdown */}
            <div className="bg-slate-800/90 p-4 rounded-xl border border-slate-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-extrabold text-white flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-emerald-400" /> Trust Score & Reliability
                </span>
                <span className="text-base font-black text-emerald-400">{profile.trust_score}%</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300 font-medium">
                <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Punctual Attendance</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> High Sportsmanship</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Teamwork Rated 4.8</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Zero No-Shows</span>
              </div>
            </div>

            {/* Player Journey Milestones */}
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Player Journey Milestones</p>
              <div className="flex items-center justify-between gap-1 overflow-x-auto pb-1">
                {journeySteps.map((step, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col items-center p-2 rounded-xl text-center min-w-[70px] border ${
                      step.completed ? 'bg-slate-800 border-amber-500/40 text-amber-300' : 'bg-slate-900 border-slate-800 text-slate-600 opacity-50'
                    }`}
                  >
                    <span className="text-lg">{step.icon}</span>
                    <span className="text-[9px] font-bold mt-1">{step.title}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
