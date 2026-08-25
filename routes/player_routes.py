from flask import Blueprint, render_template, request, redirect, url_for, flash, session, jsonify
from models import db
from models.user import User
from models.player import PlayerProfile, Sport, Rating
from models.game import Game
from routes import login_required
from services.matching_service import find_matching_players

player_bp = Blueprint('player', __name__)

@player_bp.route('/profile', methods=['GET', 'POST'])
@login_required
def profile():
    user = User.query.get(session['user_id'])
    profile = user.profile
    sports = Sport.query.all()

    if not profile:
        profile = PlayerProfile(user_id=user.user_id, preferred_sport_id=1)
        db.session.add(profile)
        db.session.commit()

    if request.method == 'POST':
        profile.age = int(request.form.get('age', 22))
        profile.location_name = request.form.get('location_name', 'Indiranagar, Bangalore')
        profile.latitude = float(request.form.get('latitude', 12.9716))
        profile.longitude = float(request.form.get('longitude', 77.5946))
        profile.preferred_sport_id = int(request.form.get('preferred_sport_id', 1))
        profile.skill_level = request.form.get('skill_level', 'intermediate')
        profile.playing_position = request.form.get('playing_position', 'General')
        profile.playing_style = request.form.get('playing_style', 'balanced')
        profile.avail_start_time = request.form.get('avail_start_time', '17:00')
        profile.avail_end_time = request.form.get('avail_end_time', '22:00')
        profile.experience_years = int(request.form.get('experience_years', 1))

        db.session.commit()
        flash('Profile updated successfully!', 'success')
        return redirect(url_for('player.profile'))

    return render_template('player/profile.html', user=user, profile=profile, sports=sports)

@player_bp.route('/matching')
@login_required
def matching():
    user = User.query.get(session['user_id'])
    profile = user.profile
    sports = Sport.query.all()
    
    if not profile:
        flash('Please complete your profile to find matching players.', 'warning')
        return redirect(url_for('player.profile'))

    sport_id = request.args.get('sport_id', type=int) or profile.preferred_sport_id
    all_profiles = PlayerProfile.query.all()
    
    matched_results = find_matching_players(profile, all_profiles, target_sport_id=sport_id, limit=12)

    return render_template('player/matching.html', profile=profile, matches=matched_results, sports=sports, selected_sport_id=sport_id)

@player_bp.route('/performance')
@login_required
def performance():
    user = User.query.get(session['user_id'])
    profile = user.profile
    ratings_received = Rating.query.filter_by(rated_id=user.user_id).all()

    # Calculate subcategory averages
    sportsmanship_avg = round(sum(r.sportsmanship for r in ratings_received) / len(ratings_received), 1) if ratings_received else 4.5
    skill_avg = round(sum(r.skill for r in ratings_received) / len(ratings_received), 1) if ratings_received else 4.2
    punctuality_avg = round(sum(r.punctuality for r in ratings_received) / len(ratings_received), 1) if ratings_received else 4.8
    teamwork_avg = round(sum(r.teamwork for r in ratings_received) / len(ratings_received), 1) if ratings_received else 4.6

    performance_data = {
        'profile': profile.to_dict() if profile else {},
        'sportsmanship_avg': sportsmanship_avg,
        'skill_avg': skill_avg,
        'punctuality_avg': punctuality_avg,
        'teamwork_avg': teamwork_avg,
        'total_ratings': len(ratings_received),
        'ratings_list': [
            {
                'rater_name': r.rater.full_name,
                'comment': r.comment,
                'date': r.created_at.strftime('%Y-%m-%d'),
                'avg_score': round((r.sportsmanship + r.skill + r.punctuality + r.teamwork)/4.0, 1)
            } for r in ratings_received
        ]
    }

    return render_template('player/performance.html', data=performance_data)

@player_bp.route('/rate-player', methods=['POST'])
@login_required
def rate_player():
    game_id = request.form.get('game_id', type=int)
    rated_id = request.form.get('rated_id', type=int)
    sportsmanship = request.form.get('sportsmanship', type=int, default=5)
    skill = request.form.get('skill', type=int, default=4)
    punctuality = request.form.get('punctuality', type=int, default=5)
    teamwork = request.form.get('teamwork', type=int, default=5)
    comment = request.form.get('comment', '')

    rating = Rating(
        game_id=game_id,
        rater_id=session['user_id'],
        rated_id=rated_id,
        sportsmanship=sportsmanship,
        skill=skill,
        punctuality=punctuality,
        teamwork=teamwork,
        comment=comment
    )
    db.session.add(rating)

    # Recalculate target player overall rating
    target_prof = PlayerProfile.query.filter_by(user_id=rated_id).first()
    if target_prof:
        all_r = Rating.query.filter_by(rated_id=rated_id).all()
        all_r.append(rating)
        total_pts = sum((r.sportsmanship + r.skill + r.punctuality + r.teamwork) / 4.0 for r in all_r)
        target_prof.overall_rating = round(total_pts / len(all_r), 2)

    db.session.commit()
    flash('Rating submitted successfully!', 'success')
    return redirect(url_for('game.detail', game_id=game_id))
