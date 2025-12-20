import { Code, Brain, Cloud, Database, Image, Cog } from "lucide-react";

const ToolsSection = () => {
  const tools = [
    {
      icon: Brain,
      name: "Mask R-CNN",
      category: "Deep Learning Model",
      description:
        "Instance segmentation framework that identifies object layouts through pixel-based segmentation with precise boundary detection.",
    },
    {
      icon: Code,
      name: "ResNet-50 & ResNet-101",
      category: "Backbone Networks",
      description:
        "Residual Networks pre-trained on ImageNet, used as backbone models for feature extraction and transfer learning.",
    },
    {
      icon: Database,
      name: "MS COCO Dataset",
      category: "Pre-training Data",
      description:
        "Microsoft Common Objects in Context dataset with 80 classes and millions of images for transfer learning weights.",
    },
    {
      icon: Cloud,
      name: "Google Colaboratory",
      category: "Computing Platform",
      description:
        "Cloud-based platform providing free GPU access for training and running deep learning models.",
    },
    {
      icon: Code,
      name: "TensorFlow",
      category: "Framework",
      description:
        "Open-source machine learning library used as the backend for implementing the Mask R-CNN algorithm.",
    },
    {
      icon: Image,
      name: "VGG Image Annotator",
      category: "Annotation Tool",
      description:
        "Open-source tool developed by Visual Geometry Group for defining regions and adding textual descriptions to images.",
    },
  ];

  const technologies = [
    "Python",
    "TensorFlow",
    "Keras",
    "NumPy",
    "OpenCV",
    "Matplotlib",
    "Scikit-learn",
    "CUDA",
  ];

  return (
    <section id="tools" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
            <Cog className="w-4 h-4 text-primary" />
            <span className="text-primary font-body text-sm font-semibold">
              Tools & Technologies
            </span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Built With
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            A comprehensive stack of deep learning tools and frameworks 
            enabling efficient landslide detection.
          </p>
        </div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl p-6 shadow-soft border border-border hover:shadow-elevated hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <tool.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <span className="font-body text-xs text-secondary font-semibold uppercase tracking-wide">
                    {tool.category}
                  </span>
                  <h4 className="font-display text-lg font-bold text-foreground mt-1 mb-2">
                    {tool.name}
                  </h4>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technology Tags */}
        <div className="max-w-3xl mx-auto text-center">
          <h4 className="font-display text-xl font-bold text-foreground mb-6">
            Core Technologies
          </h4>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-card border border-border font-body text-sm text-foreground/80 hover:border-primary hover:text-primary transition-colors cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Key Formulas */}
        <div className="max-w-4xl mx-auto mt-16">
          <div className="bg-card rounded-2xl p-8 shadow-soft border border-border">
            <h4 className="font-display text-xl font-bold text-foreground mb-6 text-center">
              Evaluation Metrics
            </h4>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-4 rounded-xl bg-muted/50">
                <div className="font-display text-lg font-semibold text-primary mb-2">
                  Precision
                </div>
                <div className="font-body text-muted-foreground text-sm mb-3">
                  P = TP / (TP + FP)
                </div>
                <p className="font-body text-xs text-muted-foreground">
                  Correctness of landslide area detection
                </p>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted/50">
                <div className="font-display text-lg font-semibold text-secondary mb-2">
                  Recall
                </div>
                <div className="font-body text-muted-foreground text-sm mb-3">
                  R = TP / (TP + FN)
                </div>
                <p className="font-body text-xs text-muted-foreground">
                  Coverage of actual landslide regions
                </p>
              </div>
              <div className="text-center p-4 rounded-xl bg-muted/50">
                <div className="font-display text-lg font-semibold text-accent mb-2">
                  F1 Score
                </div>
                <div className="font-body text-muted-foreground text-sm mb-3">
                  F1 = 2 × (P × R) / (P + R)
                </div>
                <p className="font-body text-xs text-muted-foreground">
                  Harmonic mean of Precision and Recall
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
