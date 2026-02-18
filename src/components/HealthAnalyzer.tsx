import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Activity, MapPin, Save, LogIn, Loader2, Wind, CheckCircle, XCircle, Clock, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import RiskMeter from "@/components/analyzer/RiskMeter";
import PollutantCards from "@/components/analyzer/PollutantCards";
import ForecastChart from "@/components/analyzer/ForecastChart";
import ExposureChart from "@/components/analyzer/ExposureChart";
import HealthScoreCard from "@/components/analyzer/HealthScoreCard";
import { indianStatesAndCities, healthConditions, allStates } from "@/lib/indianStatesAndCities";
import { calculateRisk, type AnalysisResult } from "@/lib/riskCalculator";

interface AQIData {
  city: string;
  stationName: string;
  aqi: number;
  pollutionLevel: string;
  dominantPollutant: string;
  pollutants: { name: string; value: number; unit: string; status: string }[];
  timestamp: string;
  forecast: { date: string; avgAqi: number; minAqi: number; maxAqi: number }[];
  isSimulated?: boolean;
}

const HealthAnalyzer = () => {
  const { user } = useAuth();
  const [state, setState] = useState("Delhi");
  const [city, setCity] = useState("Delhi");
  const [age, setAge] = useState("");
  const [ageError, setAgeError] = useState<string | null>(null);
  const [selectedConditions, setSelectedConditions] = useState<string[]>(["normal"]);
  const [exposureHours, setExposureHours] = useState("2");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const availableCities = indianStatesAndCities[state] || [];

  useEffect(() => {
    if (user) loadProfile();
  }, [user]);

  useEffect(() => {
    // Reset city when state changes
    if (availableCities.length > 0 && !availableCities.includes(city)) {
      setCity(availableCities[0]);
    }
  }, [state]);

  const loadProfile = async () => {
    try {
      const { data } = await supabase
        .from("profiles")
        .select("city, age, health_condition")
        .eq("user_id", user?.id)
        .maybeSingle();

      if (data) {
        if (data.city) setCity(data.city);
        if (data.age) setAge(data.age.toString());
        if (data.health_condition) setSelectedConditions([data.health_condition]);
      }
    } catch (err) {
      console.error("Error loading profile:", err);
    }
  };

  const validateAge = (value: string): boolean => {
    const num = parseInt(value);
    if (!value || isNaN(num) || num <= 0 || num > 120) {
      setAgeError("Invalid age. Please enter a valid age (1-120).");
      return false;
    }
    setAgeError(null);
    return true;
  };

  const handleAgeChange = (value: string) => {
    setAge(value);
    if (value) validateAge(value);
    else setAgeError(null);
  };

  const toggleCondition = (value: string) => {
    if (value === "normal") {
      setSelectedConditions(["normal"]);
      return;
    }
    setSelectedConditions(prev => {
      const filtered = prev.filter(c => c !== "normal");
      if (filtered.includes(value)) {
        const result = filtered.filter(c => c !== value);
        return result.length === 0 ? ["normal"] : result;
      }
      return [...filtered, value];
    });
  };

  const analyzeRisk = async () => {
    if (!city || !age || selectedConditions.length === 0) {
      toast.error("Please fill all fields");
      return;
    }
    if (!validateAge(age)) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke("fetch-aqi", {
        body: { city },
      });

      if (fnError || data?.error) {
        throw new Error(data?.message || fnError?.message || "Failed to fetch AQI data");
      }

      const aqiData = data as AQIData;
      const riskData = calculateRisk(aqiData, parseInt(age), selectedConditions, parseFloat(exposureHours) || 0);
      setResult({ ...aqiData, ...riskData });
    } catch (err: any) {
      console.error("Error analyzing:", err);
      setError(err.message || "Failed to analyze. Please try again.");
      toast.error("Failed to fetch real-time data");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const saveReport = async () => {
    if (!user || !result) return;

    setIsSaving(true);
    try {
      const { error } = await supabase.from("analysis_reports").insert({
        user_id: user.id,
        city: result.city,
        aqi: result.aqi,
        pollution_level: result.pollutionLevel,
        risk_level: result.riskLevel,
        risk_percentage: Math.round(result.riskPercentage),
        age: parseInt(age) || null,
        health_condition: selectedConditions.join(","),
        best_time_to_go_out: result.bestTimeToGoOut,
        mask_recommendation: result.maskRecommendation,
        dos_list: result.dosList,
        donts_list: result.dontsList,
        pollutants: result.pollutants,
        future_prediction: result.forecast,
        health_advice: result.healthAdvice,
        exposure_hours: parseFloat(exposureHours) || null,
      });

      if (error) throw error;
      toast.success("Report saved to your dashboard!");
    } catch (err) {
      console.error("Error saving report:", err);
      toast.error("Failed to save report");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section id="analyzer" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">
            Real-Time Health Risk <span className="gradient-text">Analyzer</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get personalized health risk assessment using live air quality data from monitoring stations across India
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-5 gap-6">
          {/* Input Form */}
          <div className="lg:col-span-2 space-y-4">
            <div className="card-simple p-6">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Your Details
              </h3>

              <div className="space-y-4">
                {/* State */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" /> State
                  </Label>
                  <Select value={state} onValueChange={setState}>
                    <SelectTrigger><SelectValue placeholder="Select state" /></SelectTrigger>
                    <SelectContent className="max-h-60">
                      {allStates.map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* City */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" /> City
                  </Label>
                  <Select value={city} onValueChange={setCity}>
                    <SelectTrigger><SelectValue placeholder="Select city" /></SelectTrigger>
                    <SelectContent>
                      {availableCities.map((c) => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Age with validation */}
                <div className="space-y-2">
                  <Label>Age</Label>
                  <Input
                    type="number"
                    placeholder="e.g., 25"
                    value={age}
                    onChange={(e) => handleAgeChange(e.target.value)}
                    className={ageError ? "border-destructive" : ""}
                  />
                  {ageError && (
                    <p className="text-xs text-destructive flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> {ageError}
                    </p>
                  )}
                </div>

                {/* Exposure Hours */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" /> Hours Spent Outside (daily)
                  </Label>
                  <Input
                    type="number"
                    min="0"
                    max="24"
                    step="0.5"
                    placeholder="e.g., 4"
                    value={exposureHours}
                    onChange={(e) => setExposureHours(e.target.value)}
                  />
                </div>

                {/* Health Conditions - Multi-select */}
                <div className="space-y-2">
                  <Label>Health Conditions (select all that apply)</Label>
                  <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto border rounded-md p-3 bg-background">
                    {healthConditions.map((condition) => (
                      <label
                        key={condition.value}
                        className="flex items-center gap-2 text-sm cursor-pointer hover:bg-muted/50 rounded px-1 py-0.5"
                      >
                        <Checkbox
                          checked={selectedConditions.includes(condition.value)}
                          onCheckedChange={() => toggleCondition(condition.value)}
                        />
                        {condition.label}
                      </label>
                    ))}
                  </div>
                </div>

                <Button className="w-full" onClick={analyzeRisk} disabled={!city || !age || !!ageError || isAnalyzing}>
                  {isAnalyzing ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Fetching Live Data...</>
                  ) : (
                    <><Activity className="w-4 h-4" /> Analyze My Risk</>
                  )}
                </Button>

                {!user && (
                  <p className="text-xs text-center text-muted-foreground">
                    <a href="/auth" className="text-primary hover:underline">Sign in</a> to save reports
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">Analysis Results</h3>
              {result && (
                <div className="flex gap-2">
                  {user ? (
                    <Button variant="outline" size="sm" onClick={saveReport} disabled={isSaving}>
                      {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 mr-1" />}
                      Save Report
                    </Button>
                  ) : (
                    <a href="/auth">
                      <Button variant="outline" size="sm">
                        <LogIn className="w-4 h-4 mr-1" /> Login to Save
                      </Button>
                    </a>
                  )}
                </div>
              )}
            </div>

            {error && (
              <div className="p-4 bg-destructive/10 text-destructive rounded-lg text-sm">{error}</div>
            )}

            {!result && !error ? (
              <div className="card-simple h-80 flex items-center justify-center text-center">
                <div className="text-muted-foreground">
                  <Wind className="w-16 h-16 mx-auto mb-3 opacity-20" />
                  <p className="font-medium">Enter your details to get started</p>
                  <p className="text-sm opacity-70">Live AQI data from monitoring stations</p>
                </div>
              </div>
            ) : result && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={result.city + result.timestamp}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="space-y-4"
                >
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
                    <RiskMeter
                      riskLevel={result.riskLevel}
                      riskPercentage={result.riskPercentage}
                      aqi={result.aqi}
                      city={result.city}
                      pollutionLevel={result.pollutionLevel}
                      bestTimeToGoOut={result.bestTimeToGoOut}
                      maskRecommendation={result.maskRecommendation}
                      stationName={result.stationName}
                      exposureHours={result.exposureHours}
                      exposureIndex={result.exposureIndex}
                    />
                  </motion.div>

                  {/* Health Score Card */}
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.12 }}>
                    <HealthScoreCard
                      riskPercentage={result.riskPercentage}
                      riskLevel={result.riskLevel}
                      aqi={result.aqi}
                      city={result.city}
                      exposureHours={result.exposureHours}
                      conditions={result.selectedConditions}
                      age={parseInt(age) || 25}
                    />
                  </motion.div>

                  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card-simple p-5">
                    <ExposureChart
                      aqi={result.aqi}
                      exposureHours={result.exposureHours}
                      riskPercentage={result.riskPercentage}
                      riskLevel={result.riskLevel}
                    />
                  </motion.div>

                  {result.pollutants.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card-simple p-5">
                      <PollutantCards pollutants={result.pollutants} />
                    </motion.div>
                  )}

                  {result.forecast.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card-simple p-5">
                      <ForecastChart forecast={result.forecast} />
                    </motion.div>
                  )}

                  {/* Do's and Don'ts */}
                  <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="grid md:grid-cols-2 gap-4">
                    <div className="card-simple p-4 border-l-4 border-l-green-500">
                      <h4 className="font-semibold text-sm mb-3 flex items-center gap-1.5 text-green-700 dark:text-green-400">
                        <CheckCircle className="w-4 h-4" /> DO's
                      </h4>
                      <ul className="space-y-2">
                        {result.dosList.map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-green-500 mt-0.5 shrink-0">✓</span> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="card-simple p-4 border-l-4 border-l-red-500">
                      <h4 className="font-semibold text-sm mb-3 flex items-center gap-1.5 text-red-700 dark:text-red-400">
                        <XCircle className="w-4 h-4" /> DON'Ts
                      </h4>
                      <ul className="space-y-2">
                        {result.dontsList.map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-red-500 mt-0.5 shrink-0">✗</span> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>

                  {result.healthAdvice.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="card-simple p-4">
                      <h4 className="font-semibold text-sm mb-3">💡 Health Recommendations</h4>
                      <ul className="space-y-2">
                        {result.healthAdvice.map((advice, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-0.5 shrink-0">•</span> {advice}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}

                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-xs text-muted-foreground text-center py-2">
                    {result.isSimulated && <span className="text-yellow-600 font-medium">(Simulated Data) </span>}
                    📍 {result.stationName} • {new Date(result.timestamp).toLocaleString("en-IN")}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthAnalyzer;
