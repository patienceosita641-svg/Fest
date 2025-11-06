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
        continueButton.addEventListener('click', () => {
            if (selectedLanguage) {
                localStorage.setItem('studybolt-language', selectedLanguage);
                window.location.href = 'welcome.html';
            } else {
                alert('Please select a language.');
            }
        });
    }
});
