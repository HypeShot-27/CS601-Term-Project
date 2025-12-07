// Utility function to load HTML components
function loadComponent(selector, filePath, callback) {
    const container = document.querySelector(selector);
    if (!container) return;

    fetch(filePath)
        .then(response => response.text())
        .then(html => {
            container.innerHTML = html;
            if (callback) callback(); // Run callback after injection
        })
        .catch(err => console.error("Error loading component:", filePath, err));
}

// Swap logos based on current theme
function updateLogosForTheme() {
    const isDark = document.body.classList.contains("dark-mode");
    const siteLogo = document.getElementById("site-logo");

    if (!siteLogo) return; // header not yet loaded

    siteLogo.src = isDark ? "/img/logo_dark.svg" : "/img/logo_light.svg";
}

// Setup theme toggle
function setupThemeToggle() {
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;

    // Apply saved theme first
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
    }

    // Ensure logos match saved theme
    updateLogosForTheme();

    // Toggle button icon
    toggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";

    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        toggle.textContent = isDark ? "☀️" : "🌙";
        updateLogosForTheme();
    });
}

// Load header and footer
document.addEventListener("DOMContentLoaded", () => {
    loadComponent("#site-header", "/components/header.html", () => {
        setupThemeToggle();   // swap logos based on saved theme
    });

    loadComponent("#site-footer", "/components/footer.html", setupThemeToggle);
});
