import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { generateHealthReportPDF } from "@/lib/generatePDF";
import { toast } from "sonner";
import { Wind, LogOut, Download, Shield, Loader2, Calendar, BarChart3, TrendingUp, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import StatsGrid from "@/components/dashboard/StatsGrid";
import OverviewCharts from "@/components/dashboard/OverviewCharts";
import ReportsList from "@/components/dashboard/ReportsList";

interface Profile {
  display_name: string | null;
  city: string | null;
  age: number | null;
  health_condition: string | null;
}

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

const indianCities = [
  "Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata",
  "Hyderabad", "Pune", "Ahmedabad", "Lucknow", "Jaipur",
  "Kanpur", "Nagpur", "Patna", "Indore", "Bhopal",
  "Varanasi", "Agra", "Chandigarh", "Gurgaon", "Noida",
  "Surat", "Visakhapatnam", "Coimbatore", "Kochi", "Thiruvananthapuram",
  "Guwahati", "Bhubaneswar", "Ranchi", "Dehradun", "Amritsar",
  "Jodhpur", "Raipur", "Mangalore", "Mysore", "Vijayawada",
  "Madurai", "Allahabad", "Meerut", "Faridabad", "Ghaziabad"
];

const Dashboard = () => {
  const { user, signOut, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [reports, setReports] = useState<AnalysisReport[]>([]);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingReports, setLoadingReports] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [generatingPDF, setGeneratingPDF] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const [displayName, setDisplayName] = useState("");
  const [city, setCity] = useState("");
  const [age, setAge] = useState("");
  const [healthCondition, setHealthCondition] = useState("");

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchProfile();
      fetchReports();
    }
  }, [user]);

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("user_id", user?.id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setProfile(data);
        setDisplayName(data.display_name || "");
        setCity(data.city || "Delhi");
        setAge(data.age?.toString() || "");
        setHealthCondition(data.health_condition || "normal");
      }
    } catch (err) {
      console.error("Error fetching profile:", err);
    } finally {
      setLoadingProfile(false);
    }
  };

  const fetchReports = async () => {
    try {
      const { data, error } = await supabase
        .from("analysis_reports")
        .select("*")
        .eq("user_id", user?.id)
        .order("analyzed_at", { ascending: false })
        .limit(100);

      if (error) throw error;

      const typedReports = (data || []).map(report => ({
        ...report,
        dos_list: report.dos_list as string[] | null,
        donts_list: report.donts_list as string[] | null,
        pollutants: report.pollutants as { name: string; value: number; unit: string; status: string }[] | null,
        health_advice: report.health_advice as string[] | null,
      }));

      setReports(typedReports);
    } catch (err) {
      console.error("Error fetching reports:", err);
    } finally {
      setLoadingReports(false);
    }
  };

  const updateProfile = async () => {
    setSavingProfile(true);
    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          display_name: displayName,
          city,
          age: age ? parseInt(age) : null,
          health_condition: healthCondition,
        })
        .eq("user_id", user?.id);

      if (error) throw error;
      toast.success("Profile updated!");
      fetchProfile();
    } catch (err) {
      toast.error("Failed to update profile");
    } finally {
      setSavingProfile(false);
    }
  };

  const generateReport = (type: "daily" | "weekly" | "monthly") => {
    setGeneratingPDF(true);
    const now = new Date();
    let filteredReports: AnalysisReport[];

    switch (type) {
      case "daily":
        filteredReports = reports.filter(r => new Date(r.analyzed_at).toDateString() === now.toDateString());
        break;
      case "weekly":
        filteredReports = reports.filter(r => new Date(r.analyzed_at) >= new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000));
        break;
      case "monthly":
        filteredReports = reports.filter(r => new Date(r.analyzed_at) >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000));
        break;
    }

    if (filteredReports.length === 0) {
      toast.error(`No analyses found for ${type} report`);
      setGeneratingPDF(false);
      return;
    }

    try {
      generateHealthReportPDF(
        filteredReports.map(r => ({
          ...r,
          best_time_to_go_out: r.best_time_to_go_out || undefined,
          mask_recommendation: r.mask_recommendation || undefined,
          age: r.age || undefined,
          health_condition: r.health_condition || undefined,
          dos_list: r.dos_list || undefined,
          donts_list: r.donts_list || undefined,
          pollutants: r.pollutants || undefined,
          health_advice: r.health_advice || undefined,
        })),
        type,
        profile?.display_name || undefined
      );
      toast.success(`${type} report downloaded!`);
    } catch (err) {
      toast.error("Failed to generate PDF");
    } finally {
      setGeneratingPDF(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  if (authLoading || loadingProfile) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const now = new Date();
  const todayReports = reports.filter(r => new Date(r.analyzed_at).toDateString() === now.toDateString());
  const weekReports = reports.filter(r => new Date(r.analyzed_at) >= new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000));
  const monthReports = reports.filter(r => new Date(r.analyzed_at) >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000));
  const avgRisk = reports.length > 0 ? Math.round(reports.reduce((sum, r) => sum + r.risk_percentage, 0) / reports.length) : 0;
  const avgAqi = reports.length > 0 ? Math.round(reports.reduce((sum, r) => sum + r.aqi, 0) / reports.length) : 0;
  const highRiskCount = reports.filter(r => r.risk_level === "High").length;
  const uniqueCities = new Set(reports.map(r => r.city)).size;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Wind className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold">AirHealth AI</span>
          </a>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden md:block">
              {profile?.display_name || user?.email}
            </span>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Page header */}
        <div>
          <h1 className="text-2xl font-bold">Health Dashboard</h1>
          <p className="text-muted-foreground text-sm">Track your air quality exposure and health risk history</p>
        </div>

        {/* Stats */}
        <StatsGrid
          totalReports={reports.length}
          avgAqi={avgAqi}
          avgRisk={avgRisk}
          todayCount={todayReports.length}
          highRiskCount={highRiskCount}
          citiesCount={uniqueCities}
        />

        {/* Tabs */}
        <Tabs defaultValue="overview" className="space-y-4" onValueChange={setActiveTab}>
          <TabsList className="bg-muted/50">
            <TabsTrigger value="overview">📊 Overview</TabsTrigger>
            <TabsTrigger value="reports">📋 Reports</TabsTrigger>
            <TabsTrigger value="download">📥 Download</TabsTrigger>
            <TabsTrigger value="profile">👤 Profile</TabsTrigger>
          </TabsList>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {/* Overview */}
              <TabsContent value="overview" forceMount={activeTab === "overview" ? true : undefined} className={activeTab !== "overview" ? "hidden" : ""}>
                <OverviewCharts reports={reports} />
              </TabsContent>

              {/* Reports */}
              <TabsContent value="reports" forceMount={activeTab === "reports" ? true : undefined} className={activeTab !== "reports" ? "hidden" : ""}>
                <ReportsList
                  reports={reports}
                  loading={loadingReports}
                  onNavigateToAnalyzer={() => navigate("/#analyzer")}
                />
              </TabsContent>

              {/* Download */}
              <TabsContent value="download" forceMount={activeTab === "download" ? true : undefined} className={activeTab !== "download" ? "hidden" : ""}>
                <div className="card-simple p-6">
                  <h3 className="font-semibold mb-1">Download PDF Reports</h3>
                  <p className="text-xs text-muted-foreground mb-5">Generate comprehensive health reports for your records</p>

                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      { type: "daily" as const, icon: Calendar, color: "text-primary", count: todayReports.length, desc: "Today's analyses" },
                      { type: "weekly" as const, icon: BarChart3, color: "text-blue-600", count: weekReports.length, desc: "Last 7 days" },
                      { type: "monthly" as const, icon: TrendingUp, color: "text-orange-600", count: monthReports.length, desc: "Last 30 days" },
                    ].map(({ type, icon: Icon, color, count, desc }, i) => (
                      <motion.div
                        key={type}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1, duration: 0.3 }}
                        className="border rounded-xl p-5 hover:shadow-soft transition-shadow"
                      >
                        <Icon className={`w-8 h-8 ${color} mb-3`} />
                        <h4 className="font-semibold capitalize">{type} Report</h4>
                        <p className="text-xs text-muted-foreground mb-1">{desc}</p>
                        <p className="text-xs text-muted-foreground mb-4">
                          <span className="font-medium text-foreground">{count}</span> analyses available
                        </p>
                        <Button
                          size="sm"
                          variant={type === "daily" ? "default" : "outline"}
                          className="w-full"
                          onClick={() => generateReport(type)}
                          disabled={generatingPDF || count === 0}
                        >
                          <Download className="w-4 h-4 mr-1" />
                          Download PDF
                        </Button>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              {/* Profile */}
              <TabsContent value="profile" forceMount={activeTab === "profile" ? true : undefined} className={activeTab !== "profile" ? "hidden" : ""}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="card-simple p-6 max-w-lg"
                >
                  <h3 className="font-semibold mb-1 flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Your Profile
                  </h3>
                  <p className="text-xs text-muted-foreground mb-5">Update your health details for accurate risk assessment</p>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <Label>Display Name</Label>
                      <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Your name" />
                    </div>

                    <div className="space-y-1.5">
                      <Label>Default City</Label>
                      <Select value={city} onValueChange={setCity}>
                        <SelectTrigger><SelectValue placeholder="Select city" /></SelectTrigger>
                        <SelectContent>
                          {indianCities.map((c) => (
                            <SelectItem key={c} value={c}>{c}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <Label>Age</Label>
                      <Input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Your age" />
                    </div>

                    <div className="space-y-1.5">
                      <Label>Health Condition</Label>
                      <Select value={healthCondition} onValueChange={setHealthCondition}>
                        <SelectTrigger><SelectValue placeholder="Select condition" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="normal">Healthy / Normal</SelectItem>
                          <SelectItem value="asthma">Asthma / Respiratory</SelectItem>
                          <SelectItem value="heart">Heart Condition</SelectItem>
                          <SelectItem value="elderly">Elderly (60+)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button className="w-full" onClick={updateProfile} disabled={savingProfile}>
                      {savingProfile ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Profile"}
                    </Button>
                  </div>
                </motion.div>
              </TabsContent>
            </motion.div>
          </AnimatePresence>
        </Tabs>
      </main>
    </div>
  );
};

export default Dashboard;
