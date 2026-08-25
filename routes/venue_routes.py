from flask import Blueprint, render_template, request, redirect, url_for, flash, session, jsonify
from models import db
from models.user import User
from models.venue import Venue, Court, VenueReview
from models.player import Sport, PlayerProfile
from routes import login_required, role_required
from services.venue_recommender import recommend_venues
from services.analytics_service import get_venue_owner_analytics

venue_bp = Blueprint('venue', __name__)

@venue_bp.route('/venues')
def list_venues():
    sports = Sport.query.all()
    sport_id = request.args.get('sport_id', type=int)
    
    query = Venue.query
    if sport_id:
        query = query.join(Court).filter(Court.sport_id == sport_id, Court.is_active == True)
        
    venues = query.all()
    
    # Calculate user recommendations if logged in
    recommendations = []
    user = User.query.get(session.get('user_id')) if 'user_id' in session else None
    profile = user.profile if user else None
    
    recommendations = recommend_venues(profile, venues, sport_id=sport_id, limit=20)

    return render_template('venue/list.html', recommendations=recommendations, sports=sports, selected_sport_id=sport_id)

@venue_bp.route('/venue/<int:venue_id>')
def detail(venue_id):
    venue = Venue.query.get_or_404(venue_id)
    courts = Court.query.filter_by(venue_id=venue_id, is_active=True).all()
    reviews = VenueReview.query.filter_by(venue_id=venue_id).order_by(VenueReview.created_at.desc()).all()
    return render_template('venue/detail.html', venue=venue, courts=courts, reviews=reviews)

@venue_bp.route('/venue/<int:venue_id>/add-review', methods=['POST'])
@login_required
def add_review(venue_id):
    rating = request.form.get('rating', type=int, default=5)
    review_text = request.form.get('review_text', '')
    
    rev = VenueReview(
        venue_id=venue_id,
        user_id=session['user_id'],
        rating=rating,
        review_text=review_text
    )
    db.session.add(rev)
    
    # Recalculate venue rating
    venue = Venue.query.get(venue_id)
    all_revs = VenueReview.query.filter_by(venue_id=venue_id).all()
    all_revs.append(rev)
    venue.base_rating = round(sum(r.rating for r in all_revs) / len(all_revs), 2)
    
    db.session.commit()
    flash('Review posted!', 'success')
    return redirect(url_for('venue.detail', venue_id=venue_id))

@venue_bp.route('/venue-owner/dashboard')
@role_required('venue_owner', 'admin')
def owner_dashboard():
    owner_id = session['user_id']
    venues = Venue.query.filter_by(owner_id=owner_id).all()
    analytics = get_venue_owner_analytics(owner_id)
    sports = Sport.query.all()
    
    return render_template('venue/owner_dashboard.html', venues=venues, analytics=analytics, sports=sports)

@venue_bp.route('/venue-owner/add-venue', methods=['POST'])
@role_required('venue_owner', 'admin')
def add_venue():
    name = request.form.get('name')
    address = request.form.get('address')
    city = request.form.get('city', 'Bangalore')
    latitude = float(request.form.get('latitude', 12.9716))
    longitude = float(request.form.get('longitude', 77.5946))
    description = request.form.get('description')
    facilities = request.form.get('facilities', 'Parking, Floodlights')
    contact_phone = request.form.get('contact_phone')

    venue = Venue(
        owner_id=session['user_id'],
        name=name,
        address=address,
        city=city,
        latitude=latitude,
        longitude=longitude,
        description=description,
        facilities=facilities,
        contact_phone=contact_phone
    )
    db.session.add(venue)
    db.session.commit()
    flash('Venue added successfully!', 'success')
    return redirect(url_for('venue.owner_dashboard'))

@venue_bp.route('/venue-owner/add-court', methods=['POST'])
@role_required('venue_owner', 'admin')
def add_court():
    venue_id = request.form.get('venue_id', type=int)
    sport_id = request.form.get('sport_id', type=int)
    court_name = request.form.get('court_name')
    hourly_rate = float(request.form.get('hourly_rate', 500.0))

    court = Court(
        venue_id=venue_id,
        sport_id=sport_id,
        court_name=court_name,
        hourly_rate=hourly_rate
    )
    db.session.add(court)
    db.session.commit()
    flash('Court registered successfully!', 'success')
    return redirect(url_for('venue.owner_dashboard'))
