import { motion } from "framer-motion";
import { User, GraduationCap, Lightbulb } from "lucide-react";

const Team = () => {
  return (
    <section id="team" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Project Team
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Meet The <span className="gradient-text">Developer</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            This project is developed as a final year academic project
          </p>
        </motion.div>

        <motion.div
          className="max-w-md mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="glass-card p-8 rounded-3xl text-center hover-lift">
            {/* Avatar */}
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-accent animate-pulse-slow" />
              <div className="absolute inset-1 rounded-full bg-card flex items-center justify-center">
                <User className="w-16 h-16 text-primary" />
              </div>
            </div>

            {/* Info */}
            <h3 className="font-display text-2xl font-bold mb-2">Rohit Vishwakarma</h3>
            
            <div className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
              <GraduationCap className="w-4 h-4" />
              <span>Semester 6</span>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Lightbulb className="w-4 h-4" />
              Final Year Project
            </div>

            <div className="p-4 rounded-xl bg-muted/50">
              <p className="font-medium text-sm text-foreground mb-1">Project Title</p>
              <p className="text-muted-foreground text-sm">AI Based Air Pollution Health & Risk Advisor</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Team;
