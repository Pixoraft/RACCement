import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Factory, Warehouse, Flame, Wrench, Settings, TrendingUp, Recycle, Zap, CheckCircle, Cog, Building2, Truck, Phone } from "lucide-react";
import { useLocation } from "wouter";

export default function MachinerySection() {
  const [, setLocation] = useLocation();

  const mainEquipment = [
    {
      icon: Factory,
      title: "Apollo Zenith ZN600",
      subtitle: "German Technology Block Manufacturing Machine",
      description: "Advanced fully automated concrete block manufacturing machine with German precision engineering. Features state-of-the-art control systems and superior product quality output.",
      specifications: [
        "German Technology Panel",
        "Fully Automated Operation",
        "24/7 Production Capability",
        "Precision Manufacturing",
        "Minimal Human Intervention",
        "Quality Assured Output"
      ],
      image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      badge: "German Tech",
      color: "primary"
    },
    {
      icon: Building2,
      title: "Apollo Concrete Batching Mixing Plant",
      subtitle: "Precision Batching System",
      description: "Apollo make concrete batching mixing plant with advanced precision batching system for consistent quality mixing and superior concrete production.",
      specifications: [
        "Precision Batching System",
        "Consistent Quality Mixing",
        "Advanced Control Systems",
        "High Production Capacity",
        "Automated Operations",
        "Quality Monitoring"
      ],
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      badge: "Apollo Make",
      color: "accent"
    }
  ];

  const supportingEquipment = [
    {
      icon: Warehouse,
      title: "Apollo Cement Silo",
      subtitle: "100 Ton Capacity Storage",
      specifications: [
        "100 Ton Storage Capacity",
        "Continuous Production Support",
        "Apollo Make Quality",
        "Automated Loading Systems"
      ],
      color: "blue"
    },
    {
      icon: Flame,
      title: "Apollo Drum Type Hot Mix Plant",
      subtitle: "Bitumen Road Construction",
      specifications: [
        "Drum Type Technology",
        "Apollo Make Equipment",
        "Bitumen Road Solutions",
        "High Temperature Processing"
      ],
      color: "green"
    },
    {
      icon: Wrench,
      title: "Atlas Batch Type Hot Mix Plant",
      subtitle: "ABP-160 Advanced Technology",
      specifications: [
        "Atlas ABP-160 Model",
        "Batch Type Processing",
        "Advanced Batch Technology",
        "Professional Road Construction"
      ],
      color: "purple"
    },
    {
      icon: Truck,
      title: "All Types Construction Machinery",
      subtitle: "Complete Equipment Range",
      specifications: [
        "Complete Machinery Range",
        "Construction Equipment",
        "Professional Tools",
        "Comprehensive Solutions"
      ],
      color: "indigo"
    }
  ];

  const capabilities = [
    {
      icon: Factory,
      title: "Manufacturing Excellence",
      description: "State-of-the-art manufacturing facilities with German technology ensuring precision and quality",
      stats: "35+ Years"
    },
    {
      icon: Zap,
      title: "Automation Technology",
      description: "Fully automated plant with German technology panel for minimal human intervention",
      stats: "100% Automated"
    },
    {
      icon: CheckCircle,
      title: "Quality Control",
      description: "Quality assured raw materials testing with modern laboratory facilities",
      stats: "ISO Certified"
    },
    {
      icon: TrendingUp,
      title: "Production Capacity",
      description: "High-capacity production systems ensuring timely delivery and competitive pricing",
      stats: "100 Ton Silo"
    }
  ];

  return (
    <section id="machinery" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <Badge className="mb-4 px-4 py-2 bg-accent/10 text-accent border-accent/20" data-testid="badge-machinery-intro">
            German Technology Excellence
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-machinery-title">
            Plant & Machinery
          </h2>
          <p className="text-xl text-muted-foreground max-w-4xl mx-auto" data-testid="text-machinery-subtitle">
            State-of-the-art German technology equipment with Apollo and Atlas make machinery ensuring precision manufacturing, quality control, and superior production capabilities for all concrete and construction solutions.
          </p>
        </div>

        {/* Main Equipment Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {mainEquipment.map((equipment, index) => {
            const Icon = equipment.icon;
            const colorClasses = {
              primary: "bg-primary/10 text-primary border-primary/20",
              accent: "bg-accent/10 text-accent border-accent/20",
            };
            
            return (
              <Card key={index} className={`machinery-card shadow-xl border-2 ${colorClasses[equipment.color as keyof typeof colorClasses]}`}>
                <CardContent className="p-8">
                  <div className="relative mb-6">
                    <img
                      src={equipment.image}
                      alt={`RAC ${equipment.title} manufacturing facility`}
                      data-testid={`img-main-equipment-${index}`}
                      className="rounded-xl w-full h-64 object-cover"
                    />
                    <div className={`absolute top-4 left-4 w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[equipment.color as keyof typeof colorClasses].replace('border-', 'bg-').replace('/20', '/20')}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge className={`absolute top-4 right-4 ${colorClasses[equipment.color as keyof typeof colorClasses].replace('border-', 'bg-').replace('/20', '/10')}`} data-testid={`badge-main-equipment-${index}`}>
                      {equipment.badge}
                    </Badge>
                  </div>
                  
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground mb-2" data-testid={`text-main-equipment-${index}-title`}>
                        {equipment.title}
                      </h3>
                      <p className="text-lg text-accent font-semibold" data-testid={`text-main-equipment-${index}-subtitle`}>
                        {equipment.subtitle}
                      </p>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed" data-testid={`text-main-equipment-${index}-description`}>
                    {equipment.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3" data-testid={`text-main-equipment-${index}-specs-title`}>Key Specifications:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {equipment.specifications.map((spec, specIndex) => (
                        <div key={specIndex} className="flex items-center text-sm text-muted-foreground" data-testid={`text-main-equipment-${index}-spec-${specIndex}`}>
                          <CheckCircle className="w-4 h-4 text-accent mr-2 flex-shrink-0" />
                          {spec}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Supporting Equipment Grid */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-supporting-equipment-title">
              Complete Equipment Portfolio
            </h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-supporting-equipment-subtitle">
              Comprehensive range of Apollo and Atlas make equipment for all construction and manufacturing needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportingEquipment.map((item, index) => {
              const Icon = item.icon;
              const colorClasses = {
                blue: "bg-blue-100 text-blue-600 border-blue-200",
                green: "bg-green-100 text-green-600 border-green-200",
                purple: "bg-purple-100 text-purple-600 border-purple-200",
                indigo: "bg-indigo-100 text-indigo-600 border-indigo-200",
              };

              return (
                <Card key={index} className={`border-2 hover:shadow-lg transition-all duration-300 ${colorClasses[item.color as keyof typeof colorClasses]}`}>
                  <CardContent className="p-6">
                    <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 mx-auto ${colorClasses[item.color as keyof typeof colorClasses].replace('border-', 'bg-').replace('200', '100')}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h4 className="font-bold text-lg text-foreground mb-2 text-center" data-testid={`text-supporting-equipment-${index}-title`}>
                      {item.title}
                    </h4>
                    <p className="text-sm text-accent font-semibold mb-4 text-center" data-testid={`text-supporting-equipment-${index}-subtitle`}>
                      {item.subtitle}
                    </p>
                    <div className="space-y-2">
                      {item.specifications.map((spec, specIndex) => (
                        <div key={specIndex} className="flex items-start text-xs text-muted-foreground" data-testid={`text-supporting-equipment-${index}-spec-${specIndex}`}>
                          <div className="w-1.5 h-1.5 bg-accent rounded-full mr-2 mt-1.5 flex-shrink-0"></div>
                          {spec}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Manufacturing Capabilities */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-capabilities-title">
              Manufacturing Capabilities
            </h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-capabilities-subtitle">
              Advanced manufacturing capabilities with German technology and comprehensive quality control
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <Card key={index} className="text-center border border-border hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-6 mx-auto">
                      <Icon className="w-8 h-8" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-3" data-testid={`text-capability-${index}-title`}>
                      {capability.title}
                    </h4>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed" data-testid={`text-capability-${index}-description`}>
                      {capability.description}
                    </p>
                    <Badge className="bg-primary/10 text-primary" data-testid={`badge-capability-${index}-stats`}>
                      {capability.stats}
                    </Badge>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Technology Excellence Section */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-white border-0">
          <CardContent className="p-12">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-20 h-20 bg-white/20 rounded-xl flex items-center justify-center">
                    <Settings className="w-10 h-10 text-accent" />
                  </div>
                </div>
                <h3 className="text-4xl font-bold mb-6" data-testid="text-tech-panel-title">
                  German Technology Panel Excellence
                </h3>
                <p className="text-xl text-white/90 mb-8 max-w-4xl mx-auto" data-testid="text-tech-panel-description">
                  Our fully automated plant operates with cutting-edge German technology panel, ensuring consistent quality, precision manufacturing, and optimal resource utilization across all production processes.
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="bg-white/10 rounded-xl p-8 text-center">
                  <Settings className="text-accent w-16 h-16 mb-6 mx-auto" />
                  <h4 className="font-bold text-xl mb-3" data-testid="text-automated-title">Fully Automated</h4>
                  <p className="text-white/80 leading-relaxed" data-testid="text-automated-description">Minimal human intervention with advanced control systems ensuring consistent production quality</p>
                </div>
                <div className="bg-white/10 rounded-xl p-8 text-center">
                  <TrendingUp className="text-green-300 w-16 h-16 mb-6 mx-auto" />
                  <h4 className="font-bold text-xl mb-3" data-testid="text-precision-title">Precision Control</h4>
                  <p className="text-white/80 leading-relaxed" data-testid="text-precision-description">German engineering standards with precise manufacturing and quality monitoring</p>
                </div>
                <div className="bg-white/10 rounded-xl p-8 text-center">
                  <Recycle className="text-blue-300 w-16 h-16 mb-6 mx-auto" />
                  <h4 className="font-bold text-xl mb-3" data-testid="text-eco-title">Eco-Efficient</h4>
                  <p className="text-white/80 leading-relaxed" data-testid="text-eco-description">Sustainable production methods with optimal resource utilization and environmental compliance</p>
                </div>
              </div>
              
              <div className="text-center">
                <Button
                  onClick={() => setLocation("/contact")}
                  data-testid="button-machinery-contact"
                  size="lg"
                  className="bg-accent text-white hover:bg-accent/90 px-8 py-4 text-lg font-semibold mr-4"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Discuss Your Requirements
                </Button>
                <Button
                  onClick={() => setLocation("/services")}
                  data-testid="button-machinery-services"
                  variant="outline"
                  size="lg"
                  className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold"
                >
                  View Our Products
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
