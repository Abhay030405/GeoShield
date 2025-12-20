# 🏔️ Landslide Detection System (GeoSheild)

AI-powered landslide detection system using Mask R-CNN for instance segmentation on UAV imagery. Upload aerial images and get real-time detection of landslides, water bodies, vegetation, and buildings.

## 🎯 Features

- **Instance Segmentation** - Detect and segment multiple classes in aerial images
- **4 Detection Classes** - Landslide, Water, Vegetation, Building
- **Real-time Processing** - Upload images and get instant predictions
- **Visual Results** - Interactive visualization with detection overlays
- **High Accuracy** - Trained on 179 UAV images with 70/15/15 train/val/test split

## 🛠️ Tech Stack

**Frontend:**
- React + Vite
- Tailwind CSS
- Responsive UI

**Backend:**
- Python (FastAPI/Flask)
- PyTorch
- Detectron2 (Mask R-CNN)

**Model:**
- Architecture: Mask R-CNN (ResNet-50 + FPN)
- Pretrained: COCO weights with transfer learning
- Training: 20 epochs, batch size 1, LR 0.001

## 📁 Project Structure

```
Land_Slide_Detection/
├── client/              # React frontend
├── server/              # Python backend API
├── model/               # Training notebooks & model files
│   ├── notebook.ipynb   # Complete training pipeline
│   └── data/            # Train/val/test datasets
├── Mask_RCNN/           # Mask R-CNN implementation
└── data/                # Raw datasets
```

## 🚀 Quick Start

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

### Backend Setup
```bash
cd server
pip install -r requirements.txt
python main.py
```

### Model Training (Kaggle/Colab)
Open `model/notebook.ipynb` and follow the cells to train the model. See [model/update.md](model/update.md) for export instructions.

## 📊 Model Performance

- **Architecture:** Mask R-CNN with ResNet-50 backbone
- **Dataset:** 179 aerial images (512×512 px patches)
- **Classes:** Landslide, Water, Vegetation, Building
- **Training Strategy:** Transfer learning with frozen backbone

## 🎮 Usage

1. Start the frontend and backend servers
2. Upload an aerial/UAV image through the web interface
3. View detection results with segmentation masks
4. Download annotated images

## 📝 Development Status

- [x] Model training pipeline
- [x] Frontend UI design
- [ ] Backend API integration
- [ ] Production deployment

## 🤝 Contributing

This is a research project for landslide detection using deep learning. Contributions and suggestions are welcome!

## 📄 License

MIT License - See LICENSE file for details
