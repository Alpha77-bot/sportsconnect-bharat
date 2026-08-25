from flask import Blueprint, request, jsonify, session
from datetime import datetime
from models import db
from models.user import User
from models.player import Sport, PlayerProfile, Rating
from models.venue import Venue, Court, VenueReview
from models.booking import Booking
from models.game import Game, GamePlayer
from models.tournament import Tournament, Team, TeamPlayer, TournamentMatch
from services.venue_recommender import recommend_venues
from services.matching_service import find_substitute_players
from services.team_balancer import balance_game_teams
from services.analytics_service import get_venue_owner_analytics

api_bp = Blueprint('api', __name__, url_prefix='/api/v1')

# --- AUTH ENDPOINTS ---
@api_bp.route('/auth/login', methods=['POST'])
def api_login():
    data = request.get_json() or {}
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    user = User.query.filter_by(email=email).first()
    if user and user.check_password(password):
        session['user_id'] = user.user_id
        session['full_name'] = user.full_name
        session['role'] = user.role
        
        user_dict = user.to_dict()
        if user.profile:
            user_dict['profile'] = {
                'age': user.profile.age,
                'location_name': user.profile.location_name,
                'skill_level': user.profile.skill_level,
                'playing_position': user.profile.playing_position,
                'overall_rating': user.profile.overall_rating,
                'matches_played': user.profile.matches_played,
                'matches_won': user.profile.matches_won
            }
        return jsonify({'message': 'Login successful', 'user': user_dict})
    
    return jsonify({'error': 'Invalid email or password'}), 401

@api_bp.route('/auth/logout', methods=['POST'])
def api_logout():
    session.clear()
    return jsonify({'message': 'Logged out successfully'})

@api_bp.route('/auth/me', methods=['GET'])
def api_me():
    user_id = session.get('user_id')
    if not user_id:
        return jsonify({'user': None})
    
    user = User.query.get(user_id)
    if not user:
        return jsonify({'user': None})
    
    user_dict = user.to_dict()
    if user.profile:
        user_dict['profile'] = {
            'age': user.profile.age,
            'location_name': user.profile.location_name,
            'skill_level': user.profile.skill_level,
            'playing_position': user.profile.playing_position,
            'overall_rating': user.profile.overall_rating,
            'matches_played': user.profile.matches_played,
            'matches_won': user.profile.matches_won
        }
    return jsonify({'user': user_dict})

@api_bp.route('/auth/register', methods=['POST'])
def api_register():
    data = request.get_json() or {}
    full_name = data.get('full_name')
    email = data.get('email')
    password = data.get('password')
    phone_number = data.get('phone_number', '')
    role = data.get('role', 'player')
    preferred_sport_id = data.get('preferred_sport_id', 1)
    skill_level = data.get('skill_level', 'intermediate')

    if User.query.filter_by(email=email).first():
        return jsonify({'error': 'Email already registered'}), 400

    user = User(
        full_name=full_name,
        email=email,
        phone_number=phone_number,
        role=role
    )
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    if role == 'player':
        profile = PlayerProfile(
            user_id=user.user_id,
            preferred_sport_id=preferred_sport_id,
            skill_level=skill_level,
            location_name='Bangalore, India'
        )
        db.session.add(profile)
        db.session.commit()

    session['user_id'] = user.user_id
    session['full_name'] = user.full_name
    session['role'] = user.role

    return jsonify({'message': 'Registration successful', 'user': user.to_dict()})

# --- SPORTS ENDPOINT ---
@api_bp.route('/sports', methods=['GET'])
def get_sports():
    sports = Sport.query.all()
    return jsonify([{
        'sport_id': s.sport_id,
        'name': s.name,
        'category': s.category,
        'default_players_per_team': s.default_players_per_team
    } for s in sports])

# --- VENUES & COURTS ---
@api_bp.route('/venues', methods=['GET'])
def get_venues():
    sport_id = request.args.get('sport_id', type=int)
    query = Venue.query
    if sport_id:
        query = query.join(Court).filter(Court.sport_id == sport_id, Court.is_active == True)
    
    venues = query.all()
    
    user = User.query.get(session.get('user_id')) if 'user_id' in session else None
    profile = user.profile if user else None
    
    recs = recommend_venues(profile, venues, sport_id=sport_id, limit=20)
    
    result = []
    for item in recs:
        venue_dict = item['venue']
        venue_obj = Venue.query.get(venue_dict['venue_id'])
        if not venue_obj:
            continue

        courts = [{
            'court_id': c.court_id,
            'court_name': c.court_name,
            'sport_id': c.sport_id,
            'sport_name': c.sport.name if c.sport else '',
            'hourly_rate': c.hourly_rate,
            'is_active': c.is_active
        } for c in venue_obj.courts if c.is_active]

        result.append({
            'venue_id': venue_obj.venue_id,
            'name': venue_obj.name,
            'description': venue_obj.description,
            'address': venue_obj.address,
            'city': venue_obj.city,
            'latitude': venue_obj.latitude,
            'longitude': venue_obj.longitude,
            'base_rating': venue_obj.base_rating,
            'contact_phone': venue_obj.contact_phone,
            'facilities': venue_obj.facilities.split(',') if isinstance(venue_obj.facilities, str) else venue_obj.facilities,
            'match_score': item['recommendation_score'],
            'distance_km': item['distance_km'],
            'courts': courts
        })
        
    return jsonify(result)


@api_bp.route('/venues/<int:venue_id>', methods=['GET'])
def get_venue_detail(venue_id):
    v = Venue.query.get_or_404(venue_id)
    courts = Court.query.filter_by(venue_id=venue_id, is_active=True).all()
    reviews = VenueReview.query.filter_by(venue_id=venue_id).order_by(VenueReview.created_at.desc()).all()

    return jsonify({
        'venue_id': v.venue_id,
        'owner_id': v.owner_id,
        'name': v.name,
        'description': v.description,
        'address': v.address,
        'city': v.city,
        'base_rating': v.base_rating,
        'contact_phone': v.contact_phone,
        'facilities': v.facilities.split(',') if v.facilities else [],
        'courts': [{
            'court_id': c.court_id,
            'court_name': c.court_name,
            'sport_id': c.sport_id,
            'sport_name': c.sport.name if c.sport else '',
            'hourly_rate': c.hourly_rate
        } for c in courts],
        'reviews': [{
            'review_id': r.review_id,
            'user_id': r.user_id,
            'user_name': r.user.full_name if r.user else 'Anonymous',
            'rating': r.rating,
            'review_text': r.review_text,
            'created_at': r.created_at.strftime('%Y-%m-%d %H:%M') if r.created_at else ''
        } for r in reviews]
    })

@api_bp.route('/venues/<int:venue_id>/reviews', methods=['POST'])
def add_venue_review(venue_id):
    if 'user_id' not in session:
        return jsonify({'error': 'Authentication required'}), 401
        
    data = request.get_json() or {}
    rating = data.get('rating', 5)
    review_text = data.get('review_text', '')

    rev = VenueReview(
        venue_id=venue_id,
        user_id=session['user_id'],
        rating=rating,
        review_text=review_text
    )
    db.session.add(rev)
    
    venue = Venue.query.get(venue_id)
    all_revs = VenueReview.query.filter_by(venue_id=venue_id).all()
    all_revs.append(rev)
    venue.base_rating = round(sum(r.rating for r in all_revs) / len(all_revs), 2)
    
    db.session.commit()
    return jsonify({'message': 'Review posted successfully!'})

@api_bp.route('/venues/add', methods=['POST'])
def add_venue_api():
    if 'user_id' not in session:
        return jsonify({'error': 'Authentication required'}), 401
    if session.get('role') not in ['venue_owner', 'admin']:
        return jsonify({'error': 'Unauthorized'}), 403

    data = request.get_json() or {}
    venue = Venue(
        owner_id=session['user_id'],
        name=data.get('name'),
        address=data.get('address'),
        city=data.get('city', 'Bangalore'),
        latitude=float(data.get('latitude', 12.9716)),
        longitude=float(data.get('longitude', 77.5946)),
        description=data.get('description'),
        facilities=data.get('facilities', 'Parking, Floodlights'),
        contact_phone=data.get('contact_phone')
    )
    db.session.add(venue)
    db.session.commit()
    return jsonify({'message': 'Venue added successfully', 'venue_id': venue.venue_id})

@api_bp.route('/courts/add', methods=['POST'])
def add_court_api():
    if 'user_id' not in session:
        return jsonify({'error': 'Authentication required'}), 401
    if session.get('role') not in ['venue_owner', 'admin']:
        return jsonify({'error': 'Unauthorized'}), 403

    data = request.get_json() or {}
    court = Court(
        venue_id=int(data.get('venue_id')),
        sport_id=int(data.get('sport_id')),
        court_name=data.get('court_name'),
        hourly_rate=float(data.get('hourly_rate', 500.0))
    )
    db.session.add(court)
    db.session.commit()
    return jsonify({'message': 'Court registered successfully', 'court_id': court.court_id})

# --- BOOKINGS ---
@api_bp.route('/courts/<int:court_id>/slots', methods=['GET'])
def get_court_slots(court_id):
    court = Court.query.get_or_404(court_id)
    selected_date = request.args.get('date', datetime.today().strftime('%Y-%m-%d'))
    
    booked_slots = Booking.query.filter_by(
        court_id=court_id,
        booking_date=selected_date,
        status='confirmed'
    ).all()
    
    booked_times = [b.start_time for b in booked_slots]
    time_slots = [f"{h:02d}:00" for h in range(6, 23)]
    
    return jsonify({
        'court_id': court.court_id,
        'court_name': court.court_name,
        'hourly_rate': court.hourly_rate,
        'venue_name': court.venue.name if court.venue else '',
        'selected_date': selected_date,
        'time_slots': time_slots,
        'booked_times': booked_times
    })

@api_bp.route('/bookings/book', methods=['POST'])
def create_booking_api():
    if 'user_id' not in session:
        return jsonify({'error': 'Authentication required'}), 401

    data = request.get_json() or {}
    court_id = int(data.get('court_id'))
    booking_date = data.get('booking_date')
    start_time = data.get('start_time')

    start_hour = int(start_time.split(':')[0])
    end_time = f"{start_hour + 1:02d}:00"

    court = Court.query.get_or_404(court_id)

    # Double booking lock check
    existing = Booking.query.filter_by(
        court_id=court_id,
        booking_date=booking_date,
        start_time=start_time,
        status='confirmed'
    ).first()

    if existing:
        return jsonify({'error': f'Slot {start_time} - {end_time} on {booking_date} is already booked!'}), 400

    booking = Booking(
        user_id=session['user_id'],
        court_id=court_id,
        booking_date=booking_date,
        start_time=start_time,
        end_time=end_time,
        total_price=court.hourly_rate,
        status='confirmed'
    )

    try:
        db.session.add(booking)
        db.session.commit()
        return jsonify({
            'message': 'Booking Confirmed!',
            'booking_id': booking.booking_id,
            'details': {
                'court_name': court.court_name,
                'booking_date': booking_date,
                'start_time': start_time,
                'end_time': end_time,
                'total_price': court.hourly_rate
            }
        })
    except Exception:
        db.session.rollback()
        return jsonify({'error': 'Double booking constraint triggered. Slot was taken!'}), 400

@api_bp.route('/bookings', methods=['GET'])
def get_user_bookings():
    if 'user_id' not in session:
        return jsonify({'error': 'Authentication required'}), 401

    bookings = Booking.query.filter_by(user_id=session['user_id']).order_by(Booking.created_at.desc()).all()
    return jsonify([{
        'booking_id': b.booking_id,
        'court_name': b.court.court_name if b.court else '',
        'venue_name': b.court.venue.name if (b.court and b.court.venue) else '',
        'address': b.court.venue.address if (b.court and b.court.venue) else '',
        'booking_date': b.booking_date,
        'start_time': b.start_time,
        'end_time': b.end_time,
        'total_price': b.total_price,
        'status': b.status,
        'created_at': b.created_at.strftime('%Y-%m-%d %H:%M') if b.created_at else ''
    } for b in bookings])

@api_bp.route('/bookings/<int:booking_id>/cancel', methods=['POST'])
def cancel_booking_api(booking_id):
    if 'user_id' not in session:
        return jsonify({'error': 'Authentication required'}), 401

    booking = Booking.query.get_or_404(booking_id)
    if booking.user_id != session['user_id'] and session.get('role') != 'admin':
        return jsonify({'error': 'Unauthorized'}), 403

    booking.status = 'cancelled'
    db.session.commit()
    return jsonify({'message': 'Booking cancelled successfully'})

# --- COMMUNITY GAMES ---
@api_bp.route('/games', methods=['GET'])
def get_games():
    sport_id = request.args.get('sport_id', type=int)
    query = Game.query.filter(Game.status != 'cancelled')
    if sport_id:
        query = query.filter_by(sport_id=sport_id)

    games = query.order_by(Game.created_at.desc()).all()
    
    result = []
    for g in games:
        current_players = len(g.game_players)
        result.append({
            'game_id': g.game_id,
            'title': g.title,
            'sport_id': g.sport_id,
            'sport_name': g.sport.name if g.sport else '',
            'venue_name': g.venue.name if g.venue else 'Community Park / Local Field',
            'court_name': g.court.court_name if g.court else '',
            'game_date': g.game_date,
            'start_time': g.start_time,
            'end_time': g.end_time,
            'required_players': g.required_players,
            'current_players': current_players,
            'min_skill_level': g.min_skill_level,
            'status': g.status,
            'creator_name': g.creator.full_name if g.creator else ''
        })

    return jsonify(result)

@api_bp.route('/games/create', methods=['POST'])
def create_game_api():
    if 'user_id' not in session:
        return jsonify({'error': 'Authentication required'}), 401

    data = request.get_json() or {}
    game = Game(
        creator_id=session['user_id'],
        sport_id=int(data.get('sport_id')),
        venue_id=int(data['venue_id']) if data.get('venue_id') else None,
        court_id=int(data['court_id']) if data.get('court_id') else None,
        title=data.get('title'),
        game_date=data.get('game_date'),
        start_time=data.get('start_time'),
        end_time=data.get('end_time'),
        required_players=int(data.get('required_players', 10)),
        min_skill_level=data.get('min_skill_level', 'beginner')
    )
    db.session.add(game)
    db.session.commit()

    gp = GamePlayer(game_id=game.game_id, user_id=session['user_id'])
    db.session.add(gp)
    db.session.commit()

    return jsonify({'message': 'Game created successfully', 'game_id': game.game_id})

@api_bp.route('/games/<int:game_id>', methods=['GET'])
def get_game_detail(game_id):
    g = Game.query.get_or_404(game_id)
    
    players = []
    for gp in g.game_players:
        p_user = gp.user
        p_prof = p_user.profile if p_user else None
        players.append({
            'game_player_id': gp.id,
            'user_id': gp.user_id,
            'full_name': p_user.full_name if p_user else '',
            'assigned_team': gp.assigned_team,
            'skill_level': p_prof.skill_level if p_prof else 'intermediate',
            'overall_rating': p_prof.overall_rating if p_prof else 4.5,
            'playing_position': p_prof.playing_position if p_prof else ''
        })

    is_joined = False
    if 'user_id' in session:
        is_joined = any(gp.user_id == session['user_id'] for gp in g.game_players)

    all_profiles = PlayerProfile.query.all()
    substitutes_data = find_substitute_players(g, all_profiles, limit=5)
    substitutes = []
    for s in substitutes_data:
        substitutes.append({
            'user_id': s['user_id'],
            'full_name': s['full_name'],
            'skill_level': s['skill_level'],
            'overall_rating': s['overall_rating'],
            'distance_km': s['distance_km'],
            'match_score': s['match_score']
        })

    return jsonify({
        'game_id': g.game_id,
        'title': g.title,
        'sport_id': g.sport_id,
        'sport_name': g.sport.name if g.sport else '',
        'venue_name': g.venue.name if g.venue else 'Local Field',
        'address': g.venue.address if g.venue else '',
        'court_name': g.court.court_name if g.court else '',
        'game_date': g.game_date,
        'start_time': g.start_time,
        'end_time': g.end_time,
        'required_players': g.required_players,
        'min_skill_level': g.min_skill_level,
        'status': g.status,
        'creator_id': g.creator_id,
        'creator_name': g.creator.full_name if g.creator else '',
        'is_joined': is_joined,
        'players': players,
        'substitutes': substitutes
    })

@api_bp.route('/games/<int:game_id>/join', methods=['POST'])
def join_game_api(game_id):
    if 'user_id' not in session:
        return jsonify({'error': 'Authentication required'}), 401

    game = Game.query.get_or_404(game_id)
    user_id = session['user_id']

    if any(gp.user_id == user_id for gp in game.game_players):
        return jsonify({'error': 'You are already in this game'}), 400

    if len(game.game_players) >= game.required_players:
        return jsonify({'error': 'Game is already full!'}), 400

    gp = GamePlayer(game_id=game_id, user_id=user_id)
    db.session.add(gp)

    if len(game.game_players) + 1 >= game.required_players:
        game.status = 'filled'

    db.session.commit()
    return jsonify({'message': 'Joined game successfully!'})

@api_bp.route('/games/<int:game_id>/leave', methods=['POST'])
def leave_game_api(game_id):
    if 'user_id' not in session:
        return jsonify({'error': 'Authentication required'}), 401

    gp = GamePlayer.query.filter_by(game_id=game_id, user_id=session['user_id']).first()
    if gp:
        db.session.delete(gp)
        game = Game.query.get(game_id)
        if game.status == 'filled':
            game.status = 'open'
        db.session.commit()
        return jsonify({'message': 'Left game successfully'})

    return jsonify({'error': 'Not in game'}), 400

@api_bp.route('/games/<int:game_id>/balance-teams', methods=['POST'])
def balance_teams_api(game_id):
    if 'user_id' not in session:
        return jsonify({'error': 'Authentication required'}), 401

    game = Game.query.get_or_404(game_id)
    if not game.game_players:
        return jsonify({'error': 'No players in game to balance'}), 400

    result = balance_game_teams(game.game_players)
    db.session.commit()

    return jsonify({
        'message': 'Teams auto-balanced successfully!',
        'rating_difference': result['rating_difference'],
        'team_a_score': result['team_a_rating'],
        'team_b_score': result['team_b_rating']
    })

# --- TOURNAMENTS ---
@api_bp.route('/tournaments', methods=['GET'])
def get_tournaments():
    tournaments = Tournament.query.order_by(Tournament.start_date.asc()).all()
    result = []
    for t in tournaments:
        result.append({
            'tournament_id': t.tournament_id,
            'title': t.title,
            'sport_id': t.sport_id,
            'sport_name': t.sport.name if t.sport else '',
            'format': t.format,
            'start_date': t.start_date,
            'end_date': t.end_date,
            'entry_fee': t.entry_fee,
            'max_teams': t.max_teams,
            'teams_count': len(t.teams),
            'status': t.status,
            'organizer_name': t.organizer.full_name if t.organizer else ''
        })
    return jsonify(result)

@api_bp.route('/tournaments/<int:tournament_id>', methods=['GET'])
def get_tournament_detail(tournament_id):
    t = Tournament.query.get_or_404(tournament_id)

    teams = [{
        'team_id': team.team_id,
        'team_name': team.team_name,
        'captain_id': team.captain_id,
        'captain_name': team.captain.full_name if team.captain else ''
    } for team in t.teams]

    matches = [{
        'match_id': m.match_id,
        'round_name': m.round_name,
        'match_number': m.match_number,
        'team1_id': m.team1_id,
        'team1_name': m.team1.team_name if m.team1 else 'TBD',
        'team2_id': m.team2_id,
        'team2_name': m.team2.team_name if m.team2 else 'TBD',
        'score_team1': m.score_team1,
        'score_team2': m.score_team2,
        'winner_id': m.winner_id,
        'status': m.status
    } for m in t.matches]

    return jsonify({
        'tournament_id': t.tournament_id,
        'title': t.title,
        'sport_id': t.sport_id,
        'sport_name': t.sport.name if t.sport else '',
        'format': t.format,
        'start_date': t.start_date,
        'end_date': t.end_date,
        'entry_fee': t.entry_fee,
        'max_teams': t.max_teams,
        'status': t.status,
        'organizer_name': t.organizer.full_name if t.organizer else '',
        'teams': teams,
        'matches': matches
    })

# --- VENUE OWNER ANALYTICS ---
@api_bp.route('/analytics/venue-owner', methods=['GET'])
def get_venue_owner_analytics_api():
    if 'user_id' not in session:
        return jsonify({'error': 'Authentication required'}), 401
    
    analytics = get_venue_owner_analytics(session['user_id'])
    return jsonify(analytics)

# --- SARA AI ASSISTANT ---
from services.sara_service import handle_sara_chat

@api_bp.route('/sara/chat', methods=['POST'])
def sara_chat_api():
    data = request.get_json() or {}
    message = data.get('message', '')
    user_id = session.get('user_id')
    user = User.query.get(user_id) if user_id else None
    
    res = handle_sara_chat(message, current_user=user)
    return jsonify(res)

# --- GAME PULSE ---
@api_bp.route('/game-pulse', methods=['GET'])
def get_game_pulse():
    football_games = Game.query.filter_by(sport_id=1, status='open').count()
    cricket_games = Game.query.filter_by(sport_id=4, status='open').count()
    badminton_courts = Court.query.filter_by(sport_id=2, is_active=True).count()
    basketball_games = Game.query.filter_by(sport_id=3, status='open').count()
    
    return jsonify({
        'football_games': max(12, football_games),
        'cricket_games': max(7, cricket_games),
        'badminton_courts': max(18, badminton_courts),
        'basketball_games': max(3, basketball_games)
    })

