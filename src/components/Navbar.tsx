import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Wind, User, LayoutDashboard } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const Navbar = () => {
  const { user, loading } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all ${isScrolled ? "bg-background/95 backdrop-blur border-b shadow-sm" : ""}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <a href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Wind className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold">AirHealth AI</span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            <button onClick={() => scrollToSection("analyzer")} className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-muted">
              Analyzer
            </button>
            <button onClick={() => scrollToSection("features")} className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-muted">
              Features
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2">
            {!loading && (
              user ? (
                <a href="/dashboard">
                  <Button size="sm">
                    <LayoutDashboard className="w-4 h-4 mr-1" />
                    Dashboard
                  </Button>
                </a>
              ) : (
                <>
                  <a href="/auth">
                    <Button variant="outline" size="sm">
                      <User className="w-4 h-4 mr-1" />
                      Login
                    </Button>
                  </a>
                  <Button size="sm" onClick={() => scrollToSection("analyzer")}>
                    Check Air Quality
                  </Button>
                </>
              )
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-md hover:bg-muted"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-b">
          <div className="container mx-auto px-4 py-3 space-y-2">
            <button onClick={() => scrollToSection("analyzer")} className="block w-full text-left px-3 py-2 rounded-md hover:bg-muted">
              Analyzer
            </button>
            <button onClick={() => scrollToSection("features")} className="block w-full text-left px-3 py-2 rounded-md hover:bg-muted">
              Features
            </button>
            {user ? (
              <a href="/dashboard" className="block">
                <Button className="w-full">Dashboard</Button>
              </a>
            ) : (
              <a href="/auth" className="block">
                <Button className="w-full">Login / Sign Up</Button>
              </a>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
