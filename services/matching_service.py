import math

def haversine_distance(lat1, lon1, lat2, lon2):
    """
    Calculates the great-circle distance between two points on the Earth (in km)
    using the Haversine formula. Pure mathematical implementation.
    """
    if not (lat1 and lon1 and lat2 and lon2):
        return 5.0 # Default fallback 5km distance if coordinates missing
    
    R = 6371.0 # Radius of Earth in kilometers
    dlat = math.radians(lat2 - lat1)
    dlon = math.radians(lon2 - lon1)
    a = (math.sin(dlat / 2) ** 2 +
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2) ** 2)
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c

SKILL_NUMERIC = {'beginner': 1, 'intermediate': 2, 'advanced': 3, 'pro': 4}

def calculate_player_compatibility(source_profile, target_profile, target_sport_id=None, target_position=None):
    """
    Rule-Based Weighted Player Compatibility Scoring Algorithm.
    Scores target player relative to source player or game requirements (0 to 100%).
    
    Weights:
    - Skill Level Compatibility: 35%
    - Time Availability: 25%
    - Distance Proximity: 15%
    - Sport Preference: 10%
    - Playing Style: 10%
    - Overall Rating / Experience: 5%
    """
    # 1. Skill Compatibility (35%)
    src_skill = SKILL_NUMERIC.get(source_profile.skill_level.lower(), 2)
    tgt_skill = SKILL_NUMERIC.get(target_profile.skill_level.lower(), 2)
    skill_diff = abs(src_skill - tgt_skill)
    skill_score = max(0, 100 - (skill_diff * 33.3))
    
    # 2. Time Availability (25%)
    # Simple overlap calculation of HH:MM windows
    def parse_time(t_str):
        try:
            parts = [int(p) for p in t_str.split(':')]
            return parts[0] + parts[1] / 60.0
        except Exception:
            return 18.0
            
    src_start, src_end = parse_time(source_profile.avail_start_time), parse_time(source_profile.avail_end_time)
    tgt_start, tgt_end = parse_time(target_profile.avail_start_time), parse_time(target_profile.avail_end_time)
    
    overlap_start = max(src_start, tgt_start)
    overlap_end = min(src_end, tgt_end)
    overlap = max(0.0, overlap_end - overlap_start)
    total_window = max(1.0, (src_end - src_start))
    time_score = min(100.0, (overlap / total_window) * 100.0)
    
    # 3. Distance Proximity (15%)
    dist_km = haversine_distance(source_profile.latitude, source_profile.longitude,
                                 target_profile.latitude, target_profile.longitude)
    # 0km = 100%, 20km or more = 0%
    dist_score = max(0.0, 100.0 - (dist_km * 5.0))
    
    # 4. Sport Preference (10%)
    req_sport = target_sport_id or source_profile.preferred_sport_id
    sport_score = 100.0 if target_profile.preferred_sport_id == req_sport else 30.0
    
    # 5. Playing Style & Position (10%)
    if target_position and target_profile.playing_position.lower() == target_position.lower():
        style_score = 100.0
    elif source_profile.playing_style.lower() == target_profile.playing_style.lower():
        style_score = 80.0
    else:
        style_score = 60.0
        
    # 6. Overall Rating (5%)
    rating_score = (target_profile.overall_rating / 5.0) * 100.0
    
    # Weighted Sum
    total_match = (
        (skill_score * 0.35) +
        (time_score * 0.25) +
        (dist_score * 0.15) +
        (sport_score * 0.10) +
        (style_score * 0.10) +
        (rating_score * 0.05)
    )
    
    return {
        'match_score': round(total_match, 1),
        'distance_km': round(dist_km, 2),
        'skill_score': round(skill_score, 1),
        'time_score': round(time_score, 1),
        'dist_score': round(dist_score, 1)
    }

def find_matching_players(source_profile, all_profiles, target_sport_id=None, limit=10):
    """
    Ranks all available players for a given player using the weighted matching algorithm.
    """
    results = []
    for prof in all_profiles:
        if prof.user_id == source_profile.user_id:
            continue
        comp = calculate_player_compatibility(source_profile, prof, target_sport_id=target_sport_id)
        results.append({
            'player': prof.to_dict(),
            'match_score': comp['match_score'],
            'distance_km': comp['distance_km'],
            'breakdown': comp
        })
    
    # Sort descending by match score
    results.sort(key=lambda x: x['match_score'], reverse=True)
    return results[:limit]

def find_substitute_players(game, all_profiles, required_position=None, limit=5):
    """
    Substitute Player Finder Algorithm.
    Evaluates all candidate players against game location, sport, and position requirement.
    """
    # Create pseudo profile from game
    creator_prof = game.creator.profile if (game.creator and game.creator.profile) else None
    game_lat = game.venue.latitude if game.venue else (creator_prof.latitude if creator_prof else 12.9716)
    game_lon = game.venue.longitude if game.venue else (creator_prof.longitude if creator_prof else 77.5946)
    
    results = []
    for prof in all_profiles:
        # Skip players already in game
        existing_uids = [gp.user_id for gp in game.game_players]
        if prof.user_id in existing_uids:
            continue
            
        # Distance to game venue
        dist_km = haversine_distance(game_lat, game_lon, prof.latitude, prof.longitude)
        dist_score = max(0.0, 100.0 - (dist_km * 5.0))
        
        # Sport match
        sport_score = 100.0 if prof.preferred_sport_id == game.sport_id else 40.0
        
        # Position match
        if required_position and prof.playing_position.lower() == required_position.lower():
            pos_score = 100.0
        else:
            pos_score = 70.0
            
        # Skill level vs game min skill level
        min_lvl = SKILL_NUMERIC.get(game.min_skill_level.lower(), 1)
        player_lvl = SKILL_NUMERIC.get(prof.skill_level.lower(), 2)
        skill_score = 100.0 if player_lvl >= min_lvl else 50.0
        
        rating_score = (prof.overall_rating / 5.0) * 100.0
        
        sub_match_score = (
            (sport_score * 0.30) +
            (pos_score * 0.25) +
            (skill_score * 0.20) +
            (dist_score * 0.15) +
            (rating_score * 0.10)
        )
        
        results.append({
            'player': prof.to_dict(),
            'match_score': round(sub_match_score, 1),
            'distance_km': round(dist_km, 2),
            'position': prof.playing_position
        })
        
    results.sort(key=lambda x: x['match_score'], reverse=True)
    return results[:limit]
