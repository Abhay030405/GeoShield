import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronDown, Brain, Target, Zap } from "lucide-react";
import heroImage from "@/assets/hero-landslide.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 gradient-hero" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-8 py-32 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 mb-8 animate-fade-up opacity-0">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="text-primary-foreground/90 font-body text-sm font-medium">
              IEEE Research Publication
            </span>
          </div>

          {/* Title */}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-primary-foreground leading-tight mb-6 animate-fade-up opacity-0 stagger-1">
            A New Mask R-CNN Based Method for{" "}
            <span className="text-secondary">Improved Landslide Detection</span>
          </h1>

          {/* Subtitle */}
          <p className="font-body text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-10 animate-fade-up opacity-0 stagger-2">
            Combining deep learning with transfer learning to detect landslides from 
            UAV photographs with 97% F1 score accuracy using minimal training data.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up opacity-0 stagger-3">
            <Link to="/upload">
              <Button variant="hero" size="xl">
                Get Started
              </Button>
            </Link>
            <Button variant="heroOutline" size="xl">
              Read the Paper
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 animate-fade-up opacity-0 stagger-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Target className="w-5 h-5 text-secondary" />
                <span className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">97%</span>
              </div>
              <span className="font-body text-sm text-primary-foreground/70">F1 Score</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Brain className="w-5 h-5 text-secondary" />
                <span className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">160</span>
              </div>
              <span className="font-body text-sm text-primary-foreground/70">Images Used</span>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-secondary" />
                <span className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">100%</span>
              </div>
              <span className="font-body text-sm text-primary-foreground/70">Precision</span>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#overview"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary-foreground/60 hover:text-primary-foreground transition-colors animate-float"
        >
          <span className="font-body text-sm">Scroll to explore</span>
          <ChevronDown className="w-6 h-6" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
