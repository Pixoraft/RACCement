import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { History, Handshake, Eye, Target, Award, Factory, Users, Shield, Zap, Clock, CheckCircle, Globe, Building2 } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto text-center mb-16 animate-slide-up">
          <Badge className="mb-4 px-4 py-2 bg-accent/10 text-accent border-accent/20" data-testid="badge-company-full-name">
            Rajiv Aggarwal & Co. (Venture Of M/s. Rajiv Kumar Aggarwal)
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-about-title">
            About RAC
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto" data-testid="text-about-subtitle">
            Established as a venture of M/s. Rajiv Kumar Aggarwal specializing in bitumen products, RAC stands as a testament to quality, innovation, and trust in the construction industry with over 35 years of excellence.
          </p>
        </div>

        {/* Company Overview Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="RAC construction expertise and German technology"
              data-testid="img-about-company"
              className="rounded-2xl shadow-lg w-full h-auto"
            />
          </div>
          
          <div className="space-y-8">
            <Card className="border border-border">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <History className="text-primary w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground" data-testid="text-legacy-title">
                    Our Legacy Since 1988
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4" data-testid="text-legacy-description">
                  "With over more than 35 years of experience in construction line and with a strong commitment to quality, craftsmanship, and client satisfaction, we transform ideas into remarkable structures, shaping a better future. We build your dreams into reality for long haul."
                </p>
                <div className="flex items-center space-x-4 text-sm">
                  <Badge className="bg-accent/10 text-accent">Est. 1988</Badge>
                  <Badge className="bg-primary/10 text-primary">35+ Years</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="border border-border">
              <CardContent className="p-8">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <Handshake className="text-accent w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground" data-testid="text-promise-title">
                    Our Promise
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed" data-testid="text-promise-description">
                  "To create lasting, eco-friendly pathways and structures that enhance the beauty & functionality of every environment." We ensure every project meets the highest standards of excellence with 100% satisfaction guaranteed.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quality Certifications Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-certifications-section-title">
              Industry Certifications & Quality Assurance
            </h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-certifications-subtitle">
              Our commitment to excellence is validated by international standards and cutting-edge technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <Card className="border border-border text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Award className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg mb-2" data-testid="text-iso-9001-title">ISO 9001:2015</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-iso-9001-description">Certified Manufacturing Process</p>
              </CardContent>
            </Card>
            
            <Card className="border border-border text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Shield className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg mb-2" data-testid="text-iso-14001-title">ISO 14001:2015</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-iso-14001-description">Environmental Management</p>
              </CardContent>
            </Card>
            
            <Card className="border border-border text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <Factory className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg mb-2" data-testid="text-german-tech-title">German Technology</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-german-tech-description">Fully Automation Plant</p>
              </CardContent>
            </Card>
            
            <Card className="border border-border text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-lg mb-2" data-testid="text-quality-title">100% Quality</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-quality-description">Assured Products</p>
              </CardContent>
            </Card>
          </div>
          
          <Card className="bg-gradient-to-r from-primary to-primary/80 text-white border-0">
            <CardContent className="p-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h4 className="text-2xl font-bold mb-4" data-testid="text-quality-commitment-title">
                    Our Quality Commitment
                  </h4>
                  <ul className="space-y-3 text-white/90">
                    <li className="flex items-center" data-testid="text-quality-feature-1">
                      <CheckCircle className="w-5 h-5 mr-3 text-accent" />
                      Quality Assured Raw Materials Testing with Modern Laboratory
                    </li>
                    <li className="flex items-center" data-testid="text-quality-feature-2">
                      <CheckCircle className="w-5 h-5 mr-3 text-accent" />
                      Timely Delivery & Competitive Pricing
                    </li>
                    <li className="flex items-center" data-testid="text-quality-feature-3">
                      <CheckCircle className="w-5 h-5 mr-3 text-accent" />
                      100% Satisfaction Guarantee
                    </li>
                  </ul>
                </div>
                <div className="text-center">
                  <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                    <Zap className="w-12 h-12 text-accent" />
                  </div>
                  <h5 className="font-bold text-lg" data-testid="text-automation-title">Fully Automated</h5>
                  <p className="text-white/80" data-testid="text-automation-description">German Technology Panel</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Manufacturing Excellence */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl lg:text-4xl font-bold text-foreground mb-4" data-testid="text-manufacturing-title">
              Manufacturing Excellence
            </h3>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-manufacturing-subtitle">
              State-of-the-art facilities with German technology ensuring precision and quality
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6 mx-auto">
                  <Factory className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-4" data-testid="text-apollo-zenith-card-title">
                  Apollo Zenith ZN600
                </h4>
                <p className="text-muted-foreground mb-4" data-testid="text-apollo-zenith-card-description">
                  Advanced German technology for precision concrete block manufacturing
                </p>
                <Badge className="bg-accent/10 text-accent">German Technology</Badge>
              </CardContent>
            </Card>
            
            <Card className="border border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                  <Building2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-4" data-testid="text-batching-plant-title">
                  Concrete Batching Plant
                </h4>
                <p className="text-muted-foreground mb-4" data-testid="text-batching-plant-description">
                  Apollo make precision batching system for consistent quality mixing
                </p>
                <Badge className="bg-blue-100 text-blue-600">100 Ton Capacity</Badge>
              </CardContent>
            </Card>
            
            <Card className="border border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mb-6 mx-auto">
                  <Globe className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-4" data-testid="text-construction-machinery-title">
                  All Types Construction Machinery
                </h4>
                <p className="text-muted-foreground mb-4" data-testid="text-construction-machinery-description">
                  Complete range of modern equipment for comprehensive construction solutions
                </p>
                <Badge className="bg-green-100 text-green-600">Complete Range</Badge>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="bg-gradient-to-br from-primary to-primary/80 text-white border-0">
            <CardContent className="p-10">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                  <Eye className="text-white w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold" data-testid="text-vision-title">Vision</h3>
              </div>
              <p className="text-xl leading-relaxed text-white/90" data-testid="text-vision-description">
                "To become a leading provider of Innovative, Sustainable, and Aesthetically Superior Bricks; Blocks & Pavers Solutions that transform outdoor spaces."
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent to-orange-500 text-white border-0">
            <CardContent className="p-10">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                  <Target className="text-white w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold" data-testid="text-mission-title">Mission</h3>
              </div>
              <p className="text-xl leading-relaxed text-white/90" data-testid="text-mission-description">
                "We are committed to produce high-quality, eco-friendly Bricks; Blocks & Pavers that are designed to enhance outdoor living. We aim to deliver exceptional customer service."
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
