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

// The Remove Image Logic
function removeImage() {
    const input = document.getElementById('imageInput');
    const preview = document.getElementById('preview');
    const removeBtn = document.getElementById('removeBtn');
    
    // Clear the file input
    if (input) input.value = ""; 
    
    // Hide elements and clear source
    if (preview) {
        preview.src = "";
        preview.style.display = 'none';
    }
    if (removeBtn) {
        removeBtn.style.display = 'none';
    }
    
    // Reset status text
    const predictionText = document.getElementById('prediction');
    const confidenceText = document.getElementById('confidence');
    if (predictionText) predictionText.innerText = "No prediction yet";
    if (confidenceText) confidenceText.innerText = "";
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

    // Show loading UI
    progressContainer.style.display = 'block';
    progressBar.style.width = '30%';
    loading.style.display = 'block';

    const formData = new FormData();
    formData.append("image", fileInput.files[0]);

    try {
        progressBar.style.width = '60%';
        
        // Ensure this matches your Flask route (usually /predict or /classify)
        const response = await fetch("/classify", {
            method: "POST",
            body: formData
        });
        
        if (!response.ok) throw new Error("Classification failed");

        progressBar.style.width = '90%';
        const result = await response.json();
        
        // Update Results
        document.getElementById('prediction').textContent = result.prediction;
        document.getElementById('confidence').textContent = 
            "Confidence: " + (result.confidence * 100).toFixed(2) + "%";
            
        progressBar.style.width = '100%';
    } catch (error) {
        document.getElementById('prediction').textContent = "Error!";
        document.getElementById('confidence').textContent = "Could not connect to AI server.";
        console.error(error);
    } finally {
        // Delay hiding the progress bar so the user sees 100%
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

    // Load saved theme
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

    // C. IMAGE PREVIEW LOGIC
    const imageInput = document.getElementById('imageInput');
    const preview = document.getElementById('preview');
    const removeBtn = document.getElementById('removeBtn');

    if (imageInput && preview) {
        imageInput.addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    preview.src = e.target.result;
                    preview.style.display = 'block'; 
                    if (removeBtn) removeBtn.style.display = 'flex'; // Show Remove Button
                };
                reader.readAsDataURL(file);
                
                // Clear old prediction text when a new image is loaded
                document.getElementById('prediction').innerText = "Ready to Classify";
                document.getElementById('confidence').innerText = "";
            }
        });
    }
});