import React, { useState } from 'react';
import { Search, MapPin, Calendar, Activity } from 'lucide-react';

export function SearchSection({ sports, selectedSportId, setSelectedSportId, searchQuery, setSearchQuery, onSearchSubmit }) {
  const [selectedCity, setSelectedCity] = useState('Bangalore');
  const [selectedDate, setSelectedDate] = useState('Today');

  const sportIcons = {
    'Cricket': '🏏',
    'Football': '⚽',
    'Badminton': '🏸',
    'Basketball': '🏀',
    'Tennis': '🎾',
    'Volleyball': '🏐'
  };

  return (
    <div className="mb-10 space-y-6">
      
      {/* Product Search Box */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-md border border-slate-200">
        
        {/* Top Search Input */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search venues, sports or neighbourhoods (Indiranagar, Koramangala, Whitefield)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-12 pr-4 py-3 text-slate-800 placeholder:text-slate-400 font-medium text-sm outline-none focus:border-[#FF6B00] focus:ring-2 focus:ring-[#FF6B00]/20 transition-all"
          />
        </div>

        {/* Filter Dropdowns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
          
          {/* Location */}
          <div className="flex flex-col">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#FF6B00]" /> Location
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs font-bold outline-none cursor-pointer"
            >
              <option value="Bangalore">Bangalore</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Delhi NCR">Delhi NCR</option>
              <option value="Hyderabad">Hyderabad</option>
              <option value="Pune">Pune</option>
              <option value="Chennai">Chennai</option>
            </select>
          </div>

          {/* Sport */}
          <div className="flex flex-col">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Activity className="w-3 h-3 text-emerald-500" /> Sport
            </label>
            <select
              value={selectedSportId || ''}
              onChange={(e) => setSelectedSportId(e.target.value ? Number(e.target.value) : null)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs font-bold outline-none cursor-pointer"
            >
              <option value="">All Sports Catalog</option>
              {sports.map((s) => (
                <option key={s.sport_id} value={s.sport_id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="flex flex-col">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-amber-500" /> Date
            </label>
            <select
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 text-xs font-bold outline-none cursor-pointer"
            >
              <option value="Today">Today</option>
              <option value="Tomorrow">Tomorrow</option>
              <option value="This Weekend">This Weekend</option>
            </select>
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <button
              onClick={onSearchSubmit}
              className="btn-primary w-full justify-center py-2.5 rounded-lg text-xs font-bold shadow-md shadow-[#FF6B00]/20"
            >
              <Search className="w-4 h-4" /> Search Arenas
            </button>
          </div>

        </div>

      </div>

      {/* Sports Categories Chips */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Select Sport Category</h3>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setSelectedSportId(null)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-2 ${
              selectedSportId === null
                ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-md'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <span>🏆</span>
            <span>All Sports</span>
          </button>

          {sports.map((s) => {
            const isSelected = selectedSportId === s.sport_id;
            return (
              <button
                key={s.sport_id}
                onClick={() => setSelectedSportId(s.sport_id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#FF6B00] text-white border-[#FF6B00] shadow-md shadow-[#FF6B00]/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span>{sportIcons[s.name] || '⚽'}</span>
                <span>{s.name}</span>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
}
