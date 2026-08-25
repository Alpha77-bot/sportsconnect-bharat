import React, { useState, useEffect } from 'react';
import { Trophy, Flame, Users, Calendar, Award, ChevronRight } from 'lucide-react';
import { api } from '../api';

export function TournamentBracket({ tournaments }) {
  const [selectedTournamentId, setSelectedTournamentId] = useState(null);
  const [tournamentDetail, setTournamentDetail] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (tournaments && tournaments.length > 0 && !selectedTournamentId) {
      setSelectedTournamentId(tournaments[0].tournament_id);
    }
  }, [tournaments]);

  useEffect(() => {
    if (!selectedTournamentId) return;
    setLoading(true);
    api.getTournamentDetail(selectedTournamentId)
      .then((data) => {
        setTournamentDetail(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [selectedTournamentId]);

  return (
    <div className="mb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Leagues & Championship Arenas</h2>
          <p className="text-xs text-slate-500 font-medium">Compete in official city tournaments with real cash prizes & rankings.</p>
        </div>
        <span className="badge-saffron">Knockout Brackets Active</span>
      </div>

      {/* Modern Tournament Overview Card */}
      <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-sm mb-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="bg-amber-600 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded uppercase">
                FOOTBALL LEAGUE
              </span>
              <span className="badge-saffron">KNOCKOUT FORMAT</span>
            </div>

            <h3 className="text-3xl font-black text-slate-900 tracking-tight">
              Bangalore Football Championship 2026
            </h3>

            <p className="text-xs text-slate-600 font-medium">
              32 Registered Squad Teams • 128 Elite Players • Official Referees & FIFA Approved Turfs
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <div className="bg-white px-4 py-2 rounded-xl border border-amber-200 shadow-sm">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Prize Pool</p>
                <p className="text-xl font-black text-[#FF6B00]">₹50,000</p>
              </div>

              <div className="bg-white px-4 py-2 rounded-xl border border-amber-200 shadow-sm">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Entry Fee / Team</p>
                <p className="text-xl font-black text-slate-900">₹2,000</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col justify-center items-end">
            <button className="btn-primary text-sm px-6 py-3 font-bold rounded-xl shadow-lg shadow-[#FF6B00]/30 w-full sm:w-auto justify-center">
              View Tournament Bracket
            </button>
          </div>

        </div>

      </div>

      {/* Visual Knockout Bracket Display */}
      {tournamentDetail && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          
          <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider mb-6 flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-500" /> Official Knockout Tree
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Semi Finals */}
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Semi-Finals</p>
              <div className="space-y-3">
                {tournamentDetail.matches.filter(m => m.round_name === 'Semi-Final').map((m) => (
                  <div key={m.match_id} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold mb-2">
                      <span>Match #{m.match_number}</span>
                      <span className="text-emerald-600">{m.status}</span>
                    </div>

                    <div className={`flex justify-between p-2 rounded-lg text-xs font-bold mb-1 ${m.winner_id === m.team1_id ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-white text-slate-800'}`}>
                      <span>{m.team1_name}</span>
                      <span>{m.score_team1 !== null ? m.score_team1 : '-'}</span>
                    </div>

                    <div className={`flex justify-between p-2 rounded-lg text-xs font-bold ${m.winner_id === m.team2_id ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-white text-slate-800'}`}>
                      <span>{m.team2_name}</span>
                      <span>{m.score_team2 !== null ? m.score_team2 : '-'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Championship Final */}
            <div>
              <p className="text-xs font-bold text-[#FF6B00] uppercase tracking-wider mb-3">Championship Final</p>
              <div className="space-y-3">
                {tournamentDetail.matches.filter(m => m.round_name === 'Final').map((m) => (
                  <div key={m.match_id} className="p-4 rounded-xl bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white border border-slate-700 shadow-md">
                    <div className="flex items-center justify-between text-[11px] text-amber-400 font-bold mb-2">
                      <span>GRAND FINAL</span>
                      <span>{m.status}</span>
                    </div>

                    <div className="flex justify-between p-2 rounded-lg text-xs font-bold bg-slate-800 mb-1.5">
                      <span>{m.team1_name}</span>
                      <span>{m.score_team1 !== null ? m.score_team1 : '-'}</span>
                    </div>

                    <div className="flex justify-between p-2 rounded-lg text-xs font-bold bg-slate-800">
                      <span>{m.team2_name}</span>
                      <span>{m.score_team2 !== null ? m.score_team2 : '-'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}
    </div>
  );
}
