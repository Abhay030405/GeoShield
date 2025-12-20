"""
Landslide Detection Server
FastAPI server for processing uploaded images and returning detection results.
"""

from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse
import cv2
import numpy as np
import base64
import os
import uuid
from datetime import datetime
from pathlib import Path
import shutil

# Import the detector
from model.inference import LandslideDetector

# Initialize FastAPI app
app = FastAPI(
    title="Landslide Detection API",
    description="AI-powered landslide detection using Mask R-CNN",
    version="1.0.0"
)

# CORS middleware for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Directories
UPLOAD_DIR = Path("uploads")
RESULTS_DIR = Path("results")
UPLOAD_DIR.mkdir(exist_ok=True)
RESULTS_DIR.mkdir(exist_ok=True)

# Model paths (using files from root model directory)
MODEL_CONFIG = "../model/landslide_model_config.yaml"
MODEL_WEIGHTS = "../model/model_final.pth"
MODEL_METADATA = "../model/landslide_model_metadata.pkl"

# Initialize detector (load once at startup)
detector = None

@app.on_event("startup")
async def startup_event():
    """Initialize the model on server startup."""
    global detector
    try:
        print("🚀 Starting Landslide Detection Server...")
        detector = LandslideDetector(
            model_config_path=MODEL_CONFIG,
            model_weights_path=MODEL_WEIGHTS,
            metadata_path=MODEL_METADATA
        )
        print("✅ Server ready!")
    except Exception as e:
        print(f"❌ Failed to load model: {e}")
        print(f"📂 Make sure these files exist:")
        print(f"  - {MODEL_CONFIG}")
        print(f"  - {MODEL_WEIGHTS}")
        print(f"  - {MODEL_METADATA}")
        raise


@app.get("/")
async def root():
    """Health check endpoint."""
    return {
        "status": "online",
        "service": "Landslide Detection API",
        "version": "1.0.0",
        "model_loaded": detector is not None
    }


@app.get("/health")
async def health():
    """Detailed health check."""
    return {
        "status": "healthy",
        "model_loaded": detector is not None,
        "classes": detector.metadata.thing_classes if detector else [],
        "timestamp": datetime.now().isoformat()
    }


@app.post("/upload")
async def upload_image(file: UploadFile = File(...)):
    """
    Upload an image and get landslide detection results.
    
    Args:
        file: Image file (JPEG, PNG)
    
    Returns:
        JSON with detections, statistics, and base64-encoded visualization
    """
    if detector is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    # Validate file type
    allowed_types = ["image/jpeg", "image/png", "image/jpg"]
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type. Allowed: {', '.join(allowed_types)}"
        )
    
    try:
        # Generate unique filename
        file_id = str(uuid.uuid4())
        file_ext = os.path.splitext(file.filename)[1]
        input_path = UPLOAD_DIR / f"{file_id}{file_ext}"
        output_path = RESULTS_DIR / f"{file_id}_result.png"
        
        # Save uploaded file
        with open(input_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Read image
        img = cv2.imread(str(input_path))
        if img is None:
            raise HTTPException(status_code=400, detail="Failed to read image")
        
        # Run inference
        result = detector.predict_from_array(img)
        
        # Save visualization
        cv2.imwrite(str(output_path), result["visualization"])
        
        # Convert visualization to base64 for JSON response
        _, buffer = cv2.imencode('.png', result["visualization"])
        img_base64 = base64.b64encode(buffer).decode('utf-8')
        
        # Clean up uploaded file (optional, keep for debugging)
        # os.remove(input_path)
        
        return JSONResponse({
            "success": True,
            "file_id": file_id,
            "filename": file.filename,
            "total_detections": result["total_detections"],
            "statistics": result["statistics"],
            "predictions": result["predictions"],
            "visualization": f"data:image/png;base64,{img_base64}",
            "result_path": str(output_path),
            "timestamp": datetime.now().isoformat()
        })
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Processing error: {str(e)}")


@app.post("/detect")
async def detect(file: UploadFile = File(...)):
    """
    Alternative endpoint for detection (returns detections only, no image).
    """
    if detector is None:
        raise HTTPException(status_code=503, detail="Model not loaded")
    
    try:
        # Read file directly to memory
        contents = await file.read()
        nparr = np.frombuffer(contents, np.uint8)
        img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
        
        if img is None:
            raise HTTPException(status_code=400, detail="Failed to decode image")
        
        # Run inference
        result = detector.predict_from_array(img)
        
        return JSONResponse({
            "success": True,
            "filename": file.filename,
            "total_detections": result["total_detections"],
            "statistics": result["statistics"],
            "predictions": result["predictions"],
            "timestamp": datetime.now().isoformat()
        })
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Processing error: {str(e)}")


@app.get("/result/{file_id}")
async def get_result(file_id: str):
    """
    Get the visualization image for a specific detection result.
    
    Args:
        file_id: Unique file identifier
    
    Returns:
        PNG image file
    """
    result_path = RESULTS_DIR / f"{file_id}_result.png"
    
    if not result_path.exists():
        raise HTTPException(status_code=404, detail="Result not found")
    
    return FileResponse(result_path, media_type="image/png")


@app.delete("/cleanup")
async def cleanup_old_files():
    """
    Clean up old uploaded and result files.
    """
    try:
        upload_count = 0
        result_count = 0
        
        # Remove uploaded files
        for file in UPLOAD_DIR.glob("*"):
            if file.is_file():
                file.unlink()
                upload_count += 1
        
        # Remove result files
        for file in RESULTS_DIR.glob("*"):
            if file.is_file():
                file.unlink()
                result_count += 1
        
        return {
            "success": True,
            "uploads_removed": upload_count,
            "results_removed": result_count
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Cleanup error: {str(e)}")


@app.get("/stats")
async def get_stats():
    """Get server statistics."""
    try:
        upload_files = list(UPLOAD_DIR.glob("*"))
        result_files = list(RESULTS_DIR.glob("*"))
        
        return {
            "total_uploads": len(upload_files),
            "total_results": len(result_files),
            "model_classes": detector.metadata.thing_classes if detector else [],
            "uptime": "N/A"  # Could implement actual uptime tracking
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Run with: uvicorn main:app --reload --host 0.0.0.0 --port 8000
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
