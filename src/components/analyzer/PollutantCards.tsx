import { Wind } from "lucide-react";

interface Pollutant {
  name: string;
  value: number;
  unit: string;
  status: string;
}

interface PollutantCardsProps {
  pollutants: Pollutant[];
}

const getStatusConfig = (status: string) => {
  switch (status) {
    case "High": return { color: "text-red-600", bg: "bg-red-50 dark:bg-red-950/30", border: "border-red-200 dark:border-red-800", bar: "bg-red-500", label: "High" };
    case "Moderate": return { color: "text-yellow-600", bg: "bg-yellow-50 dark:bg-yellow-950/30", border: "border-yellow-200 dark:border-yellow-800", bar: "bg-yellow-500", label: "Moderate" };
    default: return { color: "text-green-600", bg: "bg-green-50 dark:bg-green-950/30", border: "border-green-200 dark:border-green-800", bar: "bg-green-500", label: "Good" };
  }
};

const getMaxValue = (name: string) => {
  switch (name) {
    case "PM2.5": return 250;
    case "PM10": return 400;
    case "NO₂": return 100;
    case "SO₂": return 80;
    case "O₃": return 120;
    case "CO": return 50;
    default: return 200;
  }
};

const PollutantCards = ({ pollutants }: PollutantCardsProps) => {
  return (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-1.5">
        <Wind className="w-4 h-4" />
        Pollutant Levels
      </h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {pollutants.map((p, i) => {
          const config = getStatusConfig(p.status);
          const maxVal = getMaxValue(p.name);
          const percentage = Math.min(100, (p.value / maxVal) * 100);

          return (
            <div key={i} className={`rounded-lg border p-3 ${config.bg} ${config.border} transition-all hover:shadow-sm`}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-sm">{p.name}</span>
                <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${config.color} bg-white/50 dark:bg-black/20`}>
                  {config.label}
                </span>
              </div>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-2xl font-bold tracking-tight">{p.value}</span>
                <span className="text-xs text-muted-foreground">{p.unit}</span>
              </div>
              <div className="h-1.5 bg-white/60 dark:bg-black/20 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${config.bar}`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PollutantCards;
