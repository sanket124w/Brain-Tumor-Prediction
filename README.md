# 🧠 NeuroScan AI — Brain Tumor Prediction

<p align="center">
  <b>An AI-powered web application for instant brain tumor prediction from MRI scans using Deep Learning (Convolutional Neural Networks).</b>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.8+-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/TensorFlow-2.x-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white" alt="TensorFlow" />
  <img src="https://img.shields.io/badge/Flask-Web%20App-000000?style=for-the-badge&logo=flask&logoColor=white" alt="Flask" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License" />
</p>

---

## ✨ Features

- 🔬 **Instant AI Analysis** — Upload an MRI brain scan and get predictions in seconds
- 📊 **Confidence Score** — See how confident the model is in its prediction
- 🖥️ **Modern Web Interface** — Glassmorphism UI with drag-and-drop upload support
- 🧠 **Pre-trained CNN Model** — 3-layer Convolutional Neural Network trained on MRI scan datasets
- 🔒 **Privacy First** — Images are processed locally and deleted immediately after analysis
- 📱 **Responsive Design** — Works seamlessly across desktop, tablet, and mobile screens
- ⚡ **Real-time Feedback** — Interactive scanning animations and toast notifications

---

## 📸 Demo

<div align="center">
  <table>
    <tr>
      <td align="center"><b>Tumor Detected (Positive)</b></td>
      <td align="center"><b>No Tumor (Negative)</b></td>
    </tr>
    <tr>
      <td><img src="screenshots/demo_tumor_detected.png" alt="Tumor Detected Demo" width="450" /></td>
      <td><img src="screenshots/demo_no_tumor.png" alt="No Tumor Detected Demo" width="450" /></td>
    </tr>
  </table>
</div>

---

## 🛠️ Installation

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Git

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/sanket124w/Brain-Tumor-Prediction.git
   cd Brain-Tumor-Prediction
   ```

2. **Create a virtual environment** (recommended)

   ```bash
   python -m venv venv

   # Windows
   venv\Scripts\activate

   # macOS / Linux
   source venv/bin/activate
   ```

3. **Install dependencies**

   ```bash
   pip install -r requirements.txt
   ```

4. **Ensure the Pre-trained Model is present**

   Ensure `brain_tumor_model.h5` is in the project root directory. If downloading separately:
   📦 **[Download from Google Drive](https://drive.google.com/drive/folders/122wFjPQyDr31wU6nLojIMtKVTUKQqhnS?usp=sharing)**

---

## 🚀 Usage

### Web Application (Flask)

Start the Flask server:

```bash
python app.py
```

Open your browser and navigate to:

```
http://localhost:5000
```

Upload an MRI brain scan image (JPG, PNG, BMP, TIFF) through the web interface to get instant prediction results.

---

## 🏗️ Model Architecture

The CNN model uses the following architecture for binary classification:

```
Input (128 × 128 × 1 Grayscale)
        │
        ▼
┌─────────────────────┐
│  Conv2D (32 filters) │  3×3 kernel, ReLU
│  MaxPooling2D (2×2)  │
├─────────────────────┤
│  Conv2D (64 filters) │  3×3 kernel, ReLU
│  MaxPooling2D (2×2)  │
├─────────────────────┤
│  Conv2D (128 filters)│  3×3 kernel, ReLU
│  MaxPooling2D (2×2)  │
├─────────────────────┤
│  Flatten             │
│  Dense (128, ReLU)   │
│  Dropout (0.5)       │
│  Dense (1, Sigmoid)  │  Binary output (Tumor / No Tumor)
└─────────────────────┘
```

| Parameter        | Value               |
| ---------------- | ------------------- |
| Input Size       | 128 × 128 × 1       |
| Optimizer        | Adam                |
| Loss Function    | Binary Crossentropy |

---

## 📁 Project Structure

```
Brain-Tumor-Prediction/
│
├── app.py                  # Flask web application & API server
├── brain_tumor_model.h5    # Pre-trained CNN model weights
├── requirements.txt        # Python dependencies
│
├── templates/
│   └── index.html          # Web interface (NeuroScan AI UI)
│
├── static/
│   ├── css/
│   │   └── style.css       # Glassmorphism design system
│   └── js/
│       └── main.js         # Frontend logic (drag & drop, API calls, animations)
│
├── uploads/                # Temporary upload directory (auto-cleaned)
├── screenshots/            # Demo screenshots
├── .gitignore              # Git ignore rules
├── LICENSE                 # MIT License
└── README.md               # Project documentation
```

---

## 🧰 Tech Stack

| Layer                  | Technology                              |
| ---------------------- | --------------------------------------- |
| **Backend**            | Python, Flask, Flask-CORS               |
| **Frontend**           | HTML5, CSS3 (Glassmorphism), JavaScript |
| **Deep Learning**      | TensorFlow, Keras, NumPy                |
| **Image Processing**   | Pillow (PIL)                            |

---

## 🔧 How It Works

1. **Upload** — The user uploads an MRI brain scan image via the web interface.
2. **Preprocess** — The image is converted to grayscale, resized to 128×128 pixels, and normalized to values between 0 and 1.
3. **Predict** — The pre-trained CNN model performs inference on the preprocessed tensor.
4. **Result** — Binary classification decision:
   - **≥ 0.5** → Tumor Detected (**YES**)
   - **< 0.5** → No Tumor (**NO**)
5. **Cleanup** — The temporary uploaded file is automatically deleted from the server.

---

## ⚠️ Disclaimer

> This application is developed for **educational and research purposes only**. It is **NOT** intended to replace professional medical diagnosis. Always consult a qualified healthcare professional for medical advice and brain tumor diagnosis.

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
