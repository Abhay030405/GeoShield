import { TrendingUp, CheckCircle, BarChart3 } from "lucide-react";

const ResultsSection = () => {
  const resultsData = [
    {
      model: "ResNet-50",
      dataset: "Set A (160 images)",
      metrics: [
        { label: "Precision", value: "1.00", color: "text-primary" },
        { label: "Recall", value: "0.87", color: "text-secondary" },
        { label: "F1 Score", value: "0.93", color: "text-accent" },
      ],
    },
    {
      model: "ResNet-101",
      dataset: "Set A (160 images)",
      metrics: [
        { label: "Precision", value: "1.00", color: "text-primary" },
        { label: "Recall", value: "0.93", color: "text-secondary" },
        { label: "F1 Score", value: "0.97", color: "text-accent" },
      ],
      highlight: true,
    },
    {
      model: "ResNet-50",
      dataset: "Set B (121 images)",
      metrics: [
        { label: "Precision", value: "1.00", color: "text-primary" },
        { label: "Recall", value: "0.73", color: "text-secondary" },
        { label: "F1 Score", value: "0.85", color: "text-accent" },
      ],
    },
    {
      model: "ResNet-101",
      dataset: "Set B (121 images)",
      metrics: [
        { label: "Precision", value: "0.93", color: "text-primary" },
        { label: "Recall", value: "0.87", color: "text-secondary" },
        { label: "F1 Score", value: "0.90", color: "text-accent" },
      ],
    },
  ];

  const lossData = [
    { epoch: 1, resnet50: 0.737, resnet101: 0.427 },
    { epoch: 5, resnet50: 0.069, resnet101: 0.042 },
    { epoch: 10, resnet50: 0.038, resnet101: 0.028 },
    { epoch: 15, resnet50: 0.033, resnet101: 0.026 },
    { epoch: 20, resnet50: 0.029, resnet101: 0.022 },
  ];

  return (
    <section id="results" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 mb-6">
            <BarChart3 className="w-4 h-4 text-accent" />
            <span className="text-accent font-body text-sm font-semibold">Results</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Performance Metrics
          </h2>
          <p className="font-body text-lg text-muted-foreground">
            Our experiments demonstrate that ResNet-101 outperforms ResNet-50, 
            achieving exceptional accuracy with minimal training data.
          </p>
        </div>

        {/* Key Achievement */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-primary to-forest-600 rounded-2xl p-8 lg:p-10 text-center shadow-elevated">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/20 mb-6">
              <CheckCircle className="w-4 h-4 text-primary-foreground" />
              <span className="text-primary-foreground font-body text-sm font-semibold">
                Best Result
              </span>
            </div>
            <h3 className="font-display text-2xl lg:text-3xl font-bold text-primary-foreground mb-4">
              ResNet-101 with 160 Images
            </h3>
            <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto">
              <div>
                <div className="font-display text-4xl lg:text-5xl font-bold text-secondary mb-1">
                  1.00
                </div>
                <span className="font-body text-primary-foreground/80">Precision</span>
              </div>
              <div>
                <div className="font-display text-4xl lg:text-5xl font-bold text-secondary mb-1">
                  0.93
                </div>
                <span className="font-body text-primary-foreground/80">Recall</span>
              </div>
              <div>
                <div className="font-display text-4xl lg:text-5xl font-bold text-secondary mb-1">
                  0.97
                </div>
                <span className="font-body text-primary-foreground/80">F1 Score</span>
              </div>
            </div>
            <p className="font-body text-primary-foreground/70 mt-6 max-w-lg mx-auto">
              31 landslides successfully detected from the test set
            </p>
          </div>
        </div>

        {/* Results Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-16">
          {resultsData.map((result, index) => (
            <div
              key={index}
              className={`bg-card rounded-xl p-6 shadow-soft border transition-all duration-300 ${
                result.highlight
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-border hover:border-primary/30"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-display text-lg font-bold text-foreground">
                    {result.model}
                  </h4>
                  <span className="font-body text-sm text-muted-foreground">
                    {result.dataset}
                  </span>
                </div>
                {result.highlight && (
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-body text-xs font-semibold">
                    Best
                  </span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-4">
                {result.metrics.map((metric, idx) => (
                  <div key={idx} className="text-center p-3 rounded-lg bg-muted/50">
                    <div className={`font-display text-2xl font-bold ${metric.color}`}>
                      {metric.value}
                    </div>
                    <span className="font-body text-xs text-muted-foreground">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Loss Reduction Table */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-card rounded-2xl p-6 lg:p-8 shadow-soft border border-border">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h4 className="font-display text-xl font-bold text-foreground">
                Training Loss Reduction
              </h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="font-body font-semibold text-foreground text-left py-3 px-4">
                      Epoch
                    </th>
                    <th className="font-body font-semibold text-foreground text-center py-3 px-4">
                      ResNet-50 Loss
                    </th>
                    <th className="font-body font-semibold text-foreground text-center py-3 px-4">
                      ResNet-101 Loss
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {lossData.map((row, idx) => (
                    <tr key={idx} className="border-b border-border/50 last:border-0">
                      <td className="font-body text-foreground py-3 px-4">{row.epoch}</td>
                      <td className="font-body text-muted-foreground text-center py-3 px-4">
                        {row.resnet50.toFixed(4)}
                      </td>
                      <td className="font-body text-primary text-center py-3 px-4 font-medium">
                        {row.resnet101.toFixed(4)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;
