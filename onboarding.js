document.addEventListener('DOMContentLoaded', () => {
    const languageButtons = document.querySelectorAll('.language-button');
    const continueButton = document.querySelector('.continue-button');

    let selectedLanguage = '';

    languageButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            languageButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to the clicked button
            button.classList.add('active');
            selectedLanguage = button.textContent;
        });
    });

    if (continueButton) {
        continueButton.addEventListener('click', (event) => {
            // Check if the button is inside the language selector page
            if (document.querySelector('.language-grid')) {
                if (selectedLanguage) {
                    localStorage.setItem('studybolt-language', selectedLanguage);
                    window.location.href = 'welcome.html';
                } else {
                    alert('Please select a language.');
                }
            }
        });
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;

            if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            if (phone && !validatePhone(phone)) {
                alert('Please enter a valid phone number.');
                return;
            }

            // In a real application, you would send this data to a server.
            // For now, we'll just log it to the console and redirect to a success page.
            console.log('Signup successful!', { email, phone });
            window.location.href = 'dashboard.html';
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function validatePhone(phone) {
        const re = /^\+?[1-9]\d{1,14}$/;
        return re.test(String(phone));
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const emailPhone = document.getElementById('email-phone').value;
            const pin = document.getElementById('pin').value;

            if (!emailPhone) {
                alert('Please enter your email or phone number.');
                return;
            }

            // In a real application, you would send this data to a server for authentication.
            // For now, we'll just log it to the console and redirect to the dashboard.
            console.log('Login successful!', { emailPhone, pin });
            window.location.href = 'dashboard.html';
        });
    }
});
