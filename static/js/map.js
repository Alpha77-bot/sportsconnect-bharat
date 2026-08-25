// Leaflet.js & OpenStreetMap Integration for SportsConnect
function initVenueMap(mapContainerId, venuesData, userLat = 12.9716, userLon = 77.5946) {
    const mapElement = document.getElementById(mapContainerId);
    if (!mapElement) return;

    // Initialize map centered at user location or default Bangalore
    const map = L.map(mapContainerId).setView([userLat, userLon], 12);

    // Load OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18
    }).addTo(map);

    // Add User Location Marker (Blue Pulse Circle)
    const userCircle = L.circle([userLat, userLon], {
        color: '#0d6efd',
        fillColor: '#00d2ff',
        fillOpacity: 0.35,
        radius: 1200
    }).addTo(map);

    L.marker([userLat, userLon]).addTo(map)
        .bindPopup('<b>📍 Your Location</b><br>Indiranagar, Bangalore');

    // Add Venue Markers
    venuesData.forEach(item => {
        const v = item.venue || item;
        const lat = v.latitude;
        const lon = v.longitude;
        const score = item.recommendation_score ? `<b>${item.recommendation_score}% Match</b><br>` : '';

        if (lat && lon) {
            const popupContent = `
                <div style="color: #111; padding: 4px;">
                    <h6 style="margin-bottom: 4px; font-weight:700;">${v.name}</h6>
                    ${score}
                    <small>⭐ ${v.base_rating} / 5.0</small><br>
                    <small>📍 ${v.address}</small><br>
                    <a href="/venue/${v.venue_id}" class="btn btn-sm btn-primary text-white mt-2 w-100">View Courts</a>
                </div>
            `;

            L.marker([lat, lon]).addTo(map).bindPopup(popupContent);
        }
    });
}
