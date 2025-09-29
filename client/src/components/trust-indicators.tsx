import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, MapPin, Star, CheckCircle, Users, Building, Calendar, HeartHandshake } from "lucide-react";
import { useLocation } from "wouter";

export default function TrustIndicators() {
  const [, setLocation] = useLocation();

  const trustStats = [
    {
      icon: Calendar,
      value: "35+",
      label: "Years in Business",
      description: "Established expertise since 1988",
    },
    {
      icon: Building,
      value: "1000+",
      label: "Projects Completed",
      description: "Residential & commercial success",
    },
    {
      icon: Users,
      value: "100%",
      label: "Client Satisfaction",
      description: "Committed to excellence",
    },
    {
      icon: CheckCircle,
      value: "ISO",
      label: "Certified Quality",
      description: "9001:2015 & 14001:2015",
    },
  ];

  const contactInfo = [
    {
      icon: Phone,
      label: "Call Now",
      value: "+91 9888599511",
      secondary: "+91 9988492000",
      action: "tel:+919888599511",
    },
    {
      icon: MapPin,
      label: "Visit Us",
      value: "Vill. Baupur, Adda Mandiala",
      secondary: "Jal-Hsr Road, Hosharpur-144105",
      action: "#location",
    },
  ];

  return (
    <section className="py-20 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-trust-title">
            Trusted by Builders Across Punjab
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto" data-testid="text-trust-subtitle">
            Three decades of delivering quality concrete solutions with German technology, ISO certifications, and unwavering commitment to client satisfaction.
          </p>
        </div>

        {/* Trust Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {trustStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border border-border text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-6 mx-auto">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="text-4xl font-bold text-foreground mb-2" data-testid={`text-trust-stat-${index}-value`}>
                    {stat.value}
                  </div>
                  <div className="text-lg font-semibold text-primary mb-2" data-testid={`text-trust-stat-${index}-label`}>
                    {stat.label}
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid={`text-trust-stat-${index}-description`}>
                    {stat.description}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Contact Action Section */}
        <Card className="bg-gradient-to-r from-accent to-orange-500 text-white border-0 overflow-hidden">
          <CardContent className="p-12 relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-24 -translate-x-24"></div>
            
            <div className="relative z-10">
              <div className="text-center mb-12">
                <HeartHandshake className="w-16 h-16 text-white mb-6 mx-auto" />
                <h3 className="text-4xl font-bold mb-4" data-testid="text-contact-cta-title">
                  Ready to Start Your Project?
                </h3>
                <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8" data-testid="text-contact-cta-subtitle">
                  Get in touch with our experts for a consultation and personalized quote. We're here to bring your construction vision to life with quality and precision.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {contactInfo.map((contact, index) => {
                  const Icon = contact.icon;
                  return (
                    <div key={index} className="bg-white/20 rounded-xl p-6 text-center">
                      <Icon className="w-12 h-12 text-white mb-4 mx-auto" />
                      <div className="font-semibold text-lg mb-2" data-testid={`text-contact-info-${index}-label`}>
                        {contact.label}
                      </div>
                      <div className="text-white/90 mb-1" data-testid={`text-contact-info-${index}-value`}>
                        {contact.value}
                      </div>
                      <div className="text-white/80 text-sm" data-testid={`text-contact-info-${index}-secondary`}>
                        {contact.secondary}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="text-center space-y-4">
                <Button
                  onClick={() => setLocation("/contact")}
                  data-testid="button-get-quote-cta"
                  size="lg"
                  className="bg-white text-accent hover:bg-white/90 px-8 py-4 text-lg font-semibold mr-4"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Get Free Quote
                </Button>
                <Button
                  onClick={() => setLocation("/services")}
                  data-testid="button-view-services-cta"
                  variant="outline"
                  size="lg"
                  className="border-2 border-white text-white hover:bg-white hover:text-accent px-8 py-4 text-lg font-semibold"
                >
                  View Services
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}