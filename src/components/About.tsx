import { motion } from "framer-motion";
import { Brain, BarChart3, Heart, Globe } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            About The Project
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Protecting Lives Through{" "}
            <span className="gradient-text">Intelligent Analysis</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-12">
            This project uses artificial intelligence and real-time air quality data to analyze 
            pollution levels and predict health risks for individuals. It helps users understand 
            how air pollution affects their lungs, heart, and overall well-being, empowering them 
            to make informed decisions about their outdoor activities and health precautions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[
            {
              icon: Brain,
              title: "AI-Powered",
              description: "Advanced machine learning algorithms analyze complex pollution patterns",
            },
            {
              icon: BarChart3,
              title: "Real-Time Data",
              description: "Live air quality monitoring from trusted global data sources",
            },
            {
              icon: Heart,
              title: "Health Focus",
              description: "Personalized health risk assessment based on individual conditions",
            },
            {
              icon: Globe,
              title: "Global Coverage",
              description: "Comprehensive pollution data from cities worldwide",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              className="glass-card p-6 rounded-2xl hover-lift text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
