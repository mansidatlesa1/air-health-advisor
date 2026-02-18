import { Button } from "@/components/ui/button";
import { Activity, ArrowRight, Shield, Clock, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {

  const scrollToAnalyzer = () => {
    document.getElementById("analyzer")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative py-24 md:py-36 overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/3" />
      
      {/* Floating particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-primary/20"
          initial={{ x: `${15 + i * 15}%`, y: `${20 + (i % 3) * 25}%` }}
          animate={{
            y: [`${20 + (i % 3) * 25}%`, `${10 + (i % 3) * 25}%`, `${20 + (i % 3) * 25}%`],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="relative container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Live AQI Data • All Indian States
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight"
        >
          AI-Powered Air Pollution
          <br />
          <span className="gradient-text">Health Risk Advisor</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Get personalized health risk assessments using real-time air quality data.
          Understand how pollution affects <em className="text-foreground font-medium">you</em> based on your age, health conditions, and exposure time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Button size="lg" className="text-base px-8 py-6" onClick={scrollToAnalyzer}>
            <Activity className="w-5 h-5" />
            Check Your Health Risk
          </Button>
          <Button variant="outline" size="lg" className="text-base px-8 py-6" onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}>
            Learn More
            <ArrowRight className="w-4 h-4" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-3xl mx-auto"
        >
          {[
            { value: "33+", label: "States & UTs", icon: MapPin },
            { value: "Real-Time", label: "AQI Data", icon: Activity },
            { value: "AI", label: "Risk Analysis", icon: Shield },
            { value: "24/7", label: "AI Assistant", icon: Clock },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="card-simple p-4 hover:border-primary/30 transition-colors group"
            >
              <stat.icon className="w-5 h-5 text-primary mb-2 mx-auto group-hover:scale-110 transition-transform" />
              <div className="text-xl font-bold text-primary">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
