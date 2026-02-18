import { motion } from "framer-motion";
import { Shield, Share2, Heart, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface HealthScoreCardProps {
  riskPercentage: number;
  riskLevel: string;
  aqi: number;
  city: string;
  exposureHours: number;
  conditions: string[];
  age: number;
}

const HealthScoreCard = ({
  riskPercentage, riskLevel, aqi, city,
  exposureHours, conditions, age
}: HealthScoreCardProps) => {
  // Health score is inverse of risk (lower risk = higher health score)
  const healthScore = Math.round(Math.max(2, 100 - riskPercentage));

  const getScoreColor = (score: number) => {
    if (score >= 75) return "text-green-400";
    if (score >= 50) return "text-yellow-400";
    if (score >= 25) return "text-orange-400";
    return "text-red-400";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 75) return "Excellent";
    if (score >= 50) return "Moderate";
    if (score >= 25) return "Poor";
    return "Critical";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 75) return "from-green-500 to-emerald-600";
    if (score >= 50) return "from-yellow-500 to-orange-500";
    if (score >= 25) return "from-orange-500 to-red-500";
    return "from-red-500 to-purple-600";
  };

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (healthScore / 100) * circumference;

  const handleShare = async () => {
    const text = `🌱 My AirHealth Score: ${healthScore}/100 (${getScoreLabel(healthScore)}) in ${city} | AQI: ${aqi} | Risk: ${riskLevel}\n\nCheck your health risk at AirHealth AI!`;
    
    if (navigator.share) {
      try {
        await navigator.share({ title: "My AirHealth Score", text });
      } catch { /* user cancelled */ }
    } else {
      await navigator.clipboard.writeText(text);
      toast.success("Health score copied to clipboard!");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card-simple rounded-2xl overflow-hidden"
    >
      <div className={`bg-gradient-to-r ${getScoreGradient(healthScore)} p-5 text-white`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            <span className="font-semibold text-sm">Health Score Card</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 h-8 px-2"
            onClick={handleShare}
          >
            <Share2 className="w-4 h-4 mr-1" /> Share
          </Button>
        </div>

        <div className="flex items-center gap-6">
          {/* Circular score */}
          <div className="relative w-24 h-24 shrink-0">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeOpacity="0.2" strokeWidth="6" />
              <motion.circle
                cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.5, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black">{healthScore}</span>
              <span className="text-[10px] opacity-80">/ 100</span>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="text-lg font-bold">{getScoreLabel(healthScore)}</div>
            <div className="text-sm opacity-90 mt-1 space-y-0.5">
              <div className="flex items-center gap-1">
                <Wind className="w-3 h-3" /> AQI {aqi} in {city}
              </div>
              <div className="flex items-center gap-1">
                <Heart className="w-3 h-3" /> Age {age} • {exposureHours}h exposure
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-xs text-muted-foreground">Risk Level</div>
            <div className="font-semibold text-sm">{riskLevel}</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Conditions</div>
            <div className="font-semibold text-sm">{conditions.length}</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Exposure</div>
            <div className="font-semibold text-sm">{exposureHours}h/day</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HealthScoreCard;
