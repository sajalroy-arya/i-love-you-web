/* Collision Fix using JS */
function closeModal(event) {
    if (event) {
        // If triggered by click event, find the closest modal
        const modal = event.target.closest('.modal');
        if (modal) {
            modal.style.display = 'none';
        }
    } else {
        // Fallback: hide all modals
        document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
    }
    // Restore Logout Button
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) logoutBtn.style.display = 'block';
}

// Add global listener to close buttons
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.close-modal').forEach(btn => {
        // Remove old onclick
        btn.onclick = null;
        btn.addEventListener('click', closeModal);
    });

    // Close on click outside
    window.addEventListener('click', (event) => {
        if (event.target.classList.contains('modal')) {
            closeModal(event);
        }
    });
});
