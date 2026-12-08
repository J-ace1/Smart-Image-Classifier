# SmartVision AI: Image Classification and Health Monitoring

SmartVision AI is a high-performance image classification platform built with Python and Flask. It utilizes a Deep Learning model (ResNet-50) to categorize images from the CIFAR-10 dataset with high precision. Featuring a modern, responsive glassmorphism UI with native Dark Mode support.

![Project Status](https://img.shields.io/badge/Status-Online-success)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![Accuracy](https://img.shields.io/badge/Accuracy-97.8%25-orange)

---

## ✨ Key Features

* **Real-time Classification:** Instant image processing using a Convolutional Neural Network (CNN).
* **Modern UI/UX:** Responsive design with smooth transitions and glassmorphism effects.
* **Adaptive Themes:** Native Light and Dark mode toggle with persistent user preference (Local Storage).
* **Privacy Centric:** Automatic EXIF metadata stripping and 24-hour data retention policy.
* **Developer Friendly:** Integrated support center and comprehensive API documentation structure.
* **Health Monitoring API:** JWT authentication, measurements, history, statistics, notifications, and report export.

---

## 🛠️ Technical Stack

* **Frontend:** HTML5, CSS3 (Custom Variables), JavaScript (ES6+).
* **Backend:** Python 3.x, Flask.
* **AI/ML:** TensorFlow/Keras, ResNet-50 Architecture.
* **Icons & Fonts:** Font Awesome 6.0, Segoe UI.

---

## 🚀 Getting Started

Follow these steps to get your local development environment running.

### Prerequisites
* Python 3.10+
* pip (Python package manager)

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/J-ace1/Smart-Image-Classifier.git](https://github.com/J-ace1/Smart-Image-Classifier.git)
   cd "Image Classification System"

2. Create and activate a virtual environment:
    python3 -m venv venv
    source venv/bin/activate


3. Install dependencies:
     pip install -r requirements.txt

4. Copy the environment template and replace the development secrets:
     cp .env.example .env

5. Run the application:
     python app.py

By default, the application uses SQLite at `database.db`. Set `DB_USER` and
`DB_PASSWORD` (and optionally the other `DB_*` variables) to use MySQL.

📂 Project Structure

  ├── app.py              # Flask Backend Logic
├── static/
│   ├── style.css       # Global Styles & Theme Variables
│   ├── script.js       # UI Logic & Image Upload Handling
│   └── data.js         # Data Policy Logic
├── templates/
│   ├── index.html      # Main Classifier UI
│   ├── dashboard.html  # User Analytics
│   └── support.html    # Help Center & FAQ
└── requirements.txt    # Project Dependencies

