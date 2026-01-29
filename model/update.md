# 🚀 Model Update Guide: Prepare for Server Integration

## Current Status
You have a complete training pipeline in `notebook.ipynb` with:
- Detectron2 Mask R-CNN model
- Train/Val/Test split (70/15/15)
- Data augmentation
- Evaluation metrics

## Goal
Create a production-ready model file and inference script that the server can use when users upload images.

---

## 📋 Changes Required in Notebook

### **STEP 1: Train the Model** (If Not Already Done)
**Location:** Cell with `trainer.train()`  
**Action:** Uncomment and run the training

```python
# In the training cell (around line 430), uncomment:
trainer.train()
```

**What happens:**
- Trains for 20 epochs (~1-1.5 hours on GPU)
- Saves model to `./output/model_final.pth`
- You'll see this file appear in the output folder

---

### **STEP 2: Add Model Export Cell** (NEW CELL)
**Location:** After the training summary cell (at the very end)  
**Action:** Add a new cell with this code

```python
# ========== EXPORT MODEL FOR PRODUCTION ==========
# This creates a standalone model config + weights for server deployment

import pickle
import torch

print("📦 Exporting trained model for production...")

# Create production config (minimal, no training params)
production_cfg = get_cfg()
production_cfg.merge_from_file(model_zoo.get_config_file("COCO-InstanceSegmentation/mask_rcnn_R_50_FPN_3x.yaml"))
production_cfg.MODEL.WEIGHTS = os.path.join(cfg.OUTPUT_DIR, "model_final.pth")
production_cfg.MODEL.ROI_HEADS.NUM_CLASSES = 4
production_cfg.MODEL.ROI_HEADS.SCORE_THRESH_TEST = 0.5  # Detection confidence threshold
production_cfg.MODEL.DEVICE = "cpu"  # Server will use CPU (change to "cuda" if GPU available)

# Save config for server
with open("./landslide_model_config.yaml", "w") as f:
    f.write(production_cfg.dump())

# Save metadata (class names)
metadata_dict = {
    "thing_classes": metadata.thing_classes,
    "thing_colors": metadata.thing_colors if hasattr(metadata, "thing_colors") else None
}
with open("./landslide_model_metadata.pkl", "wb") as f:
    pickle.dump(metadata_dict, f)

print("✅ Model exported successfully!")
print("\n📁 Files created:")
print("  1. ./output/model_final.pth          - Trained weights")
print("  2. ./landslide_model_config.yaml     - Model configuration")
print("  3. ./landslide_model_metadata.pkl    - Class names & colors")
print("\n💡 These 3 files are needed by the server!")
```

**Why:** This creates clean configuration files that the server can load without needing the training code.

---

### **STEP 3: Add Inference Function Cell** (NEW CELL)
**Location:** After the export cell  
**Action:** Add this production inference function

```python
# ========== PRODUCTION INFERENCE FUNCTION ==========
# This is the function the server will use

def predict_landslide(image_path, model_config_path, model_weights_path, metadata_path):
    """
    Production inference function for landslide detection.
    
    Args:
        image_path: Path to input image
        model_config_path: Path to landslide_model_config.yaml
        model_weights_path: Path to model_final.pth
        metadata_path: Path to landslide_model_metadata.pkl
    
    Returns:
        Dictionary with:
        - predictions: List of detections (class, score, bbox, mask)
        - visualization: BGR image with annotations
        - statistics: Count per class
    """
    import cv2
    import numpy as np
    import pickle
    from detectron2.config import get_cfg
    from detectron2.engine import DefaultPredictor
    from detectron2.utils.visualizer import Visualizer, ColorMode
    
    # Load config
    cfg = get_cfg()
    cfg.merge_from_file(model_config_path)
    cfg.MODEL.WEIGHTS = model_weights_path
    
    # Load metadata
    with open(metadata_path, "rb") as f:
        metadata_dict = pickle.load(f)
    
    # Create predictor
    predictor = DefaultPredictor(cfg)
    
    # Read image
    img = cv2.imread(image_path)
    if img is None:
        raise ValueError(f"Failed to load image: {image_path}")
    
    # Run inference
    outputs = predictor(img)
    instances = outputs["instances"].to("cpu")
    
    # Extract predictions
    predictions = []
    for i in range(len(instances)):
        pred = {
            "class_id": instances.pred_classes[i].item(),
            "class_name": metadata_dict["thing_classes"][instances.pred_classes[i]],
            "confidence": instances.scores[i].item(),
            "bbox": instances.pred_boxes[i].tensor.numpy().tolist()[0],  # [x1, y1, x2, y2]
            "mask": instances.pred_masks[i].numpy().tolist()  # Binary mask
        }
        predictions.append(pred)
    
    # Create visualization
    from detectron2.data import MetadataCatalog
    temp_metadata = MetadataCatalog.get("temp")
    temp_metadata.thing_classes = metadata_dict["thing_classes"]
    if metadata_dict["thing_colors"]:
        temp_metadata.thing_colors = metadata_dict["thing_colors"]
    
    visualizer = Visualizer(
        img[:, :, ::-1],  # RGB
        metadata=temp_metadata,
        scale=1.0,
        instance_mode=ColorMode.IMAGE_BW  # Show instance on image
    )
    vis_output = visualizer.draw_instance_predictions(instances)
    vis_image = vis_output.get_image()[:, :, ::-1]  # Convert back to BGR
    
    # Calculate statistics
    statistics = {}
    for class_name in metadata_dict["thing_classes"]:
        count = sum(1 for p in predictions if p["class_name"] == class_name)
        statistics[class_name] = count
    
    return {
        "predictions": predictions,
        "visualization": vis_image,
        "statistics": statistics,
        "total_detections": len(predictions)
    }


# ========== TEST THE INFERENCE FUNCTION ==========
print("🧪 Testing production inference function...")

# Test with a sample image from the dataset
test_image_path = dataset_dicts_test[0]["file_name"]

result = predict_landslide(
    image_path=test_image_path,
    model_config_path="./landslide_model_config.yaml",
    model_weights_path="./output/model_final.pth",
    metadata_path="./landslide_model_metadata.pkl"
)

# Display results
print("\n✅ Inference successful!")
print(f"  - Total detections: {result['total_detections']}")
print(f"  - Statistics: {result['statistics']}")
print(f"\n📋 Detections:")
for i, pred in enumerate(result['predictions'], 1):
    print(f"  {i}. {pred['class_name']:12s} - Confidence: {pred['confidence']:.2%}")

# Show visualization
plt.figure(figsize=(12, 8))
plt.imshow(cv2.cvtColor(result['visualization'], cv2.COLOR_BGR2RGB))
plt.title("Production Inference Test", fontsize=14, fontweight='bold')
plt.axis('off')
plt.show()

print("\n💾 Saving test result...")
cv2.imwrite("./production_inference_test.png", result['visualization'])
print("✅ Saved to: ./production_inference_test.png")
```

**Why:** This is the exact function structure the server needs. It's self-contained and returns all necessary data.

---

### **STEP 4: Create Standalone Inference Script** (NEW CELL)
**Location:** After the test cell  
**Action:** Generate a separate Python file for the server

```python
# ========== CREATE STANDALONE INFERENCE SCRIPT ==========
# This creates inference.py that the server can import

inference_script = '''
"""
Landslide Detection Inference Script
This script is used by the server to process uploaded images.
"""

import cv2
import numpy as np
import pickle
import torch
from detectron2.config import get_cfg
from detectron2.engine import DefaultPredictor
from detectron2.utils.visualizer import Visualizer, ColorMode
from detectron2.data import MetadataCatalog


class LandslideDetector:
    """Production-ready landslide detection model."""
    
    def __init__(self, model_config_path, model_weights_path, metadata_path):
        """
        Initialize the detector.
        
        Args:
            model_config_path: Path to landslide_model_config.yaml
            model_weights_path: Path to model_final.pth
            metadata_path: Path to landslide_model_metadata.pkl
        """
        # Load config
        self.cfg = get_cfg()
        self.cfg.merge_from_file(model_config_path)
        self.cfg.MODEL.WEIGHTS = model_weights_path
        
        # Load metadata
        with open(metadata_path, "rb") as f:
            self.metadata_dict = pickle.load(f)
        
        # Create metadata object
        self.metadata = MetadataCatalog.get("landslide_production")
        self.metadata.thing_classes = self.metadata_dict["thing_classes"]
        if self.metadata_dict.get("thing_colors"):
            self.metadata.thing_colors = self.metadata_dict["thing_colors"]
        
        # Create predictor
        self.predictor = DefaultPredictor(self.cfg)
        
        print(f"✅ Landslide Detector initialized")
        print(f"  - Classes: {self.metadata.thing_classes}")
        print(f"  - Device: {self.cfg.MODEL.DEVICE}")
    
    def predict(self, image_path):
        """
        Run inference on an image.
        
        Args:
            image_path: Path to input image
        
        Returns:
            Dictionary with predictions, visualization, and statistics
        """
        # Read image
        img = cv2.imread(image_path)
        if img is None:
            raise ValueError(f"Failed to load image: {image_path}")
        
        # Run inference
        outputs = self.predictor(img)
        instances = outputs["instances"].to("cpu")
        
        # Extract predictions
        predictions = []
        for i in range(len(instances)):
            pred = {
                "class_id": instances.pred_classes[i].item(),
                "class_name": self.metadata.thing_classes[instances.pred_classes[i]],
                "confidence": instances.scores[i].item(),
                "bbox": instances.pred_boxes[i].tensor.numpy().tolist()[0],
                "mask": instances.pred_masks[i].numpy().tolist()
            }
            predictions.append(pred)
        
        # Create visualization
        visualizer = Visualizer(
            img[:, :, ::-1],
            metadata=self.metadata,
            scale=1.0,
            instance_mode=ColorMode.IMAGE_BW
        )
        vis_output = visualizer.draw_instance_predictions(instances)
        vis_image = vis_output.get_image()[:, :, ::-1]
        
        # Statistics
        statistics = {}
        for class_name in self.metadata.thing_classes:
            count = sum(1 for p in predictions if p["class_name"] == class_name)
            statistics[class_name] = count
        
        return {
            "predictions": predictions,
            "visualization": vis_image,
            "statistics": statistics,
            "total_detections": len(predictions)
        }
    
    def predict_from_array(self, img_array):
        """
        Run inference on an image array (for uploaded images).
        
        Args:
            img_array: Numpy array (BGR format)
        
        Returns:
            Dictionary with predictions, visualization, and statistics
        """
        # Run inference
        outputs = self.predictor(img_array)
        instances = outputs["instances"].to("cpu")
        
        # Extract predictions
        predictions = []
        for i in range(len(instances)):
            pred = {
                "class_id": instances.pred_classes[i].item(),
                "class_name": self.metadata.thing_classes[instances.pred_classes[i]],
                "confidence": instances.scores[i].item(),
                "bbox": instances.pred_boxes[i].tensor.numpy().tolist()[0],
                "mask": instances.pred_masks[i].numpy().tolist()
            }
            predictions.append(pred)
        
        # Create visualization
        visualizer = Visualizer(
            img_array[:, :, ::-1],
            metadata=self.metadata,
            scale=1.0,
            instance_mode=ColorMode.IMAGE_BW
        )
        vis_output = visualizer.draw_instance_predictions(instances)
        vis_image = vis_output.get_image()[:, :, ::-1]
        
        # Statistics
        statistics = {}
        for class_name in self.metadata.thing_classes:
            count = sum(1 for p in predictions if p["class_name"] == class_name)
            statistics[class_name] = count
        
        return {
            "predictions": predictions,
            "visualization": vis_image,
            "statistics": statistics,
            "total_detections": len(predictions)
        }


# Example usage
if __name__ == "__main__":
    # Initialize detector
    detector = LandslideDetector(
        model_config_path="./landslide_model_config.yaml",
        model_weights_path="./output/model_final.pth",
        metadata_path="./landslide_model_metadata.pkl"
    )
    
    # Test with an image
    import sys
    if len(sys.argv) > 1:
        image_path = sys.argv[1]
        result = detector.predict(image_path)
        
        print(f"\\n📊 Results:")
        print(f"  Total detections: {result['total_detections']}")
        print(f"  Statistics: {result['statistics']}")
        
        # Save visualization
        output_path = "detection_result.png"
        cv2.imwrite(output_path, result['visualization'])
        print(f"  Saved to: {output_path}")
    else:
        print("Usage: python inference.py <image_path>")
'''

# Save the script
with open("./inference.py", "w") as f:
    f.write(inference_script)

print("✅ Created inference.py")
print("\n📝 This file contains:")
print("  - LandslideDetector class")
print("  - predict() method for file paths")
print("  - predict_from_array() method for uploaded images")
print("  - Command-line interface for testing")

print("\n🧪 You can test it with:")
print("  python inference.py <path_to_test_image>")
```

**Why:** Creates a reusable Python class that the server can import and use.

---

### **STEP 5: Create Requirements File** (NEW CELL)
**Location:** After the script creation cell  
**Action:** Generate requirements.txt for the server

```python
# ========== CREATE REQUIREMENTS FILE ==========

requirements = """
# Landslide Detection Model Requirements
# Install with: pip install -r requirements.txt

torch>=1.9.0
torchvision>=0.10.0
opencv-python>=4.5.0
numpy>=1.19.0
pillow>=8.0.0

# Detectron2 (install from GitHub)
# pip install 'git+https://github.com/facebookresearch/detectron2.git'

# Optional: For better performance
# pycocotools>=2.0.0
"""

with open("./model_requirements.txt", "w") as f:
    f.write(requirements)

print("✅ Created model_requirements.txt")
print("\n📦 Server needs to install:")
print("  pip install -r model_requirements.txt")
print("  pip install 'git+https://github.com/facebookresearch/detectron2.git'")
```

---

## 📦 Files You'll Download from Kaggle

After running all the new cells, download these files:

1. **`output/model_final.pth`** (~300MB)
   - The trained model weights

2. **`landslide_model_config.yaml`** (~5KB)
   - Model configuration

3. **`landslide_model_metadata.pkl`** (~1KB)
   - Class names and colors

4. **`inference.py`** (~5KB)
   - Standalone inference script

5. **`model_requirements.txt`** (~1KB)
   - Python dependencies

---

## 🚀 How the Server Will Use These Files

### Server Structure (will create later):
```
server/
├── main.py                    # FastAPI/Flask server
├── model/
│   ├── inference.py           # Your exported script
│   ├── model_final.pth        # Trained weights
│   ├── landslide_model_config.yaml
│   └── landslide_model_metadata.pkl
└── requirements.txt
```

### Server Code (preview):
```python
# In server/main.py
from model.inference import LandslideDetector

# Initialize once at server startup
detector = LandslideDetector(
    model_config_path="./model/landslide_model_config.yaml",
    model_weights_path="./model/model_final.pth",
    metadata_path="./model/landslide_model_metadata.pkl"
)

# When user uploads image
@app.post("/upload")
async def upload_image(file: UploadFile):
    # Read uploaded file
    contents = await file.read()
    nparr = np.frombuffer(contents, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    
    # Run inference
    result = detector.predict_from_array(img)
    
    # Return results to client
    return {
        "detections": result["predictions"],
        "statistics": result["statistics"],
        "image": base64.encode(result["visualization"])
    }
```

---

## ⚠️ Important Notes

1. **Train First:** Before adding the export cells, make sure `trainer.train()` has completed successfully.

2. **File Paths:** The notebook uses relative paths (`./output/`, `./`). When you download, organize them as shown above.

3. **Device Configuration:** 
   - Notebook uses GPU for training
   - Server config is set to CPU (can change to "cuda" if server has GPU)

4. **Model Size:** `model_final.pth` is ~300MB. You might need to:
   - Use Git LFS for version control
   - Store on cloud storage (S3, Azure Blob)
   - Download during server deployment

---

## 📊 Testing Checklist

Before downloading, verify in Kaggle:
- [ ] Model trained successfully (loss converging)
- [ ] `model_final.pth` exists in `./output/`
- [ ] Export cell ran without errors
- [ ] Inference function test shows predictions
- [ ] `inference.py` created successfully
- [ ] Test inference with: `!python inference.py <image_path>`

---

## 🎯 Next Steps (After Kaggle)

1. **Download the 5 files** listed above
2. **Create server directory structure**
3. **Install dependencies** on server
4. **Test inference.py locally** before integrating
5. **Build FastAPI/Flask endpoints** around the detector
6. **Connect to React client** for image upload/display

---

## 💡 Quick Test Command (in Kaggle)

After adding all cells, test everything with:
```python
# Quick end-to-end test
print("🧪 PRODUCTION PIPELINE TEST\\n")

# 1. Check files exist
import os
files = [
    "./output/model_final.pth",
    "./landslide_model_config.yaml",
    "./landslide_model_metadata.pkl",
    "./inference.py",
    "./model_requirements.txt"
]

for f in files:
    exists = "✅" if os.path.exists(f) else "❌"
    print(f"{exists} {f}")

# 2. Test inference
from inference import LandslideDetector
detector = LandslideDetector(
    "./landslide_model_config.yaml",
    "./output/model_final.pth",
    "./landslide_model_metadata.pkl"
)

test_img = dataset_dicts_test[0]["file_name"]
result = detector.predict(test_img)
print(f"\\n✅ Inference test: {result['total_detections']} detections found")
```

---

## 📞 Ready for Server Development

Once you have these 5 files, you'll be ready to:
- Create the FastAPI/Flask server
- Handle image uploads from React client
- Return detection results as JSON
- Send visualization back to frontend

Let me know when you've run this on Kaggle and I'll help you build the server! 🚀
