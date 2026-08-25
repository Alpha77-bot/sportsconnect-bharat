from datetime import datetime
from models import db

class Booking(db.Model):
    __tablename__ = 'bookings'
    
    booking_id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.user_id'), nullable=False)
    court_id = db.Column(db.Integer, db.ForeignKey('courts.court_id'), nullable=False)
    booking_date = db.Column(db.String(10), nullable=False) # YYYY-MM-DD
    start_time = db.Column(db.String(8), nullable=False)   # HH:MM
    end_time = db.Column(db.String(8), nullable=False)     # HH:MM
    total_price = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(20), default='confirmed')  # confirmed, cancelled, completed
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    __table_args__ = (
        db.UniqueConstraint('court_id', 'booking_date', 'start_time', name='uq_court_timeslot'),
    )

    def to_dict(self):
        return {
            'booking_id': self.booking_id,
            'user_id': self.user_id,
            'user_name': self.user.full_name if self.user else '',
            'court_id': self.court_id,
            'court_name': self.court.court_name if self.court else '',
            'venue_name': self.court.venue.name if (self.court and self.court.venue) else '',
            'sport_name': self.court.sport.name if (self.court and self.court.sport) else '',
            'booking_date': self.booking_date,
            'start_time': self.start_time,
            'end_time': self.end_time,
            'total_price': self.total_price,
            'status': self.status,
            'created_at': self.created_at.strftime('%Y-%m-%d %H:%M:%S')
        }
