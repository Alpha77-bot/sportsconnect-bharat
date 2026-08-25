from sqlalchemy import func
from models import db
from models.booking import Booking
from models.venue import Venue, Court
from models.player import Sport, PlayerProfile
from models.user import User
from models.game import Game

def get_booking_demand_analytics():
    """
    SQL Aggregation Analytics:
    Calculates hourly booking distribution, popular sports, and daily booking demand.
    No ML prediction — purely derived from historical MySQL database records.
    """
    # 1. Bookings by Sport
    sport_stats = db.session.query(
        Sport.name,
        func.count(Booking.booking_id).label('booking_count'),
        func.sum(Booking.total_price).label('total_revenue')
    ).join(Court, Booking.court_id == Court.court_id)\
     .join(Sport, Court.sport_id == Sport.sport_id)\
     .group_by(Sport.name).all()
     
    sport_distribution = [
        {'sport': row[0], 'count': row[1], 'revenue': round(row[2] or 0.0, 2)}
        for row in sport_stats
    ]

    # 2. Hourly Peak Demand Matrix
    hourly_stats = db.session.query(
        Booking.start_time,
        func.count(Booking.booking_id).label('count')
    ).group_by(Booking.start_time).order_by(Booking.start_time).all()

    hourly_demand = []
    for row in hourly_stats:
        cnt = row[1]
        demand_level = 'HIGH DEMAND' if cnt >= 5 else ('MEDIUM DEMAND' if cnt >= 2 else 'LOW DEMAND')
        hourly_demand.append({
            'time_slot': row[0],
            'bookings_count': cnt,
            'demand_level': demand_level
        })

    # 3. Monthly Revenue Trend
    # Using substr or strftime on booking_date
    bookings_all = Booking.query.filter_by(status='confirmed').all()
    monthly_rev = {}
    for b in bookings_all:
        month_key = b.booking_date[:7] if b.booking_date and len(b.booking_date) >= 7 else '2026-08'
        monthly_rev[month_key] = monthly_rev.get(month_key, 0.0) + b.total_price

    monthly_revenue = [
        {'month': m, 'revenue': round(rev, 2)}
        for m, rev in sorted(monthly_rev.items())
    ]

    return {
        'sport_distribution': sport_distribution,
        'hourly_demand': hourly_demand,
        'monthly_revenue': monthly_revenue
    }

def get_venue_owner_analytics(owner_id):
    """
    Computes venue occupancy, revenue, and booking totals for a Venue Owner.
    """
    owner_venues = Venue.query.filter_by(owner_id=owner_id).all()
    venue_ids = [v.venue_id for v in owner_venues]
    
    courts = Court.query.filter(Court.venue_id.in_(venue_ids)).all() if venue_ids else []
    court_ids = [c.court_id for c in courts]

    if not court_ids:
        return {
            'today_bookings': 0,
            'today_revenue': 0.0,
            'court_occupancy_pct': 0.0,
            'upcoming_bookings': 0,
            'total_revenue': 0.0,
            'court_stats': []
        }

    total_bookings = Booking.query.filter(Booking.court_id.in_(court_ids)).all()
    confirmed = [b for b in total_bookings if b.status == 'confirmed']
    
    total_rev = sum(b.total_price for b in confirmed)
    
    # Calculate occupancy % (assuming 12 operational slots per court per day)
    total_capacity_slots = len(court_ids) * 12
    confirmed_slots = len(confirmed)
    occupancy = min(100.0, round((confirmed_slots / max(1, total_capacity_slots)) * 100.0, 1))

    # Per Court Breakdown
    court_stats = []
    for c in courts:
        c_b = [b for b in confirmed if b.court_id == c.court_id]
        court_stats.append({
            'court_name': c.court_name,
            'sport_name': c.sport.name if c.sport else '',
            'bookings_count': len(c_b),
            'revenue': round(sum(b.total_price for b in c_b), 2)
        })

    return {
        'today_bookings': len(confirmed),
        'today_revenue': round(total_rev, 2),
        'court_occupancy_pct': occupancy,
        'upcoming_bookings': len([b for b in confirmed if b.status == 'confirmed']),
        'total_revenue': round(total_rev, 2),
        'court_stats': court_stats
    }

def get_admin_platform_analytics():
    """
    Platform-wide aggregates for Admin Dashboard.
    """
    total_users = User.query.count()
    total_players = User.query.filter_by(role='player').count()
    total_venues = Venue.query.count()
    total_courts = Court.query.count()
    total_bookings = Booking.query.count()
    total_games = Game.query.count()
    
    total_revenue = db.session.query(func.sum(Booking.total_price))\
                              .filter(Booking.status == 'confirmed').scalar() or 0.0

    return {
        'total_users': total_users,
        'total_players': total_players,
        'total_venues': total_venues,
        'total_courts': total_courts,
        'total_bookings': total_bookings,
        'total_games': total_games,
        'total_revenue': round(total_revenue, 2)
    }
