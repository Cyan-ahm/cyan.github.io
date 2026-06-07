// Find the toggle button in the page
const themeToggle = document.getElementById("theme-toggle");

// Apply the given theme by toggling the dark class and updating the button emoji
function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark");
        themeToggle.textContent = "\u2600\uFE0F";
    } else {
        document.body.classList.remove("dark");
        themeToggle.textContent = "\uD83C\uDF19";
    }
}

// Check if the user previously chose a theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    applyTheme(savedTheme);
}

// Listen for clicks on the toggle button
themeToggle.addEventListener("click", function () {
    const isDark = document.body.classList.contains("dark");
    const newTheme = isDark ? "light" : "dark";
    applyTheme(newTheme);
    localStorage.setItem("theme", newTheme);
});