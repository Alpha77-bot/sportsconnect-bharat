import React, { useState } from 'react';
import { Users, Calendar, MapPin, Plus, Sparkles, Scale } from 'lucide-react';
import { api } from '../api';

export function CommunityGames({ games, sports, user, onRefreshGames, onOpenAuth }) {
  const [selectedGame, setSelectedGame] = useState(null);
  const [gameDetail, setGameDetail] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [toast, setToast] = useState('');
  const [balanceMsg, setBalanceMsg] = useState('');

  // Host Game Form state
  const [newTitle, setNewTitle] = useState('');
  const [newSportId, setNewSportId] = useState(1);
  const [newDate, setNewDate] = useState(new Date().toISOString().split('T')[0]);
  const [newStartTime, setNewStartTime] = useState('18:00');
  const [newEndTime, setNewEndTime] = useState('19:00');
  const [newPlayers, setNewPlayers] = useState(10);
  const [newSkill, setNewSkill] = useState('intermediate');

  const fetchDetail = async (gameId) => {
    setLoadingDetail(true);
    try {
      const data = await api.getGameDetail(gameId);
      setGameDetail(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleOpenDetail = (game) => {
    setSelectedGame(game);
    fetchDetail(game.game_id);
  };

  const handleJoin = async (gameId) => {
    if (!user) return onOpenAuth();
    try {
      const res = await api.joinGame(gameId);
      setToast(res.message);
      fetchDetail(gameId);
      onRefreshGames();
      setTimeout(() => setToast(''), 4000);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleLeave = async (gameId) => {
    try {
      const res = await api.leaveGame(gameId);
      setToast(res.message);
      fetchDetail(gameId);
      onRefreshGames();
      setTimeout(() => setToast(''), 4000);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleBalanceTeams = async (gameId) => {
    try {
      const res = await api.balanceTeams(gameId);
      setBalanceMsg(`⚡ ${res.message} (Rating Delta: ${res.rating_difference} pts)`);
      fetchDetail(gameId);
      setTimeout(() => setBalanceMsg(''), 5000);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCreateGame = async (e) => {
    e.preventDefault();
    if (!user) return onOpenAuth();
    try {
      await api.createGame({
        title: newTitle,
        sport_id: newSportId,
        game_date: newDate,
        start_time: newStartTime,
        end_time: newEndTime,
        required_players: newPlayers,
        min_skill_level: newSkill
      });
      setShowCreateModal(false);
      onRefreshGames();
      setToast('Community game hosted successfully!');
      setTimeout(() => setToast(''), 4000);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="mb-12">
      {/* Toast Alert */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce font-bold text-xs">
          <Sparkles className="w-5 h-5 text-emerald-200" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Games Happening Near You</h2>
          <p className="text-xs text-slate-500 font-medium">Join open community matches and play with nearby sports lovers.</p>
        </div>

        <button
          onClick={() => {
            if (!user) onOpenAuth();
            else setShowCreateModal(true);
          }}
          className="btn-primary text-xs px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 shadow-md shadow-[#FF6B00]/20 w-max"
        >
          <Plus className="w-4 h-4" /> Host a Game
        </button>
      </div>

      {/* Games Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((g) => {
          const spotsLeft = g.required_players - g.current_players;
          const isFull = spotsLeft <= 0;

          return (
            <div key={g.game_id} className="sport-card p-5 flex flex-col justify-between group">
              <div>
                {/* Header Badge & Date */}
                <div className="flex items-center justify-between mb-3">
                  <span className="bg-slate-100 text-slate-800 text-[10px] font-extrabold px-2.5 py-1 rounded-md border border-slate-200 uppercase tracking-wider">
                    {g.sport_name}
                  </span>
                  <span className="text-xs text-[#FF6B00] font-bold">
                    Today • {g.start_time}
                  </span>
                </div>

                {/* Title & Format */}
                <h3 className="text-base font-extrabold text-slate-900 mb-1 group-hover:text-[#FF6B00] transition-colors">
                  {g.title}
                </h3>
                <p className="text-xs font-bold text-slate-600 mb-2">5 vs 5 Friendly</p>

                {/* Venue Location */}
                <p className="text-xs text-slate-500 flex items-center gap-1 mb-4 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                  <span>{g.venue_name}</span>
                </p>

                {/* Participant Avatars & Count */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 mb-4">
                  <div className="flex items-center -space-x-2">
                    {[...Array(Math.min(4, g.current_players))].map((_, i) => (
                      <div key={i} className="w-7 h-7 rounded-full bg-slate-800 text-white font-bold text-[10px] flex items-center justify-center border-2 border-white shadow-sm">
                        P{i+1}
                      </div>
                    ))}
                    {g.current_players > 4 && (
                      <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-600 font-bold text-[10px] flex items-center justify-center border-2 border-white">
                        +{g.current_players - 4}
                      </div>
                    )}
                  </div>

                  <span className="text-xs font-extrabold text-slate-700">
                    {g.current_players} / {g.required_players} Players
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleOpenDetail(g)}
                  className="btn-secondary text-xs py-2 flex-1 justify-center rounded-xl"
                >
                  View Squad
                </button>
                <button
                  onClick={() => handleJoin(g.game_id)}
                  disabled={isFull}
                  className="btn-primary text-xs py-2 flex-1 justify-center rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isFull ? 'Full' : 'Join Game'}
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Squad Modal */}
      {selectedGame && gameDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-3xl p-6 relative border border-slate-200 shadow-2xl max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => { setSelectedGame(null); setGameDetail(null); }}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2"
            >
              ✕
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#0F172A] text-white flex items-center justify-center text-xl font-bold">
                ⚽
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">{gameDetail.title}</h3>
                <p className="text-xs text-slate-500">{gameDetail.venue_name} • Host: <span className="font-bold text-slate-800">{gameDetail.creator_name}</span></p>
              </div>
            </div>

            {/* Auto-Balance Banner */}
            {balanceMsg && (
              <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>{balanceMsg}</span>
              </div>
            )}

            {/* Squad Balancing Action */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-[#FF6B00]" /> Automated Team Balancing
                </p>
                <p className="text-[11px] text-slate-500">Build balanced teams using player ratings and smart matching algorithms.</p>
              </div>
              <button
                onClick={() => handleBalanceTeams(gameDetail.game_id)}
                className="btn-navy text-xs px-3.5 py-2 rounded-xl"
              >
                Balance Squad
              </button>
            </div>

            {/* Players Roster */}
            <div className="mb-6">
              <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-3">Joined Players ({gameDetail.players.length})</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {gameDetail.players.map((p) => (
                  <div key={p.game_player_id} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#0F172A] text-white font-bold text-xs flex items-center justify-center">
                        {p.full_name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-800">{p.full_name}</p>
                        <p className="text-[10px] text-slate-500">★ {p.overall_rating}</p>
                      </div>
                    </div>
                    {p.assigned_team && (
                      <span className="badge-saffron">{p.assigned_team}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Join / Leave Footer */}
            <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
              {gameDetail.is_joined ? (
                <button onClick={() => handleLeave(gameDetail.game_id)} className="btn-secondary text-xs px-4 py-2 text-red-600 border-red-200">
                  Leave Game
                </button>
              ) : (
                <button onClick={() => handleJoin(gameDetail.game_id)} className="btn-primary text-xs px-6 py-2">
                  Join Game Now
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Host Game Form Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 relative border border-slate-200 shadow-2xl">
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2"
            >
              ✕
            </button>

            <h3 className="text-xl font-extrabold text-slate-900 mb-4">Host a Community Game</h3>

            <form onSubmit={handleCreateGame} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Game Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Saturday Evening Box Cricket"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-medium outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Sport</label>
                  <select
                    value={newSportId}
                    onChange={(e) => setNewSportId(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-bold outline-none"
                  >
                    {sports.map((s) => (
                      <option key={s.sport_id} value={s.sport_id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Max Players</label>
                  <input
                    type="number"
                    min="2"
                    max="30"
                    value={newPlayers}
                    onChange={(e) => setNewPlayers(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-medium outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Date</label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-medium outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Start Time</label>
                  <input
                    type="text"
                    placeholder="18:00"
                    value={newStartTime}
                    onChange={(e) => setNewStartTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-medium outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">End Time</label>
                  <input
                    type="text"
                    placeholder="19:00"
                    value={newEndTime}
                    onChange={(e) => setNewEndTime(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-medium outline-none"
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary w-full justify-center py-2.5 rounded-xl font-bold mt-2">
                Publish Game
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
