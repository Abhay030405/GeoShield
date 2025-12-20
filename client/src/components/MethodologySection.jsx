import { Layers, Cpu, Database, Settings, ArrowRight } from "lucide-react";

const MethodologySection = () => {
  const steps = [
    {
      number: "01",
      icon: Database,
      title: "Data Collection & Processing",
      description:
        "Freely available landslide photographs are collected from distinct sources. Images are resized to 512×512 pixels to reduce complexity.",
      details: [
        "160 images in Set A (101 training, 28 validation, 31 testing)",
        "121 images in Set B (62 training, 28 validation, 31 testing)",
        "Image augmentation using Python's Image Data Generator",
      ],
    },
    {
      number: "02",
      icon: Layers,
      title: "Data Labelling & Annotation",
      description:
        "Five classes are defined for the considered images using VGG Image Annotator (VIA) for precise region annotation.",
      details: [
        "Landslide regions",
        "Vegetation areas",
        "Water bodies",
        "Buildings",
        "Background",
      ],
    },
    {
      number: "03",
      icon: Cpu,
      title: "Transfer Learning",
      description:
        "Knowledge is transferred from a substantial dataset (source domain) to a smaller dataset (objective domain), enabling effective learning with limited samples.",
      details: [
        "Pre-trained on MS COCO dataset (80 classes, millions of images)",
        "Final layers adapted for landslide detection",
        "Learning rate set to 0.001",
      ],
    },
    {
      number: "04",
      icon: Settings,
      title: "Mask R-CNN Detection",
      description:
        "The algorithm comprises Backbone network, Region Proposal Network, Mask representation, and RoI Align layer for precise object detection.",
      details: [
        "ResNet-50 and ResNet-101 backbone models",
        "Objectness score threshold of 0.8",
        "20 epochs with unitary batch size",
      ],
    },
  ];

  return (
    <section id="methodology" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 mb-6">
            <Settings className="w-4 h-4 text-secondary" />
            <span className="text-secondary font-body text-sm font-semibold">Methodology</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            How It Works
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            Our proposed landslide detection framework combines data processing, 
            deep learning, and transfer learning in a systematic approach.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute left-8 top-24 bottom-0 w-0.5 bg-gradient-to-b from-primary/40 to-primary/10" />
              )}

              <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 mb-12 lg:mb-16">
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-glow">
                    <span className="font-display text-2xl font-bold text-primary-foreground">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Content Card */}
                <div className="flex-1 bg-card rounded-2xl p-6 lg:p-8 shadow-soft border border-border hover:shadow-elevated transition-shadow duration-300">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl lg:text-2xl font-bold text-foreground mb-2">
                        {step.title}
                      </h3>
                      <p className="font-body text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="mt-6 pl-14">
                    <ul className="space-y-2">
                      {step.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <ArrowRight className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                          <span className="font-body text-foreground/80">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Architecture Diagram Placeholder */}
        <div className="max-w-4xl mx-auto mt-8">
          <div className="bg-card rounded-2xl p-8 shadow-soft border border-border">
            <h4 className="font-display text-xl font-bold text-foreground mb-6 text-center">
              Mask R-CNN Architecture
            </h4>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {[
                { label: "Input Image", color: "bg-forest-400" },
                { label: "Backbone (ResNet)", color: "bg-accent" },
                { label: "Feature Map", color: "bg-terracotta-400" },
                { label: "RPN", color: "bg-primary" },
                { label: "RoI Align", color: "bg-secondary" },
                { label: "FC Layers", color: "bg-slate-400" },
                { label: "Output Mask", color: "bg-forest-500" },
              ].map((block, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className={`px-4 py-2 rounded-lg ${block.color} text-primary-foreground font-body text-sm font-medium`}>
                    {block.label}
                  </div>
                  {idx < 6 && <ArrowRight className="w-4 h-4 text-muted-foreground hidden sm:block" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
