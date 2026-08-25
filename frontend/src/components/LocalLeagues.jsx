import React, { useState } from 'react';
import { Trophy, Swords, Shield, Users, ChevronRight, CheckCircle2 } from 'lucide-react';

export function LocalLeagues() {
  const [selectedLeague, setSelectedLeague] = useState('Bangalore Football League');
  const [showChallengeModal, setShowChallengeModal] = useState(false);
  const [challengeSent, setChallengeSent] = useState(false);

  const leagues = [
    'Bangalore Football League',
    'Indiranagar Football League',
    'Koramangala Box Cricket League',
    'Whitefield Badminton League'
  ];

  const standings = [
    { rank: 1, team: 'Indiranagar Strikers', played: 8, won: 6, drawn: 1, lost: 1, points: 19, gf: 24, ga: 10 },
    { rank: 2, team: 'Koramangala Warriors', played: 8, won: 5, drawn: 2, lost: 1, points: 17, gf: 21, ga: 12 },
    { rank: 3, team: 'HSR United', played: 8, won: 4, drawn: 1, lost: 3, points: 13, gf: 18, ga: 15 },
    { rank: 4, team: 'Whitefield Titans', played: 8, won: 3, drawn: 0, lost: 5, points: 9, gf: 14, ga: 19 },
  ];

  const handleChallenge = () => {
    setChallengeSent(true);
    setTimeout(() => {
      setChallengeSent(false);
      setShowChallengeModal(false);
    }, 3000);
  };

  return (
    <div className="mb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>🏆 Local City & Neighbourhood Leagues</span>
            <span className="badge-saffron">Active Standings</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">Official local league standings, points tables, and team challenge matches.</p>
        </div>

        <button
          onClick={() => setShowChallengeModal(true)}
          className="btn-navy text-xs px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 w-max shadow-md"
        >
          <Swords className="w-4 h-4 text-amber-400" /> Challenge a Team
        </button>
      </div>

      {/* League Selection Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {leagues.map((lg) => (
          <button
            key={lg}
            onClick={() => setSelectedLeague(lg)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
              selectedLeague === lg
                ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {lg}
          </button>
        ))}
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <span className="text-xs font-black text-slate-900 uppercase tracking-wider">{selectedLeague} Standings</span>
          <span className="text-xs text-slate-500 font-medium">Updated 2 hours ago</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-100/70 uppercase text-[10px] font-extrabold text-slate-400 border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Team</th>
                <th className="py-3 px-4">P</th>
                <th className="py-3 px-4">W</th>
                <th className="py-3 px-4">D</th>
                <th className="py-3 px-4">L</th>
                <th className="py-3 px-4">GF:GA</th>
                <th className="py-3 px-4 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {standings.map((st) => (
                <tr key={st.rank} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-4 font-black text-slate-900">{st.rank}</td>
                  <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-md bg-[#0F172A] text-white flex items-center justify-center text-[10px] font-black">
                      {st.team.charAt(0)}
                    </div>
                    <span>{st.team}</span>
                  </td>
                  <td className="py-3.5 px-4">{st.played}</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600">{st.won}</td>
                  <td className="py-3.5 px-4">{st.drawn}</td>
                  <td className="py-3.5 px-4 text-red-500">{st.lost}</td>
                  <td className="py-3.5 px-4 font-mono text-[11px]">{st.gf}:{st.ga}</td>
                  <td className="py-3.5 px-4 text-right font-black text-[#FF6B00] text-sm">{st.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Challenge Modal */}
      {showChallengeModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 relative border border-slate-200 shadow-2xl">
            <button
              onClick={() => setShowChallengeModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2"
            >
              ✕
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-[#0F172A] text-amber-400 flex items-center justify-center font-black text-2xl mx-auto mb-2 shadow-md">
                ⚔️
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">Challenge a Team</h3>
              <p className="text-xs text-slate-500">Organize a 5v5 team vs team showdown match.</p>
            </div>

            {challengeSent ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="font-extrabold text-sm">Challenge Invite Sent!</p>
                <p className="text-xs text-slate-600">The captain of Koramangala Warriors will be notified on WhatsApp & App.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-slate-900 text-white flex items-center justify-between text-xs font-bold">
                  <span>Indiranagar Strikers</span>
                  <span className="text-[#FF6B00]">VS</span>
                  <span>Koramangala Warriors</span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Select Sport</label>
                  <select className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold">
                    <option>Football (5v5)</option>
                    <option>Box Cricket</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Select Preferred Turf Venue</label>
                  <select className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold">
                    <option>ABC Sports Arena (Indiranagar)</option>
                    <option>XYZ Sports Club (Koramangala)</option>
                  </select>
                </div>

                <button
                  onClick={handleChallenge}
                  className="btn-primary w-full justify-center py-3 rounded-xl font-bold mt-2 shadow-md shadow-[#FF6B00]/30"
                >
                  Send Team Challenge
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
