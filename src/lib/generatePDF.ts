import jsPDF from "jspdf";

interface ReportData {
  city: string;
  aqi: number;
  pollution_level: string;
  risk_level: string;
  risk_percentage: number;
  age?: number;
  health_condition?: string;
  best_time_to_go_out?: string;
  mask_recommendation?: string;
  dos_list?: string[];
  donts_list?: string[];
  pollutants?: { name: string; value: number; unit: string; status: string }[];
  health_advice?: string[];
  analyzed_at: string;
}

export const generateHealthReportPDF = (
  reports: ReportData[],
  reportType: "daily" | "weekly" | "monthly",
  userName?: string
) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let yPos = 20;

  // Helper function to add new page if needed
  const checkNewPage = (neededSpace: number) => {
    if (yPos + neededSpace > 270) {
      doc.addPage();
      yPos = 20;
    }
  };

  // Title
  doc.setFillColor(34, 139, 34); // Green
  doc.rect(0, 0, pageWidth, 40, "F");
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("AI-Based Air Pollution Health Report", pageWidth / 2, 18, { align: "center" });
  
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  const reportTitle = `${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Analysis Report`;
  doc.text(reportTitle, pageWidth / 2, 30, { align: "center" });

  yPos = 50;

  // User info
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(11);
  if (userName) {
    doc.text(`Generated for: ${userName}`, 20, yPos);
    yPos += 7;
  }
  doc.text(`Report Date: ${new Date().toLocaleDateString("en-IN", { 
    weekday: "long", 
    year: "numeric", 
    month: "long", 
    day: "numeric" 
  })}`, 20, yPos);
  yPos += 7;
  doc.text(`Total Analyses: ${reports.length}`, 20, yPos);
  yPos += 15;

  // Summary section
  if (reports.length > 0) {
    doc.setFillColor(240, 248, 255);
    doc.rect(15, yPos - 5, pageWidth - 30, 35, "F");
    
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Summary", 20, yPos + 5);
    
    const avgAqi = Math.round(reports.reduce((sum, r) => sum + r.aqi, 0) / reports.length);
    const avgRisk = Math.round(reports.reduce((sum, r) => sum + r.risk_percentage, 0) / reports.length);
    const highRiskDays = reports.filter(r => r.risk_level === "High").length;
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    yPos += 12;
    doc.text(`Average AQI: ${avgAqi}`, 25, yPos);
    doc.text(`Average Risk: ${avgRisk}%`, 80, yPos);
    doc.text(`High Risk Days: ${highRiskDays}`, 140, yPos);
    yPos += 8;
    doc.text(`Most Analyzed City: ${reports[0]?.city || "N/A"}`, 25, yPos);
    yPos += 25;
  }

  // Individual reports
  reports.forEach((report, index) => {
    checkNewPage(80);
    
    // Report header
    const riskColor = report.risk_level === "High" ? [220, 53, 69] : 
                      report.risk_level === "Medium" ? [255, 193, 7] : [40, 167, 69];
    
    doc.setFillColor(riskColor[0], riskColor[1], riskColor[2]);
    doc.rect(15, yPos - 3, pageWidth - 30, 8, "F");
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    const reportDate = new Date(report.analyzed_at).toLocaleDateString("en-IN");
    doc.text(`Analysis #${index + 1} - ${report.city} - ${reportDate}`, 20, yPos + 2);
    yPos += 12;

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");

    // Key metrics
    doc.text(`AQI: ${report.aqi} (${report.pollution_level})`, 20, yPos);
    yPos += 6;
    doc.text(`Risk Level: ${report.risk_level} (${report.risk_percentage}%)`, 20, yPos);
    yPos += 6;
    
    if (report.age && report.health_condition) {
      doc.text(`Profile: Age ${report.age}, Condition: ${report.health_condition}`, 20, yPos);
      yPos += 6;
    }
    
    if (report.best_time_to_go_out) {
      doc.text(`Best Time to Go Out: ${report.best_time_to_go_out}`, 20, yPos);
      yPos += 6;
    }
    
    if (report.mask_recommendation) {
      doc.text(`Mask: ${report.mask_recommendation}`, 20, yPos);
      yPos += 6;
    }

    // Pollutants
    if (report.pollutants && report.pollutants.length > 0) {
      checkNewPage(15);
      doc.setFont("helvetica", "bold");
      doc.text("Pollutants:", 20, yPos);
      yPos += 5;
      doc.setFont("helvetica", "normal");
      const pollutantText = report.pollutants.map(p => `${p.name}: ${p.value}${p.unit}`).join(" | ");
      doc.text(pollutantText, 25, yPos);
      yPos += 8;
    }

    // Health advice
    if (report.health_advice && report.health_advice.length > 0) {
      checkNewPage(20);
      doc.setFont("helvetica", "bold");
      doc.text("Health Recommendations:", 20, yPos);
      yPos += 5;
      doc.setFont("helvetica", "normal");
      report.health_advice.slice(0, 3).forEach(advice => {
        checkNewPage(6);
        const lines = doc.splitTextToSize(`• ${advice}`, pageWidth - 45);
        doc.text(lines, 25, yPos);
        yPos += lines.length * 5;
      });
      yPos += 3;
    }

    yPos += 10;
  });

  // Footer
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text(
      "AI-Based Air Pollution Health & Risk Advisor | College Project by Rohit Vishwakarma",
      pageWidth / 2,
      285,
      { align: "center" }
    );
    doc.text(`Page ${i} of ${pageCount}`, pageWidth - 20, 285, { align: "right" });
  }

  // Save
  const fileName = `AirHealth_${reportType}_Report_${new Date().toISOString().split("T")[0]}.pdf`;
  doc.save(fileName);
};
