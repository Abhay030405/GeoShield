import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Upload, 
  Image as ImageIcon, 
  X, 
  ArrowLeft, 
  CheckCircle,
  AlertCircle,
  Trash2
} from "lucide-react";

const UploadPage = () => {
  const [uploadedImages, setUploadedImages] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files).filter(file => 
      file.type.startsWith('image/')
    );
    
    handleFiles(files);
  }, []);

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files).filter(file => 
      file.type.startsWith('image/')
    );
    handleFiles(files);
  };

  const handleFiles = (files) => {
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImages(prev => [...prev, {
          id: Date.now() + Math.random(),
          name: file.name,
          size: file.size,
          preview: e.target.result,
          status: 'uploaded'
        }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (id) => {
    setUploadedImages(prev => prev.filter(img => img.id !== id));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">LD</span>
              </div>
              <span className="font-display font-semibold text-lg text-foreground hidden sm:block">
                LandslideAI
              </span>
            </Link>
            <Link to="/">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 lg:px-8 py-12 lg:py-20">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
              <Upload className="w-4 h-4 text-primary" />
              <span className="text-primary font-body text-sm font-semibold">
                Landslide Detection
              </span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Upload Landslide Images
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Upload aerial or ground-level photographs of potential landslide areas 
              for analysis using our Mask R-CNN detection model.
            </p>
          </div>

          {/* Upload Area */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
              isDragging 
                ? 'border-primary bg-primary/5 scale-[1.02]' 
                : 'border-border hover:border-primary/50 bg-card'
            }`}
          >
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileInput}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="flex flex-col items-center">
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 ${
                isDragging ? 'bg-primary scale-110' : 'bg-primary/10'
              }`}>
                <ImageIcon className={`w-10 h-10 transition-colors ${
                  isDragging ? 'text-primary-foreground' : 'text-primary'
                }`} />
              </div>
              
              <h3 className="font-display text-xl font-bold text-foreground mb-2">
                {isDragging ? 'Drop your images here' : 'Drag & drop images here'}
              </h3>
              <p className="font-body text-muted-foreground mb-6">
                or click to browse from your device
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 text-xs font-body text-muted-foreground">
                <span className="px-3 py-1 rounded-full bg-muted">JPG</span>
                <span className="px-3 py-1 rounded-full bg-muted">PNG</span>
                <span className="px-3 py-1 rounded-full bg-muted">WEBP</span>
                <span className="px-3 py-1 rounded-full bg-muted">Up to 10MB</span>
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="mt-8 p-6 bg-muted/30 rounded-xl border border-border">
            <h4 className="font-display font-bold text-foreground mb-3 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-secondary" />
              Tips for Best Results
            </h4>
            <ul className="grid md:grid-cols-2 gap-3">
              {[
                "Use high-resolution aerial or UAV images",
                "Ensure clear visibility of the terrain",
                "Include surrounding vegetation for context",
                "Avoid heavily clouded or obscured areas",
              ].map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2 font-body text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* Uploaded Images */}
          {uploadedImages.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-xl font-bold text-foreground">
                  Uploaded Images ({uploadedImages.length})
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setUploadedImages([])}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {uploadedImages.map((image) => (
                  <div
                    key={image.id}
                    className="group relative bg-card rounded-xl overflow-hidden shadow-soft border border-border hover:shadow-elevated transition-all duration-300"
                  >
                    {/* Image Preview */}
                    <div className="aspect-video relative overflow-hidden">
                      <img
                        src={image.preview}
                        alt={image.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      {/* Remove Button */}
                      <button
                        onClick={() => removeImage(image.id)}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-foreground/80 text-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:bg-destructive"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      
                      {/* Status Badge */}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-body font-medium">
                        <CheckCircle className="w-3 h-3" />
                        Uploaded
                      </div>
                    </div>
                    
                    {/* Image Info */}
                    <div className="p-4">
                      <p className="font-body font-medium text-foreground truncate mb-1">
                        {image.name}
                      </p>
                      <p className="font-body text-sm text-muted-foreground">
                        {formatFileSize(image.size)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div className="mt-8 text-center">
                <Button variant="hero" size="xl" className="gap-2">
                  <Upload className="w-5 h-5" />
                  Analyze {uploadedImages.length} Image{uploadedImages.length > 1 ? 's' : ''}
                </Button>
                <p className="font-body text-sm text-muted-foreground mt-3">
                  Processing will use our Mask R-CNN model with ResNet-101 backbone
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default UploadPage;
