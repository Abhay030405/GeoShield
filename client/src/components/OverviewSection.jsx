import { BookOpen, Globe, AlertTriangle, Lightbulb } from "lucide-react";

const OverviewSection = () => {
  const highlights = [
    {
      icon: AlertTriangle,
      title: "The Problem",
      description:
        "Landslides are an extensive phenomenon causing huge upheavals worldwide. The Himalayan regions of India, including heritage sites like Badrinath and Kedarnath, are particularly vulnerable to these natural hazards.",
    },
    {
      icon: Lightbulb,
      title: "Our Solution",
      description:
        "We present a novel method combining Mask R-CNN with transfer learning to detect landslides from UAV photographs, requiring only minimal training data while achieving exceptional accuracy.",
    },
    {
      icon: Globe,
      title: "Global Impact",
      description:
        "This methodology is easily exportable and applicable to various areas worldwide, from the Western Ghats to Italian heritage sites, helping protect archaeological treasures and human lives.",
    },
  ];

  return (
    <section id="overview" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-6">
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="text-primary font-body text-sm font-semibold">Research Overview</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Understanding Landslide Detection
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            This research addresses the critical need for automated landslide detection 
            in mountainous regions using computationally efficient machine learning methods.
          </p>
        </div>

        {/* Abstract Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-card rounded-2xl p-8 lg:p-10 shadow-elevated border border-border">
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">Abstract</h3>
            <p className="font-body text-foreground/80 leading-relaxed">
              This paper presents a novel method of landslide detection by exploiting the 
              <strong className="text-primary"> Mask R-CNN</strong> capability of identifying an object 
              layout using pixel-based segmentation, along with <strong className="text-primary">transfer 
              learning</strong> to train the proposed model. A dataset of 160 elements is created 
              containing landslide and non-landslide images. The proposed method consists of three steps: 
              (i) augmenting training image samples, (ii) fine-tuning with limited image samples, and 
              (iii) performance evaluation using ResNet-50 and ResNet-101 as backbone models.
            </p>
            <div className="mt-6 pt-6 border-t border-border">
              <p className="font-body text-muted-foreground text-sm">
                <strong className="text-foreground">Authors:</strong> Silvia Liberata Ullo, Amrita Mohan, 
                Alessandro Sebastianelli, Shaik Ejaz Ahamed, Basant Kumar, Ramji Dwivedi, and G. R. Sinha
              </p>
            </div>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="group bg-card rounded-xl p-6 lg:p-8 shadow-soft hover:shadow-elevated transition-all duration-300 border border-border hover:border-primary/30"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <item.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-xl font-bold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="font-body text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OverviewSection;
