from datetime import datetime
from models import db

class Venue(db.Model):
    __tablename__ = 'venues'
    
    venue_id = db.Column(db.Integer, primary_key=True)
    owner_id = db.Column(db.Integer, db.ForeignKey('users.user_id', ondelete='CASCADE'), nullable=False)
    name = db.Column(db.String(150), nullable=False)
    description = db.Column(db.Text)
    address = db.Column(db.String(255), nullable=False)
    city = db.Column(db.String(100), nullable=False, default='Bangalore')
    latitude = db.Column(db.Float, nullable=False, default=12.9716)
    longitude = db.Column(db.Float, nullable=False, default=77.5946)
    base_rating = db.Column(db.Float, default=4.50)
    contact_phone = db.Column(db.String(20))
    facilities = db.Column(db.Text, default='Parking, Changing Room, Floodlights, Drinking Water')

    courts = db.relationship('Court', backref='venue', cascade="all, delete-orphan", lazy=True)
    reviews = db.relationship('VenueReview', backref='venue', cascade="all, delete-orphan", lazy=True)

    def to_dict(self):
        return {
            'venue_id': self.venue_id,
            'owner_id': self.owner_id,
            'name': self.name,
            'description': self.description,
            'address': self.address,
            'city': self.city,
            'latitude': self.latitude,
            'longitude': self.longitude,
            'base_rating': round(self.base_rating, 2),
            'contact_phone': self.contact_phone,
            'facilities': [f.strip() for f in self.facilities.split(',')] if self.facilities else [],
            'total_courts': len(self.courts)
        }

class Court(db.Model):
    __tablename__ = 'courts'
    
    court_id = db.Column(db.Integer, primary_key=True)
    venue_id = db.Column(db.Integer, db.ForeignKey('venues.venue_id', ondelete='CASCADE'), nullable=False)
    sport_id = db.Column(db.Integer, db.ForeignKey('sports.sport_id'), nullable=False)
    court_name = db.Column(db.String(100), nullable=False)
    hourly_rate = db.Column(db.Float, nullable=False, default=500.0)
    is_active = db.Column(db.Boolean, default=True)

    sport = db.relationship('Sport')
    bookings = db.relationship('Booking', backref='court', lazy=True)

    def to_dict(self):
        return {
            'court_id': self.court_id,
            'venue_id': self.venue_id,
            'sport_id': self.sport_id,
            'sport_name': self.sport.name if self.sport else '',
            'court_name': self.court_name,
            'hourly_rate': self.hourly_rate,
            'is_active': self.is_active
        }

class VenueReview(db.Model):
    __tablename__ = 'venue_reviews'
    
    review_id = db.Column(db.Integer, primary_key=True)
    venue_id = db.Column(db.Integer, db.ForeignKey('venues.venue_id', ondelete='CASCADE'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    rating = db.Column(db.Integer, nullable=False, default=5)
    review_text = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    user = db.relationship('User')
