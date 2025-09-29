import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Factory, Award, Globe, Users, TrendingUp, Shield, Zap, Clock } from "lucide-react";

export default function CompanyHighlights() {
  const highlights = [
    {
      icon: Factory,
      title: "German Technology",
      subtitle: "Apollo Zenith ZN600 with full automation",
      description: "State-of-the-art German engineering ensures precision manufacturing and consistent quality.",
      stats: "100% Automated",
      color: "primary",
    },
    {
      icon: Award,
      title: "ISO Certified",
      subtitle: "Double certification for quality & environment",
      description: "ISO 9001:2015 for quality management and ISO 14001:2015 for environmental standards.",
      stats: "Dual Certified",
      color: "accent",
    },
    {
      icon: Globe,
      title: "35+ Years Experience",
      subtitle: "Rajiv Kumar Aggarwal venture legacy",
      description: "Over three decades of unwavering commitment to quality, craftsmanship, and client satisfaction.",
      stats: "Since 1988",
      color: "green",
    },
    {
      icon: TrendingUp,
      title: "100 Ton Capacity",
      subtitle: "Apollo cement silo for continuous production",
      description: "Large-scale cement storage ensures uninterrupted production and timely project delivery.",
      stats: "Continuous Supply",
      color: "blue",
    },
  ];

  const features = [
    {
      icon: Shield,
      title: "Quality Assured Raw Materials",
      description: "Testing with modern laboratory facilities ensures premium quality inputs.",
    },
    {
      icon: Zap,
      title: "Fully Automation Plant",
      description: "German technology panel ensures precision and minimal human intervention.",
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "Competitive pricing with guaranteed on-time delivery for all projects.",
    },
    {
      icon: Users,
      title: "100% Satisfaction",
      description: "Customer-centric approach with comprehensive support and service.",
    },
  ];

  const colorClasses = {
    primary: "bg-primary/10 text-primary border-primary/20",
    accent: "bg-accent/10 text-accent border-accent/20",
    green: "bg-green-100 text-green-600 border-green-200",
    blue: "bg-blue-100 text-blue-600 border-blue-200",
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-4 py-2 bg-accent/10 text-accent border-accent/20" data-testid="badge-company-intro">
            Rajiv Aggarwal & Co.
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-company-highlights-title">
            What Sets Us Apart
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto" data-testid="text-company-highlights-subtitle">
            As a venture of M/s. Rajiv Kumar Aggarwal specializing in bitumen products, we combine decades of experience with cutting-edge technology to deliver unmatched concrete solutions.
          </p>
        </div>

        {/* Main Highlights Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            return (
              <Card key={index} className={`border-2 ${colorClasses[highlight.color as keyof typeof colorClasses]} hover:shadow-lg transition-all duration-300`}>
                <CardContent className="p-8 text-center">
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto ${colorClasses[highlight.color as keyof typeof colorClasses].replace('border-', 'bg-').replace('/20', '/10')}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2" data-testid={`text-highlight-${index}-title`}>
                    {highlight.title}
                  </h3>
                  <p className="text-sm text-accent font-semibold mb-3" data-testid={`text-highlight-${index}-subtitle`}>
                    {highlight.subtitle}
                  </p>
                  <p className="text-muted-foreground mb-4 text-sm leading-relaxed" data-testid={`text-highlight-${index}-description`}>
                    {highlight.description}
                  </p>
                  <Badge className="bg-primary/10 text-primary border-primary/20" data-testid={`badge-highlight-${index}-stats`}>
                    {highlight.stats}
                  </Badge>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Features Section */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-white border-0">
          <CardContent className="p-12">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4" data-testid="text-features-title">
                Our Commitment to Excellence
              </h3>
              <p className="text-xl text-white/90 max-w-3xl mx-auto" data-testid="text-features-subtitle">
                Every aspect of our operation is designed to deliver superior quality and customer satisfaction
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-6 mx-auto">
                      <Icon className="w-8 h-8 text-accent" />
                    </div>
                    <h4 className="font-bold text-lg mb-3" data-testid={`text-feature-${index}-title`}>
                      {feature.title}
                    </h4>
                    <p className="text-white/80 text-sm leading-relaxed" data-testid={`text-feature-${index}-description`}>
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}