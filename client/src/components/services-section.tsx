import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      title: "Concrete Blocks",
      description: "High-strength concrete blocks manufactured with German technology for superior construction quality.",
      image: "https://images.unsplash.com/photo-1593115057322-e94b77572f20?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Concrete blocks for construction",
    },
    {
      title: "Concrete Bricks",
      description: "Premium quality concrete bricks with zero moisture and superior compressive strength.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "High quality construction bricks",
    },
    {
      title: "Pavers",
      description: "Aesthetic and durable pavers designed to enhance outdoor living spaces and walkways.",
      image: "https://images.unsplash.com/photo-1592002103117-0be7b4d30e1b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Decorative stone pavers",
    },
    {
      title: "Bitumen Roads",
      description: "Professional bitumen road construction and surfacing with state-of-the-art equipment.",
      image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Fresh asphalt road construction",
    },
    {
      title: "Kerb Stones & Drains",
      description: "Precision-manufactured kerb stones and drainage solutions for urban infrastructure.",
      image: "https://images.unsplash.com/photo-1572991510709-4f0c6ecac5b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Concrete curb stones and drainage",
    },
    {
      title: "Precast Boundary Walls",
      description: "Ready-to-install precast boundary walls for residential and commercial properties.",
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Precast concrete boundary wall",
    },
  ];

  return (
    <section id="services" className="py-20 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-services-subtitle">
            Comprehensive concrete and construction solutions for all your building needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="service-card border border-border group">
              <CardContent className="p-8">
                <img
                  src={service.image}
                  alt={service.alt}
                  data-testid={`img-service-${index}`}
                  className="rounded-xl mb-6 w-full h-48 object-cover"
                />
                <h3 className="text-2xl font-bold text-foreground mb-4" data-testid={`text-service-${index}-title`}>
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6" data-testid={`text-service-${index}-description`}>
                  {service.description}
                </p>
                <Button
                  variant="ghost"
                  data-testid={`button-service-${index}-learn-more`}
                  className="text-primary font-semibold hover:text-primary/80 p-0 h-auto"
                >
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
