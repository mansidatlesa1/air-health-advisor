import { useState } from "react";
import { MapPin, Clock, ChevronDown, ChevronUp, Shield, Wind, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AnalysisReport {
  id: string;
  city: string;
  aqi: number;
  pollution_level: string;
  risk_level: string;
  risk_percentage: number;
  age: number | null;
  health_condition: string | null;
  best_time_to_go_out: string | null;
  mask_recommendation: string | null;
  dos_list: string[] | null;
  donts_list: string[] | null;
  pollutants: { name: string; value: number; unit: string; status: string }[] | null;
  health_advice: string[] | null;
  analyzed_at: string;
}

interface ReportsListProps {
  reports: AnalysisReport[];
  loading: boolean;
  onNavigateToAnalyzer: () => void;
}

const getRiskColor = (risk: string) => {
  switch (risk) {
    case "High": return "bg-red-100 text-red-700 border-red-200";
    case "Medium": return "bg-yellow-100 text-yellow-700 border-yellow-200";
    default: return "bg-green-100 text-green-700 border-green-200";
  }
};

const getAqiColor = (aqi: number) => {
  if (aqi <= 50) return "text-green-600";
  if (aqi <= 100) return "text-yellow-600";
  if (aqi <= 150) return "text-orange-600";
  return "text-red-600";
};

const getPollutantStatusColor = (status: string) => {
  switch (status) {
    case "High": return "bg-red-500";
    case "Moderate": return "bg-yellow-500";
    default: return "bg-green-500";
  }
};

const ReportCard = ({ report }: { report: AnalysisReport }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="card-simple overflow-hidden transition-all">
      {/* Header row */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 flex items-center gap-3 hover:bg-muted/30 transition-colors text-left"
      >
        <div className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${getRiskColor(report.risk_level)}`}>
          {report.risk_level}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <span className="font-medium truncate">{report.city}</span>
            <span className={`font-bold ${getAqiColor(report.aqi)}`}>AQI {report.aqi}</span>
            <span className="text-muted-foreground text-xs hidden sm:inline">• {report.pollution_level}</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
            <Clock className="w-3 h-3" />
            {new Date(report.analyzed_at).toLocaleString("en-IN", {
              day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
            })}
          </div>
        </div>

        <div className="text-right mr-2">
          <div className="text-lg font-bold">{report.risk_percentage}%</div>
          <div className="text-[10px] text-muted-foreground">Risk</div>
        </div>

        {expanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
      </button>

      {/* Expanded details */}
      {expanded && (
        <div className="px-4 pb-4 border-t border-border space-y-4 animate-in slide-in-from-top-2 duration-200">
          {/* Quick info */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            {report.health_condition && (
              <div className="text-xs">
                <span className="text-muted-foreground block">Condition</span>
                <span className="font-medium capitalize">{report.health_condition}</span>
              </div>
            )}
            {report.age && (
              <div className="text-xs">
                <span className="text-muted-foreground block">Age</span>
                <span className="font-medium">{report.age} years</span>
              </div>
            )}
            {report.best_time_to_go_out && (
              <div className="text-xs">
                <span className="text-muted-foreground block">Best Time Out</span>
                <span className="font-medium">{report.best_time_to_go_out}</span>
              </div>
            )}
            {report.mask_recommendation && (
              <div className="text-xs">
                <span className="text-muted-foreground block">Mask</span>
                <span className="font-medium">{report.mask_recommendation}</span>
              </div>
            )}
          </div>

          {/* Pollutants */}
          {report.pollutants && report.pollutants.length > 0 && (
            <div>
              <h5 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                <Wind className="w-3 h-3" /> Pollutant Levels
              </h5>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {report.pollutants.map((p, i) => (
                  <div key={i} className="flex items-center gap-2 bg-muted/50 rounded-md px-3 py-2">
                    <div className={`w-2 h-2 rounded-full shrink-0 ${getPollutantStatusColor(p.status)}`} />
                    <div className="min-w-0">
                      <div className="text-[10px] text-muted-foreground">{p.name}</div>
                      <div className="text-xs font-semibold">{p.value} <span className="font-normal text-muted-foreground">{p.unit}</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Advice */}
          {report.health_advice && report.health_advice.length > 0 && (
            <div>
              <h5 className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                <Shield className="w-3 h-3" /> Health Advice
              </h5>
              <ul className="space-y-1">
                {report.health_advice.map((advice, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                    <span className="text-primary mt-0.5">•</span> {advice}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Do's and Don'ts */}
          {(report.dos_list?.length || report.donts_list?.length) ? (
            <div className="grid sm:grid-cols-2 gap-3">
              {report.dos_list && report.dos_list.length > 0 && (
                <div className="bg-green-50 dark:bg-green-950/30 rounded-lg p-3 border border-green-200 dark:border-green-900">
                  <h6 className="text-xs font-semibold text-green-700 dark:text-green-400 mb-1.5">✓ Do's</h6>
                  <ul className="space-y-0.5">
                    {report.dos_list.map((item, i) => (
                      <li key={i} className="text-[11px] text-green-800 dark:text-green-300">• {item}</li>
                    ))}
                  </ul>
                </div>
              )}
              {report.donts_list && report.donts_list.length > 0 && (
                <div className="bg-red-50 dark:bg-red-950/30 rounded-lg p-3 border border-red-200 dark:border-red-900">
                  <h6 className="text-xs font-semibold text-red-700 dark:text-red-400 mb-1.5">✗ Don'ts</h6>
                  <ul className="space-y-0.5">
                    {report.donts_list.map((item, i) => (
                      <li key={i} className="text-[11px] text-red-800 dark:text-red-300">• {item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

const ReportsList = ({ reports, loading, onNavigateToAnalyzer }: ReportsListProps) => {
  if (loading) {
    return (
      <div className="card-simple p-12 text-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  if (reports.length === 0) {
    return (
      <div className="card-simple p-12 text-center">
        <Activity className="w-12 h-12 mx-auto mb-3 text-muted-foreground/20" />
        <p className="text-muted-foreground text-sm mb-1">No analyses recorded yet</p>
        <p className="text-xs text-muted-foreground/70 mb-4">Run your first analysis to start tracking</p>
        <Button size="sm" onClick={onNavigateToAnalyzer}>
          Run Analysis
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">Analysis History</h3>
        <span className="text-xs text-muted-foreground">{reports.length} total</span>
      </div>
      <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
        {reports.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
    </div>
  );
};

export default ReportsList;
