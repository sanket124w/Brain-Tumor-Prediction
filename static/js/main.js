document.addEventListener('DOMContentLoaded', () => {
    const uploadZone = document.getElementById('upload-zone');
    const fileInput = document.getElementById('file-input');
    const previewContainer = document.getElementById('preview-container');
    const previewImg = document.getElementById('preview-img');
    const previewName = document.getElementById('preview-name');
    const analyzeBtn = document.getElementById('analyze-btn');
    const scanningOverlay = document.getElementById('scanning-overlay');
    const resultDisplay = document.getElementById('result-display');
    const resultsSection = document.getElementById('results-section');
    const toast = document.getElementById('toast');

    let selectedFile = null;

    // Drag and drop
    ['dragenter', 'dragover'].forEach(evt => {
        uploadZone.addEventListener(evt, e => {
            e.preventDefault();
            uploadZone.classList.add('dragover');
        });
    });

    ['dragleave', 'drop'].forEach(evt => {
        uploadZone.addEventListener(evt, e => {
            e.preventDefault();
            uploadZone.classList.remove('dragover');
        });
    });

    uploadZone.addEventListener('drop', e => {
        const files = e.dataTransfer.files;
        if (files.length > 0) handleFile(files[0]);
    });

    uploadZone.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', e => {
        if (e.target.files.length > 0) handleFile(e.target.files[0]);
    });

    function handleFile(file) {
        const allowed = ['image/jpeg', 'image/png', 'image/bmp', 'image/gif', 'image/tiff'];
        if (!allowed.includes(file.type) && !file.name.match(/\.(jpg|jpeg|png|bmp|gif|tif|tiff)$/i)) {
            showToast('Please upload a valid image file (JPG, PNG, BMP, GIF, TIFF)');
            return;
        }

        selectedFile = file;
        const reader = new FileReader();
        reader.onload = e => {
            previewImg.src = e.target.result;
            previewName.textContent = file.name;
            previewContainer.classList.add('active');
            analyzeBtn.classList.add('active');
            // Hide previous results
            resultDisplay.classList.remove('active');
            scanningOverlay.classList.remove('active');
            resultsSection.classList.remove('active');
        };
        reader.readAsDataURL(file);
    }

    // Analyze
    analyzeBtn.addEventListener('click', async () => {
        if (!selectedFile) return;

        analyzeBtn.disabled = true;
        analyzeBtn.textContent = 'Analyzing...';
        resultsSection.classList.add('active');
        scanningOverlay.classList.add('active');
        resultDisplay.classList.remove('active');

        const formData = new FormData();
        formData.append('file', selectedFile);

        try {
            const response = await fetch('/predict', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Prediction failed');
            }

            // Small delay for scanning effect
            await new Promise(r => setTimeout(r, 1500));

            scanningOverlay.classList.remove('active');
            showResult(data);
        } catch (err) {
            scanningOverlay.classList.remove('active');
            showToast(err.message || 'Something went wrong. Please try again.');
        } finally {
            analyzeBtn.disabled = false;
            analyzeBtn.textContent = '🔬 Analyze Brain Scan';
        }
    });

    function showResult(data) {
        const isPositive = data.tumor_detected;

        // Status
        const statusEl = document.getElementById('result-status');
        statusEl.className = 'result-status ' + (isPositive ? 'positive' : 'negative');

        document.getElementById('result-icon').textContent = isPositive ? '⚠️' : '✅';
        document.getElementById('result-label').textContent = isPositive ? 'Tumor Detected' : 'No Tumor Detected';
        document.getElementById('result-subtitle').textContent = isPositive
            ? 'The scan indicates a possible brain tumor. Please consult a medical professional.'
            : 'The scan appears normal. No signs of brain tumor detected.';

        // Confidence
        document.getElementById('confidence-value').textContent = data.confidence + '%';
        const bar = document.getElementById('confidence-bar-fill');
        bar.className = 'confidence-bar-fill ' + (isPositive ? 'positive' : 'negative');
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = data.confidence + '%'; }, 100);

        // Details
        document.getElementById('detail-classification').textContent = isPositive ? 'Positive' : 'Negative';
        document.getElementById('detail-confidence').textContent = data.confidence + '%';
        document.getElementById('detail-model').textContent = 'CNN v1.0';
        document.getElementById('detail-time').textContent = new Date().toLocaleTimeString();

        resultDisplay.classList.add('active');
    }

    // Reset
    window.resetScan = function () {
        selectedFile = null;
        fileInput.value = '';
        previewContainer.classList.remove('active');
        analyzeBtn.classList.remove('active');
        resultDisplay.classList.remove('active');
        scanningOverlay.classList.remove('active');
        resultsSection.classList.remove('active');
    };

    // Toast
    function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 4000);
    }
});
