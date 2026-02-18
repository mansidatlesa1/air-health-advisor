import { healthConditions } from "./indianStatesAndCities";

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

export interface AnalysisResult extends AQIData {
  riskLevel: "Low" | "Medium" | "High" | "Severe";
  riskPercentage: number;
  healthAdvice: string[];
  dosList: string[];
  dontsList: string[];
  bestTimeToGoOut: string;
  maskRecommendation: string;
  exposureHours: number;
  exposureIndex: number;
  selectedConditions: string[];
}

export function calculateRisk(
  aqiData: AQIData,
  ageNum: number,
  conditions: string[],
  exposureHours: number
): Omit<AnalysisResult, keyof AQIData> {
  const aqi = aqiData.aqi;
  let riskScore = 0;

  // AQI contribution
  if (aqi > 300) riskScore += 45;
  else if (aqi > 200) riskScore += 35;
  else if (aqi > 150) riskScore += 25;
  else if (aqi > 100) riskScore += 15;
  else if (aqi > 50) riskScore += 8;

  // Health conditions contribution (sum of all selected)
  const conditionRisk = conditions.reduce((sum, cond) => {
    const found = healthConditions.find(h => h.value === cond);
    return sum + (found?.riskWeight || 0);
  }, 0);
  riskScore += Math.min(40, conditionRisk); // cap at 40

  // Age contribution
  if (ageNum > 65) riskScore += 15;
  else if (ageNum > 50) riskScore += 10;
  else if (ageNum < 5) riskScore += 20;
  else if (ageNum < 12) riskScore += 15;

  // Exposure hours contribution (0-24 hours mapped to 0-20 points)
  const exposureContribution = Math.min(20, (exposureHours / 12) * 20);
  riskScore += exposureContribution;

  // Exposure index = AQI * hours (simple cumulative measure)
  const exposureIndex = Math.round(aqi * exposureHours);

  const riskPercentage = Math.min(98, Math.max(3, riskScore));
  let riskLevel: "Low" | "Medium" | "High" | "Severe" = "Low";
  if (riskPercentage >= 75) riskLevel = "Severe";
  else if (riskPercentage >= 55) riskLevel = "High";
  else if (riskPercentage >= 30) riskLevel = "Medium";

  // Dynamic recommendations based on all factors
  const healthAdvice: string[] = [];
  const dosList: string[] = [];
  const dontsList: string[] = [];

  const isChild = ageNum < 12;
  const isElderly = ageNum > 60;
  const hasRespiratoryIssue = conditions.some(c => ["asthma", "copd", "bronchitis", "lung_infection", "pneumonia"].includes(c));
  const hasHeartIssue = conditions.some(c => ["heart", "hypertension"].includes(c));
  const isPregnant = conditions.includes("pregnancy");
  const highExposure = exposureHours > 6;

  if (riskLevel === "Severe") {
    healthAdvice.push("CRITICAL: Air quality is extremely dangerous. Avoid all outdoor activity.");
    if (hasRespiratoryIssue) healthAdvice.push("Keep rescue medication accessible. Consider visiting a doctor.");
    if (isPregnant) healthAdvice.push("Pregnancy at high risk — stay indoors with air purification.");
    dosList.push("Stay indoors with air purifier on maximum");
    dosList.push("Seal windows and doors");
    dosList.push("Use N95/N99 mask if stepping out is unavoidable");
    dosList.push("Drink warm water and eat antioxidant-rich foods");
    dosList.push("Monitor oxygen levels if you have a pulse oximeter");
    dontsList.push("Absolutely no outdoor exercise or sports");
    dontsList.push("Do not open windows or doors");
    dontsList.push("Avoid cooking with gas — use electric if possible");
    dontsList.push("Do not let children or elderly go outside");
  } else if (riskLevel === "High") {
    healthAdvice.push("Air quality is hazardous for your profile. Minimize outdoor time.");
    if (isChild) healthAdvice.push("Children are especially vulnerable — keep indoors.");
    if (isElderly) healthAdvice.push("Elderly individuals should avoid all outdoor exertion.");
    if (hasRespiratoryIssue) healthAdvice.push("Keep inhaler/medication readily available.");
    dosList.push("Limit outdoor time to under 1 hour");
    dosList.push("Wear N95 mask when outside");
    dosList.push("Run air purifier indoors");
    dosList.push("Stay hydrated and consume vitamin C-rich foods");
    dontsList.push("Avoid outdoor exercise entirely");
    dontsList.push("Do not open windows during peak pollution hours");
    dontsList.push("Avoid areas near heavy traffic or construction");
  } else if (riskLevel === "Medium") {
    healthAdvice.push("Air quality is moderate. Sensitive groups should take precautions.");
    if (highExposure) healthAdvice.push(`With ${exposureHours}h outdoor exposure, consider reducing time outside.`);
    dosList.push("Limit outdoor exposure to 2-3 hours");
    dosList.push("Wear a mask during peak traffic hours (8-10 AM, 5-8 PM)");
    dosList.push("Monitor symptoms — coughing, eye irritation, breathlessness");
    dosList.push("Exercise indoors when possible");
    dontsList.push("Avoid strenuous outdoor exercise during peak hours");
    dontsList.push("Don't jog or cycle near busy roads");
    if (isChild) dontsList.push("Don't let children play outdoors for extended periods");
  } else {
    healthAdvice.push("Air quality is acceptable. Normal activities are safe for most people.");
    if (hasRespiratoryIssue) healthAdvice.push("Even at low AQI, carry your medication as a precaution.");
    dosList.push("Enjoy outdoor activities freely");
    dosList.push("Morning walks and exercise are recommended");
    dosList.push("Keep monitoring AQI for sudden changes");
    dosList.push("Stay hydrated during outdoor activities");
    dontsList.push("Don't ignore sudden changes in air quality");
    dontsList.push("Don't exercise near industrial areas even in good AQI");
  }

  // Exposure-specific advice
  if (highExposure && aqi > 100) {
    dosList.push("Take 15-min indoor breaks every 2 hours of outdoor time");
    healthAdvice.push(`Your ${exposureHours}h exposure at AQI ${aqi} results in high cumulative exposure (${exposureIndex} units).`);
  }

  const currentHour = new Date().getHours();
  let bestTimeToGoOut = "Early morning (5-7 AM) or after sunset (7-9 PM)";
  if (aqi <= 50) bestTimeToGoOut = "Anytime — air quality is good";
  else if (aqi > 300) bestTimeToGoOut = "Avoid going out entirely today";
  else if (currentHour < 7) bestTimeToGoOut = "Now is acceptable (before traffic peaks)";
  else if (currentHour >= 20) bestTimeToGoOut = "Now is acceptable (traffic has reduced)";

  const maskRecommendation =
    riskLevel === "Severe" ? "N95/N99 mask mandatory — do not go out without one" :
    riskLevel === "High" ? "N95 mask mandatory for any outdoor activity" :
    riskLevel === "Medium" ? "N95 recommended for extended outdoor time" :
    "Mask optional — carry one just in case";

  return {
    riskLevel, riskPercentage, healthAdvice, dosList, dontsList,
    bestTimeToGoOut, maskRecommendation, exposureHours, exposureIndex,
    selectedConditions: conditions,
  };
}
