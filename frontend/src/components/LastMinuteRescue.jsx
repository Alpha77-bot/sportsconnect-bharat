import React, { useState } from 'react';
import { AlertTriangle, Clock, UserPlus, CheckCircle2, Zap, Shield } from 'lucide-react';

export function LastMinuteRescue({ onInvite }) {
  const [invitedId, setInvitedId] = useState(null);

  const RescueCandidates = [
    { id: 1, name: 'Arjun Verma', position: 'Defender', chemistry: 94, distance: '1.2 km away', rating: 4.8 },
    { id: 2, name: 'Rahul Sharma', position: 'Midfielder', chemistry: 89, distance: '2.4 km away', rating: 4.6 },
    { id: 3, name: 'Kiran Kumar', position: 'Defender', chemistry: 84, distance: '3.1 km away', rating: 4.3 }
  ];

  const handleInvite = (id) => {
    setInvitedId(id);
    setTimeout(() => {
      setInvitedId(null);
    }, 4000);
  };

  return (
    <div className="mb-12 bg-gradient-to-r from-red-950/90 via-[#0F172A] to-[#0F172A] text-white rounded-3xl p-6 sm:p-8 border border-red-500/30 shadow-xl relative overflow-hidden">
      
      {/* Red Pulse Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 relative z-10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-red-500/20 text-red-400 border border-red-500/40 text-xs font-bold mb-2">
            <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
            <span>LAST-MINUTE PLAYER RESCUE</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
            <span>Match Starts in 42 Min</span>
            <span className="text-red-400 font-mono text-lg">• 1 Defender Needed</span>
          </h2>
          <p className="text-xs text-slate-300 font-medium">
            Player cancelled at ABC Sports Arena. Top compatible substitute candidates nearby:
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono font-bold bg-black/40 px-3.5 py-2 rounded-xl border border-red-500/30 text-red-300">
          <Clock className="w-4 h-4 text-red-400" />
          <span>Countdown: 41:52</span>
        </div>
      </div>

      {/* Candidate List */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
        {RescueCandidates.map((cand) => (
          <div key={cand.id} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between hover:border-red-500/50 transition-all">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-extrabold text-white">{cand.name}</span>
                <span className="badge-saffron text-[10px]">{cand.chemistry}% Match</span>
              </div>
              <p className="text-xs text-slate-400 font-medium mb-1">{cand.position} • ★ {cand.rating}</p>
              <p className="text-[11px] text-emerald-400 font-bold mb-4">{cand.distance}</p>
            </div>

            <button
              onClick={() => handleInvite(cand.id)}
              disabled={invitedId === cand.id}
              className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                invitedId === cand.id
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#FF6B00] text-white hover:bg-[#E05D00] shadow-md shadow-[#FF6B00]/20'
              }`}
            >
              {invitedId === cand.id ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" /> Invited via WhatsApp
                </>
              ) : (
                <>
                  <UserPlus className="w-3.5 h-3.5" /> Rescue Invite
                </>
              )}
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}
