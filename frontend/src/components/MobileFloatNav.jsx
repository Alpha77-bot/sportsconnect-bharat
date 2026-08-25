import React from 'react';
import { Home, Play, Map, Users, User } from 'lucide-react';

export function MobileFloatNav({ activeTab, setActiveTab, onPlayClick }) {
  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-50">
      <div className="bg-[#0A0F1D]/90 backdrop-blur-xl border border-slate-800 rounded-full p-2 shadow-2xl flex items-center justify-around">
        
        {/* Home */}
        <button
          onClick={() => setActiveTab('venues')}
          className={`flex flex-col items-center gap-1 p-2 rounded-full transition-all ${
            activeTab === 'venues' ? 'text-[#FF5500]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase">Home</span>
        </button>

        {/* Map */}
        <button
          onClick={() => setActiveTab('venues')}
          className={`flex flex-col items-center gap-1 p-2 rounded-full transition-all ${
            activeTab === 'map' ? 'text-[#FF5500]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Map className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase">Map</span>
        </button>

        {/* PLAY (DOMINANT CENTER BUTTON) */}
        <button
          onClick={onPlayClick}
          className="w-14 h-14 -mt-6 rounded-full bg-[#FF5500] text-white flex items-center justify-center shadow-lg shadow-[#FF5500]/50 border-4 border-[#0A0F1D] active:scale-95 transition-all"
        >
          <Play className="w-6 h-6 fill-white ml-0.5" />
        </button>

        {/* Community / Games */}
        <button
          onClick={() => setActiveTab('games')}
          className={`flex flex-col items-center gap-1 p-2 rounded-full transition-all ${
            activeTab === 'games' ? 'text-[#FF5500]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase">Games</span>
        </button>

        {/* Profile */}
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 p-2 rounded-full transition-all ${
            activeTab === 'profile' ? 'text-[#FF5500]' : 'text-slate-400 hover:text-white'
          }`}
        >
          <User className="w-5 h-5" />
          <span className="text-[9px] font-bold uppercase">Profile</span>
        </button>

      </div>
    </div>
  );
}
