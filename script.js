function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    menu.classList.toggle("open");
    icon.classList.toggle("open");
}

function toggleTheme() {
    document.body.classList.toggle("dark-theme");
    const themeBtn = document.getElementById('themeBtn');
    const themeBtnMobile = document.getElementById('themeBtnMobile');
    
    if (document.body.classList.contains('dark-theme')) {
        if (themeBtn) themeBtn.innerHTML = "☀️";
        if (themeBtnMobile) themeBtnMobile.innerHTML = "☀️";
    } else {
        if (themeBtn) themeBtn.innerHTML = "🌙";
        if (themeBtnMobile) themeBtnMobile.innerHTML = "🌙";
    }
}

// Make functions available globally to prevent tree-shaking
window.toggleMenu = toggleMenu;
window.toggleTheme = toggleTheme;

// Intro/Splash Screen - hide scrollbar immediately
document.body.classList.add('intro-active');
document.documentElement.classList.add('intro-active');

window.addEventListener('load', function() {
    // Typewriter effect for the title - fast typing
    const typewriter = document.querySelector('.typewriter');
    const textToType = 'Welcome to My World 🚀';
    let charIndex = 0;
    
    function typeText() {
        if (charIndex < textToType.length) {
            typewriter.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeText, 50); // Very fast typing - 50ms per letter
        }
    }
    
    setTimeout(typeText, 300); // Start quickly
    
    // Fade out quickly after typing finishes
    setTimeout(function() {
        document.body.classList.remove('intro-active');
        document.documentElement.classList.remove('intro-active');
        
        const introOverlay = document.querySelector('.intro-overlay');
        introOverlay.classList.add('fade-out');
        
        setTimeout(function() {
            introOverlay.style.display = 'none';
            document.body.classList.add('intro-complete');
        }, 300);
    }, 2500); // Total about 2.5 seconds
});
