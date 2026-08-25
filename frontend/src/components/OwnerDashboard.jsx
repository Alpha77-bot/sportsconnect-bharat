import React, { useState, useEffect } from 'react';
import { DollarSign, Calendar, TrendingUp, Plus, Building2, LayoutGrid, CheckCircle, BarChart2 } from 'lucide-react';
import { api } from '../api';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export function OwnerDashboard({ sports, user }) {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form states
  const [venueName, setVenueName] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [venueCity, setVenueCity] = useState('Bangalore');
  const [venueDesc, setVenueDesc] = useState('');
  const [venuePhone, setVenuePhone] = useState('+91 9845012345');
  const [venueFacilities, setVenueFacilities] = useState('Parking, Floodlights, Lockers');
  
  const [selectedVenueId, setSelectedVenueId] = useState('');
  const [courtName, setCourtName] = useState('');
  const [courtSportId, setCourtSportId] = useState(1);
  const [courtRate, setCourtRate] = useState(600);

  const [toast, setToast] = useState('');

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      const data = await api.getOwnerAnalytics();
      setAnalytics(data);
      if (data.venues && data.venues.length > 0 && !selectedVenueId) {
        setSelectedVenueId(data.venues[0].venue_id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnalytics();
  }, []);

  const handleAddVenue = async (e) => {
    e.preventDefault();
    try {
      await api.addVenue({
        name: venueName,
        address: venueAddress,
        city: venueCity,
        description: venueDesc,
        contact_phone: venuePhone,
        facilities: venueFacilities
      });
      setToast('Venue registered successfully!');
      setVenueName('');
      setVenueAddress('');
      loadAnalytics();
      setTimeout(() => setToast(''), 4000);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddCourt = async (e) => {
    e.preventDefault();
    try {
      await api.addCourt({
        venue_id: selectedVenueId,
        sport_id: courtSportId,
        court_name: courtName,
        hourly_rate: courtRate
      });
      setToast('Court registered successfully!');
      setCourtName('');
      loadAnalytics();
      setTimeout(() => setToast(''), 4000);
    } catch (err) {
      alert(err.message);
    }
  };

  // Chart Data Configuration
  const revenueChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Daily Revenue (₹)',
        data: [1200, 2400, 1800, 3600, 4800, 8400, 7200],
        backgroundColor: '#FF6B00',
        borderRadius: 8,
      },
    ],
  };

  const peakHoursChartData = {
    labels: ['06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
    datasets: [
      {
        label: 'Court Bookings Volume',
        data: [4, 2, 3, 5, 12, 14],
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  if (loading) {
    return <div className="bg-white rounded-3xl p-12 text-center text-xs text-slate-500">Loading Venue Owner Analytics...</div>;
  }

  return (
    <div className="mb-12 space-y-6">
      
      {/* Toast Alert */}
      {toast && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Venue Owner & Court Analytics</h2>
        <p className="text-xs text-slate-500 font-medium">Real-time revenue metrics, peak booking hours, and court utilization statistics.</p>
      </div>

      {/* Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="sport-card p-5">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Total Revenue</p>
          <h3 className="text-2xl font-black text-[#FF6B00]">₹{analytics?.total_revenue || 0}</h3>
          <p className="text-[11px] text-emerald-600 font-bold mt-2 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +18.4% this month
          </p>
        </div>

        <div className="sport-card p-5">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Total Bookings</p>
          <h3 className="text-2xl font-black text-slate-900">{analytics?.total_bookings || 0}</h3>
          <p className="text-[11px] text-slate-500 mt-2 font-medium">Reserved slots</p>
        </div>

        <div className="sport-card p-5">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Popular Sport</p>
          <h3 className="text-2xl font-black text-slate-900">Football (7v7)</h3>
          <p className="text-[11px] text-slate-500 mt-2 font-medium">45% of total bookings</p>
        </div>

        <div className="sport-card p-5">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1">Peak Booking Hours</p>
          <h3 className="text-2xl font-black text-emerald-600">6 PM - 9 PM</h3>
          <p className="text-[11px] text-slate-500 mt-2 font-medium">88% Court Utilization</p>
        </div>

      </div>

      {/* Chart Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-sm font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-[#FF6B00]" /> Weekly Revenue Trend (₹)
          </h3>
          <Bar data={revenueChartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-sm font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" /> Peak Booking Hours Distribution
          </h3>
          <Line data={peakHoursChartData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
        </div>

      </div>

      {/* Forms Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Register Venue Form */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#FF6B00]" /> Register New Arena
          </h3>

          <form onSubmit={handleAddVenue} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Venue Name</label>
              <input
                type="text"
                required
                placeholder="Royal Turf Arena"
                value={venueName}
                onChange={(e) => setVenueName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-medium outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Address</label>
                <input
                  type="text"
                  required
                  placeholder="100 Feet Rd, Indiranagar"
                  value={venueAddress}
                  onChange={(e) => setVenueAddress(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-medium outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">City</label>
                <input
                  type="text"
                  value={venueCity}
                  onChange={(e) => setVenueCity(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-medium outline-none"
                />
              </div>
            </div>

            <button type="submit" className="btn-primary w-full justify-center py-2.5 rounded-xl font-bold mt-2">
              Save Venue
            </button>
          </form>
        </div>

        {/* Add Court Form */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h3 className="text-base font-extrabold text-slate-900 mb-4 flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-emerald-600" /> Register Court / Pitch
          </h3>

          <form onSubmit={handleAddCourt} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Select Venue</label>
              <select
                value={selectedVenueId}
                onChange={(e) => setSelectedVenueId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-bold outline-none"
              >
                {analytics?.venues?.map((v) => (
                  <option key={v.venue_id} value={v.venue_id}>
                    {v.name} ({v.city})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Court Name</label>
              <input
                type="text"
                required
                placeholder="Football Pitch 2 (B)"
                value={courtName}
                onChange={(e) => setCourtName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-medium outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Sport Type</label>
                <select
                  value={courtSportId}
                  onChange={(e) => setCourtSportId(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-bold outline-none"
                >
                  {sports.map((s) => (
                    <option key={s.sport_id} value={s.sport_id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Rate / Hour (₹)</label>
                <input
                  type="number"
                  required
                  value={courtRate}
                  onChange={(e) => setCourtRate(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-800 text-xs font-medium outline-none"
                />
              </div>
            </div>

            <button type="submit" className="btn-navy w-full justify-center py-2.5 rounded-xl font-bold mt-2">
              Register Pitch
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
