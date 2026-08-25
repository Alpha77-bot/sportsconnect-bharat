import React, { useState } from 'react';
import { MapPin, Flame, Gem, DollarSign, Clock, Moon, Star, ShieldCheck } from 'lucide-react';

export function VenueDiscoveryModes({ venues, onSelectVenue }) {
  const [activeCategory, setActiveCategory] = useState('trending');

  const categories = [
    { id: 'trending', label: '🔥 Trending', desc: 'Most active venues with live games' },
    { id: 'nearby', label: '📍 Nearby', desc: 'Closest turfs & courts to your location' },
    { id: 'hidden', label: '💎 Hidden Gems', desc: 'Top rated 4.8+ venues with great slots' },
    { id: 'value', label: '💰 Best Value', desc: 'High rating with best hourly rates' },
    { id: 'latenight', label: '🌙 Late Night', desc: 'Open late till midnight for night owls' },
    { id: 'community', label: '⭐ Community Picks', desc: 'Highest rated by SportsConnect players' }
  ];

  // Rule-based venue filtering by category
  const getFilteredVenues = () => {
    if (!venues) return [];
    let list = [...venues];

    if (activeCategory === 'trending') {
      list = list.sort((a, b) => b.base_rating - a.base_rating);
    } else if (activeCategory === 'hidden') {
      list = list.filter((v) => v.base_rating >= 4.7);
    } else if (activeCategory === 'value') {
      list = list.sort((a, b) => {
        const rateA = a.courts[0]?.hourly_rate || 900;
        const rateB = b.courts[0]?.hourly_rate || 900;
        return rateA - rateB;
      });
    } else if (activeCategory === 'latenight') {
      list = list.filter((v) => v.facilities && v.facilities.includes('Floodlights'));
    }

    return list.slice(0, 8);
  };

  const filtered = getFilteredVenues();

  return (
    <div className="mb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Multi-Mode Venue Discovery</h2>
          <p className="text-xs text-slate-500 font-medium">Browse verified sports arenas by real-time smart categories.</p>
        </div>
      </div>

      {/* Category Buttons */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-black transition-all border ${
              activeCategory === cat.id
                ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Venues Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((v) => (
          <div
            key={v.venue_id}
            onClick={() => onSelectVenue && onSelectVenue(v)}
            className="sport-card p-4 flex flex-col justify-between group cursor-pointer hover:border-[#FF6B00]/40 transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> VERIFIED
                </span>
                <span className="text-xs font-black text-amber-500 flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" /> {v.base_rating}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#FF6B00] transition-colors mb-1">
                {v.name}
              </h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" /> {v.address}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Starting From</p>
                <p className="text-base font-black text-[#FF6B00]">₹{v.courts[0]?.hourly_rate || 500} <span className="text-[10px] text-slate-400 font-normal">/ hr</span></p>
              </div>

              <button className="btn-navy text-[11px] px-3 py-1.5 font-bold rounded-lg shadow-xs">
                View Venue
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
