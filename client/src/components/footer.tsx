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
        <div className="py-6 sm:py-12 lg:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-10 lg:gap-8">
          {/* Company Info */}
          <div className="sm:col-span-2 lg:col-span-2 pb-4 sm:pb-0 border-b sm:border-b-0 border-border">
            <div className="flex items-center space-x-3 mb-4 sm:mb-6" data-testid="footer-logo">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-primary-foreground select-none">R</span>
              </div>
              <div>
                <div className="text-lg sm:text-xl font-bold leading-tight">RAC - Rajiv Aggarwal & Co.</div>
                <div className="text-sm text-muted-foreground/90">Concrete Products Excellence</div>
              </div>
            </div>
            <p className="text-sm sm:text-base text-muted-foreground/90 mb-5 sm:mb-6 max-w-md leading-relaxed" data-testid="text-footer-description">
              Setting the standard in concrete excellence with over 35 years of experience, German technology, and unwavering commitment to quality.
            </p>
            
            {/* Certifications */}
            <div className="flex items-center space-x-3 sm:space-x-4 mb-5 sm:mb-6">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 text-primary select-none" />
              </div>
              <div>
                <div className="text-sm font-semibold" data-testid="text-iso-certified">ISO Certified</div>
                <div className="text-xs text-muted-foreground/80" data-testid="text-iso-numbers">9001:2015 & 14001:2015</div>
              </div>
            </div>

            {/* Social Media */}
            <div className="flex space-x-3 sm:space-x-4">
              <a 
                href="#" 
                aria-label="Visit our Facebook page"
                data-testid="link-facebook" 
                className="w-11 h-11 bg-primary/10 hover:bg-primary/20 active:bg-primary/30 rounded-lg flex items-center justify-center transition-colors focus-visible:ring-2 ring-offset-2 ring-offset-foreground focus-visible:ring-primary"
              >
                <Facebook className="w-5 h-5 text-primary select-none" />
              </a>
              <a 
                href="#" 
                aria-label="Visit our Twitter profile"
                data-testid="link-twitter" 
                className="w-11 h-11 bg-primary/10 hover:bg-primary/20 active:bg-primary/30 rounded-lg flex items-center justify-center transition-colors focus-visible:ring-2 ring-offset-2 ring-offset-foreground focus-visible:ring-primary"
              >
                <Twitter className="w-5 h-5 text-primary select-none" />
              </a>
              <a 
                href="#" 
                aria-label="Visit our LinkedIn page"
                data-testid="link-linkedin" 
                className="w-11 h-11 bg-primary/10 hover:bg-primary/20 active:bg-primary/30 rounded-lg flex items-center justify-center transition-colors focus-visible:ring-2 ring-offset-2 ring-offset-foreground focus-visible:ring-primary"
              >
                <Linkedin className="w-5 h-5 text-primary select-none" />
              </a>
              <a 
                href="#" 
                aria-label="Visit our Instagram profile"
                data-testid="link-instagram" 
                className="w-11 h-11 bg-primary/10 hover:bg-primary/20 active:bg-primary/30 rounded-lg flex items-center justify-center transition-colors focus-visible:ring-2 ring-offset-2 ring-offset-foreground focus-visible:ring-primary"
              >
                <Instagram className="w-5 h-5 text-primary select-none" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="pb-4 sm:pb-0 border-b sm:border-b-0 border-border">
            <h4 className="text-base sm:text-lg font-bold mb-3 sm:mb-5 scroll-mt-24" data-testid="text-quick-links-title">Quick Links</h4>
            <ul className="space-y-1">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="block py-3 -mx-2 px-2 rounded-lg text-sm font-medium text-muted-foreground/90 hover:text-primary active:bg-primary/10 transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="pb-4 sm:pb-0 border-b sm:border-b-0 border-border">
            <h4 className="text-base sm:text-lg font-bold mb-3 sm:mb-5 scroll-mt-24" data-testid="text-services-title">Our Services</h4>
            <ul className="space-y-1">
              {services.map((service, index) => (
                <li key={index}>
                  <Link
                    href={service.href}
                    data-testid={`link-service-${service.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="block py-3 -mx-2 px-2 rounded-lg text-sm font-medium text-muted-foreground/90 hover:text-primary active:bg-primary/10 transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h4 className="text-base sm:text-lg font-bold mb-4 sm:mb-5 scroll-mt-24" data-testid="text-contact-title">Get In Touch</h4>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-5">
              <a 
                href="tel:+919876543210" 
                aria-label="Call us at +91 98765 43210"
                className="flex items-center space-x-3 group min-h-11 py-1"
              >
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                  <Phone className="w-4 h-4 text-primary select-none" />
                </div>
                <div>
                  <div className="text-sm font-medium group-hover:text-primary transition-colors" data-testid="text-phone">+91 98765 43210</div>
                  <div className="text-xs text-muted-foreground/80">Mon-Sat, 9AM-6PM</div>
                </div>
              </a>
              
              <a 
                href="mailto:info@rajivaggarwal.com" 
                aria-label="Email us at info@rajivaggarwal.com"
                className="flex items-center space-x-3 group min-h-11 py-1"
              >
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/30 transition-colors">
                  <Mail className="w-4 h-4 text-primary select-none" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium group-hover:text-primary transition-colors truncate" data-testid="text-email">info@rajivaggarwal.com</div>
                  <div className="text-xs text-muted-foreground/80">Quick response guaranteed</div>
                </div>
              </a>
              
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-primary select-none" />
                </div>
                <div>
                  <div className="text-sm font-medium" data-testid="text-address">Industrial Area, Phase-II</div>
                  <div className="text-xs text-muted-foreground/80">Chandigarh, India</div>
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="border-t border-border pt-5">
              <h5 className="text-sm font-semibold mb-3" data-testid="text-newsletter-title">Stay Updated</h5>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input 
                  type="email"
                  placeholder="Your email" 
                  data-testid="input-newsletter-email"
                  className="flex-1 h-11 sm:h-10 bg-background/10 border-background/20 text-background placeholder:text-muted-foreground/60 text-sm focus-visible:ring-2 focus-visible:ring-primary"
                />
                <Button 
                  size="sm" 
                  data-testid="button-newsletter-subscribe" 
                  className="h-11 sm:h-10 sm:px-4 w-full sm:w-auto focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <Send className="w-4 h-4 sm:mr-0 mr-2" />
                  <span className="sm:hidden">Subscribe</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border pt-5 pb-[calc(20px+env(safe-area-inset-bottom))] sm:pt-8 sm:pb-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col md:flex-row items-center gap-2 text-center md:text-left">
              <p className="text-xs sm:text-sm text-muted-foreground/90" data-testid="text-copyright">
                © 2024 RAC - Rajiv Aggarwal & Co. All rights reserved.
              </p>
              <div className="hidden md:block w-1 h-1 bg-muted-foreground/60 rounded-full"></div>
              <p className="text-xs text-muted-foreground/80" data-testid="text-made-with">
                Made with ❤️ in India
              </p>
            </div>
            <div className="flex items-center flex-wrap justify-center gap-3 sm:gap-4 text-center">
              <a
                href="#"
                data-testid="link-privacy-policy"
                className="text-xs sm:text-sm text-muted-foreground/90 hover:text-primary active:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:rounded focus-visible:outline-none px-1 py-1"
              >
                Privacy Policy
              </a>
              <span className="text-xs text-muted-foreground/60">•</span>
              <a
                href="#"
                data-testid="link-terms-of-service"
                className="text-xs sm:text-sm text-muted-foreground/90 hover:text-primary active:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:rounded focus-visible:outline-none px-1 py-1"
              >
                Terms of Service
              </a>
              <span className="text-xs text-muted-foreground/60">•</span>
              <a
                href="#"
                data-testid="link-site-map"
                className="text-xs sm:text-sm text-muted-foreground/90 hover:text-primary active:text-primary transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:rounded focus-visible:outline-none px-1 py-1"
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
