import React, { useState } from 'react';
import { MapPin, Bell, User, LogOut, ChevronDown, Sparkles, Trophy, Calendar, Users, Home, Building2 } from 'lucide-react';

export function Navbar({ activeTab, setActiveTab, user, onLoginDemo, onLogout, onOpenAuth }) {
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Bangalore');

  const cities = ['Bangalore', 'Mumbai', 'Delhi NCR', 'Hyderabad', 'Pune', 'Chennai', 'Kolkata'];

  const demoUsers = [
    { name: 'Rahul Sharma', email: 'rahul@gmail.com', role: 'player', label: 'Player (Rahul)' },
    { name: 'Suresh Kumar', email: 'owner1@arena.com', role: 'venue_owner', label: 'Venue Owner (Suresh)' },
    { name: 'Anita Roy', email: 'organizer@league.com', role: 'tournament_organizer', label: 'Organizer (Anita)' },
    { name: 'Platform Admin', email: 'admin@sportsconnect.com', role: 'admin', label: 'Admin (System)' }
  ];

  return (
    <>
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 w-full bg-[#0F172A] text-white shadow-md">
        {/* Tricolor Bar */}
        <div className="tricolor-stripe" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Left Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer select-none" 
            onClick={() => setActiveTab('venues')}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF6B00] to-[#F59E0B] flex items-center justify-center font-black text-xl text-white shadow-md">
              🏏
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-black text-lg tracking-tight text-white">SportsConnect</span>
                <span className="bg-[#FF6B00] text-white font-extrabold text-[10px] px-1.5 py-0.5 rounded tracking-wide">
                  BHARAT
                </span>
              </div>
              <span className="text-[10px] text-slate-400 font-medium tracking-wide">From Gully to Stadium</span>
            </div>
          </div>

          {/* Center Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setActiveTab('venues')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'venues' 
                  ? 'bg-slate-800 text-[#FF6B00] border-b-2 border-[#FF6B00]' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Home
            </button>

            <button
              onClick={() => setActiveTab('players')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'players' 
                  ? 'bg-slate-800 text-[#FF6B00] border-b-2 border-[#FF6B00]' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Find Players
            </button>

            <button
              onClick={() => setActiveTab('venues')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'venues' 
                  ? 'bg-slate-800 text-[#FF6B00] border-b-2 border-[#FF6B00]' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Venues
            </button>

            <button
              onClick={() => setActiveTab('games')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'games' 
                  ? 'bg-slate-800 text-[#FF6B00] border-b-2 border-[#FF6B00]' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Games
            </button>

            <button
              onClick={() => setActiveTab('tournaments')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'tournaments' 
                  ? 'bg-slate-800 text-[#FF6B00] border-b-2 border-[#FF6B00]' 
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Tournaments
            </button>

            {user && (user.role === 'venue_owner' || user.role === 'admin') && (
              <button
                onClick={() => setActiveTab('owner')}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all ${
                  activeTab === 'owner' 
                    ? 'bg-slate-800 text-[#FF6B00] border-b-2 border-[#FF6B00]' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                Analytics
              </button>
            )}
          </nav>

          {/* Right Action Menu: Location + Notifications + Quick Demo Role + Auth */}
          <div className="flex items-center gap-3">
            
            {/* Location Selector */}
            <div className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="bg-transparent text-white font-semibold outline-none cursor-pointer text-xs"
              >
                {cities.map((city) => (
                  <option key={city} value={city} className="bg-[#0F172A] text-white">
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Demo Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowRoleMenu(!showRoleMenu)}
                className="text-xs px-2.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 flex items-center gap-1 font-semibold"
                title="Switch demo role"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Role</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {showRoleMenu && (
                <div className="absolute right-0 mt-2 w-60 bg-[#0F172A] rounded-xl p-2 z-50 shadow-2xl border border-slate-700">
                  <div className="px-3 py-1.5 border-b border-slate-700 mb-1">
                    <p className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">Demo User Switcher</p>
                  </div>
                  {demoUsers.map((u) => (
                    <button
                      key={u.email}
                      onClick={() => {
                        onLoginDemo(u.email);
                        setShowRoleMenu(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-medium hover:bg-slate-800 transition-all flex items-center justify-between text-slate-200"
                    >
                      <span>{u.label}</span>
                      <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">{u.role}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notifications Icon */}
            <button className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#FF6B00] rounded-full" />
            </button>

            {/* User Account / Sign In */}
            {user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab('profile')}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all"
                >
                  <div className="w-6 h-6 rounded-full bg-[#FF6B00] flex items-center justify-center font-bold text-xs text-white">
                    {user.full_name.charAt(0)}
                  </div>
                  <span className="text-xs font-bold text-white hidden sm:inline">{user.full_name.split(' ')[0]}</span>
                </button>

                <button
                  onClick={onLogout}
                  className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-all border border-red-500/20"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="btn-primary text-xs px-4 py-2 font-bold"
              >
                Sign In
              </button>
            )}

          </div>

        </div>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0F172A] border-t border-slate-800 px-3 py-2 flex items-center justify-around">
        <button
          onClick={() => setActiveTab('venues')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'venues' ? 'text-[#FF6B00]' : 'text-slate-400'
          }`}
        >
          <Home className="w-4 h-4" />
          <span>Home</span>
        </button>

        <button
          onClick={() => setActiveTab('games')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'games' ? 'text-[#FF6B00]' : 'text-slate-400'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Games</span>
        </button>

        <button
          onClick={() => setActiveTab('venues')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'venues' ? 'text-[#FF6B00]' : 'text-slate-400'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Venues</span>
        </button>

        <button
          onClick={() => setActiveTab('players')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'players' ? 'text-[#FF6B00]' : 'text-slate-400'
          }`}
        >
          <User className="w-4 h-4" />
          <span>Players</span>
        </button>

        <button
          onClick={() => setActiveTab('tournaments')}
          className={`flex flex-col items-center gap-0.5 text-[10px] font-bold ${
            activeTab === 'tournaments' ? 'text-[#FF6B00]' : 'text-slate-400'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Leagues</span>
        </button>
      </div>
    </>
  );
}
