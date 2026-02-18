import { Activity, BarChart3, TrendingUp, Calendar, AlertTriangle, Shield } from "lucide-react";

interface StatsGridProps {
  totalReports: number;
  avgAqi: number;
  avgRisk: number;
  todayCount: number;
  highRiskCount: number;
  citiesCount: number;
}

const StatsGrid = ({ totalReports, avgAqi, avgRisk, todayCount, highRiskCount, citiesCount }: StatsGridProps) => {
  const getAqiStatus = (aqi: number) => {
    if (aqi <= 50) return { label: "Good", color: "text-green-600 bg-green-50 border-green-200" };
    if (aqi <= 100) return { label: "Moderate", color: "text-yellow-600 bg-yellow-50 border-yellow-200" };
    if (aqi <= 150) return { label: "Sensitive", color: "text-orange-600 bg-orange-50 border-orange-200" };
    return { label: "Unhealthy", color: "text-red-600 bg-red-50 border-red-200" };
  };

  const aqiStatus = getAqiStatus(avgAqi);

  const stats = [
    {
      icon: Activity,
      value: totalReports,
      label: "Total Analyses",
      sublabel: `${todayCount} today`,
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
    },
    {
      icon: BarChart3,
      value: avgAqi || "—",
      label: "Avg AQI",
      sublabel: avgAqi ? aqiStatus.label : "No data",
      iconBg: "bg-blue-50",
      iconColor: "text-blue-600",
      badge: avgAqi ? aqiStatus : undefined,
    },
    {
      icon: TrendingUp,
      value: avgRisk ? `${avgRisk}%` : "—",
      label: "Avg Risk",
      sublabel: avgRisk >= 60 ? "High" : avgRisk >= 35 ? "Medium" : "Low",
      iconBg: avgRisk >= 60 ? "bg-red-50" : avgRisk >= 35 ? "bg-yellow-50" : "bg-green-50",
      iconColor: avgRisk >= 60 ? "text-red-600" : avgRisk >= 35 ? "text-yellow-600" : "text-green-600",
    },
    {
      icon: AlertTriangle,
      value: highRiskCount,
      label: "High Risk",
      sublabel: "Analyses",
      iconBg: "bg-red-50",
      iconColor: "text-red-500",
    },
    {
      icon: Shield,
      value: citiesCount,
      label: "Cities",
      sublabel: "Monitored",
      iconBg: "bg-purple-50",
      iconColor: "text-purple-600",
    },
    {
      icon: Calendar,
      value: todayCount,
      label: "Today",
      sublabel: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
      iconBg: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
      {stats.map((stat, i) => (
        <div key={i} className="card-simple p-4 hover:shadow-elevated transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <div className={`w-9 h-9 rounded-lg ${stat.iconBg} flex items-center justify-center`}>
              <stat.icon className={`w-4 h-4 ${stat.iconColor}`} />
            </div>
          </div>
          <div className="text-2xl font-bold tracking-tight">{stat.value}</div>
          <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
          <div className="text-[10px] text-muted-foreground/70 mt-0.5">{stat.sublabel}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;
