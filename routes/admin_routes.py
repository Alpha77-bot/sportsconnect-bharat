from flask import Blueprint, render_template, redirect, url_for, flash
from models import db
from models.user import User
from models.venue import Venue
from models.booking import Booking
from models.game import Game
from routes import role_required
from services.analytics_service import get_admin_platform_analytics, get_booking_demand_analytics

admin_bp = Blueprint('admin', __name__)

@admin_bp.route('/admin/dashboard')
@role_required('admin')
def dashboard():
    stats = get_admin_platform_analytics()
    demand_analytics = get_booking_demand_analytics()
    users = User.query.order_by(User.created_at.desc()).limit(10).all()
    venues = Venue.query.limit(10).all()
    recent_bookings = Booking.query.order_by(Booking.created_at.desc()).limit(10).all()

    return render_template(
        'admin/dashboard.html',
        stats=stats,
        demand=demand_analytics,
        users=users,
        venues=venues,
        recent_bookings=recent_bookings
    )

@admin_bp.route('/admin/delete-user/<int:user_id>', methods=['POST'])
@role_required('admin')
def delete_user(user_id):
    user = User.query.get_or_404(user_id)
    if user.role == 'admin':
        flash('Cannot delete admin account.', 'danger')
        return redirect(url_for('admin.dashboard'))

    db.session.delete(user)
    db.session.commit()
    flash('User deleted successfully.', 'info')
    return redirect(url_for('admin.dashboard'))
