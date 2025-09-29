import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-card/80 backdrop-blur-md shadow-sm border-b border-border/30">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4" data-testid="logo-section">
            <img 
              src="/src/assets/logo.jpeg" 
              alt="RAC Logo" 
              className="h-14 w-14 object-cover rounded-xl shadow-md"
            />
            <div>
              <div className="text-2xl font-serif font-bold text-foreground">RAC</div>
              <div className="text-xs tracking-wider text-muted-foreground">CONCRETE PRODUCTS</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              data-testid="nav-link-home"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location === "/" ? "text-primary" : ""
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              data-testid="nav-link-about"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location === "/about" ? "text-primary" : ""
              }`}
            >
              About
            </Link>
            <Link
              href="/services"
              data-testid="nav-link-services"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location === "/services" ? "text-primary" : ""
              }`}
            >
              Services
            </Link>
            <Link
              href="/machinery"
              data-testid="nav-link-machinery"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location === "/machinery" ? "text-primary" : ""
              }`}
            >
              Machinery
            </Link>
            <Link
              href="/contact"
              data-testid="nav-link-contact"
              className={`text-foreground hover:text-primary transition-colors font-medium ${
                location === "/contact" ? "text-primary" : ""
              }`}
            >
              Contact
            </Link>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-mobile-menu"
              className="text-foreground hover:text-primary"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <div className="flex flex-col space-y-3">
              <Link
                href="/"
                onClick={closeMenu}
                data-testid="mobile-nav-link-home"
                className={`text-foreground hover:text-primary transition-colors font-medium text-left ${
                  location === "/" ? "text-primary" : ""
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={closeMenu}
                data-testid="mobile-nav-link-about"
                className={`text-foreground hover:text-primary transition-colors font-medium text-left ${
                  location === "/about" ? "text-primary" : ""
                }`}
              >
                About
              </Link>
              <Link
                href="/services"
                onClick={closeMenu}
                data-testid="mobile-nav-link-services"
                className={`text-foreground hover:text-primary transition-colors font-medium text-left ${
                  location === "/services" ? "text-primary" : ""
                }`}
              >
                Services
              </Link>
              <Link
                href="/machinery"
                onClick={closeMenu}
                data-testid="mobile-nav-link-machinery"
                className={`text-foreground hover:text-primary transition-colors font-medium text-left ${
                  location === "/machinery" ? "text-primary" : ""
                }`}
              >
                Machinery
              </Link>
              <Link
                href="/contact"
                onClick={closeMenu}
                data-testid="mobile-nav-link-contact"
                className={`text-foreground hover:text-primary transition-colors font-medium text-left ${
                  location === "/contact" ? "text-primary" : ""
                }`}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
