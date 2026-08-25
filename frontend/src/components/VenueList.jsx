import React, { useState } from 'react';
import { Star, MapPin, CheckCircle, ChevronRight, Sparkles } from 'lucide-react';
import { BookingModal } from './BookingModal';

export function VenueList({ venues, loading, user, onOpenAuth }) {
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Fallback high quality sports venue imagery
  const venueImages = [
    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1577223625816-7546f13df25d?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=800&q=80'
  ];

  const handleBookClick = (court, venueName) => {
    if (!user) {
      onOpenAuth();
      return;
    }
    setSelectedCourt({
      ...court,
      venue_name: venueName
    });
  };

  const handleSuccess = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {[1, 2, 3].map((n) => (
          <div key={n} className="sport-card h-80 animate-pulse bg-slate-100 rounded-2xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="mb-12">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 animate-bounce font-bold text-xs">
          <Sparkles className="w-5 h-5 text-emerald-200" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Popular Sports Arenas</h2>
          <p className="text-xs text-slate-500 font-medium">Play at verified venues near you.</p>
        </div>
        <span className="badge-saffron">{venues.length} Verified Venues</span>
      </div>

      {venues.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm">
          <p className="text-lg font-bold text-slate-800 mb-1">No Venues Found</p>
          <p className="text-xs text-slate-500">Try clearing filters or search for another location.</p>
        </div>
      ) : (
        /* 3 Cards per row on desktop, 2 on tablet, 1 on mobile */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {venues.map((venue, idx) => {
            const bgImage = venueImages[idx % venueImages.length];

            return (
              <div key={venue.venue_id} className="sport-card overflow-hidden flex flex-col justify-between group">
                
                {/* Top Image Section (16:9 Ratio) */}
                <div>
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-800">
                    <img
                      src={bgImage}
                      alt={venue.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />

                    {/* Verified & Rating Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <div className="flex items-center gap-1 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-amber-500 text-xs font-extrabold shadow-sm">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{venue.base_rating}</span>
                      </div>
                      <span className="badge-verified shadow-sm">VERIFIED</span>
                    </div>

                    {/* Venue Title over Gradient */}
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-lg font-black text-white leading-snug drop-shadow-md">
                        {venue.name}
                      </h3>
                      <p className="text-xs text-slate-200 flex items-center gap-1 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                        <span>{venue.address}, {venue.city}</span>
                      </p>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 space-y-3">
                    
                    {/* Available Sports Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {venue.courts.map((court) => (
                        <span key={court.court_id} className="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700">
                          {court.sport_name === 'Football' ? '⚽' : court.sport_name === 'Badminton' ? '🏸' : court.sport_name === 'Cricket' ? '🏏' : '🏀'} {court.sport_name}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 font-normal">
                      {venue.description}
                    </p>

                  </div>
                </div>

                {/* Card Footer */}
                <div className="p-4 pt-0 border-t border-slate-100 flex items-center justify-between mt-2">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Starting From</p>
                    <p className="text-base font-extrabold text-[#FF6B00]">
                      ₹{venue.courts[0]?.hourly_rate || 600} <span className="text-xs text-slate-500 font-normal">/ hour</span>
                    </p>
                  </div>

                  <button
                    onClick={() => handleBookClick(venue.courts[0], venue.name)}
                    className="btn-navy text-xs px-4 py-2 font-bold rounded-xl flex items-center gap-1 shadow-sm"
                  >
                    <span>View Venue</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Booking Slot Modal */}
      {selectedCourt && (
        <BookingModal
          court={selectedCourt}
          onClose={() => setSelectedCourt(null)}
          onBookingSuccess={handleSuccess}
        />
      )}
    </div>
  );
}
