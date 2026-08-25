import React, { useState } from 'react';
import { X, MapPin, Star, ShieldCheck, Calendar, Clock, Users, CheckCircle2 } from 'lucide-react';

export function VenueDetailModal({ venue, onClose, onBookCourt }) {
  if (!venue) return null;

  const peoplePlaying = [
    { name: 'Arjun Verma', sport: 'Football', status: 'Playing 7:00 PM Match' },
    { name: 'Rahul Sharma', sport: 'Football', status: 'Looking for 2 Teammates' },
    { name: 'Kiran Kumar', sport: 'Badminton', status: 'Court 2 Slot Reserved' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl overflow-hidden relative border border-slate-200 shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 text-white bg-slate-900/60 hover:bg-slate-900 p-2 rounded-xl backdrop-blur-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Full-width Immersive Banner Image */}
        <div className="h-64 sm:h-80 w-full relative">
          <img
            src="https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1200&q=80"
            alt={venue.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          <div className="absolute bottom-6 left-6 right-6 z-10 text-white space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> VERIFIED ARENA
              </span>
              <span className="bg-amber-400 text-slate-900 text-[10px] font-black px-2 py-0.5 rounded flex items-center gap-1">
                <Star className="w-3 h-3 fill-slate-900" /> {venue.base_rating}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight drop-shadow-md">
              {venue.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-1 font-medium">
              <MapPin className="w-4 h-4 text-[#FF6B00]" /> {venue.address}, {venue.city}
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Description & Facilities */}
          <div>
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-2">About Venue</h3>
            <p className="text-xs text-slate-600 font-medium leading-relaxed mb-4">{venue.description}</p>

            <div className="flex flex-wrap gap-2">
              {venue.facilities && venue.facilities.split(',').map((fac, idx) => (
                <span key={idx} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-xl text-xs font-bold border border-slate-200">
                  ✓ {fac.trim()}
                </span>
              ))}
            </div>
          </div>

          {/* Courts & Slot Pricing */}
          <div>
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-3">Available Courts & Pitches</h3>
            
            <div className="space-y-3">
              {venue.courts && venue.courts.map((court) => (
                <div key={court.court_id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="font-extrabold text-slate-900 text-sm">{court.court_name}</h4>
                    <p className="text-xs text-slate-500 font-medium">{court.sport_name} • 1-Hour Time Slot</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-base font-black text-[#FF6B00]">₹{court.hourly_rate}</span>
                    <button
                      onClick={() => {
                        onBookCourt && onBookCourt(court);
                        onClose();
                      }}
                      className="btn-primary text-xs px-4 py-2 font-bold rounded-xl shadow-xs"
                    >
                      Book Court Slot
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NEW SIGNATURE CONCEPT — "PEOPLE PLAYING HERE" */}
          <div className="pt-6 border-t border-slate-100">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2">
              <span>👥 PEOPLE PLAYING HERE TODAY</span>
              <span className="live-dot" />
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {peoplePlaying.map((p, pIdx) => (
                <div key={pIdx} className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#0F172A] text-white font-black text-sm flex items-center justify-center">
                    {p.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{p.name}</p>
                    <p className="text-[10px] text-emerald-600 font-bold">{p.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
