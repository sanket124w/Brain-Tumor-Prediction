<div align="center">

---

## ✨ Features

- 🔬 **Instant AI Analysis** — Upload an MRI brain scan and get predictions in seconds
- 📊 **Confidence Score** — See how confident the model is in its prediction
- 🖥️ **Modern Web Interface** — Glassmorphism UI with drag-and-drop upload support
- 🧠 **Custom CNN Model** — 3-layer Convolutional Neural Network trained from scratch
- 🔒 **Privacy First** — Images are processed locally and deleted after analysis
- 📱 **Responsive Design** — Works on desktop and mobile devices
- ⚡ **Real-time Feedback** — Animated scanning overlay and toast notifications

---

## 📸 Demo

<div align="center">

---

## 🛠️ Installation

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Git

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/sanket124w/brain-tumor-detection.git
   cd brain-tumor-detection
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
4. **Download the Dataset & Pre-trained Model**

   📦 **[Download from Google Drive](https://drive.google.com/drive/folders/122wFjPQyDr31wU6nLojIMtKVTUKQqhnS?usp=sharing)** — Contains the MRI dataset and the pre-trained `.h5` model file.

   After downloading, place the files in the project root:

   ```
   brain-tumor-detection/
   ├── brain_tumor_model.h5       # Pre-trained model (from Google Drive)
   └── brain_tumor_dataset/       # MRI dataset (from Google Drive)
       ├── yes/                   # MRI images WITH tumors
       └── no/                    # MRI images WITHOUT tumors
   ```

   > **Note:** If you prefer, you can also download the dataset separately from [Kaggle](https://www.kaggle.com/datasets/navoneel/brain-mri-images-for-brain-tumor-detection).
   >
5. **Train the model** (optional — skip if using the pre-trained model)

   ```bash
   python train_model.py
   ```

   This will generate a fresh `brain_tumor_model.h5` in the project root.

---

## 🚀 Usage

### Web Application (Flask)

Start the Flask development server:

```bash
python app.py
```

Open your browser and navigate to:

```
http://localhost:5000
```

Upload an MRI brain scan image through the web interface to get a prediction.

### Command-Line Prediction

You can also run predictions directly from the terminal:

```bash
python predict.py <path-to-mri-image>
```

**Example:**

```bash
python predict.py brain_tumor_dataset/yes/Y1.jpg
```

**Output:**

```
==================================================
PREDICTION RESULT
==================================================
Brain Tumor Detected: YES
Confidence: 97.85%
==================================================
```

---

## 🏗️ Model Architecture

The CNN model is built using **TensorFlow/Keras** with the following architecture:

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
│  Dense (1, Sigmoid)  │  Binary output
└─────────────────────┘
```

| Parameter        | Value               |
| ---------------- | ------------------- |
| Input Size       | 128 × 128 × 1     |
| Optimizer        | Adam                |
| Loss Function    | Binary Crossentropy |
| Epochs           | 15                  |
| Batch Size       | 16                  |
| Validation Split | 10%                 |
| Test Split       | 20%                 |

---

## 📁 Project Structure

```
brain-tumor-detection/
│
├── app.py                  # Flask web application server
├── train_model.py          # CNN model training script
├── predict.py              # Command-line prediction script
├── brain_tumor_model.h5    # Pre-trained model weights (generated after training)
├── requirements.txt        # Python dependencies
│
├── templates/
│   └── index.html          # Main web interface (NeuroScan AI UI)
│
├── static/
│   ├── css/
│   │   └── style.css       # Glassmorphism-styled CSS
│   └── js/
│       └── main.js         # Frontend logic (drag & drop, API calls, animations)
│
├── brain_tumor_dataset/    # MRI image dataset (not included — see Installation)
│   ├── yes/                # Images with brain tumors
│   └── no/                 # Images without brain tumors
│
├── uploads/                # Temporary upload directory (auto-cleaned)
├── screenshots/            # Demo screenshots
├── .gitignore              # Git ignore rules
├── LICENSE                 # MIT License
└── README.md               # This file
```

---

## 🧰 Tech Stack

| Layer                      | Technology                              |
| -------------------------- | --------------------------------------- |
| **Backend**          | Python, Flask, Flask-CORS               |
| **Frontend**         | HTML5, CSS3 (Glassmorphism), JavaScript |
| **ML/DL**            | TensorFlow, Keras, NumPy                |
| **Image Processing** | Pillow (PIL)                            |
| **Data Splitting**   | scikit-learn                            |

---

## 🔧 How It Works

1. **Upload** — User uploads an MRI brain scan image via the web interface or CLI
2. **Preprocess** — Image is converted to grayscale, resized to 128×128, and normalized (0–1)
3. **Predict** — The trained CNN model runs inference on the preprocessed image
4. **Result** — Binary classification output:
   - **≥ 0.5** → Tumor Detected (**YES**)
   - **< 0.5** → No Tumor (**NO**)
5. **Cleanup** — Uploaded image is automatically deleted after prediction

---

## ⚠️ Disclaimer

> This application is developed for **educational and research purposes only**. It is **NOT** intended to replace professional medical diagnosis. Always consult a qualified healthcare professional for medical advice and brain tumor diagnosis.

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">
