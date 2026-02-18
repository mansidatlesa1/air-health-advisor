import { motion } from "framer-motion";
import { MapPin, Cloud, Cpu, Shield } from "lucide-react";

const steps = [
  {
    icon: MapPin,
    title: "Enter Location",
    description: "User enters their city or allows GPS location access for precise data",
    color: "from-secondary to-secondary/70",
  },
  {
    icon: Cloud,
    title: "Fetch Air Data",
    description: "AI fetches real-time air quality index and pollutant concentrations",
    color: "from-accent to-accent/70",
  },
  {
    icon: Cpu,
    title: "AI Analysis",
    description: "Machine learning analyzes pollution levels with your health profile",
    color: "from-primary to-primary/70",
  },
  {
    icon: Shield,
    title: "Get Recommendations",
    description: "Receive personalized safety tips and health precautions",
    color: "from-primary to-accent",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Simple Process
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our AI-powered system makes it easy to understand your air quality risks in just four simple steps
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-secondary via-accent to-primary -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <div className="glass-card p-8 rounded-2xl hover-lift h-full">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-lg shadow-glow-primary">
                    {index + 1}
                  </div>

                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6`}>
                    <step.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="font-display font-semibold text-xl mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
