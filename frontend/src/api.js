const API_BASE = 'http://127.0.0.1:5000/api/v1';

export async function fetchApi(endpoint, options = {}) {
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || 'An API error occurred');
  }
  return data;
}

export const api = {
  // Auth
  login: (email, password) => fetchApi('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  logout: () => fetchApi('/auth/logout', { method: 'POST' }),
  getCurrentUser: () => fetchApi('/auth/me'),
  register: (payload) => fetchApi('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),

  // Sports
  getSports: () => fetchApi('/sports'),

  // Venues
  getVenues: (sportId) => fetchApi(`/venues${sportId ? `?sport_id=${sportId}` : ''}`),
  getVenueDetail: (id) => fetchApi(`/venues/${id}`),
  addVenueReview: (id, rating, review_text) => fetchApi(`/venues/${id}/reviews`, { method: 'POST', body: JSON.stringify({ rating, review_text }) }),
  addVenue: (payload) => fetchApi('/venues/add', { method: 'POST', body: JSON.stringify(payload) }),
  addCourt: (payload) => fetchApi('/courts/add', { method: 'POST', body: JSON.stringify(payload) }),

  // Bookings
  getCourtSlots: (courtId, date) => fetchApi(`/courts/${courtId}/slots?date=${date}`),
  bookCourt: (courtId, bookingDate, startTime) => fetchApi('/bookings/book', { method: 'POST', body: JSON.stringify({ court_id: courtId, booking_date: bookingDate, start_time: startTime }) }),
  getUserBookings: () => fetchApi('/bookings'),
  cancelBooking: (id) => fetchApi(`/bookings/${id}/cancel`, { method: 'POST' }),

  // Games
  getGames: (sportId) => fetchApi(`/games${sportId ? `?sport_id=${sportId}` : ''}`),
  getGameDetail: (id) => fetchApi(`/games/${id}`),
  createGame: (payload) => fetchApi('/games/create', { method: 'POST', body: JSON.stringify(payload) }),
  joinGame: (id) => fetchApi(`/games/${id}/join`, { method: 'POST' }),
  leaveGame: (id) => fetchApi(`/games/${id}/leave`, { method: 'POST' }),
  balanceTeams: (id) => fetchApi(`/games/${id}/balance-teams`, { method: 'POST' }),

  // Tournaments
  getTournaments: () => fetchApi('/tournaments'),
  getTournamentDetail: (id) => fetchApi(`/tournaments/${id}`),

  // Analytics
  getOwnerAnalytics: () => fetchApi('/analytics/venue-owner'),

  // SARA AI Assistant & Game Pulse
  saraChat: (message) => fetchApi('/sara/chat', { method: 'POST', body: JSON.stringify({ message }) }),
  getGamePulse: () => fetchApi('/game-pulse'),
};

