import React, { useState } from 'react';
import { Star, MapPin, Shield, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';

export function PlayerMatching({ onSelectPlayer }) {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const mockPlayers = [
    {
      id: 1,
      name: 'Arjun Verma',
      sport: 'Football',
      position: 'Defender / Striker',
      rating: 4.8,
      skill: 'Advanced',
      distance: '2.1 km away',
      matchScore: 92,
      avatar: 'A',
      breakdown: {
        sport: 100,
        skill: 90,
        location: 88,
        time: 100,
        position: 90
      },
      whyMatch: ['Same sport preference', 'Similar skill tier', 'Overlapping evening availability', 'Located within 3 km', 'Compatible playing position']
    },
    {
      id: 2,
      name: 'Rahul Sharma',
      sport: 'Football',
      position: 'Midfielder',
      rating: 4.6,
      skill: 'Intermediate',
      distance: '3.4 km away',
      matchScore: 88,
      avatar: 'R',
      breakdown: {
        sport: 100,
        skill: 85,
        location: 80,
        time: 95,
        position: 85
      },
      whyMatch: ['Same sport preference', 'Matching skill level', 'Evening slot availability', 'Good teamwork rating']
    },
    {
      id: 3,
      name: 'Kiran Kumar',
      sport: 'Badminton',
      position: 'Singles / Doubles',
      rating: 4.3,
      skill: 'Intermediate',
      distance: '1.8 km away',
      matchScore: 95,
      avatar: 'K',
      breakdown: {
        sport: 100,
        skill: 95,
        location: 92,
        time: 95,
        position: 95
      },
      whyMatch: ['Same sport preference', 'Identical skill tier', 'Very close location', 'Overlapping availability']
    },
    {
      id: 4,
      name: 'Rohit Singh',
      sport: 'Basketball',
      position: 'Point Guard',
      rating: 4.7,
      skill: 'Advanced',
      distance: '4.2 km away',
      matchScore: 85,
      avatar: 'R',
      breakdown: {
        sport: 100,
        skill: 80,
        location: 75,
        time: 90,
        position: 85
      },
      whyMatch: ['Same sport preference', 'Advanced tier', 'Evening game preference']
    }
  ];

  return (
    <div className="mb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Find Your People & Player Chemistry</h2>
          <p className="text-xs text-slate-500 font-medium">Connect with compatible sports partners using rule-based chemistry scoring.</p>
        </div>
        <span className="badge-saffron">Rule-Based Matching</span>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockPlayers.map((player) => (
          <div key={player.id} className="sport-card p-5 flex flex-col justify-between items-center text-center group hover:border-[#FF6B00]/40 transition-all">
            
            <div className="w-full flex flex-col items-center">
              {/* Profile Avatar */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#0F172A] to-[#1E293B] text-white font-extrabold text-2xl flex items-center justify-center mb-3 shadow-md border border-slate-700 group-hover:scale-105 transition-all">
                {player.avatar}
              </div>

              {/* Name & Position */}
              <h3 className="text-base font-extrabold text-slate-900 mb-0.5">{player.name}</h3>
              <p className="text-xs text-[#FF6B00] font-bold mb-2">{player.sport} • {player.position}</p>

              {/* Rating & Skill Badge */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded text-xs font-bold border border-amber-200">
                  <Star className="w-3 h-3 fill-amber-400" />
                  <span>{player.rating}</span>
                </div>
                <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-xs font-bold border border-slate-200">
                  {player.skill}
                </span>
              </div>

              {/* Proximity */}
              <p className="text-xs text-slate-500 flex items-center gap-1 mb-3 font-medium">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{player.distance}</span>
              </p>

              {/* Weighted Player Chemistry Badge */}
              <div className="badge-match text-xs font-extrabold mb-4 py-1 px-3">
                🧪 {player.matchScore}% Chemistry
              </div>
            </div>

            <button
              onClick={() => setSelectedPlayer(player)}
              className="btn-navy text-xs w-full justify-center py-2 font-bold rounded-xl"
            >
              View Chemistry
            </button>

          </div>
        ))}
      </div>

      {/* Chemistry Modal Breakdown */}
      {selectedPlayer && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-6 relative border border-slate-200 shadow-2xl">
            <button
              onClick={() => setSelectedPlayer(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2"
            >
              ✕
            </button>

            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#0F172A] text-white text-2xl font-black flex items-center justify-center mx-auto mb-2">
                {selectedPlayer.avatar}
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">{selectedPlayer.name}</h3>
              <p className="text-xs text-[#FF6B00] font-bold">{selectedPlayer.sport} • {selectedPlayer.position}</p>
            </div>

            {/* Score Big Display */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#0F172A] to-[#1E293B] text-white text-center mb-6">
              <p className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">Overall Player Chemistry</p>
              <p className="text-4xl font-black text-white">{selectedPlayer.matchScore}%</p>
            </div>

            {/* Breakdown Bars */}
            <div className="space-y-3 mb-6">
              <p className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">Compatibility Breakdown</p>
              
              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex justify-between font-bold text-slate-700 mb-1">
                    <span>SPORT</span>
                    <span>{selectedPlayer.breakdown.sport}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-[#FF6B00] h-full" style={{ width: `${selectedPlayer.breakdown.sport}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-bold text-slate-700 mb-1">
                    <span>SKILL</span>
                    <span>{selectedPlayer.breakdown.skill}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-[#FF6B00] h-full" style={{ width: `${selectedPlayer.breakdown.skill}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-bold text-slate-700 mb-1">
                    <span>LOCATION</span>
                    <span>{selectedPlayer.breakdown.location}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-[#FF6B00] h-full" style={{ width: `${selectedPlayer.breakdown.location}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-bold text-slate-700 mb-1">
                    <span>TIME</span>
                    <span>{selectedPlayer.breakdown.time}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-[#FF6B00] h-full" style={{ width: `${selectedPlayer.breakdown.time}%` }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-bold text-slate-700 mb-1">
                    <span>POSITION</span>
                    <span>{selectedPlayer.breakdown.position}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div className="bg-[#FF6B00] h-full" style={{ width: `${selectedPlayer.breakdown.position}%` }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Why You Match */}
            <div className="pt-4 border-t border-slate-100">
              <p className="text-xs font-extrabold text-slate-900 mb-2">WHY YOU MATCH</p>
              <div className="space-y-1 text-xs text-slate-600">
                {selectedPlayer.whyMatch.map((reason, rIdx) => (
                  <p key={rIdx} className="flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{reason}</span>
                  </p>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
