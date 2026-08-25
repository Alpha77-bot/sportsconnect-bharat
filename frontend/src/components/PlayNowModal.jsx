import React, { useState } from 'react';
import { X, Zap, CheckCircle2, ChevronRight, MapPin, Calendar } from 'lucide-react';

export function PlayNowModal({ onClose, onJoinGame }) {
  const [sport, setSport] = useState('Football');
  const [time, setTime] = useState('TODAY');
  const [distance, setDistance] = useState('3 KM');
  const [submitted, setSubmitted] = useState(false);

  const sportsList = [
    { name: 'Football', icon: '⚽' },
    { name: 'Cricket', icon: '🏏' },
    { name: 'Badminton', icon: '🏸' },
    { name: 'Basketball', icon: '🏀' }
  ];

  const timeOptions = ['NOW', 'TODAY', 'TONIGHT'];
  const distOptions = ['1 KM', '3 KM', '5 KM', '10 KM'];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl p-6 sm:p-8 relative border border-slate-200 shadow-2xl">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2 rounded-xl bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#FF6B00] text-white flex items-center justify-center font-black text-2xl mx-auto mb-2 shadow-md">
            ⚡
          </div>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight">PLAY NOW FAST FLOW</h3>
          <p className="text-xs text-slate-500 font-medium">The fastest way to get into a live pickup match.</p>
        </div>

        {!submitted ? (
          <div className="space-y-6">
            
            {/* Step 1: Sport */}
            <div>
              <p className="text-xs font-black text-slate-700 uppercase tracking-wider mb-2.5">1. WHAT DO YOU WANT TO PLAY?</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {sportsList.map((s) => (
                  <button
                    key={s.name}
                    onClick={() => setSport(s.name)}
                    className={`py-3 px-2 rounded-xl text-xs font-bold transition-all border flex flex-col items-center gap-1 ${
                      sport === s.name
                        ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-xl">{s.icon}</span>
                    <span>{s.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Time */}
            <div>
              <p className="text-xs font-black text-slate-700 uppercase tracking-wider mb-2.5">2. WHEN?</p>
              <div className="grid grid-cols-3 gap-2">
                {timeOptions.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTime(t)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
                      time === t
                        ? 'bg-[#FF6B00] text-white border-[#FF6B00] shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Distance */}
            <div>
              <p className="text-xs font-black text-slate-700 uppercase tracking-wider mb-2.5">3. WHERE?</p>
              <div className="grid grid-cols-4 gap-2">
                {distOptions.map((d) => (
                  <button
                    key={d}
                    onClick={() => setDistance(d)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold transition-all border ${
                      distance === d
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSubmitted(true)}
              className="btn-primary w-full justify-center py-3 rounded-xl font-bold text-xs tracking-wide shadow-md shadow-[#FF6B00]/30 mt-2"
            >
              <span>Find Available Matches</span>
              <ChevronRight className="w-4 h-4" />
            </button>

          </div>
        ) : (
          /* RESULT VIEW */
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-center font-bold text-sm">
              🔥 8 Matches Available ({sport} • {time} • Within {distance})
            </div>

            <div className="p-4 rounded-2xl bg-slate-900 text-white space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-[#FF6B00]">7:00 PM TONIGHT</span>
                <span className="badge-saffron">2 SPOTS LEFT</span>
              </div>
              <h4 className="font-black text-base text-white">5v5 Football Turf Match</h4>
              <p className="text-xs text-slate-400">ABC Sports Arena • Indiranagar (1.8 km away)</p>
            </div>

            <button
              onClick={() => {
                onJoinGame && onJoinGame();
                onClose();
              }}
              className="btn-primary w-full justify-center py-3 rounded-xl font-bold text-xs shadow-md shadow-[#FF6B00]/30"
            >
              JOIN MATCH NOW
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
