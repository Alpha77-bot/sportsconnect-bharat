SKILL_WEIGHTS = {
    'beginner': 40,
    'intermediate': 65,
    'advanced': 85,
    'pro': 98
}

def calculate_composite_player_score(player_profile):
    """
    Computes a player's baseline power index (0 to 100)
    combining Skill Level category weight and peer Overall Rating.
    """
    if not player_profile:
        return 60.0 # Default benchmark
        
    skill_base = SKILL_WEIGHTS.get(player_profile.skill_level.lower(), 65)
    rating_base = (player_profile.overall_rating / 5.0) * 100.0
    
    # 60% skill classification + 40% user rating record
    composite = (skill_base * 0.60) + (rating_base * 0.40)
    return round(composite, 2)

def balance_game_teams(game_players_list):
    """
    Deterministic Snake Draft Team Balancing Algorithm.
    Splits an arbitrary group of players into Team A and Team B such that 
    the delta between average team ratings is minimized.
    
    Returns dict containing assigned teams and statistical summary.
    """
    # Build player objects with composite scores
    evaluated_players = []
    for gp in game_players_list:
        profile = gp.user.profile if (gp.user and gp.user.profile) else None
        score = calculate_composite_player_score(profile)
        evaluated_players.append({
            'game_player_id': gp.game_player_id,
            'user_id': gp.user_id,
            'user_name': gp.user.full_name if gp.user else f"Player #{gp.user_id}",
            'score': score,
            'skill_level': profile.skill_level if profile else 'intermediate',
            'overall_rating': profile.overall_rating if profile else 4.0,
            'game_player_obj': gp
        })
        
    # Sort descending by composite rating
    evaluated_players.sort(key=lambda x: x['score'], reverse=True)
    
    team_a = []
    team_b = []
    
    # Snake Draft Allocation Pattern: A, B, B, A, A, B, B, A...
    for idx, player in enumerate(evaluated_players):
        cycle = idx % 4
        if cycle == 0 or cycle == 3:
            team_a.append(player)
            player['game_player_obj'].assigned_team = 'Team A'
        else:
            team_b.append(player)
            player['game_player_obj'].assigned_team = 'Team B'
            
    # Calculate statistics
    avg_a = round(sum(p['score'] for p in team_a) / len(team_a), 2) if team_a else 0.0
    avg_b = round(sum(p['score'] for p in team_b) / len(team_b), 2) if team_b else 0.0
    diff = round(abs(avg_a - avg_b), 2)
    
    return {
        'team_a': [
            {
                'user_id': p['user_id'],
                'user_name': p['user_name'],
                'score': p['score'],
                'skill_level': p['skill_level'],
                'rating': p['overall_rating']
            } for p in team_a
        ],
        'team_b': [
            {
                'user_id': p['user_id'],
                'user_name': p['user_name'],
                'score': p['score'],
                'skill_level': p['skill_level'],
                'rating': p['overall_rating']
            } for p in team_b
        ],
        'avg_score_team_a': avg_a,
        'avg_score_team_b': avg_b,
        'rating_difference': diff,
        'is_balanced': diff < 5.0
    }
