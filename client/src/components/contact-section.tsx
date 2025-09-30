import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MapPin, Clock, Send, Facebook, Instagram, Linkedin, Youtube, Building2, Award, Users, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    details: "",
  });

  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.phone || !formData.email || !formData.service) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    // Here you would typically send the data to your backend
    toast({
      title: "Quote request sent successfully!",
      description: "We'll get back to you within 24 hours.",
    });

    // Reset form
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      service: "",
      details: "",
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Numbers",
      details: ["+91 9888599511 (Primary)", "+91 9988492000 (Secondary)"],
      description: "Call us for immediate assistance and project consultation",
      action: "tel:+919888599511",
      color: "primary",
    },
    {
      icon: Mail,
      title: "Email Address",
      details: ["racconcreteproducts@gmail.com"],
      description: "Send us your project requirements and get detailed quotes",
      action: "mailto:racconcreteproducts@gmail.com",
      color: "accent",
    },
    {
      icon: MapPin,
      title: "Our Location",
      details: ["Vill. Baupur, Adda Mandiala,", "Jal-Hsr Road, Hosharpur-144105, Punjab"],
      description: "Visit our manufacturing facility and experience German technology",
      action: "#location",
      color: "green",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Saturday: 9:00 AM - 6:00 PM", "Sunday: By Appointment Only"],
      description: "We're available for consultations and urgent requirements",
      action: "#hours",
      color: "blue",
    },
  ];

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-16">
          <Badge className="mb-3 sm:mb-4 px-3 py-1.5 sm:px-4 sm:py-2 bg-primary/10 text-primary border-primary/20 text-xs sm:text-sm" data-testid="badge-contact-intro">
            RAC (Rajiv Aggarwal & Co.)
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6" data-testid="text-contact-title">
            Get In Touch
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-4xl mx-auto px-4" data-testid="text-contact-subtitle">
            Ready to start your construction project? Contact our experts with 35+ years of experience in concrete products and German technology manufacturing for professional consultation and competitive quotes.
          </p>
        </div>

        {/* Company Highlights Banner */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-white border-0 mb-10 sm:mb-16">
          <CardContent className="p-5 sm:p-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
              <div>
                <Calendar className="w-10 h-10 sm:w-12 sm:h-12 text-accent mb-2 sm:mb-3 mx-auto" />
                <h4 className="font-bold mb-0.5 sm:mb-1 text-sm sm:text-base" data-testid="text-contact-experience">35+ Years</h4>
                <p className="text-white/80 text-xs sm:text-sm" data-testid="text-contact-experience-desc">Experience Since 1988</p>
              </div>
              <div>
                <Award className="w-10 h-10 sm:w-12 sm:h-12 text-green-300 mb-2 sm:mb-3 mx-auto" />
                <h4 className="font-bold mb-0.5 sm:mb-1 text-sm sm:text-base" data-testid="text-contact-iso">ISO Certified</h4>
                <p className="text-white/80 text-xs sm:text-sm" data-testid="text-contact-iso-desc">9001:2015 & 14001:2015</p>
              </div>
              <div>
                <Building2 className="w-10 h-10 sm:w-12 sm:h-12 text-blue-300 mb-2 sm:mb-3 mx-auto" />
                <h4 className="font-bold mb-0.5 sm:mb-1 text-sm sm:text-base" data-testid="text-contact-german">German Tech</h4>
                <p className="text-white/80 text-xs sm:text-sm" data-testid="text-contact-german-desc">Apollo Zenith ZN600</p>
              </div>
              <div>
                <Users className="w-10 h-10 sm:w-12 sm:h-12 text-purple-300 mb-2 sm:mb-3 mx-auto" />
                <h4 className="font-bold mb-0.5 sm:mb-1 text-sm sm:text-base" data-testid="text-contact-satisfaction">100%</h4>
                <p className="text-white/80 text-xs sm:text-sm" data-testid="text-contact-satisfaction-desc">Client Satisfaction</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Form */}
          <Card className="border border-border">
            <CardContent className="p-5 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-5 sm:mb-6" data-testid="text-quote-form-title">
                Request a Quote
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName" className="block text-sm font-medium text-foreground mb-2">
                      Full Name
                    </Label>
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Your Full Name"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      data-testid="input-full-name"
                      className="w-full h-11"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      data-testid="input-phone"
                      className="w-full h-11"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    data-testid="input-email"
                    className="w-full h-11"
                  />
                </div>
                <div>
                  <Label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                    Service Required
                  </Label>
                  <Select value={formData.service} onValueChange={(value) => handleInputChange("service", value)}>
                    <SelectTrigger data-testid="select-service" className="h-11">
                      <SelectValue placeholder="Select Service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="concrete-blocks">Concrete Blocks</SelectItem>
                      <SelectItem value="concrete-bricks">Concrete Bricks</SelectItem>
                      <SelectItem value="pavers">Pavers</SelectItem>
                      <SelectItem value="bitumen-roads">Bitumen Roads</SelectItem>
                      <SelectItem value="kerb-stones">Kerb Stones & Drains</SelectItem>
                      <SelectItem value="boundary-walls">Precast Boundary Walls</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="details" className="block text-sm font-medium text-foreground mb-2">
                    Project Details
                  </Label>
                  <Textarea
                    id="details"
                    rows={4}
                    placeholder="Tell us about your project requirements..."
                    value={formData.details}
                    onChange={(e) => handleInputChange("details", e.target.value)}
                    data-testid="textarea-project-details"
                    className="w-full resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  data-testid="button-submit-quote"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-11 sm:h-12 text-base sm:text-lg"
                >
                  <Send className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                  Send Quote Request
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6 sm:space-y-8">
            <Card className="border border-border">
              <CardContent className="p-5 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-5 sm:mb-6" data-testid="text-contact-info-title">
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    const colorClasses = {
                      primary: "bg-primary/10 text-primary border-primary/20",
                      accent: "bg-accent/10 text-accent border-accent/20",
                      green: "bg-green-100 text-green-600 border-green-200",
                      blue: "bg-blue-100 text-blue-600 border-blue-200",
                    };

                    return (
                      <Card key={index} className={`border-2 hover:shadow-lg transition-all duration-300 ${colorClasses[info.color as keyof typeof colorClasses]}`}>
                        <CardContent className="p-4 sm:p-6">
                          <div className="flex items-start space-x-3 sm:space-x-4">
                            <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClasses[info.color as keyof typeof colorClasses].replace('border-', 'bg-').replace('/20', '/10').replace('200', '100')}`}>
                              <Icon className="w-6 h-6 sm:w-7 sm:h-7" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-bold text-foreground mb-2" data-testid={`text-contact-${index}-title`}>
                                {info.title}
                              </h4>
                              {info.details.map((detail, detailIndex) => (
                                <p key={detailIndex} className="text-foreground font-semibold mb-1" data-testid={`text-contact-${index}-detail-${detailIndex}`}>
                                  {detail}
                                </p>
                              ))}
                              <p className="text-muted-foreground text-sm mt-2" data-testid={`text-contact-${index}-description`}>
                                {info.description}
                              </p>
                              {(info.action.startsWith('tel:') || info.action.startsWith('mailto:')) && (
                                <Button
                                  asChild
                                  variant="ghost"
                                  size="sm"
                                  className="mt-3 p-0 h-auto text-sm font-semibold hover:underline"
                                  data-testid={`button-contact-${index}-action`}
                                >
                                  <a href={info.action}>
                                    {info.action.startsWith('tel:') ? 'Call Now' : 'Send Email'}
                                  </a>
                                </Button>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Company Overview */}
            <Card className="border border-border mb-6 sm:mb-8">
              <CardContent className="p-5 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6" data-testid="text-company-overview-title">
                  About RAC (Rajiv Aggarwal & Co.)
                </h3>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p data-testid="text-company-overview-intro">
                    With over 35 years of excellence in the construction industry, RAC has been pioneering concrete product manufacturing since 1988. We are Punjab's leading manufacturer of high-quality concrete blocks, bricks, pavers, and complete construction solutions.
                  </p>
                  <p data-testid="text-company-overview-tech">
                    Our state-of-the-art facility features German technology including the Apollo Zenith ZN600 manufacturing system, ensuring precision, quality, and consistency in every product we deliver.
                  </p>
                  <p data-testid="text-company-overview-commitment">
                    ISO 9001:2015 and ISO 14001:2015 certified, we maintain the highest standards of quality and environmental responsibility while serving residential, commercial, and industrial construction projects across the region.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Services Highlight */}
            <Card className="bg-gradient-to-r from-accent to-orange-500 text-white border-0">
              <CardContent className="p-5 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6" data-testid="text-services-highlight-title">Our Specialties</h3>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="space-y-2">
                    <p className="font-semibold" data-testid="text-specialty-blocks">• Concrete Blocks</p>
                    <p className="font-semibold" data-testid="text-specialty-bricks">• Concrete Bricks</p>
                    <p className="font-semibold" data-testid="text-specialty-pavers">• Decorative Pavers</p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold" data-testid="text-specialty-roads">• Bitumen Roads</p>
                    <p className="font-semibold" data-testid="text-specialty-kerbs">• Kerb Stones & Drains</p>
                    <p className="font-semibold" data-testid="text-specialty-walls">• Precast Boundary Walls</p>
                  </div>
                </div>
                <p className="text-white/90 text-sm" data-testid="text-services-highlight-desc">
                  All products manufactured with zero moisture, no salt, and no fly-ash for superior durability and performance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action Footer */}
        <div className="text-center mt-10 sm:mt-16">
          <Card className="bg-secondary/50 border border-border">
            <CardContent className="p-6 sm:p-10 lg:p-12">
              <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 sm:mb-4 px-2" data-testid="text-contact-cta-title">
                Ready to Transform Your Construction Project?
              </h3>
              <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-3xl mx-auto px-4" data-testid="text-contact-cta-subtitle">
                Join hundreds of satisfied clients who trust RAC for quality concrete products. Contact us today for professional consultation and competitive pricing.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
                <Button
                  asChild
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 sm:px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold w-full sm:w-auto"
                  data-testid="button-contact-call"
                >
                  <a href="tel:+919888599511">
                    <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Call +91 9888599511
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 sm:px-8 h-12 sm:h-14 text-base sm:text-lg font-semibold w-full sm:w-auto"
                  data-testid="button-contact-email"
                >
                  <a href="mailto:racconcreteproducts@gmail.com">
                    <Mail className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    Send Email
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
