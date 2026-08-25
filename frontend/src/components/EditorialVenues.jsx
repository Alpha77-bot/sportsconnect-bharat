import React from 'react';
import { Star, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';

export function EditorialVenues({ venues, onSelectVenue }) {
  if (!venues || venues.length === 0) return null;

  const topVenue = venues[0];
  const secondaryVenues = venues.slice(1, 4);

  return (
    <div className="mb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#0F172A] text-white text-xs font-black uppercase tracking-wider mb-2">
            EDITORIAL MAGAZINE DISCOVERY
          </div>
          <h2 className="text-display-heading text-slate-900 tracking-tighter">
            VERIFIED SPORTS ARENAS
          </h2>
        </div>
      </div>

      {/* Featured Large Magazine Hero Venue */}
      {topVenue && (
        <div
          onClick={() => onSelectVenue && onSelectVenue(topVenue)}
          className="group relative rounded-3xl overflow-hidden min-h-[420px] bg-[#0A0F1D] text-white shadow-2xl border border-slate-800 p-8 sm:p-12 mb-8 cursor-pointer hover:border-[#FF5500] transition-all flex flex-col justify-between"
        >
          <img
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80"
            alt={topVenue.name}
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1D] via-[#0A0F1D]/50 to-transparent" />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="font-display text-4xl sm:text-6xl font-black text-[#FF5500]">01</span>
            <span className="bg-emerald-500 text-white text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-wider flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> FEATURED ARENA
            </span>
          </div>

          {/* Center Info */}
          <div className="relative z-10 my-auto py-6 max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-amber-400 font-bold text-sm flex items-center gap-1">
                <Star className="w-4 h-4 fill-amber-400" /> {topVenue.base_rating}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-300 text-xs font-bold">{topVenue.address}</span>
            </div>

            <h3 className="font-display text-3xl sm:text-5xl font-black text-white leading-none uppercase tracking-tight">
              {topVenue.name}
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 font-medium mt-3 line-clamp-2">
              {topVenue.description}
            </p>
          </div>

          {/* Footer Bar */}
          <div className="relative z-10 pt-6 border-t border-white/20 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase">Rate Starting From</p>
              <p className="font-display text-xl font-black text-[#FF5500]">₹{topVenue.courts[0]?.hourly_rate || 600} / hr</p>
            </div>

            <button className="btn-primary text-xs py-3 px-6 rounded-xl font-black shadow-lg shadow-[#FF5500]/30 flex items-center gap-2 group-hover:translate-x-1 transition-transform">
              <span>EXPLORE ARENA</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Asymmetric Secondary Magazine Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {secondaryVenues.map((v, idx) => (
          <div
            key={v.venue_id}
            onClick={() => onSelectVenue && onSelectVenue(v)}
            className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-slate-400 transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="font-display text-2xl font-black text-slate-400 group-hover:text-[#FF5500] transition-colors">
                  0{idx + 2}
                </span>
                <span className="text-xs font-black text-amber-500 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {v.base_rating}
                </span>
              </div>

              <h4 className="font-display text-xl font-black text-slate-900 group-hover:text-[#FF5500] transition-colors mb-1">
                {v.name}
              </h4>
              <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                <MapPin className="w-3.5 h-3.5 text-[#FF5500]" /> {v.address}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="font-display text-base font-black text-[#FF5500]">₹{v.courts[0]?.hourly_rate || 500}/hr</span>
              <span className="text-xs font-bold text-slate-900 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                VIEW <ArrowRight className="w-3.5 h-3.5 text-[#FF5500]" />
              </span>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
