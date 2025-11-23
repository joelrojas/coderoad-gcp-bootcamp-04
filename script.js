document.addEventListener('DOMContentLoaded', () => {
    // Countdown Timer
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 7); // 7 days from now

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = launchDate.getTime() - now;

        if (distance > 0) {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = String(days).padStart(2, '0');
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        } else {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
        }
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Form Handling
    const form = document.getElementById('notify-form');
    const emailInput = document.getElementById('email');
    const messageDisplay = document.getElementById('form-message');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();

        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate API call
        const btn = form.querySelector('.btn-primary');
        const originalBtnText = btn.innerHTML;
        btn.innerHTML = '<span>Sending...</span>';
        btn.disabled = true;

        setTimeout(() => {
            showMessage("You're on the list! We'll be in touch.", 'success');
            emailInput.value = '';
            btn.innerHTML = originalBtnText;
            btn.disabled = false;
        }, 1500);
    });

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showMessage(text, type) {
        messageDisplay.textContent = text;
        messageDisplay.className = `form-message ${type}`;

        if (type === 'success') {
            setTimeout(() => {
                messageDisplay.style.opacity = '0';
            }, 5000);
        }
    }
});
