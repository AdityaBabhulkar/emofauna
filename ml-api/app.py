from flask import Flask, request, jsonify
import numpy as np
import librosa
import tensorflow as tf
import tensorflow_hub as hub
from tensorflow.keras.applications.mobilenet_v2 import MobileNetV2, preprocess_input, decode_predictions
from tensorflow.keras.preprocessing import image
from PIL import Image
import io
import csv
import os
import requests

CSV_PATH = "yamnet_class_map.csv"

if not os.path.exists(CSV_PATH):
    url = "https://raw.githubusercontent.com/tensorflow/models/master/research/audioset/yamnet/yamnet_class_map.csv"
    r = requests.get(url)
    with open(CSV_PATH, "wb") as f:
        f.write(r.content)

app = Flask(__name__)

# -----------------------------
# LOAD MODELS
# -----------------------------

# YAMNet for audio
yamnet_model = hub.load('https://tfhub.dev/google/yamnet/1')

# Load YAMNet class names
class_names = []
with open("yamnet_class_map.csv", "r") as f:
    reader = csv.reader(f)
    next(reader)
    for row in reader:
        class_names.append(row[2])

# MobileNetV2 for image
image_model = MobileNetV2(weights='imagenet')

# -----------------------------
# HELPER: MAP AUDIO TO ANIMAL
# -----------------------------
def map_to_animal(label):
    label = label.lower()

    if "dog" in label:
        return "dog"
    elif "cat" in label:
        return "cat"
    elif "cow" in label:
        return "cow"
    elif "bird" in label:
        return "bird"
    elif "lion" in label:
        return "lion"
    elif "tiger" in label:
        return "tiger"
    elif "snake" in label:
        return "snake"
    elif "human" in label or "speech" in label:
        return "human"
    elif "buffalo" in label:
        return "buffalo"
    else:
        return "unknown"

# -----------------------------
# HELPER: EMOTION DETECTION
# -----------------------------
def detect_emotion(y, sr):
    rms = np.mean(librosa.feature.rms(y=y))
    zcr = np.mean(librosa.feature.zero_crossing_rate(y))

    if rms < 0.02:
        return "calm"
    elif rms > 0.05 and zcr > 0.1:
        return "stress"
    else:
        return "happy"

# -----------------------------
# AUDIO ENDPOINT
# -----------------------------
@app.route('/predict-audio', methods=['POST'])
def predict_audio():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"})

    file = request.files['file']

    try:
        # Load audio
        y, sr = librosa.load(file, sr=16000)

        # Run YAMNet
        scores, embeddings, spectrogram = yamnet_model(y)
        scores_np = scores.numpy()

        # Average prediction
        mean_scores = scores_np.mean(axis=0)
        class_id = np.argmax(mean_scores)

        label = class_names[class_id]
        animal = map_to_animal(label)

        # Emotion detection
        emotion = detect_emotion(y, sr)

        return jsonify({
            "animal": animal,
            "emotion": emotion,
            "raw_label": label
        })

    except Exception as e:
        return jsonify({"error": str(e)})

# -----------------------------
# IMAGE ENDPOINT
# -----------------------------
@app.route('/predict-image', methods=['POST'])
def predict_image():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"})

    file = request.files['file']

    try:
        img = Image.open(io.BytesIO(file.read())).convert('RGB')
        img = img.resize((224, 224))

        x = image.img_to_array(img)
        x = np.expand_dims(x, axis=0)
        x = preprocess_input(x)

        preds = image_model.predict(x)
        decoded = decode_predictions(preds, top=1)[0][0]

        label = decoded[1].lower()

        # Map to required categories
        if "dog" in label:
            animal = "dog"
        elif "cat" in label:
            animal = "cat"
        elif "cow" in label:
            animal = "cow"
        elif "lion" in label:
            animal = "lion"
        elif "tiger" in label:
            animal = "tiger"
        elif "bird" in label:
            animal = "bird"
        elif "snake" in label:
            animal = "snake"
        elif "person" in label:
            animal = "human"
        else:
            animal = label

        return jsonify({
            "animal": animal,
            "raw_label": label
        })

    except Exception as e:
        return jsonify({"error": str(e)})

# -----------------------------
# MAIN
# -----------------------------
if __name__ == '__main__':
    app.run(debug=True)