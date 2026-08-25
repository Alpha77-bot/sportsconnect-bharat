from models import db
from models.tournament import TournamentMatch

def generate_knockout_fixtures(tournament):
    """
    Generates Single Elimination Knockout Tournament Bracket Fixtures.
    Programmatically creates Round 1 pairings for registered teams.
    """
    teams = list(tournament.teams)
    if len(teams) < 2:
        return {'success': False, 'message': 'At least 2 teams required to generate fixtures.'}
        
    # Clear existing matches
    TournamentMatch.query.filter_by(tournament_id=tournament.tournament_id).delete()
    
    num_teams = len(teams)
    # Round 1 pairings
    matches_created = []
    round_num = 1
    
    for i in range(0, num_teams, 2):
        team1 = teams[i]
        team2 = teams[i + 1] if (i + 1) < num_teams else None # Bye if odd team
        
        match = TournamentMatch(
            tournament_id=tournament.tournament_id,
            round_number=round_num,
            team1_id=team1.team_id,
            team2_id=team2.team_id if team2 else None,
            winner_team_id=team1.team_id if not team2 else None, # Automatic bye winner
            status='completed' if not team2 else 'scheduled',
            match_date=f"Round 1 - Game {len(matches_created)+1}"
        )
        db.session.add(match)
        matches_created.append(match)
        
    tournament.status = 'ongoing'
    db.session.commit()
    return {'success': True, 'matches_created': len(matches_created)}

def generate_round_robin_fixtures(tournament):
    """
    Generates Round Robin Tournament Fixtures using the Polygon Algorithm.
    Every team plays every other team once.
    """
    teams = list(tournament.teams)
    if len(teams) < 2:
        return {'success': False, 'message': 'At least 2 teams required.'}
        
    TournamentMatch.query.filter_by(tournament_id=tournament.tournament_id).delete()
    
    team_ids = [t.team_id for t in teams]
    if len(team_ids) % 2 != 0:
        team_ids.append(None) # Dummy team for bye
        
    num_teams = len(team_ids)
    rounds = num_teams - 1
    half = num_teams // 2
    
    matches_created = 0
    for r in range(rounds):
        for i in range(half):
            t1 = team_ids[i]
            t2 = team_ids[num_teams - 1 - i]
            if t1 is not None and t2 is not None:
                match = TournamentMatch(
                    tournament_id=tournament.tournament_id,
                    round_number=r + 1,
                    team1_id=t1,
                    team2_id=t2,
                    match_date=f"Round {r + 1} - Match {i + 1}",
                    status='scheduled'
                )
                db.session.add(match)
                matches_created += 1
                
        # Rotate team array keeping index 0 fixed
        team_ids = [team_ids[0]] + [team_ids[-1]] + team_ids[1:-1]
        
    tournament.status = 'ongoing'
    db.session.commit()
    return {'success': True, 'matches_created': matches_created}

def record_match_score(match_id, team1_score, team2_score):
    """
    Updates tournament match score, decides winner, and updates standings.
    """
    match = TournamentMatch.query.get(match_id)
    if not match:
        return {'success': False, 'message': 'Match not found.'}
        
    match.team1_score = team1_score
    match.team2_score = team2_score
    match.status = 'completed'
    
    t1 = match.team1
    t2 = match.team2
    
    if t1 and t2:
        t1.matches_played += 1
        t2.matches_played += 1
        
        if team1_score > team2_score:
            match.winner_team_id = t1.team_id
            t1.wins += 1
            t1.points += 3
            t2.losses += 1
        elif team2_score > team1_score:
            match.winner_team_id = t2.team_id
            t2.wins += 1
            t2.points += 3
            t1.losses += 1
        else:
            t1.draws += 1
            t2.draws += 1
            t1.points += 1
            t2.points += 1
            
    db.session.commit()
    return {'success': True, 'winner_team_id': match.winner_team_id}
