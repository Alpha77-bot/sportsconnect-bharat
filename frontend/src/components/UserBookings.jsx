import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, CheckCircle, XCircle } from 'lucide-react';
import { api } from '../api';

export function UserBookings({ user }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState('');

  const loadBookings = async () => {
    setLoading(true);
    try {
      const data = await api.getUserBookings();
      setBookings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    try {
      const res = await api.cancelBooking(bookingId);
      setToast(res.message);
      loadBookings();
      setTimeout(() => setToast(''), 4000);
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return <div className="bg-white rounded-3xl p-12 text-center text-xs text-slate-400">Loading your bookings...</div>;
  }

  return (
    <div className="mb-12 space-y-6">
      
      {toast && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
          {toast}
        </div>
      )}

      <div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">My Reserved Pitch & Court Slots</h2>
        <p className="text-xs text-slate-500 font-medium">Manage your active court reservations and slot passes.</p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm">
          <p className="text-lg font-bold text-slate-800 mb-1">No Active Bookings Yet</p>
          <p className="text-xs text-slate-500">Browse sports venues to reserve your first 1-hour turf slot!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bookings.map((b) => (
            <div key={b.booking_id} className="sport-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2.5 py-0.5 rounded text-xs font-extrabold ${b.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' : 'bg-red-100 text-red-700 border border-red-200'}`}>
                    {b.status.toUpperCase()}
                  </span>
                  <span className="text-base font-extrabold text-[#FF6B00]">₹{b.total_price}</span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 mb-1">{b.court_name}</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mb-3">
                  <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                  <span>{b.venue_name} ({b.address})</span>
                </p>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 mb-4 flex items-center justify-between text-xs font-bold text-slate-700">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-amber-500" /> {b.booking_date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-emerald-600" /> {b.start_time} - {b.end_time}
                  </span>
                </div>
              </div>

              {b.status === 'confirmed' && (
                <div className="pt-3 border-t border-slate-100 flex justify-end">
                  <button
                    onClick={() => handleCancel(b.booking_id)}
                    className="text-xs text-red-600 hover:text-red-700 font-bold px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 transition-all"
                  >
                    Cancel Booking
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
