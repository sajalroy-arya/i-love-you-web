
// Helper to get random stock data
function generateStockData() {
    let data = [];
    let val = 100;
    for (let i = 0; i < 7; i++) {
        const change = (Math.random() - 0.4) * 20; // Bias slightly upwards because we simp
        val += change;
        if (val < 0) val = 10;
        data.push(val);
    }
    return data;
}

document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('stockChart').getContext('2d');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Simp Stock Value ($LUV)',
                data: generateStockData(),
                borderColor: '#c084fc',
                backgroundColor: 'rgba(192, 132, 252, 0.2)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: false,
                    grid: { color: '#30363d' },
                    ticks: { color: '#8b949e' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#8b949e' }
                }
            },
            plugins: {
                legend: { labels: { color: '#c9d1d9' } }
            },
            responsive: true,
            maintainAspectRatio: false
        }
    });
});
