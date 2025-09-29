import { Card, CardContent } from "@/components/ui/card";
import { Droplets, Ban, Leaf, Wrench, Dumbbell, Scale, Award, Cog, Clock } from "lucide-react";

export default function WhyChooseUs() {
  const benefits = [
    {
      icon: Droplets,
      title: "Zero Moisture",
      description: "Helps increase paint and wallpaper durability while reducing dampness issues.",
      color: "green",
    },
    {
      icon: Ban,
      title: "No Salt",
      description: "Prevents efflorescence (shora) to enhance the longevity of buildings.",
      color: "blue",
    },
    {
      icon: Leaf,
      title: "No Fly-Ash",
      description: "Absorbs less water and increases strength for superior construction quality.",
      color: "purple",
    },
    {
      icon: Wrench,
      title: "No Treatment",
      description: "No wall treatments required for efflorescence and termite safety.",
      color: "red",
    },
    {
      icon: Dumbbell,
      title: "High Compressive Strength",
      description: "Helps increase building life and reduces overall construction costs.",
      color: "accent",
    },
    {
      icon: Scale,
      title: "Uniformity",
      description: "Reduces labor costs and wastage of materials through consistent quality.",
      color: "indigo",
    },
  ];

  const certifications = [
    {
      icon: Award,
      title: "ISO 9001:2015",
      subtitle: "Quality Management",
      color: "accent",
    },
    {
      icon: Leaf,
      title: "ISO 14001:2015",
      subtitle: "Environmental Management",
      color: "green",
    },
    {
      icon: Cog,
      title: "German Technology",
      subtitle: "Fully Automated Plant",
      color: "accent",
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      subtitle: "100% Satisfaction",
      color: "green",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-why-choose-title">
            Why Choose RAC?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-why-choose-subtitle">
            Industry-leading certifications, cutting-edge technology, and unwavering commitment to quality
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const colorClasses = {
              green: "bg-green-100 text-green-600",
              blue: "bg-blue-100 text-blue-600",
              purple: "bg-purple-100 text-purple-600",
              red: "bg-red-100 text-red-600",
              accent: "bg-accent/20 text-accent",
              indigo: "bg-indigo-100 text-indigo-600",
            };

            return (
              <Card key={index} className="border border-border hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${colorClasses[benefit.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4" data-testid={`text-benefit-${index}-title`}>
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground" data-testid={`text-benefit-${index}-description`}>
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Certifications Banner */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-white border-0">
          <CardContent className="p-8 text-center">
            <h3 className="text-3xl font-bold mb-6" data-testid="text-certifications-title">
              Industry Certifications & Quality
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {certifications.map((cert, index) => {
                const Icon = cert.icon;
                const iconColor = cert.color === "accent" ? "text-accent" : "text-green-400";

                return (
                  <div key={index} className="bg-white/10 rounded-xl p-6">
                    <Icon className={`${iconColor} w-12 h-12 mb-4 mx-auto`} />
                    <div className="font-semibold" data-testid={`text-cert-${index}-title`}>
                      {cert.title}
                    </div>
                    <div className="text-sm text-white/80" data-testid={`text-cert-${index}-subtitle`}>
                      {cert.subtitle}
                    </div>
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
