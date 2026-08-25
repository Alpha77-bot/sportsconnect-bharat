from services.matching_service import haversine_distance

def recommend_venues(user_profile, all_venues, sport_id=None, max_price=None, limit=10):
    """
    Smart Rule-Based Venue Recommendation Algorithm.
    Scores and ranks venues based on distance, rating, price, and facility relevance.
    
    Weights:
    - Distance Proximity: 35%
    - Venue Base Rating: 30%
    - Price Affordability: 20%
    - Sport Availability: 15%
    """
    user_lat = user_profile.latitude if user_profile else 12.9716
    user_lon = user_profile.longitude if user_profile else 77.5946
    user_sport = sport_id or (user_profile.preferred_sport_id if user_profile else 1)
    
    recommendations = []
    
    for venue in all_venues:
        # 1. Distance score (35%)
        dist_km = haversine_distance(user_lat, user_lon, venue.latitude, venue.longitude)
        dist_score = max(0.0, 100.0 - (dist_km * 5.0))
        
        # 2. Rating score (30%)
        rating_score = (venue.base_rating / 5.0) * 100.0
        
        # 3. Sport match score (15%)
        venue_sport_ids = [c.sport_id for c in venue.courts if c.is_active]
        if user_sport in venue_sport_ids:
            sport_score = 100.0
        elif len(venue_sport_ids) > 0:
            sport_score = 50.0
        else:
            sport_score = 10.0
            
        # 4. Price score (20%)
        rates = [c.hourly_rate for c in venue.courts if c.is_active]
        avg_price = sum(rates) / len(rates) if rates else 600.0
        if max_price and avg_price > max_price:
            price_score = max(10.0, 100.0 - ((avg_price - max_price) / 10.0))
        else:
            # Baseline price scoring (lower price = higher score, normalized around ₹500 - ₹1500)
            price_score = max(10.0, 100.0 - ((avg_price - 300) / 15.0))
            
        total_rec_score = (
            (dist_score * 0.35) +
            (rating_score * 0.30) +
            (price_score * 0.20) +
            (sport_score * 0.15)
        )
        
        recommendations.append({
            'venue': venue.to_dict(),
            'recommendation_score': round(total_rec_score, 1),
            'distance_km': round(dist_km, 2),
            'avg_hourly_price': round(avg_price, 2),
            'breakdown': {
                'dist_score': round(dist_score, 1),
                'rating_score': round(rating_score, 1),
                'price_score': round(price_score, 1),
                'sport_score': round(sport_score, 1)
            }
        })
        
    recommendations.sort(key=lambda x: x['recommendation_score'], reverse=True)
    return recommendations[:limit]
