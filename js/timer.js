
// Set the date we started dating (Year, Month (0-11), Day)
const startDate = new Date(2025, 9, 28, 14, 45); // Oct 28, 2025, 02:45 PM (Month is 0-indexed) // Example: Feb 14, 2023

function updateTimer() {
    const now = new Date();
    const diff = now - startDate;

    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const timerElement = document.getElementById('relationship-timer');
    if (timerElement) {
        timerElement.innerHTML = `
            <div class="time-unit">
                <span class="number">${years}</span>
                <span class="label">Years</span>
            </div>
            <div class="time-unit">
                <span class="number">${days}</span>
                <span class="label">Days</span>
            </div>
            <div class="time-unit">
                <span class="number">${hours}</span>
                <span class="label">Hours</span>
            </div>
            <div class="time-unit">
                <span class="number">${minutes}</span>
                <span class="label">Minutes</span>
            </div>
            <div class="time-unit">
                <span class="number">${seconds}</span>
                <span class="label">Seconds</span>
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    setInterval(updateTimer, 1000);
    updateTimer(); // Initial call
});
