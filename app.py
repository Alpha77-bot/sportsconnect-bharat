import os
from flask import Flask, send_from_directory, redirect, url_for
from flask_cors import CORS
from config import Config
from models import db

# Import Blueprints
from routes.auth import auth_bp
from routes.player_routes import player_bp
from routes.venue_routes import venue_bp
from routes.booking_routes import booking_bp
from routes.game_routes import game_bp
from routes.tournament_routes import tournament_bp
from routes.admin_routes import admin_bp
from routes.api import api_bp

def create_app():
    dist_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), 'frontend', 'dist'))
    app = Flask(__name__, static_folder=dist_dir if os.path.exists(dist_dir) else None)
    app.config.from_object(Config)
    CORS(app, supports_credentials=True)

    # Initialize extensions
    db.init_app(app)

    # Register Blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(player_bp)
    app.register_blueprint(venue_bp)
    app.register_blueprint(booking_bp)
    app.register_blueprint(game_bp)
    app.register_blueprint(tournament_bp)
    app.register_blueprint(admin_bp)
    app.register_blueprint(api_bp)

    @app.route('/')
    def index():
        if os.path.exists(os.path.join(dist_dir, 'index.html')):
            return send_from_directory(dist_dir, 'index.html')
        return redirect(url_for('venue.list_venues'))

    @app.route('/<path:path>')
    def serve_static(path):
        if os.path.exists(dist_dir) and os.path.exists(os.path.join(dist_dir, path)):
            return send_from_directory(dist_dir, path)
        if os.path.exists(os.path.join(dist_dir, 'index.html')):
            return send_from_directory(dist_dir, 'index.html')
        return "Not found", 404

    return app

app = create_app()

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(host='0.0.0.0', port=5000, debug=True)
