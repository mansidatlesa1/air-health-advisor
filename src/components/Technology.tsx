import { motion } from "framer-motion";
import { Brain, Database, Cloud, Code, Server, Cpu } from "lucide-react";

const technologies = [
  {
    icon: Brain,
    name: "Artificial Intelligence",
    description: "Advanced AI algorithms for pattern recognition and prediction",
  },
  {
    icon: Cpu,
    name: "Machine Learning",
    description: "Self-improving models that learn from new pollution data",
  },
  {
    icon: Cloud,
    name: "Air Quality APIs",
    description: "Real-time data from global air quality monitoring networks",
  },
  {
    icon: Code,
    name: "Python",
    description: "Powerful backend processing for data analysis and ML models",
  },
  {
    icon: Server,
    name: "Web Technology",
    description: "Modern React frontend with responsive design",
  },
  {
    icon: Database,
    name: "Data Analytics",
    description: "Big data processing for comprehensive pollution analysis",
  },
];

const Technology = () => {
  return (
    <section id="technology" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4">
            Tech Stack
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Technology <span className="gradient-text">Used</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Built with cutting-edge technologies to ensure accurate predictions and seamless user experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              className="group glass-card p-6 rounded-2xl hover-lift"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center shrink-0 group-hover:from-secondary group-hover:to-primary transition-all duration-300">
                  <tech.icon className="w-7 h-7 text-secondary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">{tech.name}</h3>
                  <p className="text-sm text-muted-foreground">{tech.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technology;
