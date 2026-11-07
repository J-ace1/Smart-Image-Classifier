from flask import Flask, request, jsonify, render_template
from torchvision.models import resnet50, ResNet50_Weights
from torchvision import transforms
from PIL import Image
import torch
import sqlite3
import os
from flask_cors import CORS # Added for professional connectivity

# Flask setup
app = Flask(__name__, static_folder="static", template_folder="templates")
CORS(app) # Prevents browser blocks

# Ensure the database exists with the correct schema
def init_db():
    with sqlite3.connect('database.db') as conn:
        cursor = conn.cursor()
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS history (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                filename TEXT,
                prediction TEXT,
                confidence REAL,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        conn.commit()

init_db()

# AI MODEL SETUP
weights = ResNet50_Weights.DEFAULT
model = resnet50(weights=weights)
model.eval()

preprocess = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=weights.transforms().mean,
        std=weights.transforms().std
    )
])

labels = weights.meta["categories"]

# --- ROUTES ---

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/support")
def support():
    return render_template("support.html")


@app.route('/privacy-policy')
def privacy_policy():
    # Use the dash here because that is what your file is named!
    return render_template('privacy_policy.html')

@app.route('/data-policy')
def data_policy():
    # Use the dash here too!
    return render_template('data_policy.html')

@app.route('/dashboard')
def dashboard():
    try:
        # Use 'with' to ensure the connection CLOSES even if there is an error
        with sqlite3.connect('database.db') as conn:
            conn.row_factory = sqlite3.Row # This allows accessing columns by name
            cursor = conn.cursor()
            cursor.execute('SELECT filename, prediction, confidence, timestamp FROM history ORDER BY id DESC')
            rows = cursor.fetchall()

        total_scans = len(rows)
        avg_conf = 0
        if total_scans > 0:
            avg_conf = sum(row['confidence'] for row in rows) / total_scans

        # Ensure we return even if rows are empty
        return render_template('dashboard.html', 
                               history=rows, 
                               total=total_scans, 
                               avg=round(avg_conf * 100, 1))
    except Exception as e:
        print(f"ERROR: {e}")
        # Return a basic version if the DB fails so the page doesn't hang
        return render_template('dashboard.html', history=[], total=0, avg=0)

@app.route("/classify", methods=["POST"])
def classify():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]
    filename = file.filename
    
    try:
        img = Image.open(file).convert("RGB")
        
        # AI Inference
        input_tensor = preprocess(img).unsqueeze(0)
        with torch.no_grad():
            output = model(input_tensor)
            probabilities = torch.nn.functional.softmax(output[0], dim=0)
            confidence, predicted_class = torch.max(probabilities, 0)

        label = labels[predicted_class.item()]
        conf_value = float(confidence)

        # Log to Database
        with sqlite3.connect('database.db') as conn:
            cursor = conn.cursor()
            cursor.execute('INSERT INTO history (filename, prediction, confidence) VALUES (?, ?, ?)',
                           (filename, label, conf_value))
            conn.commit()

        return jsonify({
            "prediction": label,
            "confidence": conf_value
        })

    except Exception as e:
        print(f"Classification Error: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    # debug=True is good for dev, but 0.0.0.0 is needed for network access
    app.run(debug=True, host="0.0.0.0", port=5000)