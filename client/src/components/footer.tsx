import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Services", href: "#services" },
    { label: "Plant & Machinery", href: "#machinery" },
    { label: "Contact", href: "#contact" },
  ];

  const services = [
    { label: "Concrete Blocks", href: "#" },
    { label: "Concrete Bricks", href: "#" },
    { label: "Pavers", href: "#" },
    { label: "Bitumen Roads", href: "#" },
    { label: "Kerb Stones", href: "#" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace("#", ""));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6" data-testid="footer-logo">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">R</span>
              </div>
              <div>
                <div className="text-xl font-bold">RAC - Rajiv Aggarwal & Co.</div>
                <div className="text-sm text-muted-foreground">Concrete Products Excellence</div>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md" data-testid="text-footer-description">
              Setting the standard in concrete excellence with over 35 years of experience, German technology, and unwavering commitment to quality.
            </p>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
                <Award className="text-primary w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-semibold" data-testid="text-iso-certified">ISO Certified</div>
                <div className="text-xs text-muted-foreground" data-testid="text-iso-numbers">9001:2015 & 14001:2015</div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6" data-testid="text-quick-links-title">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-muted-foreground hover:text-primary transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6" data-testid="text-services-title">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a
                    href={service.href}
                    data-testid={`link-service-${service.label.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-muted-foreground hover:text-accent transition-colors"
                  >
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-muted-foreground text-sm" data-testid="text-copyright">
              © 2024 RAC - Rajiv Aggarwal & Co. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a
                href="#"
                data-testid="link-privacy-policy"
                className="text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                data-testid="link-terms-of-service"
                className="text-muted-foreground hover:text-primary text-sm transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                data-testid="link-site-map"
                className="text-muted-foreground hover:text-primary text-sm transition-colors"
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
