import {
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, Legend, RadarChart,
  Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from "recharts";

interface AnalysisReport {
  id: string;
  city: string;
  aqi: number;
  pollution_level: string;
  risk_level: string;
  risk_percentage: number;
  pollutants: { name: string; value: number; unit: string; status: string }[] | null;
  analyzed_at: string;
}

interface OverviewChartsProps {
  reports: AnalysisReport[];
}

const RISK_COLORS = ["#22c55e", "#eab308", "#ef4444"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card border border-border rounded-lg shadow-elevated p-3 text-xs">
      <p className="font-medium text-foreground mb-1">{label}</p>
      {payload.map((entry: any, i: number) => (
        <p key={i} style={{ color: entry.color }} className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          {entry.name}: <span className="font-semibold">{entry.value}</span>
        </p>
      ))}
    </div>
  );
};

const OverviewCharts = ({ reports }: OverviewChartsProps) => {
  // Risk distribution
  const riskDistribution = [
    { name: "Low Risk", value: reports.filter(r => r.risk_level === "Low").length, fill: RISK_COLORS[0] },
    { name: "Medium Risk", value: reports.filter(r => r.risk_level === "Medium").length, fill: RISK_COLORS[1] },
    { name: "High Risk", value: reports.filter(r => r.risk_level === "High").length, fill: RISK_COLORS[2] },
  ].filter(d => d.value > 0);

  // City AQI comparison
  const cityMap = new Map<string, { total: number; count: number; maxAqi: number }>();
  reports.forEach(r => {
    const existing = cityMap.get(r.city) || { total: 0, count: 0, maxAqi: 0 };
    cityMap.set(r.city, {
      total: existing.total + r.aqi,
      count: existing.count + 1,
      maxAqi: Math.max(existing.maxAqi, r.aqi),
    });
  });
  const cityData = Array.from(cityMap.entries())
    .map(([city, data]) => ({
      city,
      "Avg AQI": Math.round(data.total / data.count),
      "Max AQI": data.maxAqi,
      analyses: data.count,
    }))
    .sort((a, b) => b["Avg AQI"] - a["Avg AQI"])
    .slice(0, 8);

  // Average pollutant levels from latest reports
  const pollutantAvg = new Map<string, { total: number; count: number }>();
  reports.slice(0, 10).forEach(r => {
    r.pollutants?.forEach(p => {
      const existing = pollutantAvg.get(p.name) || { total: 0, count: 0 };
      pollutantAvg.set(p.name, { total: existing.total + p.value, count: existing.count + 1 });
    });
  });
  const radarData = Array.from(pollutantAvg.entries()).map(([name, data]) => ({
    pollutant: name,
    value: Math.round(data.total / data.count),
    fullMark: 200,
  }));

  const emptyState = (msg: string) => (
    <div className="h-full flex items-center justify-center text-muted-foreground text-sm">
      {msg}
    </div>
  );

  return (
    <div className="grid gap-4">
      {/* Row 1: Risk Distribution + City Comparison */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card-simple p-5">
          <h3 className="font-semibold mb-4">Risk Distribution</h3>
          <div className="h-64">
            {riskDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskDistribution}
                    cx="50%"
                    cy="45%"
                    innerRadius={45}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {riskDistribution.map((entry, index) => (
                      <Cell key={index} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Legend
                    verticalAlign="bottom"
                    wrapperStyle={{ fontSize: "11px", paddingTop: "8px" }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            ) : emptyState("No data yet")}
          </div>
        </div>

        <div className="card-simple p-5">
          <h3 className="font-semibold mb-4">City AQI Comparison</h3>
          <div className="h-64">
            {cityData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={cityData} layout="vertical" barGap={2}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis type="category" dataKey="city" width={75} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="Avg AQI" fill="#22c55e" radius={[0, 4, 4, 0]} barSize={12} />
                  <Bar dataKey="Max AQI" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={12} opacity={0.6} />
                  <Legend wrapperStyle={{ fontSize: "11px" }} />
                </BarChart>
              </ResponsiveContainer>
            ) : emptyState("No city data")}
          </div>
        </div>
      </div>

      {/* Row 2: Pollutant Radar */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card-simple p-5">
          <h3 className="font-semibold mb-4">Pollutant Levels (Recent Avg)</h3>
          <div className="h-56">
            {radarData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="pollutant" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                  <PolarRadiusAxis tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" />
                  <Radar name="Avg Level" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} strokeWidth={2} />
                  <Tooltip content={<CustomTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            ) : emptyState("No pollutant data")}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewCharts;
