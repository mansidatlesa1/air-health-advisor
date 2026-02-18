import { Gauge, Brain, Bell, Lightbulb, HeartPulse, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Gauge,
    title: "Real-Time AQI Data",
    description: "Live air quality data from monitoring stations across all Indian states, updated continuously",
  },
  {
    icon: Brain,
    title: "AI Risk Analysis",
    description: "Personalized health risk prediction based on your age, 12+ conditions, and exposure time",
  },
  {
    icon: HeartPulse,
    title: "Multi-Condition Support",
    description: "Select multiple health conditions — asthma, COPD, heart disease, pregnancy sensitivity, and more",
  },
  {
    icon: Lightbulb,
    title: "Dynamic Recommendations",
    description: "Personalized Do's, Don'ts and health advice that adapt to your unique risk profile",
  },
  {
    icon: MapPin,
    title: "33+ States & UTs",
    description: "Full coverage across all Indian states and union territories with city-level AQI monitoring",
  },
  {
    icon: Bell,
    title: "AI Health Assistant",
    description: "Chat with our AI assistant for real-time health advice, mask recommendations, and pollution tips",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">
            Why Use <span className="gradient-text">AirHealth AI</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Unlike basic AQI apps, we translate pollution data into personalized health guidance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="card-simple p-6 hover:border-primary/30 hover:shadow-md transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
