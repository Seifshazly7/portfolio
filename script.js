document.addEventListener('DOMContentLoaded', () => {

    // --- Configuration ---
    const textElement = document.querySelector('.typewriter');
    const texts = [
        "Cyber Security.",
        "Frontend Development.",
        "Flutter Apps.",
        "Networking."
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    // --- Typewriter Function ---
    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            textElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            textElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 150;
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typeSpeed = 2000;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    // Initialize Animation
    setTimeout(type, 1000);
});

// Optional: Console "Easter Egg" for developers viewing your site
console.log(
    "%c Hello! Looking at the code? \n Let's connect on GitHub! ",
    "background: #1e1e1e; color: #4ec9b0; font-size: 16px; padding: 10px; border-radius: 5px;"
);
