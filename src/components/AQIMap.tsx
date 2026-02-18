import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

// Simplified India map city positions (approximate x,y percentages on a rectangular India outline)
const cityPositions: Record<string, { x: number; y: number }> = {
  Delhi: { x: 48, y: 28 },
  Mumbai: { x: 30, y: 55 },
  Bangalore: { x: 42, y: 75 },
  Chennai: { x: 52, y: 75 },
  Kolkata: { x: 68, y: 45 },
  Hyderabad: { x: 45, y: 62 },
  Pune: { x: 33, y: 58 },
  Ahmedabad: { x: 28, y: 42 },
  Lucknow: { x: 52, y: 32 },
  Jaipur: { x: 38, y: 32 },
  Kanpur: { x: 52, y: 35 },
  Patna: { x: 62, y: 35 },
  Bhopal: { x: 42, y: 42 },
  Varanasi: { x: 56, y: 35 },
  Chandigarh: { x: 44, y: 22 },
  Guwahati: { x: 78, y: 32 },
  Bhubaneswar: { x: 60, y: 52 },
  Kochi: { x: 38, y: 82 },
  Thiruvananthapuram: { x: 38, y: 88 },
  Ranchi: { x: 62, y: 42 },
  Dehradun: { x: 46, y: 22 },
  Amritsar: { x: 40, y: 20 },
  Srinagar: { x: 40, y: 12 },
  Shimla: { x: 44, y: 20 },
  Visakhapatnam: { x: 55, y: 58 },
  Coimbatore: { x: 40, y: 78 },
  Nagpur: { x: 46, y: 48 },
  Indore: { x: 38, y: 42 },
  Raipur: { x: 52, y: 48 },
};

const defaultCities = [
  "Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata",
  "Hyderabad", "Lucknow", "Jaipur", "Patna", "Pune",
  "Bhopal", "Varanasi", "Guwahati", "Kochi", "Nagpur",
];

interface CityAQI {
  city: string;
  aqi: number;
  pollutionLevel: string;
}

const getAqiColor = (aqi: number) => {
  if (aqi <= 50) return "hsl(142, 76%, 45%)";
  if (aqi <= 100) return "hsl(47, 96%, 53%)";
  if (aqi <= 150) return "hsl(30, 95%, 53%)";
  if (aqi <= 200) return "hsl(15, 90%, 50%)";
  if (aqi <= 300) return "hsl(0, 84%, 50%)";
  return "hsl(280, 67%, 45%)";
};

const getAqiGlow = (aqi: number) => {
  if (aqi <= 50) return "0 0 8px hsl(142, 76%, 45%, 0.5)";
  if (aqi <= 100) return "0 0 8px hsl(47, 96%, 53%, 0.5)";
  if (aqi <= 150) return "0 0 8px hsl(30, 95%, 53%, 0.5)";
  return "0 0 12px hsl(0, 84%, 50%, 0.6)";
};

const AQIMap = () => {
  const [cityData, setCityData] = useState<CityAQI[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  useEffect(() => {
    fetchAllCities();
  }, []);

  const fetchAllCities = async () => {
    try {
      const results = await Promise.all(
        defaultCities.map(async (city) => {
          try {
            const { data } = await supabase.functions.invoke("fetch-aqi", {
              body: { city },
            });
            return { city, aqi: data?.aqi || 0, pollutionLevel: data?.pollutionLevel || "Unknown" };
          } catch {
            return { city, aqi: Math.round(50 + Math.random() * 200), pollutionLevel: "Simulated" };
          }
        })
      );
      setCityData(results);
    } catch (err) {
      console.error("Error fetching map data:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-3">
            Live AQI <span className="gradient-text">Map</span>
          </h2>
          <div className="flex items-center justify-center h-64">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-3">
            Live AQI <span className="gradient-text">Map</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real-time air quality across major Indian cities
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Map container */}
          <div className="relative card-simple p-6 rounded-2xl overflow-hidden" style={{ aspectRatio: "4/5" }}>
            {/* India outline (simplified SVG path) */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-10">
              <path
                d="M40 8 L48 5 L52 8 L55 12 L50 15 L48 20 L44 18 L40 20 L38 25 L42 28 L50 26 L55 28 L60 25 L65 28 L70 32 L75 30 L80 35 L78 40 L72 42 L68 45 L70 50 L65 55 L60 52 L58 58 L55 62 L52 68 L54 72 L52 78 L48 82 L42 85 L38 90 L35 85 L37 80 L35 75 L32 70 L30 65 L28 58 L25 52 L28 48 L30 42 L28 38 L25 35 L28 30 L32 28 L35 22 L38 18 L40 12 Z"
                fill="currentColor"
                className="text-primary"
              />
            </svg>

            {/* City dots */}
            {cityData.map((cd, i) => {
              const pos = cityPositions[cd.city];
              if (!pos) return null;
              const isHovered = hoveredCity === cd.city;

              return (
                <motion.div
                  key={cd.city}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="absolute cursor-pointer"
                  style={{ left: `${pos.x}%`, top: `${pos.y}%`, transform: "translate(-50%, -50%)" }}
                  onMouseEnter={() => setHoveredCity(cd.city)}
                  onMouseLeave={() => setHoveredCity(null)}
                >
                  {/* Pulse ring */}
                  <div
                    className="absolute inset-0 rounded-full animate-ping"
                    style={{
                      backgroundColor: getAqiColor(cd.aqi),
                      opacity: 0.3,
                      width: isHovered ? 24 : 16,
                      height: isHovered ? 24 : 16,
                      margin: "auto",
                    }}
                  />
                  {/* Dot */}
                  <div
                    className="relative rounded-full transition-all duration-200"
                    style={{
                      width: isHovered ? 14 : 10,
                      height: isHovered ? 14 : 10,
                      backgroundColor: getAqiColor(cd.aqi),
                      boxShadow: getAqiGlow(cd.aqi),
                    }}
                  />
                  {/* Tooltip */}
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-card border border-border rounded-lg px-3 py-2 shadow-lg whitespace-nowrap z-10"
                    >
                      <div className="font-semibold text-sm">{cd.city}</div>
                      <div className="text-xs text-muted-foreground">
                        AQI: <span className="font-bold" style={{ color: getAqiColor(cd.aqi) }}>{cd.aqi}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">{cd.pollutionLevel}</div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {[
              { label: "Good (0-50)", color: "hsl(142, 76%, 45%)" },
              { label: "Moderate (51-100)", color: "hsl(47, 96%, 53%)" },
              { label: "Unhealthy (101-150)", color: "hsl(30, 95%, 53%)" },
              { label: "Very Unhealthy (151-200)", color: "hsl(15, 90%, 50%)" },
              { label: "Hazardous (201+)", color: "hsl(0, 84%, 50%)" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AQIMap;
