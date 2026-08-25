import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, CheckCircle, AlertCircle, ShieldCheck } from 'lucide-react';
import { api } from '../api';

export function BookingModal({ court, onClose, onBookingSuccess }) {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [slotsData, setSlotsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!court) return;
    setLoading(true);
    setError('');
    api.getCourtSlots(court.court_id, selectedDate)
      .then((data) => {
        setSlotsData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [court, selectedDate]);

  const handleBook = async () => {
    if (!selectedSlot) return;
    setBookingLoading(true);
    setError('');
    try {
      const res = await api.bookCourt(court.court_id, selectedDate, selectedSlot);
      setBookingLoading(false);
      onBookingSuccess(res.message);
      onClose();
    } catch (err) {
      setError(err.message);
      setBookingLoading(false);
    }
  };

  if (!court) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-3xl p-6 sm:p-8 relative border border-slate-200 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#0F172A] flex items-center justify-center text-white font-extrabold text-2xl shadow-md">
            🏟️
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">{court.court_name}</h3>
            <p className="text-xs text-slate-500 font-medium">
              {court.venue_name || 'SportsConnect Arena'} • <span className="text-[#FF6B00] font-extrabold">₹{court.hourly_rate} / Hour</span>
            </p>
          </div>
        </div>

        {/* Date Selector */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#FF6B00]" /> Select Playing Date
          </label>
          <input
            type="date"
            value={selectedDate}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setSelectedSlot(null);
            }}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 font-bold text-xs outline-none focus:border-[#FF6B00] focus:bg-white transition-all"
          />
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Slots Grid */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-emerald-600" /> Available 1-Hour Slots (IST)
          </label>

          {loading ? (
            <div className="py-8 text-center text-xs text-slate-400">Loading court availability...</div>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 max-h-56 overflow-y-auto pr-1">
              {slotsData?.time_slots.map((slot) => {
                const isBooked = slotsData?.booked_times.includes(slot);
                const isSelected = selectedSlot === slot;

                return (
                  <button
                    key={slot}
                    disabled={isBooked}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border ${
                      isBooked
                        ? 'bg-red-50 border-red-200 text-red-400 cursor-not-allowed line-through opacity-60'
                        : isSelected
                        ? 'bg-[#FF6B00] text-white border-[#FF6B00] shadow-md shadow-[#FF6B00]/30'
                        : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    {slot} {isBooked ? '(Booked)' : ''}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Lock & Payment Footer */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="text-xs text-slate-500 font-medium flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Instant Lock Guarantee</span>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={onClose} className="btn-secondary text-xs px-4 py-2 font-bold rounded-xl">
              Cancel
            </button>
            <button
              disabled={!selectedSlot || bookingLoading}
              onClick={handleBook}
              className="btn-primary text-xs px-6 py-2.5 font-bold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-[#FF6B00]/30"
            >
              {bookingLoading ? 'Confirming...' : `Confirm & Pay ₹${court.hourly_rate}`}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
