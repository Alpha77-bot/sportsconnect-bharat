from datetime import datetime
from models import db

class Game(db.Model):
    __tablename__ = 'games'
    
    game_id = db.Column(db.Integer, primary_key=True)
    creator_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    sport_id = db.Column(db.Integer, db.ForeignKey('sports.sport_id'), nullable=False)
    venue_id = db.Column(db.Integer, db.ForeignKey('venues.venue_id'), nullable=True)
    court_id = db.Column(db.Integer, db.ForeignKey('courts.court_id'), nullable=True)
    title = db.Column(db.String(150), nullable=False)
    game_date = db.Column(db.String(10), nullable=False)
    start_time = db.Column(db.String(8), nullable=False)
    end_time = db.Column(db.String(8), nullable=False)
    required_players = db.Column(db.Integer, nullable=False, default=10)
    current_players = db.Column(db.Integer, default=1)
    min_skill_level = db.Column(db.String(20), default='beginner')
    status = db.Column(db.String(20), default='open') # open, filled, completed, cancelled
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    creator = db.relationship('User', foreign_keys=[creator_id])
    sport = db.relationship('Sport')
    venue = db.relationship('Venue')
    court = db.relationship('Court')
    game_players = db.relationship('GamePlayer', backref='game', cascade="all, delete-orphan")

    def to_dict(self):
        return {
            'game_id': self.game_id,
            'creator_id': self.creator_id,
            'creator_name': self.creator.full_name if self.creator else '',
            'sport_id': self.sport_id,
            'sport_name': self.sport.name if self.sport else '',
            'venue_name': self.venue.name if self.venue else 'Custom Location',
            'court_name': self.court.court_name if self.court else 'N/A',
            'title': self.title,
            'game_date': self.game_date,
            'start_time': self.start_time,
            'end_time': self.end_time,
            'required_players': self.required_players,
            'current_players': len(self.game_players),
            'min_skill_level': self.min_skill_level,
            'status': self.status,
            'players': [gp.to_dict() for gp in self.game_players]
        }

class GamePlayer(db.Model):
    __tablename__ = 'game_players'
    
    game_player_id = db.Column(db.Integer, primary_key=True)
    game_id = db.Column(db.Integer, db.ForeignKey('games.game_id', ondelete='CASCADE'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    assigned_team = db.Column(db.String(20), default='Unassigned') # Team A, Team B, Unassigned
    joined_at = db.Column(db.DateTime, default=datetime.utcnow)

    __table_args__ = (
        db.UniqueConstraint('game_id', 'user_id', name='uq_game_user'),
    )

    user = db.relationship('User')

    def to_dict(self):
        profile = self.user.profile if self.user else None
        return {
            'game_player_id': self.game_player_id,
            'game_id': self.game_id,
            'user_id': self.user_id,
            'user_name': self.user.full_name if self.user else '',
            'assigned_team': self.assigned_team,
            'skill_level': profile.skill_level if profile else 'intermediate',
            'playing_position': profile.playing_position if profile else 'General',
            'overall_rating': profile.overall_rating if profile else 4.0
        }
