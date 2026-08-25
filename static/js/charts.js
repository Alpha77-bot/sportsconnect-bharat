// Chart.js Visualizations for Analytics & Performance Dashboards

function renderBookingDemandChart(canvasId, hourlyDemandData) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const labels = hourlyDemandData.map(d => d.time_slot);
    const counts = hourlyDemandData.map(d => d.bookings_count);

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Bookings Count',
                data: counts,
                backgroundColor: 'rgba(13, 110, 253, 0.75)',
                borderColor: '#00d2ff',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { labels: { color: '#e6edf3' } }
            },
            scales: {
                x: { ticks: { color: '#8b949e' }, grid: { color: 'rgba(255,255,255,0.05)' } },
                y: { ticks: { color: '#8b949e' }, grid: { color: 'rgba(255,255,255,0.05)' }, beginAtZero: true }
            }
        }
    });
}

function renderSportDistributionChart(canvasId, sportData) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const labels = sportData.map(d => d.sport);
    const revenues = sportData.map(d => d.revenue);

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: revenues,
                backgroundColor: [
                    '#0d6efd', '#00d2ff', '#ff416c', '#ff4b2b', '#11998e', '#38ef7d', '#f7b731'
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'bottom', labels: { color: '#e6edf3' } }
            }
        }
    });
}

function renderPlayerSkillRadar(canvasId, performanceData) {
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Sportsmanship', 'Skill Level', 'Punctuality', 'Teamwork'],
            datasets: [{
                label: 'Peer Ratings (out of 5.0)',
                data: [
                    performanceData.sportsmanship_avg || 4.5,
                    performanceData.skill_avg || 4.2,
                    performanceData.punctuality_avg || 4.8,
                    performanceData.teamwork_avg || 4.6
                ],
                backgroundColor: 'rgba(0, 210, 255, 0.25)',
                borderColor: '#00d2ff',
                pointBackgroundColor: '#ff416c',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255,255,255,0.1)' },
                    grid: { color: 'rgba(255,255,255,0.1)' },
                    pointLabels: { color: '#e6edf3', font: { size: 12 } },
                    ticks: { color: '#8b949e', backdropColor: 'transparent' },
                    suggestedMin: 1,
                    suggestedMax: 5
                }
            },
            plugins: {
                legend: { labels: { color: '#e6edf3' } }
            }
        }
    });
}
