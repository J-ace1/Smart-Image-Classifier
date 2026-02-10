// --- DASHBOARD SPECIFIC SCRIPT ---

document.addEventListener("DOMContentLoaded", function() {
    console.log("Dashboard Script Initialized...");

    // 1. THEME TOGGLE LOGIC
    const toggleButton = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const body = document.body;

    const applyTheme = (isDark) => {
        if (isDark) {
            body.classList.add("dark-mode");
            if (themeIcon) themeIcon.textContent = "☀️";
        } else {
            body.classList.remove("dark-mode");
            if (themeIcon) themeIcon.textContent = "🌙";
        }
    };

    // Auto-load saved theme
    const savedTheme = localStorage.getItem("theme") || "light";
    applyTheme(savedTheme === "dark");

    if (toggleButton) {
        toggleButton.addEventListener("click", () => {
            const isNowDark = body.classList.toggle("dark-mode");
            localStorage.setItem("theme", isNowDark ? "dark" : "light");
            applyTheme(isNowDark);
        });
    }

    // 2. SAFE COUNTER ANIMATION
    // This looks for all elements with the class 'metric-number' and animates them
    const metrics = document.querySelectorAll('.metric-number');
    
    metrics.forEach(metric => {
        const finalValueText = metric.innerText.replace(/[^0-9.]/g, ''); // Remove % or chars
        const finalValue = parseFloat(finalValueText);
        const isPercentage = metric.innerText.includes('%');
        
        if (!isNaN(finalValue)) {
            let startValue = 0;
            const duration = 1500; // 1.5 seconds
            const startTime = performance.now();

            const animate = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                const currentValue = (progress * finalValue).toFixed(isPercentage ? 1 : 0);
                metric.innerText = currentValue + (isPercentage ? '%' : '');

                if (progress < 1) {
                    requestAnimationFrame(animate);
                }
            };
            requestAnimationFrame(animate);
        }
    });
});

// 3. TABLE SEARCH/FILTER
function filterTable() {
    const input = document.getElementById("tableSearch");
    const tableBody = document.getElementById("historyBody");
    if (!input || !tableBody) return;

    const filter = input.value.toUpperCase();
    const rows = tableBody.getElementsByTagName("tr");
    
    for (let row of rows) {
        // Search in Filename (index 1) and Prediction (index 3)
        const filenameCol = row.getElementsByTagName("td")[1];
        const predictionCol = row.getElementsByTagName("td")[3];
        
        if (filenameCol || predictionCol) {
            const text = (filenameCol.textContent + predictionCol.textContent).toUpperCase();
            row.style.display = text.indexOf(filter) > -1 ? "" : "none";
        }
    }
}