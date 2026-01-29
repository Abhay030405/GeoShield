# Model Directory

This directory contains the inference script for the server.

## Required Files (should be in ../model/)

These files are generated from the training notebook:

1. **landslide_model_config.yaml** - Model configuration
2. **model_final.pth** - Trained weights (~300MB)
3. **landslide_model_metadata.pkl** - Class names and colors

## Generating Model Files

If you don't have these files yet, follow the instructions in:
`../model/update.md`

The files should be placed in the root `model/` directory, not here.

## File Structure

```
project/
├── model/                          # Training workspace
│   ├── notebook.ipynb              # Training notebook
│   ├── landslide_model_config.yaml # ← Server needs this
│   ├── model_final.pth             # ← Server needs this
│   ├── landslide_model_metadata.pkl # ← Server needs this
│   └── data/                       # Training data
└── server/
    └── model/                      # Inference code only
        ├── inference.py            # Detector class
        └── __init__.py
```

The server references files from `../model/` so they don't need to be duplicated here.
