import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Droplets, Ban, Leaf, Shield, Building2, Truck, Hammer, Settings, Layers, Wrench } from "lucide-react";
import { useLocation } from "wouter";

export default function ServicesSection() {
  const [, setLocation] = useLocation();

  const services = [
    {
      icon: Building2,
      title: "Concrete Blocks",
      description: "High-strength concrete blocks manufactured with German Apollo Zenith ZN600 technology for superior construction quality and durability.",
      image: "https://images.unsplash.com/photo-1593115057322-e94b77572f20?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "RAC concrete blocks for construction",
      features: [
        "Zero Moisture - Increases paint durability",
        "High Compressive Strength - Increases building life",
        "Uniformity - Reduces labor costs & material wastage",
        "German Technology Manufacturing"
      ],
      applications: ["Residential Construction", "Commercial Buildings", "Industrial Structures"],
      badge: "German Tech",
      color: "primary"
    },
    {
      icon: Layers,
      title: "Concrete Bricks",
      description: "Premium quality concrete bricks with zero moisture, no salt, and superior compressive strength for long-lasting construction.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "RAC high quality construction bricks",
      features: [
        "No Salt - Prevents efflorescence (shora)",
        "No Fly-Ash - Absorbs less water & increases strength",
        "No Treatment Required - Termite & efflorescence safety",
        "Quality Assured Raw Materials"
      ],
      applications: ["Wall Construction", "Foundation Work", "Structural Elements"],
      badge: "Zero Moisture",
      color: "accent"
    },
    {
      icon: Settings,
      title: "Pavers",
      description: "Aesthetic and durable pavers designed to enhance outdoor living spaces, walkways, and landscaping with superior finish.",
      image: "https://images.unsplash.com/photo-1592002103117-0be7b4d30e1b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "RAC decorative concrete pavers",
      features: [
        "Aesthetically Superior Design",
        "Enhanced Outdoor Living Spaces",
        "Durable & Long-lasting",
        "Eco-friendly Production"
      ],
      applications: ["Driveways", "Walkways", "Patios & Gardens", "Commercial Spaces"],
      badge: "Aesthetic",
      color: "green"
    },
    {
      icon: Truck,
      title: "Bitumen Roads",
      description: "Professional bitumen road construction using Apollo Drum Type and Atlas Batch Type Hot Mix Plants for superior road surfacing.",
      image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "RAC bitumen road construction",
      features: [
        "Apollo Drum Type Hot Mix Plant",
        "Atlas Batch Type Hot Mix Plant",
        "Professional Installation",
        "State-of-the-art Equipment"
      ],
      applications: ["Highway Construction", "Urban Roads", "Industrial Access Roads"],
      badge: "Hot Mix Plants",
      color: "blue"
    },
    {
      icon: Hammer,
      title: "Kerb Stones & Drains",
      description: "Precision-manufactured kerb stones and advanced drainage solutions for comprehensive urban infrastructure development.",
      image: "https://images.unsplash.com/photo-1572991510709-4f0c6ecac5b8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "RAC kerb stones and drainage systems",
      features: [
        "Precision Manufacturing",
        "Urban Infrastructure Solutions",
        "Advanced Drainage Systems",
        "Quality Assured Materials"
      ],
      applications: ["Road Edges", "Drainage Systems", "Urban Planning", "Infrastructure Projects"],
      badge: "Infrastructure",
      color: "purple"
    },
    {
      icon: Shield,
      title: "Precast Boundary Walls",
      description: "Ready-to-install precast boundary walls for residential and commercial properties with superior strength and finish.",
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "RAC precast concrete boundary walls",
      features: [
        "Ready-to-Install Design",
        "Superior Strength & Durability",
        "Cost-effective Solution",
        "Quick Installation Process"
      ],
      applications: ["Residential Boundaries", "Commercial Properties", "Industrial Perimeters"],
      badge: "Ready Install",
      color: "indigo"
    },
  ];

  const colorClasses = {
    primary: "bg-primary/10 text-primary border-primary/20",
    accent: "bg-accent/10 text-accent border-accent/20",
    green: "bg-green-100 text-green-600 border-green-200",
    blue: "bg-blue-100 text-blue-600 border-blue-200",
    purple: "bg-purple-100 text-purple-600 border-purple-200",
    indigo: "bg-indigo-100 text-indigo-600 border-indigo-200",
  };

  const badgeClasses = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/10 text-accent",
    green: "bg-green-100 text-green-600",
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    indigo: "bg-indigo-100 text-indigo-600",
  };

  return (
    <section id="services" className="py-20 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20" data-testid="badge-services-intro">
            Complete Construction Solutions
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto" data-testid="text-services-subtitle">
            Comprehensive concrete and construction solutions with German technology, ISO-certified quality, and 35+ years of construction expertise for all your building needs.
          </p>
        </div>

        {/* Quality Highlights Banner */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-white border-0 mb-16">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <Droplets className="w-12 h-12 text-accent mb-3 mx-auto" />
                <h4 className="font-bold mb-1" data-testid="text-quality-zero-moisture">Zero Moisture</h4>
                <p className="text-white/80 text-sm" data-testid="text-quality-zero-moisture-desc">Enhanced durability</p>
              </div>
              <div>
                <Ban className="w-12 h-12 text-green-300 mb-3 mx-auto" />
                <h4 className="font-bold mb-1" data-testid="text-quality-no-salt">No Salt</h4>
                <p className="text-white/80 text-sm" data-testid="text-quality-no-salt-desc">Prevents efflorescence</p>
              </div>
              <div>
                <Leaf className="w-12 h-12 text-blue-300 mb-3 mx-auto" />
                <h4 className="font-bold mb-1" data-testid="text-quality-no-flyash">No Fly-Ash</h4>
                <p className="text-white/80 text-sm" data-testid="text-quality-no-flyash-desc">Superior strength</p>
              </div>
              <div>
                <Wrench className="w-12 h-12 text-purple-300 mb-3 mx-auto" />
                <h4 className="font-bold mb-1" data-testid="text-quality-no-treatment">No Treatment</h4>
                <p className="text-white/80 text-sm" data-testid="text-quality-no-treatment-desc">Ready to use</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className={`service-card border-2 group hover:shadow-xl transition-all duration-300 ${colorClasses[service.color as keyof typeof colorClasses]}`}>
                <CardContent className="p-8">
                  <div className="relative mb-6">
                    <img
                      src={service.image}
                      alt={service.alt}
                      data-testid={`img-service-${index}`}
                      className="rounded-xl w-full h-48 object-cover"
                    />
                    <div className={`absolute top-4 left-4 w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[service.color as keyof typeof colorClasses].replace('border-', 'bg-').replace('/20', '/20')}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge className={`absolute top-4 right-4 ${badgeClasses[service.color as keyof typeof badgeClasses]}`} data-testid={`badge-service-${index}`}>
                      {service.badge}
                    </Badge>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-4" data-testid={`text-service-${index}-title`}>
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed" data-testid={`text-service-${index}-description`}>
                    {service.description}
                  </p>
                  
                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3" data-testid={`text-service-${index}-features-title`}>Key Features:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start text-sm text-muted-foreground" data-testid={`text-service-${index}-feature-${featureIndex}`}>
                          <CheckCircle className="w-4 h-4 text-accent mr-2 mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Applications */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3" data-testid={`text-service-${index}-applications-title`}>Applications:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.applications.map((app, appIndex) => (
                        <Badge key={appIndex} variant="outline" className="text-xs" data-testid={`badge-service-${index}-app-${appIndex}`}>
                          {app}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button
                    onClick={() => setLocation("/contact")}
                    data-testid={`button-service-${index}-get-quote`}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Get Quote <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action Section */}
        <Card className="bg-gradient-to-r from-accent to-orange-500 text-white border-0">
          <CardContent className="p-12 text-center">
            <h3 className="text-3xl font-bold mb-4" data-testid="text-services-cta-title">
              Ready to Start Your Project?
            </h3>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8" data-testid="text-services-cta-subtitle">
              Contact our experts for personalized consultation and competitive quotes. We're here to bring your construction vision to life with quality and precision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => setLocation("/contact")}
                data-testid="button-services-contact"
                size="lg"
                className="bg-white text-accent hover:bg-white/90 px-8 py-4 text-lg font-semibold"
              >
                Get Free Quote
              </Button>
              <Button
                onClick={() => setLocation("/machinery")}
                data-testid="button-services-machinery"
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white hover:text-accent px-8 py-4 text-lg font-semibold"
              >
                View Our Machinery
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
