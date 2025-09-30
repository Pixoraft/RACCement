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
    <section className="py-12 sm:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 px-2" data-testid="text-why-choose-title">
            Why Choose RAC?
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-4" data-testid="text-why-choose-subtitle">
            Industry-leading certifications, cutting-edge technology, and unwavering commitment to quality
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 mb-10 sm:mb-16">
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
                <CardContent className="p-5 sm:p-6 lg:p-8">
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center mb-4 sm:mb-6 ${colorClasses[benefit.color as keyof typeof colorClasses]}`}>
                    <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 sm:mb-4" data-testid={`text-benefit-${index}-title`}>
                    {benefit.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground" data-testid={`text-benefit-${index}-description`}>
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Certifications Banner */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-white border-0">
          <CardContent className="p-6 sm:p-8 text-center">
            <h3 className="text-2xl sm:text-3xl font-bold mb-5 sm:mb-6 px-2" data-testid="text-certifications-title">
              Industry Certifications & Quality
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
              {certifications.map((cert, index) => {
                const Icon = cert.icon;
                const iconColor = cert.color === "accent" ? "text-accent" : "text-green-400";

                return (
                  <div key={index} className="bg-white/10 rounded-xl p-4 sm:p-6">
                    <Icon className={`${iconColor} w-10 h-10 sm:w-12 sm:h-12 mb-3 sm:mb-4 mx-auto`} />
                    <div className="font-semibold text-sm sm:text-base" data-testid={`text-cert-${index}-title`}>
                      {cert.title}
                    </div>
                    <div className="text-xs sm:text-sm text-white/80" data-testid={`text-cert-${index}-subtitle`}>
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
