import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, Send, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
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
      details: ["+91 9888599511", "+91 9988492000"],
      color: "primary",
    },
    {
      icon: Mail,
      title: "Email Address",
      details: ["racconcreteproducts@gmail.com"],
      color: "accent",
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["Vill. Baupur, Adda Mandiala,", "Jal-Hsr Road, Hosharpur-144105"],
      color: "green",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Mon - Sat: 9:00 AM - 6:00 PM", "Sunday: By Appointment"],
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
    <section id="contact" className="py-20 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-contact-title">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-contact-subtitle">
            Ready to start your construction project? Contact our experts for a consultation and quote
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border border-border">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-6" data-testid="text-quote-form-title">
                Request a Quote
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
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
                      className="w-full"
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
                      className="w-full"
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
                    className="w-full"
                  />
                </div>
                <div>
                  <Label htmlFor="service" className="block text-sm font-medium text-foreground mb-2">
                    Service Required
                  </Label>
                  <Select value={formData.service} onValueChange={(value) => handleInputChange("service", value)}>
                    <SelectTrigger data-testid="select-service">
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
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Send Quote Request
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="border border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-6" data-testid="text-contact-info-title">
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    const colorClasses = {
                      primary: "bg-primary/10 text-primary",
                      accent: "bg-accent/10 text-accent",
                      green: "bg-green-100 text-green-600",
                      blue: "bg-blue-100 text-blue-600",
                    };

                    return (
                      <div key={index} className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${colorClasses[info.color as keyof typeof colorClasses]}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground mb-2" data-testid={`text-contact-${index}-title`}>
                            {info.title}
                          </h4>
                          {info.details.map((detail, detailIndex) => (
                            <p key={detailIndex} className="text-muted-foreground" data-testid={`text-contact-${index}-detail-${detailIndex}`}>
                              {detail}
                            </p>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card className="bg-gradient-to-r from-primary to-primary/80 text-white border-0">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6" data-testid="text-follow-us-title">Follow Us</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        aria-label={social.label}
                        data-testid={`link-social-${social.label.toLowerCase()}`}
                        className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center hover:bg-white/30 transition-colors"
                      >
                        <Icon className="w-6 h-6" />
                      </a>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
