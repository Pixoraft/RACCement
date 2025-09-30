import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import TrustIndicators from "@/components/trust-indicators";
import CompanyHighlights from "@/components/company-highlights";
import ServicesOverview from "@/components/services-overview";
import WhyChooseUs from "@/components/why-choose-us";
import SiteGallery from "@/components/site-gallery";
import Footer from "@/components/footer";
import { useEffect, useState } from "react";
import { ArrowUp, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLocation } from "wouter";

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.pageYOffset > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <TrustIndicators />
        <CompanyHighlights />
        <ServicesOverview />
        <WhyChooseUs />
        <SiteGallery />
        
        {/* Premium CTA Section */}
        <section className="py-20 bg-gradient-to-br from-primary via-primary/95 to-primary/90">
          <div className="container mx-auto px-6">
            <Card className="border-0 bg-white/95 backdrop-blur-sm shadow-2xl">
              <CardContent className="p-12 lg:p-16">
                <div className="text-center max-w-4xl mx-auto">
                  <div className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-6" data-testid="badge-cta-tag">
                    Ready to Build Your Dream?
                  </div>
                  <h2 className="text-4xl lg:text-5xl font-serif font-bold text-foreground mb-6" data-testid="text-cta-title">
                    Let's Bring Your Vision to Life
                  </h2>
                  <p className="text-xl text-muted-foreground mb-10 leading-relaxed" data-testid="text-cta-description">
                    Get in touch with our team of experts today. We're here to answer your questions, provide detailed quotes, and help you make the best decision for your construction project.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-10">
                    <Card className="border-2 border-accent/20 bg-accent/5 hover:shadow-lg transition-all">
                      <CardContent className="p-6 text-center">
                        <Phone className="w-10 h-10 text-accent mx-auto mb-4" />
                        <div className="font-semibold text-foreground mb-2">Call Us Directly</div>
                        <div className="text-muted-foreground text-sm mb-4">Speak with our team</div>
                        <a href="tel:+911234567890" className="text-accent font-semibold hover:underline" data-testid="link-phone">
                          +91 123 456 7890
                        </a>
                      </CardContent>
                    </Card>
                    
                    <Card className="border-2 border-accent/20 bg-accent/5 hover:shadow-lg transition-all">
                      <CardContent className="p-6 text-center">
                        <Mail className="w-10 h-10 text-accent mx-auto mb-4" />
                        <div className="font-semibold text-foreground mb-2">Email Inquiry</div>
                        <div className="text-muted-foreground text-sm mb-4">Get detailed information</div>
                        <a href="mailto:info@racconcretes.com" className="text-accent font-semibold hover:underline" data-testid="link-email">
                          info@racconcretes.com
                        </a>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <Button
                    onClick={() => setLocation("/contact")}
                    data-testid="button-cta-contact"
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 px-12 py-6 text-lg shadow-xl hover:shadow-2xl transition-all"
                  >
                    Request a Free Quote
                  </Button>
                  
                  <p className="text-sm text-muted-foreground mt-6" data-testid="text-cta-note">
                    Trusted by hundreds of clients across India • ISO Certified • 35+ Years of Excellence
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
      
      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        data-testid="button-scroll-to-top"
        className={`fixed bottom-8 right-8 w-12 h-12 bg-accent text-accent-foreground rounded-full shadow-lg hover:bg-accent/90 transition-all duration-300 ${
          showScrollTop ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <ArrowUp className="w-5 h-5 mx-auto" />
      </button>
    </div>
  );
}
