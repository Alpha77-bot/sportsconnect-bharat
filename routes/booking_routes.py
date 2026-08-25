from flask import Blueprint, render_template, request, redirect, url_for, flash, session, jsonify
from datetime import datetime
from models import db
from models.user import User
from models.venue import Court
from models.booking import Booking
from routes import login_required

booking_bp = Blueprint('booking', __name__)

@booking_bp.route('/book-court/<int:court_id>', methods=['GET', 'POST'])
@login_required
def book_court(court_id):
    court = Court.query.get_or_404(court_id)
    
    if request.method == 'POST':
        booking_date = request.form.get('booking_date')
        start_time = request.form.get('start_time') # e.g. "18:00"
        
        # Calculate end_time (1 hour slot standard)
        start_hour = int(start_time.split(':')[0])
        end_time = f"{start_hour + 1:02d}:00"
        
        # 1. Double Booking Prevention Lock Check
        existing = Booking.query.filter_by(
            court_id=court_id,
            booking_date=booking_date,
            start_time=start_time,
            status='confirmed'
        ).first()

        if existing:
            flash(f'Slot {start_time} - {end_time} on {booking_date} is already booked! Please select another slot.', 'danger')
            return redirect(url_for('booking.book_court', court_id=court_id))

        total_price = court.hourly_rate

        booking = Booking(
            user_id=session['user_id'],
            court_id=court_id,
            booking_date=booking_date,
            start_time=start_time,
            end_time=end_time,
            total_price=total_price,
            status='confirmed'
        )

        try:
            db.session.add(booking)
            db.session.commit()
            flash(f'Booking Confirmed for {court.court_name} on {booking_date} from {start_time} to {end_time}!', 'success')
            return redirect(url_for('booking.my_bookings'))
        except Exception as e:
            db.session.rollback()
            flash('Double booking constraint triggered. Slot was just taken!', 'danger')
            return redirect(url_for('booking.book_court', court_id=court_id))

    # Pre-fetch booked slots for date
    selected_date = request.args.get('date', datetime.today().strftime('%Y-%m-%d'))
    booked_slots = Booking.query.filter_by(
        court_id=court_id,
        booking_date=selected_date,
        status='confirmed'
    ).all()
    
    booked_times = [b.start_time for b in booked_slots]

    time_slots = [f"{h:02d}:00" for h in range(6, 23)]

    return render_template('booking/book_court.html', court=court, selected_date=selected_date, time_slots=time_slots, booked_times=booked_times)

@booking_bp.route('/my-bookings')
@login_required
def my_bookings():
    bookings = Booking.query.filter_by(user_id=session['user_id']).order_by(Booking.created_at.desc()).all()
    return render_template('booking/my_bookings.html', bookings=bookings)

@booking_bp.route('/booking/cancel/<int:booking_id>', methods=['POST'])
@login_required
def cancel_booking(booking_id):
    booking = Booking.query.get_or_404(booking_id)
    if booking.user_id != session['user_id'] and session.get('role') != 'admin':
        flash('Unauthorized cancellation request.', 'danger')
        return redirect(url_for('booking.my_bookings'))

    booking.status = 'cancelled'
    db.session.commit()
    flash('Booking cancelled successfully.', 'info')
    return redirect(url_for('booking.my_bookings'))
