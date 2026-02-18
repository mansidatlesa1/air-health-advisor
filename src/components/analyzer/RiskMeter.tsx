import { AlertTriangle, CheckCircle, XCircle, Shield, Clock, Zap } from "lucide-react";

interface RiskMeterProps {
  riskLevel: "Low" | "Medium" | "High" | "Severe";
  riskPercentage: number;
  aqi: number;
  city: string;
  pollutionLevel: string;
  bestTimeToGoOut: string;
  maskRecommendation: string;
  stationName: string;
  exposureHours?: number;
  exposureIndex?: number;
}

const RiskMeter = ({
  riskLevel, riskPercentage, aqi, city, pollutionLevel,
  bestTimeToGoOut, maskRecommendation, stationName,
  exposureHours, exposureIndex
}: RiskMeterProps) => {
  const getRiskConfig = (risk: string) => {
    switch (risk) {
      case "Severe": return {
        gradient: "from-purple-600 to-red-600",
        bg: "bg-purple-600",
        lightBg: "bg-purple-50 dark:bg-purple-950/30",
        border: "border-purple-200 dark:border-purple-800",
        text: "text-purple-700 dark:text-purple-400",
        icon: <XCircle className="w-7 h-7" />,
        message: "CRITICAL — Stay indoors immediately",
      };
      case "High": return {
        gradient: "from-red-500 to-red-600",
        bg: "bg-red-500",
        lightBg: "bg-red-50 dark:bg-red-950/30",
        border: "border-red-200 dark:border-red-800",
        text: "text-red-700 dark:text-red-400",
        icon: <XCircle className="w-7 h-7" />,
        message: "Dangerous air quality detected",
      };
      case "Medium": return {
        gradient: "from-yellow-500 to-orange-500",
        bg: "bg-yellow-500",
        lightBg: "bg-yellow-50 dark:bg-yellow-950/30",
        border: "border-yellow-200 dark:border-yellow-800",
        text: "text-yellow-700 dark:text-yellow-400",
        icon: <AlertTriangle className="w-7 h-7" />,
        message: "Moderate risk — limit outdoor exposure",
      };
      default: return {
        gradient: "from-green-500 to-emerald-500",
        bg: "bg-green-500",
        lightBg: "bg-green-50 dark:bg-green-950/30",
        border: "border-green-200 dark:border-green-800",
        text: "text-green-700 dark:text-green-400",
        icon: <CheckCircle className="w-7 h-7" />,
        message: "Air quality is safe for most activities",
      };
    }
  };

  const config = getRiskConfig(riskLevel);

  return (
    <div className="space-y-4">
      <div className={`relative overflow-hidden rounded-xl bg-gradient-to-r ${config.gradient} text-white p-5`}>
        <div className="relative z-10">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              {config.icon}
              <div>
                <div className="text-xl font-bold">{riskLevel} Risk</div>
                <div className="text-sm opacity-90">{config.message}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-5xl font-black tracking-tighter">{aqi}</div>
              <div className="text-xs opacity-80 font-medium">AQI</div>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium">Your Health Risk</span>
              <span className="font-bold text-lg -mt-1">{riskPercentage}%</span>
            </div>
            <div className="h-2.5 bg-white/25 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${riskPercentage}%` }}
              />
            </div>
            <div className="flex justify-between text-[10px] opacity-70 mt-1">
              <span>Low</span>
              <span>Medium</span>
              <span>High</span>
              <span>Severe</span>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-xs opacity-80">
            <span>{city} • {pollutionLevel}</span>
            <span className="truncate max-w-[200px]">{stationName}</span>
          </div>
        </div>

        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className={`rounded-lg border p-3 ${config.lightBg} ${config.border}`}>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
            <Clock className="w-3.5 h-3.5" />
            Best Time Out
          </div>
          <div className="font-medium text-xs">{bestTimeToGoOut}</div>
        </div>
        <div className={`rounded-lg border p-3 ${config.lightBg} ${config.border}`}>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
            <Shield className="w-3.5 h-3.5" />
            Mask
          </div>
          <div className="font-medium text-xs">{maskRecommendation}</div>
        </div>
        {exposureHours !== undefined && (
          <div className={`rounded-lg border p-3 ${config.lightBg} ${config.border}`}>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
              <Clock className="w-3.5 h-3.5" />
              Exposure Time
            </div>
            <div className="font-medium text-sm">{exposureHours}h / day</div>
          </div>
        )}
        {exposureIndex !== undefined && (
          <div className={`rounded-lg border p-3 ${config.lightBg} ${config.border}`}>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
              <Zap className="w-3.5 h-3.5" />
              Exposure Index
            </div>
            <div className="font-medium text-sm">{exposureIndex}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RiskMeter;
