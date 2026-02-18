import { motion } from "framer-motion";
import { Users, Heart, AlertOctagon, Baby, MapPin, Factory, TrendingUp } from "lucide-react";

const impactStats = [
  {
    icon: AlertOctagon,
    stat: "1.67 Million",
    label: "Deaths in India annually from air pollution",
  },
  {
    icon: MapPin,
    stat: "21 of 30",
    label: "World's most polluted cities are in India",
  },
  {
    icon: Heart,
    stat: "30%",
    label: "Of heart disease cases in India linked to pollution",
  },
  {
    icon: Baby,
    stat: "116,000+",
    label: "Indian infants die from polluted air each year",
  },
];

const indianContext = [
  { emoji: "🚶", label: "Morning Walkers", description: "Walking between 5-7 AM for safer air" },
  { emoji: "🛺", label: "Auto Drivers", description: "Exposed to traffic pollution all day" },
  { emoji: "👮", label: "Traffic Police", description: "Standing at junctions for 8+ hours" },
  { emoji: "🏪", label: "Street Vendors", description: "Outdoor exposure throughout the day" },
  { emoji: "👷", label: "Construction Workers", description: "Dust + pollution double exposure" },
  { emoji: "🏃", label: "Joggers & Athletes", description: "Heavy breathing in polluted air" },
];

const Impact = () => {
  return (
    <section id="impact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-destructive/10 text-destructive text-sm font-medium mb-4">
            🇮🇳 India's Air Quality Crisis
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Why This Project <span className="gradient-text">Matters for India</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            India faces one of the world's worst air pollution crises. Our AI-powered solution 
            is specifically designed for Indian conditions and lifestyles.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {impactStats.map((item, index) => (
            <motion.div
              key={item.label}
              className="glass-card p-6 rounded-2xl text-center hover-lift"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <div className="w-14 h-14 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                <item.icon className="w-7 h-7 text-destructive" />
              </div>
              <div className="text-3xl font-bold gradient-text mb-2">{item.stat}</div>
              <p className="text-sm text-muted-foreground">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* India-Specific Context */}
        <motion.div
          className="glass-card p-8 md:p-12 rounded-3xl mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-8 justify-center">
            <span className="text-3xl">🇮🇳</span>
            <h3 className="font-display text-2xl md:text-3xl font-bold">
              Designed for Indian Lifestyles
            </h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {indianContext.map((group, index) => (
              <motion.div
                key={group.label}
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl">{group.emoji}</div>
                <div>
                  <div className="font-semibold">{group.label}</div>
                  <div className="text-xs text-muted-foreground">{group.description}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Who Benefits */}
        <motion.div
          className="glass-card p-8 md:p-12 rounded-3xl"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold text-center mb-8">
            Who Can Benefit?
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { emoji: "👨‍🎓", label: "Students" },
              { emoji: "👴", label: "Elderly" },
              { emoji: "👶", label: "Children" },
              { emoji: "🤰", label: "Pregnant Women" },
              { emoji: "🫁", label: "Respiratory Patients" },
            ].map((group, index) => (
              <motion.div
                key={group.label}
                className="text-center p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl mb-2">{group.emoji}</div>
                <div className="font-medium text-sm">{group.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Impact;
