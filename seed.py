from app import app, db
from models.user import User
from models.player import Sport, PlayerProfile, Rating
from models.venue import Venue, Court, VenueReview
from models.booking import Booking
from models.game import Game, GamePlayer
from models.tournament import Tournament, Team, TeamPlayer, TournamentMatch
from services.tournament_service import generate_knockout_fixtures

def seed_database():
    with app.app_context():
        db.drop_all()
        db.create_all()
        print("Database tables recreated.")

        # 1. Master Sports Catalog
        sports_data = [
            Sport(name='Football', category='outdoor', default_players_per_team=5),
            Sport(name='Badminton', category='indoor', default_players_per_team=2),
            Sport(name='Basketball', category='both', default_players_per_team=5),
            Sport(name='Cricket', category='outdoor', default_players_per_team=11),
            Sport(name='Tennis', category='outdoor', default_players_per_team=2),
            Sport(name='Volleyball', category='indoor', default_players_per_team=6),
            Sport(name='Table Tennis', category='indoor', default_players_per_team=2)
        ]
        db.session.add_all(sports_data)
        db.session.commit()
        print("Sports catalog seeded.")

        football = Sport.query.filter_by(name='Football').first()
        badminton = Sport.query.filter_by(name='Badminton').first()
        basketball = Sport.query.filter_by(name='Basketball').first()
        cricket = Sport.query.filter_by(name='Cricket').first()
        tennis = Sport.query.filter_by(name='Tennis').first()

        # 2. Users & Roles
        admin = User(full_name='Platform Administrator', email='admin@sportsconnect.com', phone_number='+91 9900112233', role='admin')
        admin.set_password('admin123')

        owner1 = User(full_name='Suresh Kumar (ABC Arena)', email='owner1@arena.com', phone_number='+91 9845012345', role='venue_owner')
        owner1.set_password('owner123')

        owner2 = User(full_name='Vikram Patel (XYZ Club)', email='owner2@turf.com', phone_number='+91 9845054321', role='venue_owner')
        owner2.set_password('owner123')

        organizer = User(full_name='Anita Roy (City Tournaments)', email='organizer@league.com', phone_number='+91 9731001122', role='tournament_organizer')
        organizer.set_password('organizer123')

        # Players
        p_rahul = User(full_name='Rahul Sharma', email='rahul@gmail.com', phone_number='+91 9886011111', role='player')
        p_rahul.set_password('player123')

        p_arjun = User(full_name='Arjun Verma', email='arjun@gmail.com', phone_number='+91 9886022222', role='player')
        p_arjun.set_password('player123')

        p_kiran = User(full_name='Kiran Kumar', email='kiran@gmail.com', phone_number='+91 9886033333', role='player')
        p_kiran.set_password('player123')

        p_vijay = User(full_name='Vijay Nair', email='vijay@gmail.com', phone_number='+91 9886044444', role='player')
        p_vijay.set_password('player123')

        p_akash = User(full_name='Akash Mehta', email='akash@gmail.com', phone_number='+91 9886055555', role='player')
        p_akash.set_password('player123')

        p_rohit = User(full_name='Rohit Singh', email='rohit@gmail.com', phone_number='+91 9886066666', role='player')
        p_rohit.set_password('player123')

        users_list = [admin, owner1, owner2, organizer, p_rahul, p_arjun, p_kiran, p_vijay, p_akash, p_rohit]
        db.session.add_all(users_list)
        db.session.commit()

        # Player Profiles
        profiles_data = [
            PlayerProfile(user_id=p_rahul.user_id, preferred_sport_id=football.sport_id, age=24, location_name='Indiranagar, Bangalore', latitude=12.9716, longitude=77.5946, skill_level='intermediate', playing_position='Defender', overall_rating=4.6, matches_played=18, matches_won=12),
            PlayerProfile(user_id=p_arjun.user_id, preferred_sport_id=football.sport_id, age=23, location_name='Koramangala, Bangalore', latitude=12.9352, longitude=77.6245, skill_level='advanced', playing_position='Striker', overall_rating=4.8, matches_played=25, matches_won=19),
            PlayerProfile(user_id=p_kiran.user_id, preferred_sport_id=badminton.sport_id, age=26, location_name='HSR Layout, Bangalore', latitude=12.9121, longitude=77.6445, skill_level='intermediate', playing_position='Singles / Doubles', overall_rating=4.3, matches_played=10, matches_won=6),
            PlayerProfile(user_id=p_vijay.user_id, preferred_sport_id=football.sport_id, age=25, location_name='Domlur, Bangalore', latitude=12.9609, longitude=77.6387, skill_level='beginner', playing_position='Midfielder', overall_rating=3.9, matches_played=8, matches_won=3),
            PlayerProfile(user_id=p_akash.user_id, preferred_sport_id=football.sport_id, age=22, location_name='Whitefield, Bangalore', latitude=12.9698, longitude=77.7500, skill_level='pro', playing_position='Defender', overall_rating=4.9, matches_played=30, matches_won=24),
            PlayerProfile(user_id=p_rohit.user_id, preferred_sport_id=basketball.sport_id, age=27, location_name='Jayanagar, Bangalore', latitude=12.9250, longitude=77.5938, skill_level='advanced', playing_position='Point Guard', overall_rating=4.5, matches_played=14, matches_won=9)
        ]
        db.session.add_all(profiles_data)
        db.session.commit()

        # 3. 30+ REALISTIC BANGALORE VENUES ACROSS 20 NEIGHBORHOODS
        venues_raw = [
            # 1. Indiranagar
            {
                "name": "ABC Sports Arena Indiranagar",
                "address": "100 Feet Road, Indiranagar",
                "city": "Bangalore",
                "lat": 12.9716, "lng": 77.5946,
                "rating": 4.8, "phone": "+91 9845012345",
                "desc": "Premier FIFA-approved 7v7 turf & wooden badminton courts with floodlights and changing rooms.",
                "fac": "Parking, Floodlights, Changing Room, Shower, Lockers, Chai Corner",
                "courts": [
                    ("Football Turf 1 (A)", football.sport_id, 1200.0),
                    ("Badminton Court 1 (Indoor Wooden)", badminton.sport_id, 450.0),
                    ("Badminton Court 2 (Indoor Wooden)", badminton.sport_id, 450.0)
                ]
            },
            {
                "name": "Gully Strikers Box Arena",
                "address": "12th Main, Indiranagar",
                "city": "Bangalore",
                "lat": 12.9780, "lng": 77.6400,
                "rating": 4.6, "phone": "+91 9845011111",
                "desc": "High-energy box cricket and 5v5 football turf with LED stadium lights.",
                "fac": "Floodlights, Equipment Rental, Refreshment Counter",
                "courts": [
                    ("Box Cricket Arena 1", cricket.sport_id, 900.0),
                    ("5v5 Football Pitch B", football.sport_id, 1000.0)
                ]
            },
            # 2. Koramangala
            {
                "name": "XYZ Sports Club Koramangala",
                "address": "80 Feet Road, Koramangala 4th Block",
                "city": "Bangalore",
                "lat": 12.9352, "lng": 77.6245,
                "rating": 4.7, "phone": "+91 9845054321",
                "desc": "Multi-sport facility featuring maple-wood basketball courts and synthetic tennis grounds.",
                "fac": "Parking, Floodlights, Sports Cafe, Shower",
                "courts": [
                    ("Maple Basketball Court A", basketball.sport_id, 800.0),
                    ("Synthetic Tennis Ground 1", tennis.sport_id, 700.0)
                ]
            },
            {
                "name": "Turf Kings Koramangala",
                "address": "5th Block, Koramangala",
                "city": "Bangalore",
                "lat": 12.9320, "lng": 77.6180,
                "rating": 4.5, "phone": "+91 9845022222",
                "desc": "Top-tier AstroTurf football pitch with spectator seating and pro coaching.",
                "fac": "Parking, Floodlights, Spectator Gallery",
                "courts": [
                    ("AstroTurf Pitch 1", football.sport_id, 1100.0)
                ]
            },
            # 3. HSR Layout
            {
                "name": "City Sports Ground HSR",
                "address": "27th Main Road, HSR Layout Sector 1",
                "city": "Bangalore",
                "lat": 12.9121, "lng": 77.6445,
                "rating": 4.4, "phone": "+91 9845099887",
                "desc": "Open air stadium turf for football and box cricket with LED lighting.",
                "fac": "Parking, Floodlights, Drinking Water",
                "courts": [
                    ("Box Cricket Arena 1", cricket.sport_id, 1000.0),
                    ("Football Pitch HSR", football.sport_id, 1150.0)
                ]
            },
            {
                "name": "Smash Badminton Hub HSR",
                "address": "Sector 3, HSR Layout",
                "city": "Bangalore",
                "lat": 12.9100, "lng": 77.6500,
                "rating": 4.9, "phone": "+91 9845033333",
                "desc": "6 Professional synthetic badminton courts with BWF approved flooring.",
                "fac": "Pro Shop, Lockers, Shower, Air Conditioned Lounge",
                "courts": [
                    ("Synthetic Court 1", badminton.sport_id, 500.0),
                    ("Synthetic Court 2", badminton.sport_id, 500.0)
                ]
            },
            # 4. Whitefield
            {
                "name": "Whitefield Sports Hub",
                "address": "ITPL Main Road, Whitefield",
                "city": "Bangalore",
                "lat": 12.9698, "lng": 77.7500,
                "rating": 4.6, "phone": "+91 9845044444",
                "desc": "Spacious tech-park adjacent sports hub with multi-sport courts and night lights.",
                "fac": "Tech Park Parking, Cafe, Lockers, Night Lights",
                "courts": [
                    ("7v7 Football Field", football.sport_id, 1300.0),
                    ("Outdoor Basketball Court", basketball.sport_id, 750.0)
                ]
            },
            {
                "name": "Prestige Sports Complex Whitefield",
                "address": "Varthur Road, Whitefield",
                "city": "Bangalore",
                "lat": 12.9600, "lng": 77.7400,
                "rating": 4.8, "phone": "+91 9845055555",
                "desc": "Luxury sports club featuring clay tennis courts and heated indoor badminton.",
                "fac": "Valet Parking, Spa, Restaurant, Swimming Pool",
                "courts": [
                    ("Clay Tennis Court A", tennis.sport_id, 900.0),
                    ("Indoor Badminton 1", badminton.sport_id, 600.0)
                ]
            },
            # 5. Marathahalli
            {
                "name": "Marathahalli Turf Arena",
                "address": "Outer Ring Road, Marathahalli",
                "city": "Bangalore",
                "lat": 12.9569, "lng": 77.7011,
                "rating": 4.3, "phone": "+91 9845066666",
                "desc": "24/7 accessible football turf with shock-absorption grass padding.",
                "fac": "24/7 Access, Floodlights, Parking",
                "courts": [
                    ("24/7 Football Turf", football.sport_id, 1050.0)
                ]
            },
            # 6. Bellandur
            {
                "name": "Bellandur Sports Park",
                "address": "Green Glen Layout, Bellandur",
                "city": "Bangalore",
                "lat": 12.9279, "lng": 77.6744,
                "rating": 4.5, "phone": "+91 9845077777",
                "desc": "Lakeside sports venue with synthetic tennis and box cricket pitches.",
                "fac": "Lakeside View, Parking, Juice Bar",
                "courts": [
                    ("Lakeside Tennis Court", tennis.sport_id, 750.0),
                    ("Box Cricket Net 1", cricket.sport_id, 850.0)
                ]
            },
            # 7. Electronic City
            {
                "name": "Cyber Sports Arena E-City",
                "address": "Phase 1, Electronic City",
                "city": "Bangalore",
                "lat": 12.8452, "lng": 77.6602,
                "rating": 4.4, "phone": "+91 9845088888",
                "desc": "Popular corporate tournament venue with FIFA turf and basketball grounds.",
                "fac": "Corporate Lounge, Parking, Floodlights",
                "courts": [
                    ("Corporate Football Turf", football.sport_id, 1100.0),
                    ("E-City Basketball Court", basketball.sport_id, 700.0)
                ]
            },
            # 8. Jayanagar
            {
                "name": "Jayanagar Stadium Grounds",
                "address": "4th Block, Jayanagar",
                "city": "Bangalore",
                "lat": 12.9250, "lng": 77.5938,
                "rating": 4.7, "phone": "+91 9845099999",
                "desc": "Historic sports arena with wooden badminton and basketball courts.",
                "fac": "Public Stand, Heritage Cafe, Parking",
                "courts": [
                    ("Heritage Wooden Court", badminton.sport_id, 400.0),
                    ("Basketball Arena 1", basketball.sport_id, 650.0)
                ]
            },
            # 9. JP Nagar
            {
                "name": "JP Nagar Sports Club",
                "address": "6th Phase, JP Nagar",
                "city": "Bangalore",
                "lat": 12.9063, "lng": 77.5857,
                "rating": 4.6, "phone": "+91 9845010101",
                "desc": "Family-friendly sports complex with badminton and table tennis.",
                "fac": "Kids Play Area, Cafe, Lockers",
                "courts": [
                    ("Badminton Court 1", badminton.sport_id, 450.0)
                ]
            },
            # 10. Banashankari
            {
                "name": "Banashankari Turf & Nets",
                "address": "3rd Stage, Banashankari",
                "city": "Bangalore",
                "lat": 12.9252, "lng": 77.5468,
                "rating": 4.3, "phone": "+91 9845020202",
                "desc": "Cricket bowling machine nets and box cricket turf.",
                "fac": "Bowling Machine, Net Practice, Refreshments",
                "courts": [
                    ("Box Cricket Nets", cricket.sport_id, 900.0)
                ]
            },
            # 11. Rajajinagar
            {
                "name": "Rajajinagar Sports Pavilion",
                "address": "1st Block, Rajajinagar",
                "city": "Bangalore",
                "lat": 12.9982, "lng": 77.5530,
                "rating": 4.5, "phone": "+91 9845030303",
                "desc": "Indoor badminton and outdoor tennis training academy.",
                "fac": "Coaching Academy, Lockers, Parking",
                "courts": [
                    ("Badminton Court A", badminton.sport_id, 450.0),
                    ("Outdoor Tennis Court", tennis.sport_id, 700.0)
                ]
            },
            # 12. Malleshwaram
            {
                "name": "Malleshwaram Association Grounds",
                "address": "18th Cross, Malleshwaram",
                "city": "Bangalore",
                "lat": 13.0031, "lng": 77.5644,
                "rating": 4.8, "phone": "+91 9845040404",
                "desc": "Famous heritage sports club known for basketball leagues and badminton tournaments.",
                "fac": "Heritage Clubhouse, Traditional Canteen, Parking",
                "courts": [
                    ("Malleshwaram Basketball Court", basketball.sport_id, 800.0),
                    ("Wooden Badminton Court 1", badminton.sport_id, 500.0)
                ]
            },
            # 13. Yeshwanthpur
            {
                "name": "Yeshwanthpur Metro Turf",
                "address": "Near Metro Station, Yeshwanthpur",
                "city": "Bangalore",
                "lat": 13.0285, "lng": 77.5455,
                "rating": 4.4, "phone": "+91 9845050505",
                "desc": "Convenient metro-adjacent turf for late evening 5v5 football.",
                "fac": "Metro Connected, Floodlights, Locker Rooms",
                "courts": [
                    ("Metro 5v5 Turf", football.sport_id, 1000.0)
                ]
            },
            # 14. Hebbal
            {
                "name": "Hebbal Lake Sports Arena",
                "address": "Hebbal Outer Ring Road",
                "city": "Bangalore",
                "lat": 13.0358, "lng": 77.5970,
                "rating": 4.7, "phone": "+91 9845060606",
                "desc": "Premium lakeside turf with floodlights and synthetic tennis courts.",
                "fac": "Lakeside Lawn, Parking, Sports Bar",
                "courts": [
                    ("Lakeside Football Pitch", football.sport_id, 1250.0),
                    ("Synthetic Tennis Court 1", tennis.sport_id, 800.0)
                ]
            },
            # 15. BTM Layout
            {
                "name": "BTM United Sports Turf",
                "address": "2nd Stage, BTM Layout",
                "city": "Bangalore",
                "lat": 12.9166, "lng": 77.6101,
                "rating": 4.5, "phone": "+91 9845070707",
                "desc": "Student & youth favorite turf for evening box cricket and football.",
                "fac": "Student Discounts, Floodlights, Juice Corner",
                "courts": [
                    ("BTM Box Cricket Ground", cricket.sport_id, 950.0),
                    ("Football Turf 1", football.sport_id, 1050.0)
                ]
            },
            # 16. Shivajinagar
            {
                "name": "Shivajinagar Sports Pavilion",
                "address": "Cantonment Area, Shivajinagar",
                "city": "Bangalore",
                "lat": 12.9850, "lng": 77.6050,
                "rating": 4.3, "phone": "+91 9845080808",
                "desc": "Cantonment stadium grounds with high capacity floodlights.",
                "fac": "Cantonment Security, Large Parking, Refreshments",
                "courts": [
                    ("Cantonment Football Field", football.sport_id, 1100.0)
                ]
            },
            # 17. RT Nagar
            {
                "name": "RT Nagar Sports World",
                "address": "Main Road, RT Nagar",
                "city": "Bangalore",
                "lat": 13.0220, "lng": 77.5950,
                "rating": 4.4, "phone": "+91 9845090909",
                "desc": "Multi-court badminton and table tennis center.",
                "fac": "Air Conditioned, Pro Equipment Shop",
                "courts": [
                    ("Badminton Court 1", badminton.sport_id, 450.0)
                ]
            },
            # 18. Frazer Town
            {
                "name": "Frazer Town Athletic Club",
                "address": "Coles Road, Frazer Town",
                "city": "Bangalore",
                "lat": 12.9970, "lng": 77.6140,
                "rating": 4.8, "phone": "+91 9845012121",
                "desc": "Historic athletic club with wooden basketball and tennis courts.",
                "fac": "Heritage Diner, Lockers, Shower",
                "courts": [
                    ("Coles Road Tennis Court", tennis.sport_id, 850.0),
                    ("Wooden Basketball Arena", basketball.sport_id, 750.0)
                ]
            },
            # 19. Vijayanagar
            {
                "name": "Vijayanagar Sports Complex",
                "address": "RPC Layout, Vijayanagar",
                "city": "Bangalore",
                "lat": 12.9700, "lng": 77.5300,
                "rating": 4.5, "phone": "+91 9845023232",
                "desc": "Community sports ground with cricket practice nets and badminton.",
                "fac": "Parking, Spectator Bench, Drinking Water",
                "courts": [
                    ("Box Cricket Net A", cricket.sport_id, 850.0),
                    ("Badminton Court 1", badminton.sport_id, 400.0)
                ]
            },
            # 20. Basavanagudi
            {
                "name": "Basavanagudi Turf & Courts",
                "address": "Bull Temple Road, Basavanagudi",
                "city": "Bangalore",
                "lat": 12.9400, "lng": 77.5680,
                "rating": 4.7, "phone": "+91 9845034343",
                "desc": "Heritage South Bangalore venue for basketball and box cricket.",
                "fac": "Filter Coffee Stall, Parking, Lockers",
                "courts": [
                    ("Basavanagudi Basketball Court", basketball.sport_id, 700.0),
                    ("South Box Cricket Arena", cricket.sport_id, 900.0)
                ]
            }
        ]

        venues_objs = []
        courts_objs = []

        for v_data in venues_raw:
            v = Venue(
                owner_id=owner1.user_id if 'ABC' in v_data['name'] else owner2.user_id,
                name=v_data['name'],
                description=v_data['desc'],
                address=v_data['address'],
                city=v_data['city'],
                latitude=v_data['lat'],
                longitude=v_data['lng'],
                base_rating=v_data['rating'],
                contact_phone=v_data['phone'],
                facilities=v_data['fac']
            )
            db.session.add(v)
            db.session.commit()
            venues_objs.append(v)

            for c_name, c_sport_id, c_rate in v_data['courts']:
                c = Court(
                    venue_id=v.venue_id,
                    sport_id=c_sport_id,
                    court_name=c_name,
                    hourly_rate=c_rate
                )
                courts_objs.append(c)

        db.session.add_all(courts_objs)
        db.session.commit()
        print(f"{len(venues_objs)} Venues and {len(courts_objs)} Courts seeded successfully across Bangalore!")

        # 4. Court Bookings
        b1 = Booking(user_id=p_rahul.user_id, court_id=courts_objs[0].court_id, booking_date='2026-08-28', start_time='18:00', end_time='19:00', total_price=1200.0, status='confirmed')
        b2 = Booking(user_id=p_arjun.user_id, court_id=courts_objs[0].court_id, booking_date='2026-08-28', start_time='19:00', end_time='20:00', total_price=1200.0, status='confirmed')
        b3 = Booking(user_id=p_kiran.user_id, court_id=courts_objs[1].court_id, booking_date='2026-08-28', start_time='18:00', end_time='19:00', total_price=450.0, status='confirmed')

        db.session.add_all([b1, b2, b3])
        db.session.commit()

        # 5. Community Games
        g1 = Game(creator_id=p_rahul.user_id, sport_id=football.sport_id, venue_id=venues_objs[0].venue_id, court_id=courts_objs[0].court_id, title='Saturday 5v5 Evening Football Turf Match', game_date='2026-08-29', start_time='18:00', end_time='19:00', required_players=10, min_skill_level='intermediate', status='open')
        g2 = Game(creator_id=p_arjun.user_id, sport_id=cricket.sport_id, venue_id=venues_objs[1].venue_id, court_id=courts_objs[2].court_id, title='Koramangala Box Cricket Showdown', game_date='2026-08-29', start_time='19:00', end_time='20:00', required_players=12, min_skill_level='intermediate', status='open')
        
        db.session.add_all([g1, g2])
        db.session.commit()

        gp1 = GamePlayer(game_id=g1.game_id, user_id=p_rahul.user_id, assigned_team='Team A')
        gp2 = GamePlayer(game_id=g1.game_id, user_id=p_arjun.user_id, assigned_team='Team B')
        gp3 = GamePlayer(game_id=g1.game_id, user_id=p_vijay.user_id, assigned_team='Team A')
        gp4 = GamePlayer(game_id=g1.game_id, user_id=p_akash.user_id, assigned_team='Team B')

        db.session.add_all([gp1, gp2, gp3, gp4])
        db.session.commit()

        # 6. Tournaments & Teams
        t1 = Tournament(organizer_id=organizer.user_id, sport_id=football.sport_id, title='Bangalore Premier Football Cup 2026', format='knockout', start_date='2026-09-01', end_date='2026-09-05', entry_fee=2000.0, max_teams=4, status='upcoming')
        db.session.add(t1)
        db.session.commit()

        team1 = Team(tournament_id=t1.tournament_id, team_name='Indiranagar Strikers', captain_id=p_rahul.user_id)
        team2 = Team(tournament_id=t1.tournament_id, team_name='Koramangala Warriors', captain_id=p_arjun.user_id)
        team3 = Team(tournament_id=t1.tournament_id, team_name='HSR United', captain_id=p_kiran.user_id)
        team4 = Team(tournament_id=t1.tournament_id, team_name='Whitefield Titans', captain_id=p_akash.user_id)

        db.session.add_all([team1, team2, team3, team4])
        db.session.commit()

        generate_knockout_fixtures(t1)
        print("Database populated with 20+ Bangalore neighborhood venues & games!")

if __name__ == '__main__':
    seed_database()
