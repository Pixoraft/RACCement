import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Factory, Warehouse, Flame, Wrench, Settings, TrendingUp, Recycle } from "lucide-react";

export default function MachinerySection() {
  const equipment = [
    {
      icon: Factory,
      title: "Concrete Batching Mixing Plant",
      subtitle: "Apollo make precision batching system",
      color: "primary",
    },
    {
      icon: Warehouse,
      title: "Cement Silo",
      subtitle: "100 ton capacity for continuous production",
      color: "accent",
    },
    {
      icon: Flame,
      title: "Hot Mix Plant",
      subtitle: "Drum type & batch type for bitumen roads",
      color: "green",
    },
    {
      icon: Wrench,
      title: "Atlas ABP-160",
      subtitle: "Advanced batch plant technology",
      color: "blue",
    },
  ];

  return (
    <section id="machinery" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-machinery-title">
            Plant & Machinery
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-machinery-subtitle">
            State-of-the-art German technology equipment ensuring precision and quality in every product
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Featured Machinery */}
          <Card className="machinery-card shadow-lg">
            <CardContent className="p-8">
              <img
                src="https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                alt="Modern concrete mixing plant facility"
                data-testid="img-apollo-zenith"
                className="rounded-xl mb-6 w-full h-64 object-cover"
              />
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-foreground" data-testid="text-apollo-zenith-title">
                  Apollo Zenith ZN600
                </h3>
                <Badge className="bg-accent/10 text-accent hover:bg-accent/20" data-testid="badge-german-tech">
                  German Technology
                </Badge>
              </div>
              <p className="text-muted-foreground mb-6" data-testid="text-apollo-zenith-description">
                Advanced fully automated concrete block manufacturing machine with German precision engineering for superior product quality.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center" data-testid="stat-operation">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Operation</div>
                </div>
                <div className="text-center" data-testid="stat-automation">
                  <div className="text-2xl font-bold text-primary">100%</div>
                  <div className="text-sm text-muted-foreground">Automation</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            {/* Equipment List */}
            {equipment.map((item, index) => {
              const Icon = item.icon;
              const colorClasses = {
                primary: "bg-primary/10 text-primary",
                accent: "bg-accent/10 text-accent",
                green: "bg-green-100 text-green-600",
                blue: "bg-blue-100 text-blue-600",
              };

              return (
                <Card key={index} className="border border-border">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[item.color as keyof typeof colorClasses]}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground" data-testid={`text-equipment-${index}-title`}>
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground" data-testid={`text-equipment-${index}-subtitle`}>
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Technology Highlight */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-white border-0">
          <CardContent className="p-8 text-center">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                  <Settings className="w-8 h-8" />
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-4" data-testid="text-tech-panel-title">
                German Technology Panel
              </h3>
              <p className="text-xl text-blue-100 mb-8" data-testid="text-tech-panel-description">
                Our fully automated plant operates with cutting-edge German technology, ensuring consistent quality, precision manufacturing, and optimal resource utilization.
              </p>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white/10 rounded-xl p-6">
                  <Settings className="text-accent w-12 h-12 mb-4 mx-auto" />
                  <h4 className="font-bold text-lg mb-2" data-testid="text-automated-title">Fully Automated</h4>
                  <p className="text-blue-200 text-sm" data-testid="text-automated-description">Minimal human intervention</p>
                </div>
                <div className="bg-white/10 rounded-xl p-6">
                  <TrendingUp className="text-green-400 w-12 h-12 mb-4 mx-auto" />
                  <h4 className="font-bold text-lg mb-2" data-testid="text-precision-title">Precision Control</h4>
                  <p className="text-blue-200 text-sm" data-testid="text-precision-description">German engineering standards</p>
                </div>
                <div className="bg-white/10 rounded-xl p-6">
                  <Recycle className="text-blue-300 w-12 h-12 mb-4 mx-auto" />
                  <h4 className="font-bold text-lg mb-2" data-testid="text-eco-title">Eco-Efficient</h4>
                  <p className="text-blue-200 text-sm" data-testid="text-eco-description">Sustainable production</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
