// theme.js - Fixed with safety checks

function initTheme() {
    const savedTheme = localStorage.getItem('scam-tj-theme') || 'dark';
    
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
    } else {
        document.body.classList.remove('light-mode');
    }

    // Safely update both theme buttons
    const btnRight = document.getElementById('theme-toggle');
    const btnLeft = document.getElementById('theme-toggle-left');
    
    const icon = savedTheme === 'light' ? '☀️' : '🌙';
    
    if (btnRight) btnRight.innerHTML = icon;
    if (btnLeft) btnLeft.innerHTML = icon;
}

function toggleTheme() {
    const isLight = document.body.classList.contains('light-mode');
    
    if (isLight) {
        document.body.classList.remove('light-mode');
        localStorage.setItem('scam-tj-theme', 'dark');
    } else {
        document.body.classList.add('light-mode');
        localStorage.setItem('scam-tj-theme', 'light');
    }

    // Update both buttons safely
    const icon = isLight ? '🌙' : '☀️';
    const btnRight = document.getElementById('theme-toggle');
    const btnLeft = document.getElementById('theme-toggle-left');
    
    if (btnRight) btnRight.innerHTML = icon;
    if (btnLeft) btnLeft.innerHTML = icon;
}

// Make function available globally
window.toggleTheme = toggleTheme;

// Run after DOM is fully loaded
document.addEventListener('DOMContentLoaded', initTheme);