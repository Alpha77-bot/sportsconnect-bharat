import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Navigation, Star, ShieldCheck } from 'lucide-react';

// Fix standard Leaflet marker icon asset issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

export function SportsMap({ venues, games, onSelectVenue, onSelectGame }) {
  const defaultCenter = [12.9716, 77.5946]; // Bangalore Coordinates

  return (
    <div className="mb-12 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>🗺️ Live Sports Network Map</span>
            <span className="badge-saffron">OpenStreetMap</span>
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Discover verified sports turfs, active pickup matches, and local leagues across Bangalore.
          </p>
        </div>
      </div>

      <div className="h-[420px] rounded-2xl overflow-hidden border border-slate-200 relative z-0">
        <MapContainer
          center={defaultCenter}
          zoom={12}
          scrollWheelZoom={false}
          className="h-full w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Venues Markers */}
          {venues && venues.map((v) => (
            <Marker key={`venue-${v.venue_id}`} position={[v.latitude || 12.9716, v.longitude || 77.5946]}>
              <Popup>
                <div className="p-1 space-y-1.5 font-sans">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 uppercase">
                    <ShieldCheck className="w-3 h-3" /> Verified Arena
                  </div>
                  <h4 className="font-extrabold text-slate-900 text-xs m-0">{v.name}</h4>
                  <p className="text-[11px] text-slate-500 m-0">{v.address}</p>
                  <p className="text-xs font-black text-[#FF6B00] m-0">₹{v.courts[0]?.hourly_rate || 600} / hr</p>
                  <button
                    onClick={() => onSelectVenue && onSelectVenue(v)}
                    className="w-full bg-[#0F172A] text-white text-[10px] font-bold py-1 px-2 rounded mt-1 shadow-xs"
                  >
                    View Venue & Book
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}

          {/* Pickup Games Markers */}
          {games && games.map((g) => (
            <Marker key={`game-${g.game_id}`} position={[12.9352 + (g.game_id * 0.01), 77.6245 - (g.game_id * 0.01)]}>
              <Popup>
                <div className="p-1 space-y-1.5 font-sans">
                  <span className="bg-[#FF6B00] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                    MATCH OPEN
                  </span>
                  <h4 className="font-extrabold text-slate-900 text-xs m-0">{g.title}</h4>
                  <p className="text-[11px] text-slate-500 m-0">{g.venue_name} • {g.start_time}</p>
                  <p className="text-xs font-bold text-slate-700 m-0">{g.current_players}/{g.required_players} Players Joined</p>
                  <button
                    onClick={() => onSelectGame && onSelectGame(g)}
                    className="w-full bg-[#FF6B00] text-white text-[10px] font-bold py-1 px-2 rounded mt-1 shadow-xs"
                  >
                    Join Match
                  </button>
                </div>
              </Popup>
            </Marker>
          ))}

        </MapContainer>
      </div>
    </div>
  );
}
