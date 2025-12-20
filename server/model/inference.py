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
import os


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
        # Validate paths
        if not os.path.exists(model_config_path):
            raise FileNotFoundError(f"Config not found: {model_config_path}")
        if not os.path.exists(model_weights_path):
            raise FileNotFoundError(f"Weights not found: {model_weights_path}")
        if not os.path.exists(metadata_path):
            raise FileNotFoundError(f"Metadata not found: {metadata_path}")
        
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
        Run inference on an image file.
        
        Args:
            image_path: Path to input image
        
        Returns:
            Dictionary with predictions, visualization, and statistics
        """
        # Read image
        img = cv2.imread(image_path)
        if img is None:
            raise ValueError(f"Failed to load image: {image_path}")
        
        return self._run_inference(img)
    
    def predict_from_array(self, img_array):
        """
        Run inference on an image array (for uploaded images).
        
        Args:
            img_array: Numpy array (BGR format)
        
        Returns:
            Dictionary with predictions, visualization, and statistics
        """
        if img_array is None or img_array.size == 0:
            raise ValueError("Invalid image array")
        
        return self._run_inference(img_array)
    
    def _run_inference(self, img):
        """Internal method to run inference on image array."""
        # Run inference
        outputs = self.predictor(img)
        instances = outputs["instances"].to("cpu")
        
        # Extract predictions
        predictions = []
        for i in range(len(instances)):
            pred = {
                "class_id": int(instances.pred_classes[i].item()),
                "class_name": self.metadata.thing_classes[instances.pred_classes[i]],
                "confidence": float(instances.scores[i].item()),
                "bbox": [float(x) for x in instances.pred_boxes[i].tensor.numpy().tolist()[0]],
                "mask_rle": self._mask_to_rle(instances.pred_masks[i].numpy())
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
    
    def _mask_to_rle(self, mask):
        """Convert binary mask to RLE format for smaller JSON payload."""
        # Simple RLE encoding for efficiency
        pixels = mask.flatten()
        pixels = np.concatenate([[0], pixels, [0]])
        runs = np.where(pixels[1:] != pixels[:-1])[0] + 1
        runs[1::2] -= runs[::2]
        return runs.tolist()


# Example usage
if __name__ == "__main__":
    # Initialize detector
    detector = LandslideDetector(
        model_config_path="../model/landslide_model_config.yaml",
        model_weights_path="../model/model_final.pth",
        metadata_path="../model/landslide_model_metadata.pkl"
    )
    
    # Test with an image
    import sys
    if len(sys.argv) > 1:
        image_path = sys.argv[1]
        result = detector.predict(image_path)
        
        print(f"\n📊 Results:")
        print(f"  Total detections: {result['total_detections']}")
        print(f"  Statistics: {result['statistics']}")
        
        # Save visualization
        output_path = "detection_result.png"
        cv2.imwrite(output_path, result['visualization'])
        print(f"  Saved to: {output_path}")
    else:
        print("Usage: python inference.py <image_path>")
