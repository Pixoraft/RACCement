import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Truck, Hammer, Shield, Layers, Settings } from "lucide-react";
import { useLocation } from "wouter";

export default function ServicesOverview() {
  const [, setLocation] = useLocation();

  const services = [
    {
      icon: Building2,
      title: "Concrete Blocks",
      description: "High-strength concrete blocks manufactured with German technology for superior construction quality.",
      features: ["Zero Moisture", "High Compressive Strength", "German Technology"],
      color: "primary",
    },
    {
      icon: Layers,
      title: "Concrete Bricks",
      description: "Premium quality concrete bricks with zero moisture and superior compressive strength.",
      features: ["No Salt", "No Fly-Ash", "Uniformity"],
      color: "accent",
    },
    {
      icon: Settings,
      title: "Pavers",
      description: "Aesthetic and durable pavers designed to enhance outdoor living spaces and walkways.",
      features: ["No Treatment Required", "Enhanced Durability", "Aesthetic Appeal"],
      color: "green",
    },
    {
      icon: Truck,
      title: "Bitumen Roads",
      description: "Professional bitumen road construction and surfacing with state-of-the-art equipment.",
      features: ["Apollo Hot Mix Plant", "Drum & Batch Type", "Professional Installation"],
      color: "blue",
    },
    {
      icon: Hammer,
      title: "Kerb Stones & Drains",
      description: "Precision-manufactured kerb stones and drainage solutions for urban infrastructure.",
      features: ["Precision Manufacturing", "Urban Infrastructure", "Quality Assured"],
      color: "purple",
    },
    {
      icon: Shield,
      title: "Precast Boundary Walls",
      description: "Ready-to-install precast boundary walls for residential and commercial properties.",
      features: ["Ready-to-Install", "Residential & Commercial", "Durable Construction"],
      color: "indigo",
    },
  ];

  const colorClasses = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    green: "bg-green-100 text-green-600",
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    indigo: "bg-indigo-100 text-indigo-600",
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6" data-testid="text-services-overview-title">
            Complete Concrete Solutions
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-4xl mx-auto px-4" data-testid="text-services-overview-subtitle">
            From concrete blocks and bricks to bitumen roads and precast walls, RAC provides comprehensive construction solutions with German technology and 35+ years of expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8 mb-8 sm:mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="service-card border border-border group hover:border-primary/20">
                <CardContent className="p-5 sm:p-8">
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mb-4 sm:mb-6 ${colorClasses[service.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4" data-testid={`text-service-overview-${index}-title`}>
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed" data-testid={`text-service-overview-${index}-description`}>
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-4 sm:mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-xs sm:text-sm text-muted-foreground" data-testid={`text-service-overview-${index}-feature-${featureIndex}`}>
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2 sm:mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center px-4">
          <Button
            onClick={() => setLocation("/services")}
            data-testid="button-view-all-services"
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 sm:px-8 h-11 sm:h-12 text-base sm:text-lg w-full sm:w-auto"
          >
            View All Services <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}