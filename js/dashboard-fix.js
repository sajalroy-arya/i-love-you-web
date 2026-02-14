/* Collision Fix: Manage Logout Button Visibility on Modal Toggle */

function closeModal(event) {
    // Hide all modals
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => modal.style.display = 'none');

    // Show Logout Button
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) logoutBtn.style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Attach to Close Buttons
    const closeBtns = document.querySelectorAll('.close-modal');
    closeBtns.forEach(btn => {
        btn.onclick = (e) => {
            e.stopPropagation();
            closeModal();
        };
    });

    // 2. Close on Backdrop Click
    window.onclick = function (event) {
        if (event.target.classList.contains('modal')) {
            closeModal();
        }
    };
});
