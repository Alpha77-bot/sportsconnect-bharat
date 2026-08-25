from datetime import datetime
from models import db

class Sport(db.Model):
    __tablename__ = 'sports'
    
    sport_id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True, nullable=False)
    category = db.Column(db.String(20), nullable=False, default='outdoor') # indoor, outdoor, both
    default_players_per_team = db.Column(db.Integer, default=5)

    def to_dict(self):
        return {
            'sport_id': self.sport_id,
            'name': self.name,
            'category': self.category,
            'default_players_per_team': self.default_players_per_team
        }

class PlayerProfile(db.Model):
    __tablename__ = 'player_profiles'
    
    profile_id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id', ondelete='CASCADE'), unique=True, nullable=False)
    preferred_sport_id = db.Column(db.Integer, db.ForeignKey('sports.sport_id'), nullable=False)
    age = db.Column(db.Integer, nullable=False, default=22)
    location_name = db.Column(db.String(150), default='Indiranagar, Bangalore')
    latitude = db.Column(db.Float, default=12.9716)
    longitude = db.Column(db.Float, default=77.5946)
    skill_level = db.Column(db.String(20), nullable=False, default='intermediate') # beginner, intermediate, advanced, pro
    playing_position = db.Column(db.String(50), default='Midfielder')
    playing_style = db.Column(db.String(30), default='balanced') # offensive, defensive, balanced, tactical
    avail_start_time = db.Column(db.String(10), default='17:00')
    avail_end_time = db.Column(db.String(10), default='22:00')
    experience_years = db.Column(db.Integer, default=2)
    overall_rating = db.Column(db.Float, default=4.20)
    matches_played = db.Column(db.Integer, default=0)
    matches_won = db.Column(db.Integer, default=0)

    preferred_sport = db.relationship('Sport')

    def calculate_trust_score(self):
        # Calculated from sportsmanship, punctuality, and match completion
        ratings = Rating.query.filter_by(rated_id=self.user_id).all()
        if not ratings:
            return 95.0
        avg_punct = sum(r.punctuality for r in ratings) / len(ratings)
        avg_sport = sum(r.sportsmanship for r in ratings) / len(ratings)
        avg_team = sum(r.teamwork for r in ratings) / len(ratings)
        score = ((avg_punct * 0.4) + (avg_sport * 0.3) + (avg_team * 0.3)) / 5.0 * 100.0
        return round(score, 1)

    def get_achievements(self):
        achievements = ["🥉 First Match Completed"]
        if self.matches_played >= 10:
            achievements.append("⚽ 10 Pickup Games Played")
        if self.matches_played >= 25:
            achievements.append("🔥 25 Veteran Matches")
        if self.matches_won >= 5:
            achievements.append("🏆 5 Match Victories")
        if self.overall_rating >= 4.5:
            achievements.append("⭐ 4.5+ Top Rated Player")
        return achievements

    def to_dict(self):
        trust_score = self.calculate_trust_score()
        return {
            'profile_id': self.profile_id,
            'user_id': self.user_id,
            'user_name': self.user.full_name if self.user else '',
            'preferred_sport_id': self.preferred_sport_id,
            'sport_name': self.preferred_sport.name if self.preferred_sport else '',
            'age': self.age,
            'location_name': self.location_name,
            'latitude': self.latitude,
            'longitude': self.longitude,
            'skill_level': self.skill_level,
            'playing_position': self.playing_position,
            'playing_style': self.playing_style,
            'avail_start_time': self.avail_start_time,
            'avail_end_time': self.avail_end_time,
            'experience_years': self.experience_years,
            'overall_rating': round(self.overall_rating, 2),
            'matches_played': self.matches_played,
            'matches_won': self.matches_won,
            'win_rate': round((self.matches_won / self.matches_played * 100), 1) if self.matches_played > 0 else 0,
            'trust_score': trust_score,
            'achievements': self.get_achievements()
        }


class Rating(db.Model):
    __tablename__ = 'ratings'
    
    rating_id = db.Column(db.Integer, primary_key=True)
    game_id = db.Column(db.Integer, db.ForeignKey('games.game_id'), nullable=False)
    rater_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    rated_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    sportsmanship = db.Column(db.Integer, default=4)
    skill = db.Column(db.Integer, default=4)
    punctuality = db.Column(db.Integer, default=5)
    teamwork = db.Column(db.Integer, default=4)
    comment = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    rater = db.relationship('User', foreign_keys=[rater_id])
    rated = db.relationship('User', foreign_keys=[rated_id])
