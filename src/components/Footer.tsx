import { Wind, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Wind className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold">AirHealth AI</span>
          </div>
          
          <p className="text-sm text-muted-foreground text-center">
            AI-Based Air Pollution Health & Risk Advisor • Data from AQICN
          </p>
        </div>
      
      </div>
    </footer>
  );
};

export default Footer;
