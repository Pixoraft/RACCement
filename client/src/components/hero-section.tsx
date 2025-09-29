import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Phone, Play } from "lucide-react";
import { useLocation } from "wouter";

export default function HeroSection() {
  const [, setLocation] = useLocation();

  const navigateToContact = () => {
    setLocation("/contact");
  };

  return (
    <section id="home" className="pt-24 pb-16 hero-gradient min-h-screen flex items-center">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <div className="flex items-center space-x-3 mb-6">
              <Badge className="iso-badge px-4 py-2 text-sm font-semibold" data-testid="badge-iso-certified">
                ISO 9001:2015 & ISO 14001:2015 Certified
              </Badge>
            </div>
            <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight tracking-wide" data-testid="text-hero-title">
              Setting The Standard In{" "}
              <span className="text-accent italic">Concrete Excellence</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 leading-relaxed" data-testid="text-hero-description">
              Rajiv Aggarwal & Co. - With over 35 years of unwavering commitment to quality, craftsmanship, and client satisfaction, we transform ideas into remarkable structures using cutting-edge German technology and premium quality materials. We build your dreams into reality for the long haul.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={navigateToContact}
                data-testid="button-get-quote"
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg"
              >
                <Phone className="mr-2 h-5 w-5" />
                Get Quote Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                data-testid="button-watch-story"
                className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Our Story
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/20">
              <div className="text-center" data-testid="stat-experience">
                <div className="text-3xl font-bold text-accent">35+</div>
                <div className="text-white/80 text-sm">Years Experience</div>
              </div>
              <div className="text-center" data-testid="stat-quality">
                <div className="text-3xl font-bold text-accent">100%</div>
                <div className="text-white/80 text-sm">Quality Assured</div>
              </div>
              <div className="text-center" data-testid="stat-support">
                <div className="text-3xl font-bold text-accent">ISO</div>
                <div className="text-white/80 text-sm">Certified</div>
              </div>
            </div>
          </div>
          
          <div className="animate-float">
            <img
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=800"
              alt="Modern construction site with concrete structures"
              data-testid="img-hero-construction"
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
