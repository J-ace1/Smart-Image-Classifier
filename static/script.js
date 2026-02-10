// --- 1. GLOBAL FUNCTIONS (Accessible by HTML onclick) ---

// Bridges the click from the DIV to the hidden FILE INPUT
function openFile() {
    const fileInput = document.getElementById('imageInput');
    if (fileInput) {
        fileInput.click();
    } else {
        console.error("Could not find the element with ID 'imageInput'");
    }
}

// Improved Classify Function with Progress Bar
async function classifyImage() {
    const fileInput = document.getElementById('imageInput');
    const progressContainer = document.getElementById('uploadProgressContainer');
    const progressBar = document.getElementById('uploadProgressBar');
    const loading = document.getElementById('loading');

    if (!fileInput.files[0]) {
        alert("Please upload an image first!");
        return;
    }

    progressContainer.style.display = 'block';
    progressBar.style.width = '30%';
    loading.style.display = 'block';

    const formData = new FormData();
    formData.append("image", fileInput.files[0]);

    try {
        progressBar.style.width = '60%';
        const response = await fetch("/classify", {
    method: "POST",
    body: formData
});
        
        progressBar.style.width = '90%';
        const result = await response.json();
        
        document.getElementById('prediction').textContent = result.prediction;
        document.getElementById('confidence').textContent = 
            "Confidence: " + (result.confidence * 100).toFixed(2) + "%";
            
        progressBar.style.width = '100%';
    } catch (error) {
        document.getElementById('prediction').textContent = "Error!";
        console.error(error);
    } finally {
        setTimeout(() => {
            progressContainer.style.display = 'none';
            progressBar.style.width = '0%';
            loading.style.display = 'none';
        }, 1000);
    }
}

// --- 2. INITIALIZATION (Runs when page loads) ---

document.addEventListener("DOMContentLoaded", function() {
    // A. THEME TOGGLE LOGIC
    const toggleButton = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");
    const body = document.body;

    const updateIcon = () => {
        if (themeIcon) {
            themeIcon.textContent = body.classList.contains("dark-mode") ? "☀️" : "🌙";
        }
    };

    if (localStorage.getItem("theme") === "dark") {
        body.classList.add("dark-mode");
        updateIcon();
    }

    if (toggleButton) {
        toggleButton.addEventListener("click", () => {
            body.classList.toggle("dark-mode");
            localStorage.setItem("theme", body.classList.contains("dark-mode") ? "dark" : "light");
            updateIcon();
        });
    }

    // B. MOBILE MENU LOGIC
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // C. IMAGE PREVIEW LOGIC (The missing piece)
    const imageInput = document.getElementById('imageInput');
    const preview = document.getElementById('preview');

    if (imageInput && preview) {
        imageInput.addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    preview.src = e.target.result;
                    preview.style.display = 'block'; // Make sure the image is visible
                };
                reader.readAsDataURL(file);
            }
        });
    }
});