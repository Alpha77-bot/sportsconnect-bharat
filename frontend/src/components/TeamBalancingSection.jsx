import React from 'react';
import { Scale, CheckCircle2, Shield } from 'lucide-react';

export function TeamBalancingSection() {
  const teamA = [
    { name: 'Rahul Sharma', rating: 89 },
    { name: 'Kiran Kumar', rating: 84 },
    { name: 'Akash Mehta', rating: 78 },
    { name: 'Manoj Verma', rating: 74 },
    { name: 'Hari Prasad', rating: 70 },
  ];

  const teamB = [
    { name: 'Arjun Verma', rating: 88 },
    { name: 'Vijay Nair', rating: 83 },
    { name: 'Rohit Singh', rating: 79 },
    { name: 'Suresh Kumar', rating: 76 },
    { name: 'Arun Patel', rating: 69 },
  ];

  return (
    <div className="mb-12 bg-[#0F172A] text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
      
      {/* Glow Background */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#FF6B00]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-2xl mb-8 relative z-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF6B00]/20 text-[#FF6B00] border border-[#FF6B00]/40 text-xs font-bold mb-3">
          <Scale className="w-3.5 h-3.5" />
          <span>AUTOMATED SQUAD BALANCING</span>
        </div>
        <h2 className="text-3xl font-black tracking-tight text-white mb-2">Balanced Teams. Better Games.</h2>
        <p className="text-xs sm:text-sm text-slate-300">
          Build balanced teams using player ratings and smart matching algorithms.
        </p>
      </div>

      {/* Visual Teams Comparison Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
        
        {/* TEAM A */}
        <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-5 shadow-md">
          <div className="flex items-center justify-between pb-3 border-b border-slate-700 mb-4">
            <span className="font-extrabold text-[#FF6B00] text-sm tracking-wider">TEAM A</span>
            <span className="text-xs font-mono font-bold bg-slate-900 px-2.5 py-1 rounded text-slate-300">
              Strength: 79.0
            </span>
          </div>

          <div className="space-y-2">
            {teamA.map((p, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs py-1.5 px-3 rounded-lg bg-slate-900/60 text-slate-200">
                <span className="font-semibold">{p.name}</span>
                <span className="font-mono font-bold text-[#FF6B00]">{p.rating}</span>
              </div>
            ))}
          </div>
        </div>

        {/* TEAM B */}
        <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-5 shadow-md">
          <div className="flex items-center justify-between pb-3 border-b border-slate-700 mb-4">
            <span className="font-extrabold text-emerald-400 text-sm tracking-wider">TEAM B</span>
            <span className="text-xs font-mono font-bold bg-slate-900 px-2.5 py-1 rounded text-slate-300">
              Strength: 79.0
            </span>
          </div>

          <div className="space-y-2">
            {teamB.map((p, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs py-1.5 px-3 rounded-lg bg-slate-900/60 text-slate-200">
                <span className="font-semibold">{p.name}</span>
                <span className="font-mono font-bold text-emerald-400">{p.rating}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Visual Balance Bar */}
      <div className="mt-8 pt-6 border-t border-slate-700/80 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
        <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Equilibrium Index: 99.8% Match Equity</span>
        </div>

        <div className="w-full sm:w-64 bg-slate-900 rounded-full h-3 p-0.5 overflow-hidden border border-slate-700 flex">
          <div className="bg-[#FF6B00] h-full w-1/2 rounded-l-full" />
          <div className="bg-emerald-400 h-full w-1/2 rounded-r-full" />
        </div>
      </div>

    </div>
  );
}
