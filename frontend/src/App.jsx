import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CinematicHero } from './components/CinematicHero';
import { GullyArenaSplit } from './components/GullyArenaSplit';
import { EventPosters } from './components/EventPosters';
import { EditorialVenues } from './components/EditorialVenues';
import { BroadcastTournaments } from './components/BroadcastTournaments';
import { MobileFloatNav } from './components/MobileFloatNav';
import { SportsCity } from './components/SportsCity';
import { LiveFeed } from './components/LiveFeed';
import { PlayNowModal } from './components/PlayNowModal';
import { GameStories } from './components/GameStories';
import { SportDNA } from './components/SportDNA';
import { VenueDiscoveryModes } from './components/VenueDiscoveryModes';
import { VenueDetailModal } from './components/VenueDetailModal';
import { SearchSection } from './components/SearchSection';
import { VenueList } from './components/VenueList';
import { PlayerMatching } from './components/PlayerMatching';
import { CommunityGames } from './components/CommunityGames';
import { LastMinuteRescue } from './components/LastMinuteRescue';
import { TeamBalancingSection } from './components/TeamBalancingSection';
import { SportsMap } from './components/SportsMap';
import { SportsPassport } from './components/SportsPassport';
import { LocalLeagues } from './components/LocalLeagues';
import { TournamentBracket } from './components/TournamentBracket';
import { UserBookings } from './components/UserBookings';
import { OwnerDashboard } from './components/OwnerDashboard';
import { PlayerProfile } from './components/PlayerProfile';
import { AuthModal } from './components/AuthModal';
import { BookingModal } from './components/BookingModal';
import { SaraAssistant } from './components/SaraAssistant';
import { Footer } from './components/Footer';
import { api } from './api';

export default function App() {
  const [activeTab, setActiveTab] = useState('venues');
  const [currentMode, setCurrentMode] = useState('gully');
  const [user, setUser] = useState(null);
  const [sports, setSports] = useState([]);
  const [venues, setVenues] = useState([]);
  const [games, setGames] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  
  const [selectedSportId, setSelectedSportId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [loadingVenues, setLoadingVenues] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPlayNowModal, setShowPlayNowModal] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [bookingCourt, setBookingCourt] = useState(null);

  // Initialize data
  const loadInitialData = async () => {
    try {
      const meRes = await api.getCurrentUser();
      setUser(meRes.user);
    } catch (e) {
      setUser(null);
    }

    try {
      const sportsData = await api.getSports();
      setSports(sportsData);
    } catch (e) {
      console.error(e);
    }

    refreshGames();
    refreshTournaments();
  };

  const refreshVenues = async () => {
    setLoadingVenues(true);
    try {
      const data = await api.getVenues(selectedSportId);
      setVenues(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingVenues(false);
    }
  };

  const refreshGames = async () => {
    try {
      const data = await api.getGames(selectedSportId);
      setGames(data);
    } catch (e) {
      console.error(e);
    }
  };

  const refreshTournaments = async () => {
    try {
      const data = await api.getTournaments();
      setTournaments(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    refreshVenues();
    refreshGames();
  }, [selectedSportId]);

  const handleSaraNavigate = (tabName, sportId) => {
    if (tabName) setActiveTab(tabName);
    if (sportId) setSelectedSportId(sportId);
  };

  const handleLoginDemo = async (email) => {
    try {
      let pwd = 'player123';
      if (email.includes('admin')) pwd = 'admin123';
      else if (email.includes('owner')) pwd = 'owner123';
      else if (email.includes('organizer')) pwd = 'organizer123';

      const res = await api.login(email, pwd);
      setUser(res.user);
      refreshVenues();
    } catch (err) {
      alert('Demo Login Error: ' + err.message);
    }
  };

  const handleLogout = async () => {
    await api.logout();
    setUser(null);
    setActiveTab('venues');
  };

  const filteredVenues = venues.filter((v) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (
      v.name.toLowerCase().includes(q) ||
      v.address.toLowerCase().includes(q) ||
      v.city.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onLoginDemo={handleLoginDemo}
        onLogout={handleLogout}
        onOpenAuth={() => setShowAuthModal(true)}
      />

      {/* Main Ecosystem Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 md:pb-12">
        
        {/* HOMEPAGE CINEMATIC SPORTS MEDIA EXPERIENCE */}
        {activeTab === 'venues' && (
          <>
            {/* CINEMATIC OVERSIZED HERO */}
            <CinematicHero
              onFindGame={() => setShowPlayNowModal(true)}
              onExploreSportsCity={() => {
                const el = document.getElementById('sports-city-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* WHAT'S HAPPENING AROUND YOU Live Activity Ticker */}
            <LiveFeed />

            {/* IMMERSIVE SPLIT-SCREEN GULLY VS ARENA */}
            <GullyArenaSplit onSelectMode={(mode) => setCurrentMode(mode)} />

            {/* LIVE MATCH POSTERS (EVENT POSTERS) */}
            <EventPosters games={games} onJoinGame={() => setActiveTab('games')} />

            {/* EDITORIAL MAGAZINE VENUE DISCOVERY */}
            <EditorialVenues
              venues={filteredVenues}
              onSelectVenue={(v) => setSelectedVenue(v)}
            />

            {/* BANGALORE DIGITAL SPORTS CITY DASHBOARD MAP */}
            <div id="sports-city-section">
              <SportsCity onSelectArea={(areaName) => setSearchQuery(areaName)} />
            </div>

            {/* MULTI-MODE VENUE DISCOVERY CATEGORIES */}
            <VenueDiscoveryModes
              venues={filteredVenues}
              onSelectVenue={(v) => setSelectedVenue(v)}
            />

            {/* Emergency Last Minute Rescue */}
            <LastMinuteRescue />

            {/* Interactive OpenStreetMap Network */}
            <SportsMap
              venues={filteredVenues}
              games={games}
              onSelectVenue={(v) => setSelectedVenue(v)}
              onSelectGame={() => setActiveTab('games')}
            />

            {/* Popular Sports Arenas */}
            <VenueList
              venues={filteredVenues}
              loading={loadingVenues}
              user={user}
              onOpenAuth={() => setShowAuthModal(true)}
            />

            {/* YOUR SPORT DNA */}
            <SportDNA user={user} />

            {/* Player Matching & Chemistry */}
            <PlayerMatching onSelectPlayer={() => setActiveTab('players')} />

            {/* Automated Team Balancing */}
            <TeamBalancingSection />

            {/* SPORTS BROADCAST TOURNAMENT SCOREBOARD */}
            <BroadcastTournaments tournaments={tournaments} />

            {/* Local Leagues & Challenge Flow */}
            <LocalLeagues />

            {/* Digital Sports Passport */}
            <SportsPassport user={user} />
          </>
        )}

        {/* FIND PLAYERS VIEW */}
        {activeTab === 'players' && (
          <>
            <PlayerMatching onSelectPlayer={() => {}} />
            <SportDNA user={user} />
            <SportsPassport user={user} />
            <TeamBalancingSection />
          </>
        )}

        {/* GAMES VIEW */}
        {activeTab === 'games' && (
          <>
            <EventPosters games={games} onJoinGame={() => {}} />
            <CommunityGames
              games={games}
              sports={sports}
              user={user}
              onRefreshGames={refreshGames}
              onOpenAuth={() => setShowAuthModal(true)}
            />
            <LastMinuteRescue />
            <TeamBalancingSection />
          </>
        )}

        {/* TOURNAMENTS VIEW */}
        {activeTab === 'tournaments' && (
          <>
            <BroadcastTournaments tournaments={tournaments} />
            <TournamentBracket tournaments={tournaments} />
            <LocalLeagues />
          </>
        )}

        {/* USER BOOKINGS VIEW */}
        {activeTab === 'bookings' && user && (
          <UserBookings user={user} />
        )}

        {/* VENUE OWNER ANALYTICS VIEW */}
        {activeTab === 'owner' && user && (user.role === 'venue_owner' || user.role === 'admin') && (
          <OwnerDashboard sports={sports} user={user} />
        )}

        {/* PROFILE VIEW */}
        {activeTab === 'profile' && user && (
          <PlayerProfile user={user} />
        )}

      </main>

      {/* SARA AI Conversational Assistant */}
      <SaraAssistant onNavigateTab={handleSaraNavigate} />

      {/* Mobile Floating Bottom Bar */}
      <MobileFloatNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onPlayClick={() => setShowPlayNowModal(true)}
      />

      {/* PLAY NOW Fast Flow Modal */}
      {showPlayNowModal && (
        <PlayNowModal
          onClose={() => setShowPlayNowModal(false)}
          onJoinGame={() => {
            setShowPlayNowModal(false);
            setActiveTab('games');
          }}
        />
      )}

      {/* IMMERSIVE VENUE DETAIL MODAL WITH "PEOPLE PLAYING HERE" */}
      {selectedVenue && (
        <VenueDetailModal
          venue={selectedVenue}
          onClose={() => setSelectedVenue(null)}
          onBookCourt={(court) => setBookingCourt(court)}
        />
      )}

      {/* Booking Modal */}
      {bookingCourt && (
        <BookingModal
          court={bookingCourt}
          onClose={() => setBookingCourt(null)}
          onBookingSuccess={() => {
            setBookingCourt(null);
            setActiveTab('bookings');
          }}
        />
      )}

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onAuthSuccess={(u) => {
            setUser(u);
            refreshVenues();
          }}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
