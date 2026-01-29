# Landslide Detection Server

FastAPI backend for landslide detection using Mask R-CNN.

## 📋 Prerequisites

Before starting, ensure you have these files in `../model/`:
- `landslide_model_config.yaml`
- `model_final.pth` (trained weights ~300MB)
- `landslide_model_metadata.pkl`

## 🚀 Setup

### 1. Install Dependencies

```bash
# Install Python packages
pip install -r requirements.txt

# Install Detectron2 (choose based on your system)
# For CPU only:
pip install detectron2 -f https://dl.fbaipublicfiles.com/detectron2/wheels/cpu/torch2.0/index.html

# For CUDA 11.8 (if you have GPU):
pip install detectron2 -f https://dl.fbaipublicfiles.com/detectron2/wheels/cu118/torch2.0/index.html

# Or from source (most compatible):
pip install 'git+https://github.com/facebookresearch/detectron2.git'
```

### 2. Verify Model Files

```bash
# Check if model files exist
ls ../model/landslide_model_config.yaml
ls ../model/model_final.pth
ls ../model/landslide_model_metadata.pkl
```

### 3. Start Server

```bash
# Development mode with auto-reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Production mode
python main.py
```

Server will start at: http://localhost:8000

## 📡 API Endpoints

### Health Check
```bash
GET /
GET /health
```

### Upload & Detect (with visualization)
```bash
POST /upload
Content-Type: multipart/form-data
Body: file (image file)

Response:
{
  "success": true,
  "file_id": "uuid",
  "total_detections": 5,
  "statistics": {
    "landslide": 2,
    "water": 1,
    "vegetation": 2,
    "building": 0
  },
  "predictions": [...],
  "visualization": "data:image/png;base64,..."
}
```

### Detect Only (no visualization)
```bash
POST /detect
Content-Type: multipart/form-data
Body: file (image file)

Response:
{
  "success": true,
  "total_detections": 5,
  "statistics": {...},
  "predictions": [...]
}
```

### Get Result Image
```bash
GET /result/{file_id}
Returns: PNG image
```

### Cleanup
```bash
DELETE /cleanup
```

### Statistics
```bash
GET /stats
```

## 🧪 Testing

### Test with cURL
```bash
# Upload image
curl -X POST "http://localhost:8000/upload" \
  -F "file=@path/to/test_image.jpg"

# Health check
curl http://localhost:8000/health
```

### Test with Python
```python
import requests

# Upload image
with open("test_image.jpg", "rb") as f:
    response = requests.post(
        "http://localhost:8000/upload",
        files={"file": f}
    )
    
print(response.json())
```

## 📁 Directory Structure

```
server/
├── main.py              # FastAPI application
├── model/
│   └── inference.py     # Detector class
├── uploads/             # Temporary uploaded files
├── results/             # Generated visualizations
├── requirements.txt
└── README.md
```

## 🔧 Configuration

Edit paths in `main.py` if model files are in a different location:

```python
MODEL_CONFIG = "../model/landslide_model_config.yaml"
MODEL_WEIGHTS = "../model/model_final.pth"
MODEL_METADATA = "../model/landslide_model_metadata.pkl"
```

## ⚠️ Troubleshooting

### Model not found
```
Error: Failed to load model
Solution: Ensure model files exist in ../model/ directory
```

### CUDA out of memory
```
Solution: Edit landslide_model_config.yaml
Change: MODEL.DEVICE = "cpu"
```

### Detectron2 installation fails
```
Solution: Use Python 3.8-3.10 (3.11+ may have issues)
Install from source: pip install 'git+https://github.com/facebookresearch/detectron2.git'
```

## 🚀 Production Deployment

For production, consider:
- Use Gunicorn with multiple workers
- Add authentication/rate limiting
- Store model weights on cloud storage
- Use Docker for containerization
- Add logging and monitoring

## 📝 Notes

- First request may be slow (model initialization)
- CPU inference takes ~2-5 seconds per image
- GPU inference takes ~0.5-1 second per image
- Maximum upload size: 10MB (configurable)
