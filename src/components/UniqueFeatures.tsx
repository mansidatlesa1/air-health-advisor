import { motion } from "framer-motion";
import { 
  User, Brain, Clock, ListChecks, MapPin, BarChart3, Cpu, 
  Target, TrendingUp, Shield
} from "lucide-react";

const uniqueFeatures = [
  {
    icon: User,
    title: "Personalized Health Risk Prediction",
    description: "Unlike generic AQI apps, our system calculates individual risk based on your age, health conditions, and outdoor exposure time.",
    highlight: "Translates AQI → Your Personal Health Risk",
    color: "from-primary to-accent",
  },
  {
    icon: Brain,
    title: "AI-Driven Risk Analysis",
    description: "Instead of just showing 'AQI = 180 (Unhealthy)', our AI predicts Low/Medium/High risk with probability-based decisions.",
    highlight: "AI interprets data, not just displays it",
    color: "from-secondary to-blue-400",
  },
  {
    icon: Clock,
    title: "Future Risk Prediction",
    description: "Predict pollution risk for the next few hours or days. Get warned before exposure happens, not after.",
    highlight: "Example: 'High risk expected tomorrow 7-10 AM'",
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: ListChecks,
    title: "Actionable Do's & Don'ts",
    description: "Get specific guidance: best time to go out, mask recommendations, exercise restrictions, and indoor precautions.",
    highlight: "Converts data into decisions",
    color: "from-accent to-teal-400",
  },
  {
    icon: MapPin,
    title: "India-Specific Design",
    description: "Built for Indian cities, pollution standards, and lifestyle - morning walkers, street vendors, traffic police, and more.",
    highlight: "Tailored for Indian conditions",
    color: "from-orange-600 to-green-500",
  },
  {
    icon: BarChart3,
    title: "Visual Risk Interpretation",
    description: "Risk meters, health impact scales, and simple language instead of boring AQI numbers. Usable by everyone.",
    highlight: "No technical knowledge required",
    color: "from-purple-500 to-pink-500",
  },
];

const UniqueFeatures = () => {
  return (
    <section id="unique" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 text-primary text-sm font-medium mb-4">
            🌟 What Makes Us Unique
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Beyond <span className="gradient-text">Traditional AQI Apps</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Most apps only show AQI numbers with generic advice. They don't tell you: "Can I go for a walk?" or "Is it dangerous for <em>me</em>?" — Our AI-powered system does.
          </p>
        </motion.div>

        {/* Problem Statement */}
        <motion.div
          className="glass-card p-6 md:p-8 rounded-2xl mb-12 border-l-4 border-destructive"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center shrink-0">
              <Target className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg mb-2">🔴 The Problem with Existing Apps</h3>
              <p className="text-muted-foreground mb-4">
                Most apps today only show: <span className="font-mono bg-muted px-2 py-1 rounded">AQI = 220 → "Poor"</span>
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1.5 rounded-lg bg-destructive/10 text-destructive text-sm flex items-center gap-2">
                  ❌ Can I go for a walk?
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-destructive/10 text-destructive text-sm flex items-center gap-2">
                  ❌ Is it dangerous for me?
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-destructive/10 text-destructive text-sm flex items-center gap-2">
                  ❌ What should I do?
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {uniqueFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="glass-card p-6 rounded-2xl hover-lift group relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
              
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              
              <h3 className="font-display font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{feature.description}</p>
              
              {/* Highlight badge */}
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r ${feature.color} bg-opacity-10 text-xs font-medium`}>
                <TrendingUp className="w-3 h-3" />
                {feature.highlight}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hybrid AI Approach */}
        <motion.div
          className="mt-12 glass-card p-6 md:p-8 rounded-2xl border-l-4 border-primary"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Cpu className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg mb-2">🧪 Hybrid AI Approach</h3>
              <p className="text-muted-foreground mb-4">
                Our system combines rule-based logic with ML enhancement for practical and accurate predictions.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-sm flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  AI Understanding
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-accent/10 text-accent text-sm flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  Practical Implementation
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-secondary/10 text-secondary text-sm flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  No Over-complexity
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default UniqueFeatures;
