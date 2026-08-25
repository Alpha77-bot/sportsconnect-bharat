from datetime import datetime
from models import db

class Tournament(db.Model):
    __tablename__ = 'tournaments'
    
    tournament_id = db.Column(db.Integer, primary_key=True)
    organizer_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    sport_id = db.Column(db.Integer, db.ForeignKey('sports.sport_id'), nullable=False)
    title = db.Column(db.String(150), nullable=False)
    format = db.Column(db.String(30), nullable=False, default='knockout') # knockout, round_robin, league
    start_date = db.Column(db.String(10), nullable=False)
    end_date = db.Column(db.String(10), nullable=False)
    entry_fee = db.Column(db.Float, default=0.0)
    max_teams = db.Column(db.Integer, default=8)
    status = db.Column(db.String(20), default='upcoming') # upcoming, ongoing, completed

    organizer = db.relationship('User')
    sport = db.relationship('Sport')
    teams = db.relationship('Team', backref='tournament', cascade="all, delete-orphan")
    matches = db.relationship('TournamentMatch', backref='tournament', cascade="all, delete-orphan")

    def to_dict(self):
        return {
            'tournament_id': self.tournament_id,
            'organizer_id': self.organizer_id,
            'organizer_name': self.organizer.full_name if self.organizer else '',
            'sport_id': self.sport_id,
            'sport_name': self.sport.name if self.sport else '',
            'title': self.title,
            'format': self.format,
            'start_date': self.start_date,
            'end_date': self.end_date,
            'entry_fee': self.entry_fee,
            'max_teams': self.max_teams,
            'registered_teams': len(self.teams),
            'status': self.status
        }

class Team(db.Model):
    __tablename__ = 'teams'
    
    team_id = db.Column(db.Integer, primary_key=True)
    tournament_id = db.Column(db.Integer, db.ForeignKey('tournaments.tournament_id', ondelete='CASCADE'), nullable=False)
    team_name = db.Column(db.String(100), nullable=False)
    captain_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    matches_played = db.Column(db.Integer, default=0)
    wins = db.Column(db.Integer, default=0)
    losses = db.Column(db.Integer, default=0)
    draws = db.Column(db.Integer, default=0)
    points = db.Column(db.Integer, default=0)

    captain = db.relationship('User')
    team_players = db.relationship('TeamPlayer', backref='team', cascade="all, delete-orphan")

    def to_dict(self):
        return {
            'team_id': self.team_id,
            'tournament_id': self.tournament_id,
            'team_name': self.team_name,
            'captain_id': self.captain_id,
            'captain_name': self.captain.full_name if self.captain else '',
            'matches_played': self.matches_played,
            'wins': self.wins,
            'losses': self.losses,
            'draws': self.draws,
            'points': self.points,
            'players_count': len(self.team_players)
        }

class TeamPlayer(db.Model):
    __tablename__ = 'team_players'
    
    team_player_id = db.Column(db.Integer, primary_key=True)
    team_id = db.Column(db.Integer, db.ForeignKey('teams.team_id', ondelete='CASCADE'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)

    user = db.relationship('User')

class TournamentMatch(db.Model):
    __tablename__ = 'tournament_matches'
    
    match_id = db.Column(db.Integer, primary_key=True)
    tournament_id = db.Column(db.Integer, db.ForeignKey('tournaments.tournament_id', ondelete='CASCADE'), nullable=False)
    round_number = db.Column(db.Integer, nullable=False, default=1)
    team1_id = db.Column(db.Integer, db.ForeignKey('teams.team_id'), nullable=True)
    team2_id = db.Column(db.Integer, db.ForeignKey('teams.team_id'), nullable=True)
    team1_score = db.Column(db.Integer, default=0)
    team2_score = db.Column(db.Integer, default=0)
    winner_team_id = db.Column(db.Integer, db.ForeignKey('teams.team_id'), nullable=True)
    match_date = db.Column(db.String(20))
    status = db.Column(db.String(20), default='scheduled') # scheduled, completed

    team1 = db.relationship('Team', foreign_keys=[team1_id])
    team2 = db.relationship('Team', foreign_keys=[team2_id])
    winner = db.relationship('Team', foreign_keys=[winner_team_id])

    def to_dict(self):
        return {
            'match_id': self.match_id,
            'tournament_id': self.tournament_id,
            'round_number': self.round_number,
            'team1_id': self.team1_id,
            'team1_name': self.team1.team_name if self.team1 else 'TBD',
            'team2_id': self.team2_id,
            'team2_name': self.team2.team_name if self.team2 else 'TBD',
            'team1_score': self.team1_score,
            'team2_score': self.team2_score,
            'winner_team_id': self.winner_team_id,
            'winner_name': self.winner.team_name if self.winner else None,
            'match_date': self.match_date,
            'status': self.status
        }
