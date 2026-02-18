import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface ExposureChartProps {
  aqi: number;
  exposureHours: number;
  riskPercentage: number;
  riskLevel: string;
}

const ExposureChart = ({ aqi, exposureHours, riskPercentage, riskLevel }: ExposureChartProps) => {
  // Show exposure risk at different hour intervals
  const data = [1, 2, 4, 6, 8, 10, 12].map(hours => {
    const exposure = Math.round(aqi * hours);
    const risk = Math.min(98, Math.round((hours / 12) * riskPercentage * 1.2));
    return {
      hours: `${hours}h`,
      exposure,
      risk,
      isCurrent: hours === Math.round(exposureHours),
    };
  });

  const getBarColor = (risk: number) => {
    if (risk >= 75) return "hsl(0, 84%, 60%)";
    if (risk >= 55) return "hsl(25, 95%, 53%)";
    if (risk >= 30) return "hsl(47, 96%, 53%)";
    return "hsl(142, 76%, 36%)";
  };

  return (
    <div>
      <h4 className="font-semibold text-sm mb-1">📊 Exposure Risk by Hours Outdoors</h4>
      <p className="text-xs text-muted-foreground mb-4">
        Your {exposureHours}h exposure at AQI {aqi} = <span className="font-semibold text-foreground">{Math.round(aqi * exposureHours)}</span> cumulative exposure units
      </p>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis dataKey="hours" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} label={{ value: "Risk %", angle: -90, position: "insideLeft", style: { fontSize: 11 } }} />
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid hsl(var(--border))", background: "hsl(var(--card))" }}
            formatter={(value: number, name: string) => [
              name === "risk" ? `${value}%` : value,
              name === "risk" ? "Risk Level" : "Exposure Units"
            ]}
          />
          <Bar dataKey="risk" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={getBarColor(entry.risk)}
                stroke={entry.isCurrent ? "hsl(var(--primary))" : "transparent"}
                strokeWidth={entry.isCurrent ? 2 : 0}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExposureChart;
