from flask import Blueprint, render_template, request, redirect, url_for, flash, session
from models import db
from models.user import User
from models.player import PlayerProfile, Sport

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['GET', 'POST'])
def register():
    sports = Sport.query.all()
    if request.method == 'POST':
        full_name = request.form.get('full_name')
        email = request.form.get('email')
        password = request.form.get('password')
        phone_number = request.form.get('phone_number')
        role = request.form.get('role', 'player')
        preferred_sport_id = request.form.get('preferred_sport_id', 1)
        skill_level = request.form.get('skill_level', 'intermediate')

        if User.query.filter_by(email=email).first():
            flash('Email already registered. Please log in.', 'danger')
            return redirect(url_for('auth.register'))

        user = User(
            full_name=full_name,
            email=email,
            phone_number=phone_number,
            role=role
        )
        user.set_password(password)
        db.session.add(user)
        db.session.commit()

        # Create default player profile if role is player
        if role == 'player':
            profile = PlayerProfile(
                user_id=user.user_id,
                preferred_sport_id=preferred_sport_id,
                skill_level=skill_level
            )
            db.session.add(profile)
            db.session.commit()

        flash('Registration successful! Please log in.', 'success')
        return redirect(url_for('auth.login'))

    return render_template('auth/register.html', sports=sports)

@auth_bp.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form.get('email')
        password = request.form.get('password')

        user = User.query.filter_by(email=email).first()
        if user and user.check_password(password):
            session['user_id'] = user.user_id
            session['full_name'] = user.full_name
            session['role'] = user.role
            flash(f'Welcome back, {user.full_name}!', 'success')
            
            if user.role == 'venue_owner':
                return redirect(url_for('venue.owner_dashboard'))
            elif user.role == 'admin':
                return redirect(url_for('admin.dashboard'))
            else:
                return redirect(url_for('player.profile'))
        else:
            flash('Invalid email or password.', 'danger')

    return render_template('auth/login.html')

@auth_bp.route('/logout')
def logout():
    session.clear()
    flash('You have been logged out.', 'info')
    return redirect(url_for('auth.login'))
