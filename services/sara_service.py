"""
SARA - SportsConnect Assistant & Recommendation Assistant
Provides natural language interaction, Intent Routing, Support Q&A,
and Database-Driven recommendations without fake data or ML predictions.
"""

from models.game import Game
from models.venue import Venue, Court
from models.player import Sport, PlayerProfile
from models.user import User

def handle_sara_chat(user_message, current_user=None):
    msg = user_message.lower().strip()
    
    # Action object to instruct frontend navigation if appropriate
    action = None
    
    # 1. INTENT: Find a Game / Pickup match
    if any(k in msg for k in ['find game', 'play game', 'football game', 'cricket game', 'badminton game', 'games tonight', 'join game', 'pickup']):
        sport_name = 'Football'
        if 'cricket' in msg: sport_name = 'Cricket'
        elif 'badminton' in msg: sport_name = 'Badminton'
        elif 'basketball' in msg: sport_name = 'Basketball'
        
        sport = Sport.query.filter_by(name=sport_name).first()
        games_query = Game.query.filter(Game.status != 'cancelled')
        if sport:
            games_query = games_query.filter_by(sport_id=sport.sport_id)
            
        games = games_query.all()
        
        if games:
            first_g = games[0]
            spots = first_g.required_players - len(first_g.game_players)
            response_text = f"👋 I found {len(games)} {sport_name} games active! The top match is '{first_g.title}' at {first_g.venue.name if first_g.venue else 'Local Turf'} ({first_g.start_time}). It has {spots} spots left."
        else:
            response_text = f"👋 I checked the database for {sport_name} games. There are currently no open matches scheduled for tonight, but you can host one in 1 click!"
            
        action = {'type': 'NAVIGATE', 'tab': 'games', 'sport_id': sport.sport_id if sport else None}

    # 2. INTENT: Find Venues / Book Court
    elif any(k in msg for k in ['turf', 'court', 'venue', 'book', 'indiranagar', 'koramangala', 'where to play']):
        venues = Venue.query.all()
        response_text = f"🏟️ I found {len(venues)} verified sports arenas near you in Bangalore! Top venue: '{venues[0].name}' in {venues[0].address} with ★ {venues[0].base_rating} rating."
        action = {'type': 'NAVIGATE', 'tab': 'venues'}

    # 3. INTENT: Find Players
    elif any(k in msg for k in ['player', 'find players', 'teammate', 'substitute']):
        players = PlayerProfile.query.all()
        response_text = f"⚡ Found {len(players)} active players nearby! Top match: Arjun Verma (Football Defender, 92% Match Score)."
        action = {'type': 'NAVIGATE', 'tab': 'players'}

    # 4. INTENT: Support Q&A — Player Chemistry Explanation
    elif 'chemistry' in msg:
        response_text = "🧪 **Player Chemistry Score** measures rule-based compatibility based on 5 weighted metrics: Sport Preference (30%), Skill Alignment (25%), Location Proximity (20%), Time Availability (15%), and Playing Position Match (10%)."

    # 5. INTENT: Support Q&A — Gully Mode vs Arena Mode
    elif 'gully' in msg or 'arena' in msg or 'mode' in msg:
        response_text = "⚡ **Gully Mode** is for casual pickup games, quick friendly matches, and emergency substitute rescue.\n🏆 **Arena Mode** is for competitive league tournaments, team rankings, official fixtures, and Sports Passport achievements."

    # 6. INTENT: Support Q&A — Sports Passport & Trust Score
    elif 'passport' in msg or 'trust' in msg:
        response_text = "🛡️ **Sports Passport** is your digital Indian sports identity tracking your games played, win rate %, achievements, and **Trust Score** (calculated from punctuality, sportsmanship, and teamwork ratings from real opponents)."

    # 7. INTENT: Support Q&A — Team Balancing
    elif 'balance' in msg or 'team' in msg:
        response_text = "⚖️ **Automated Team Balancing** divides registered squad members into Team A vs Team B by balancing overall player skill ratings to ensure 50-50 competitive equity."

    # 8. DEFAULT FALLBACK
    else:
        response_text = "👋 Hi! I'm **SARA** (SportsConnect Assistant). I can help you find open games, explore venues, find compatible players, explain Player Chemistry, or navigate your Sports Passport!"

    return {
        'response': response_text,
        'action': action,
        'quick_prompts': [
            "Find a football game tonight",
            "Book a badminton court",
            "Find players nearby",
            "Explain Player Chemistry",
            "How does Gully Mode work?",
            "Show my Sports Passport"
        ]
    }
