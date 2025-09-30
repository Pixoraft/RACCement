import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Award, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, Send } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Services", href: "/services" },
    { label: "Plant & Machinery", href: "/machinery" },
    { label: "Contact", href: "/contact" },
  ];

  const services = [
    { label: "Concrete Blocks", href: "/services" },
    { label: "Concrete Bricks", href: "/services" },
    { label: "Pavers", href: "/services" },
    { label: "Bitumen Roads", href: "/services" },
    { label: "Kerb Stones", href: "/services" },
  ];

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Main Footer Content */}
        <div className="py-8 sm:py-12 lg:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-8">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-2 pb-6 sm:pb-0 border-b sm:border-b-0 border-border">
            <div className="flex items-center space-x-3 mb-4 sm:mb-6" data-testid="footer-logo">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-xl sm:text-2xl font-bold text-primary-foreground">R</span>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold leading-tight">RAC - Rajiv Aggarwal & Co.</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Concrete Products Excellence</div>
              </div>
            </div>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6 max-w-md" data-testid="text-footer-description">
              Setting the standard in concrete excellence with over 35 years of experience, German technology, and unwavering commitment to quality.
            </p>
            
            {/* Certifications */}
            <div className="flex space-x-3 sm:space-x-4 mb-4 sm:mb-6">
              <div className="w-9 h-9 sm:w-10 sm:h-10 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Award className="text-primary w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <div className="text-xs sm:text-sm font-semibold" data-testid="text-iso-certified">ISO Certified</div>
                <div className="text-[10px] sm:text-xs text-muted-foreground" data-testid="text-iso-numbers">9001:2015 & 14001:2015</div>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-3 sm:space-x-4">
              <a href="#" data-testid="link-facebook" className="w-11 h-11 sm:w-10 sm:h-10 bg-primary/10 hover:bg-primary/20 active:bg-primary/30 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5 text-primary" />
              </a>
              <a href="#" data-testid="link-twitter" className="w-11 h-11 sm:w-10 sm:h-10 bg-primary/10 hover:bg-primary/20 active:bg-primary/30 rounded-lg flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5 text-primary" />
              </a>
              <a href="#" data-testid="link-linkedin" className="w-11 h-11 sm:w-10 sm:h-10 bg-primary/10 hover:bg-primary/20 active:bg-primary/30 rounded-lg flex items-center justify-center transition-colors">
                <Linkedin className="w-5 h-5 text-primary" />
              </a>
              <a href="#" data-testid="link-instagram" className="w-11 h-11 sm:w-10 sm:h-10 bg-primary/10 hover:bg-primary/20 active:bg-primary/30 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5 text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="pb-6 sm:pb-0 border-b sm:border-b-0 border-border">
            <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6" data-testid="text-quick-links-title">Quick Links</h4>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-sm sm:text-base text-muted-foreground hover:text-primary active:text-primary transition-colors text-left inline-block py-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="pb-6 sm:pb-0 border-b sm:border-b-0 border-border">
            <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6" data-testid="text-services-title">Our Services</h4>
            <ul className="space-y-2 sm:space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    data-testid={`link-service-${service.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-sm sm:text-base text-muted-foreground hover:text-primary active:text-primary transition-colors inline-block py-1"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-6" data-testid="text-contact-title">Get In Touch</h4>
            
            {/* Contact Info */}
            <div className="space-y-3 sm:space-y-4 mb-6">
              <a href="tel:+919876543210" className="flex items-center space-x-3 group">
                <div className="w-9 h-9 sm:w-8 sm:h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium group-hover:text-primary transition-colors" data-testid="text-phone">+91 98765 43210</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">Mon-Sat, 9AM-6PM</div>
                </div>
              </a>
              
              <a href="mailto:info@rajivaggarwal.com" className="flex items-center space-x-3 group">
                <div className="w-9 h-9 sm:w-8 sm:h-8 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                  <Mail className="w-4 h-4 text-primary" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium group-hover:text-primary transition-colors truncate" data-testid="text-email">info@rajivaggarwal.com</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">Quick response guaranteed</div>
                </div>
              </a>
              
              <div className="flex items-start space-x-3">
                <div className="w-9 h-9 sm:w-8 sm:h-8 bg-primary/20 rounded-lg flex items-center justify-center mt-0.5 sm:mt-1 flex-shrink-0">
                  <MapPin className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="text-sm font-medium" data-testid="text-address">Industrial Area, Phase-II</div>
                  <div className="text-[10px] sm:text-xs text-muted-foreground">Chandigarh, India</div>
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="border-t border-border pt-4 sm:pt-6">
              <h5 className="text-xs sm:text-sm font-semibold mb-3" data-testid="text-newsletter-title">Stay Updated</h5>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input 
                  type="email"
                  placeholder="Your email" 
                  data-testid="input-newsletter-email"
                  className="flex-1 h-11 sm:h-9 bg-background/10 border-background/20 text-background placeholder:text-muted-foreground text-sm"
                />
                <Button size="sm" data-testid="button-newsletter-subscribe" className="h-11 sm:h-9 sm:px-3 w-full sm:w-auto">
                  <Send className="w-4 h-4 sm:mr-0 mr-2" />
                  <span className="sm:hidden">Subscribe</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border pt-6 pb-6 sm:pt-8 sm:pb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col md:flex-row items-center gap-2 text-center md:text-left">
              <p className="text-muted-foreground text-xs sm:text-sm" data-testid="text-copyright">
                © 2024 RAC - Rajiv Aggarwal & Co. All rights reserved.
              </p>
              <div className="hidden md:block w-1 h-1 bg-muted-foreground rounded-full"></div>
              <p className="text-muted-foreground text-[10px] sm:text-xs" data-testid="text-made-with">
                Made with ❤️ in India
              </p>
            </div>
            <div className="flex items-center flex-wrap justify-center gap-3 sm:gap-4 text-center">
              <a
                href="#"
                data-testid="link-privacy-policy"
                className="text-muted-foreground hover:text-primary active:text-primary text-xs sm:text-sm transition-colors"
              >
                Privacy Policy
              </a>
              <span className="text-muted-foreground text-xs">•</span>
              <a
                href="#"
                data-testid="link-terms-of-service"
                className="text-muted-foreground hover:text-primary active:text-primary text-xs sm:text-sm transition-colors"
              >
                Terms of Service
              </a>
              <span className="text-muted-foreground text-xs">•</span>
              <a
                href="#"
                data-testid="link-site-map"
                className="text-muted-foreground hover:text-primary active:text-primary text-xs sm:text-sm transition-colors"
              >
                Site Map
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
