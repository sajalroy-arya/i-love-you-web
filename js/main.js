document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the passcode page
    const passcodeForm = document.getElementById('passcode-form');
    const passcodeInput = document.getElementById('passcode-input');
    const errorMessage = document.getElementById('error-message');

    // The secret code - hardcoded for now, could be dynamic
    const SECRET_CODE = "143"; // Simple default, can be changed

    if (passcodeForm) {
        passcodeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const code = passcodeInput.value.trim();

            if (code === SECRET_CODE) {
                // Success! Basic animation then redirect
                document.body.style.opacity = '0';
                document.body.style.transition = 'opacity 0.5s ease';
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 500);
            } else {
                // Error
                errorMessage.textContent = "Try again, love! Incorrect code.";
                errorMessage.style.opacity = '1';
                passcodeInput.value = '';
                passcodeInput.classList.add('shake');
                setTimeout(() => {
                    passcodeInput.classList.remove('shake');
                }, 500);
            }
        });
        
        passcodeInput.addEventListener('input', () => {
            errorMessage.style.opacity = '0';
        });
    }

    // Add visuals for other pages if needed
    console.log("Valentine's Web App Loaded <3");
});
