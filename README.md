# 🏆 SportsConnect Bharat

### Your Gully. Your Game. Your People.

SportsConnect Bharat is a full-stack sports community and game-discovery platform designed to help users discover sports venues, find games, connect with players, create balanced teams, participate in tournaments, and build their sports identity.

The platform combines **React, Flask, MySQL, rule-based matching algorithms, analytics, maps, and an AI-powered support assistant** into one sports ecosystem.

---

## 🚀 Features

### 🎮 Game Discovery
- Find games based on sport, location, date and availability
- Join existing games
- Create new games
- View available player slots
- Last-minute player discovery

### 🏟️ Venue Discovery
- Discover sports venues
- Search by location and sport
- Venue ratings
- Pricing and availability
- Venue amenities
- Interactive map using Leaflet

### 👥 Player Matching
- Rule-based player matching
- Player Chemistry Score
- Skill compatibility
- Sport compatibility
- Location compatibility
- Availability matching

### ⚖️ Team Balancing
- Automatically divide players into balanced teams
- Compare team strengths
- Rebalance teams
- Rating-based balancing

### 🏆 Tournaments
- Tournament creation
- Team management
- Fixtures
- Tournament brackets
- Results
- Leaderboards

### 🥇 Local Leagues
- City and neighbourhood-based leagues
- Points tables
- Team rankings
- Fixtures and results

### 🪪 Sports Passport
Each player can build a digital sports identity containing:

- Sports played
- Player rating
- Games played
- Wins
- Achievements
- Tournament history
- Trust Score

### 📊 Analytics
Interactive analytics using Chart.js:

- Bookings
- Popular sports
- Peak hours
- Revenue
- Court utilization
- Games played

### 🗺️ Sports Map
Interactive sports discovery using:

- Leaflet.js
- OpenStreetMap

Users can discover:

- Sports venues
- Games
- Tournaments
- Nearby sports activities

### 🤖 SARA — SportsConnect Assistant

SARA is an AI-powered support assistant designed to help users:

- Find games
- Find venues
- Understand bookings
- Find players
- Navigate SportsConnect
- Understand Player Chemistry
- Understand Sports Passport
- Learn about tournaments and leagues

> AI is used only for conversational support and assistance. Core matching, team balancing, recommendations and booking logic remain rule-based and database-driven.

---

# 🛠️ Technology Stack

## Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Chart.js
- Leaflet.js

## Backend

- Python
- Flask
- Flask APIs
- REST APIs

## Database

- MySQL
- SQLite for local development/fallback

## Algorithms

- Weighted Player Matching
- Player Chemistry
- Team Balancing
- Rule-Based Recommendations
- Ranking
- Filtering
- Statistical Analytics

## AI

- SARA SportsConnect Assistant
- LLM-based conversational support

---

# 🏗️ Project Structure

```text
sportsconnect/
│
├── app.py
├── config.py
├── requirements.txt
├── seed.py
├── test_app.py
│
├── models/
│   ├── booking.py
│   ├── game.py
│   ├── player.py
│   ├── tournament.py
│   ├── user.py
│   └── venue.py
│
├── routes/
│   ├── admin_routes.py
│   ├── api.py
│   ├── auth.py
│   ├── booking_routes.py
│   ├── game_routes.py
│   ├── player_routes.py
│   ├── tournament_routes.py
│   └── venue_routes.py
│
├── services/
│   ├── analytics_service.py
│   ├── matching_service.py
│   ├── sara_service.py
│   ├── team_balancer.py
│   ├── tournament_service.py
│   └── venue_recommender.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── static/
│
└── templates/
