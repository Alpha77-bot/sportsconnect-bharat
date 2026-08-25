from flask import Blueprint, render_template, request, redirect, url_for, flash, session
from models import db
from models.user import User
from models.player import Sport
from models.tournament import Tournament, Team, TeamPlayer, TournamentMatch
from routes import login_required, role_required
from services.tournament_service import generate_knockout_fixtures, generate_round_robin_fixtures, record_match_score

tournament_bp = Blueprint('tournament', __name__)

@tournament_bp.route('/tournaments')
def list_tournaments():
    tournaments = Tournament.query.order_by(Tournament.start_date.desc()).all()
    return render_template('tournament/list.html', tournaments=tournaments)

@tournament_bp.route('/tournament/create', methods=['GET', 'POST'])
@role_required('tournament_organizer', 'admin')
def create():
    sports = Sport.query.all()
    if request.method == 'POST':
        title = request.form.get('title')
        sport_id = int(request.form.get('sport_id'))
        fmt = request.form.get('format', 'knockout')
        start_date = request.form.get('start_date')
        end_date = request.form.get('end_date')
        entry_fee = float(request.form.get('entry_fee', 0.0))
        max_teams = int(request.form.get('max_teams', 8))

        tournament = Tournament(
            organizer_id=session['user_id'],
            sport_id=sport_id,
            title=title,
            format=fmt,
            start_date=start_date,
            end_date=end_date,
            entry_fee=entry_fee,
            max_teams=max_teams
        )
        db.session.add(tournament)
        db.session.commit()
        flash('Tournament created successfully!', 'success')
        return redirect(url_for('tournament.bracket', tournament_id=tournament.tournament_id))

    return render_template('tournament/create.html', sports=sports)

@tournament_bp.route('/tournament/<int:tournament_id>')
def bracket(tournament_id):
    tournament = Tournament.query.get_or_404(tournament_id)
    teams = Team.query.filter_by(tournament_id=tournament_id).order_by(Team.points.desc(), Team.wins.desc()).all()
    matches = TournamentMatch.query.filter_by(tournament_id=tournament_id).order_by(TournamentMatch.round_number, TournamentMatch.match_id).all()
    
    is_organizer = ('user_id' in session and (session['user_id'] == tournament.organizer_id or session.get('role') == 'admin'))

    return render_template('tournament/bracket.html', tournament=tournament, teams=teams, matches=matches, is_organizer=is_organizer)

@tournament_bp.route('/tournament/<int:tournament_id>/register-team', methods=['POST'])
@login_required
def register_team(tournament_id):
    tournament = Tournament.query.get_or_404(tournament_id)
    team_name = request.form.get('team_name')

    if len(tournament.teams) >= tournament.max_teams:
        flash('Tournament is full!', 'danger')
        return redirect(url_for('tournament.bracket', tournament_id=tournament_id))

    team = Team(
        tournament_id=tournament_id,
        team_name=team_name,
        captain_id=session['user_id']
    )
    db.session.add(team)
    db.session.commit()

    # Captain joins team
    tp = TeamPlayer(team_id=team.team_id, user_id=session['user_id'])
    db.session.add(tp)
    db.session.commit()

    flash(f'Team "{team_name}" registered!', 'success')
    return redirect(url_for('tournament.bracket', tournament_id=tournament_id))

@tournament_bp.route('/tournament/<int:tournament_id>/generate-fixtures', methods=['POST'])
@login_required
def generate_fixtures(tournament_id):
    tournament = Tournament.query.get_or_404(tournament_id)
    if tournament.organizer_id != session['user_id'] and session.get('role') != 'admin':
        flash('Unauthorized action.', 'danger')
        return redirect(url_for('tournament.bracket', tournament_id=tournament_id))

    if tournament.format == 'knockout':
        res = generate_knockout_fixtures(tournament)
    else:
        res = generate_round_robin_fixtures(tournament)

    if res['success']:
        flash(f"Generated {res['matches_created']} match fixtures successfully!", 'success')
    else:
        flash(res['message'], 'warning')

    return redirect(url_for('tournament.bracket', tournament_id=tournament_id))

@tournament_bp.route('/tournament/match/<int:match_id>/score', methods=['POST'])
@login_required
def submit_score(match_id):
    match = TournamentMatch.query.get_or_404(match_id)
    team1_score = int(request.form.get('team1_score', 0))
    team2_score = int(request.form.get('team2_score', 0))

    record_match_score(match_id, team1_score, team2_score)
    flash('Match score recorded and standings updated!', 'success')
    return redirect(url_for('tournament.bracket', tournament_id=match.tournament_id))
