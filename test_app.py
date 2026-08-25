import unittest
from app import app
from models import db
from models.player import PlayerProfile
from models.game import Game, GamePlayer
from models.tournament import Tournament
from services.matching_service import calculate_player_compatibility
from services.team_balancer import balance_game_teams
from services.venue_recommender import recommend_venues
from services.tournament_service import generate_knockout_fixtures
from services.analytics_service import get_booking_demand_analytics

class SportsConnectTestCase(unittest.TestCase):
    def setUp(self):
        self.app = app
        self.client = self.app.test_client()

    def test_routes_status_codes(self):
        r1 = self.client.get('/venues')
        self.assertEqual(r1.status_code, 200)

        r2 = self.client.get('/games')
        self.assertEqual(r2.status_code, 200)

        r3 = self.client.get('/tournaments')
        self.assertEqual(r3.status_code, 200)

        r4 = self.client.get('/login')
        self.assertEqual(r4.status_code, 200)

    def test_matching_algorithm(self):
        with self.app.app_context():
            profiles = PlayerProfile.query.all()
            if len(profiles) >= 2:
                comp = calculate_player_compatibility(profiles[0], profiles[1])
                self.assertIn('match_score', comp)
                self.assertTrue(0 <= comp['match_score'] <= 100)

    def test_team_balancing_algorithm(self):
        with self.app.app_context():
            game = Game.query.first()
            if game and game.game_players:
                res = balance_game_teams(game.game_players)
                self.assertIn('rating_difference', res)
                self.assertIn('team_a', res)
                self.assertIn('team_b', res)

    def test_analytics_service(self):
        with self.app.app_context():
            analytics = get_booking_demand_analytics()
            self.assertIn('hourly_demand', analytics)
            self.assertIn('sport_distribution', analytics)

if __name__ == '__main__':
    unittest.main()
