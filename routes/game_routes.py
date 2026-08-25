from flask import Blueprint, render_template, request, redirect, url_for, flash, session, jsonify
from models import db
from models.user import User
from models.game import Game, GamePlayer
from models.player import Sport, PlayerProfile
from models.venue import Venue, Court
from routes import login_required
from services.matching_service import find_substitute_players
from services.team_balancer import balance_game_teams

game_bp = Blueprint('game', __name__)

@game_bp.route('/games')
def list_games():
    sports = Sport.query.all()
    sport_id = request.args.get('sport_id', type=int)
    
    query = Game.query.filter(Game.status != 'cancelled')
    if sport_id:
        query = query.filter_by(sport_id=sport_id)
        
    games = query.order_by(Game.created_at.desc()).all()
    return render_template('game/list.html', games=games, sports=sports, selected_sport_id=sport_id)

@game_bp.route('/game/create', methods=['GET', 'POST'])
@login_required
def create():
    sports = Sport.query.all()
    venues = Venue.query.all()

    if request.method == 'POST':
        title = request.form.get('title')
        sport_id = int(request.form.get('sport_id'))
        venue_id = request.form.get('venue_id', type=int)
        court_id = request.form.get('court_id', type=int)
        game_date = request.form.get('game_date')
        start_time = request.form.get('start_time')
        end_time = request.form.get('end_time')
        required_players = int(request.form.get('required_players', 10))
        min_skill_level = request.form.get('min_skill_level', 'beginner')

        game = Game(
            creator_id=session['user_id'],
            sport_id=sport_id,
            venue_id=venue_id if venue_id else None,
            court_id=court_id if court_id else None,
            title=title,
            game_date=game_date,
            start_time=start_time,
            end_time=end_time,
            required_players=required_players,
            min_skill_level=min_skill_level
        )
        db.session.add(game)
        db.session.commit()

        # Creator automatically joins game
        gp = GamePlayer(game_id=game.game_id, user_id=session['user_id'])
        db.session.add(gp)
        db.session.commit()

        flash('Game created! Invite or find matching players now.', 'success')
        return redirect(url_for('game.detail', game_id=game.game_id))

    return render_template('game/create.html', sports=sports, venues=venues)

@game_bp.route('/game/<int:game_id>')
def detail(game_id):
    game = Game.query.get_or_404(game_id)
    is_joined = False
    if 'user_id' in session:
        is_joined = any(gp.user_id == session['user_id'] for gp in game.game_players)

    # Get recommended substitute players
    all_profiles = PlayerProfile.query.all()
    substitutes = find_substitute_players(game, all_profiles, limit=5)

    return render_template('game/detail.html', game=game, is_joined=is_joined, substitutes=substitutes)

@game_bp.route('/game/<int:game_id>/join', methods=['POST'])
@login_required
def join(game_id):
    game = Game.query.get_or_404(game_id)
    user_id = session['user_id']

    if any(gp.user_id == user_id for gp in game.game_players):
        flash('You are already in this game.', 'info')
        return redirect(url_for('game.detail', game_id=game_id))

    if len(game.game_players) >= game.required_players:
        flash('Game is already full!', 'danger')
        return redirect(url_for('game.detail', game_id=game_id))

    gp = GamePlayer(game_id=game_id, user_id=user_id)
    db.session.add(gp)
    
    if len(game.game_players) + 1 >= game.required_players:
        game.status = 'filled'

    db.session.commit()
    flash('Joined game successfully!', 'success')
    return redirect(url_for('game.detail', game_id=game_id))

@game_bp.route('/game/<int:game_id>/leave', methods=['POST'])
@login_required
def leave(game_id):
    gp = GamePlayer.query.filter_by(game_id=game_id, user_id=session['user_id']).first()
    if gp:
        db.session.delete(gp)
        game = Game.query.get(game_id)
        if game.status == 'filled':
            game.status = 'open'
        db.session.commit()
        flash('You left the game.', 'info')
    return redirect(url_for('game.detail', game_id=game_id))

@game_bp.route('/game/<int:game_id>/balance-teams', methods=['POST'])
@login_required
def balance_teams(game_id):
    game = Game.query.get_or_404(game_id)
    if not game.game_players:
        flash('No players in game to balance.', 'warning')
        return redirect(url_for('game.detail', game_id=game_id))

    result = balance_game_teams(game.game_players)
    db.session.commit()
    flash(f"Teams Auto-Balanced! Rating Delta: {result['rating_difference']} points.", 'success')
    return redirect(url_for('game.detail', game_id=game_id))
