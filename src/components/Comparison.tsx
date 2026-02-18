import { motion } from "framer-motion";
import { Check, X, Trophy } from "lucide-react";

const comparisonData = [
  {
    feature: "AQI Display",
    existing: true,
    ours: true,
  },
  {
    feature: "Personalized Health Risk Prediction",
    existing: false,
    ours: true,
  },
  {
    feature: "User Age & Health Based Analysis",
    existing: false,
    ours: true,
  },
  {
    feature: "Future Risk Forecast",
    existing: false,
    ours: true,
  },
  {
    feature: "Actionable Do's & Don'ts",
    existing: false,
    ours: true,
  },
  {
    feature: "India-Centric Design",
    existing: false,
    ours: true,
  },
  {
    feature: "AI Risk Interpretation",
    existing: false,
    ours: true,
  },
  {
    feature: "Visual Risk Meters",
    existing: false,
    ours: true,
  },
];

const Comparison = () => {
  return (
    <section id="comparison" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            🆚 Comparison
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            How We <span className="gradient-text">Compare</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See how our AI-powered solution stands out from existing AQI applications
          </p>
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-card rounded-2xl overflow-hidden">
            {/* Header */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-muted/50 border-b border-border">
              <div className="font-display font-semibold">Feature</div>
              <div className="text-center font-display font-semibold text-muted-foreground">
                Existing AQI Apps
              </div>
              <div className="text-center font-display font-semibold">
                <span className="gradient-text flex items-center justify-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  Our Project
                </span>
              </div>
            </div>

            {/* Rows */}
            {comparisonData.map((row, index) => (
              <motion.div
                key={row.feature}
                className={`grid grid-cols-3 gap-4 p-6 ${
                  index !== comparisonData.length - 1 ? "border-b border-border/50" : ""
                } hover:bg-muted/30 transition-colors`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div className="flex items-center text-sm md:text-base">{row.feature}</div>
                <div className="flex justify-center">
                  {row.existing ? (
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="w-5 h-5 text-primary" />
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center">
                      <X className="w-5 h-5 text-destructive" />
                    </div>
                  )}
                </div>
                <div className="flex justify-center">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                    <Check className="w-5 h-5 text-primary-foreground" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary Card */}
          <motion.div
            className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-primary to-accent text-white"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-4">
              <Trophy className="w-12 h-12" />
              <div>
                <h3 className="font-display font-bold text-xl mb-1">
                  Why Examiners Will Prefer This Project
                </h3>
                <p className="text-white/90 text-sm">
                  Solves a real Indian problem • Uses AI intelligently • Realistic scope for a single student • Demonstrates innovation + practicality
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Comparison;
