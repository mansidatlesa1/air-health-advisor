import { TrendingUp } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ErrorBar
} from "recharts";

interface ForecastData {
  date: string;
  avgAqi: number;
  minAqi: number;
  maxAqi: number;
}

interface ForecastChartProps {
  forecast: ForecastData[];
}

const getBarColor = (aqi: number) => {
  if (aqi <= 50) return "#22c55e";
  if (aqi <= 100) return "#eab308";
  if (aqi <= 150) return "#f97316";
  return "#ef4444";
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  return (
    <div className="bg-card border border-border rounded-lg shadow-elevated p-3 text-xs">
      <p className="font-medium mb-1">{data.date}</p>
      <p>Average: <span className="font-bold">{data.avgAqi}</span> AQI</p>
      <p className="text-muted-foreground">Range: {data.minAqi} – {data.maxAqi}</p>
    </div>
  );
};

const ForecastChart = ({ forecast }: ForecastChartProps) => {
  if (!forecast.length) return null;

  const chartData = forecast.map(f => ({
    ...f,
    range: f.maxAqi - f.minAqi,
  }));

  return (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-3 flex items-center gap-1.5">
        <TrendingUp className="w-4 h-4" />
        3-Day AQI Forecast
      </h4>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {forecast.map((f, i) => {
          const color = getBarColor(f.avgAqi);
          return (
            <div key={i} className="card-simple p-3 text-center">
              <div className="text-xs text-muted-foreground mb-1">
                {new Date(f.date).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}
              </div>
              <div className="text-2xl font-bold" style={{ color }}>{f.avgAqi}</div>
              <div className="text-[10px] text-muted-foreground">
                {f.minAqi} – {f.maxAqi} AQI
              </div>
              <div className="mt-2 h-1 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{ width: `${Math.min(100, (f.avgAqi / 300) * 100)}%`, backgroundColor: color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="h-36">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barCategoryGap="30%">
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10 }}
              stroke="hsl(var(--muted-foreground))"
              tickFormatter={(v) => new Date(v).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
            />
            <YAxis tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="avgAqi" radius={[6, 6, 0, 0]} name="Avg AQI">
              {chartData.map((entry, index) => (
                <Cell key={index} fill={getBarColor(entry.avgAqi)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ForecastChart;
