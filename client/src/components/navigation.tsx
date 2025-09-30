import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-card/80 backdrop-blur-md shadow-sm border-b border-border/30 pt-[env(safe-area-inset-top)]">
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 sm:space-x-4" data-testid="logo-section">
            <img 
              src="/src/assets/logo.jpeg" 
              alt="RAC Logo" 
              className="h-12 w-12 sm:h-14 sm:w-14 object-cover rounded-xl shadow-md"
            />
            <div>
              <div className="text-xl sm:text-2xl font-serif font-bold text-foreground">RAC</div>
              <div className="text-xs tracking-wider text-muted-foreground">CONCRETE PRODUCTS</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              data-testid="nav-link-home"
              className={`text-foreground hover:text-primary transition-colors font-medium py-2 ${
                location === "/" ? "text-primary" : ""
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              data-testid="nav-link-about"
              className={`text-foreground hover:text-primary transition-colors font-medium py-2 ${
                location === "/about" ? "text-primary" : ""
              }`}
            >
              About
            </Link>
            <Link
              href="/services"
              data-testid="nav-link-services"
              className={`text-foreground hover:text-primary transition-colors font-medium py-2 ${
                location === "/services" ? "text-primary" : ""
              }`}
            >
              Services
            </Link>
            <Link
              href="/machinery"
              data-testid="nav-link-machinery"
              className={`text-foreground hover:text-primary transition-colors font-medium py-2 ${
                location === "/machinery" ? "text-primary" : ""
              }`}
            >
              Machinery
            </Link>
            <Link
              href="/contact"
              data-testid="nav-link-contact"
              className={`text-foreground hover:text-primary transition-colors font-medium py-2 ${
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
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              className="w-11 h-11 flex items-center justify-center text-foreground hover:text-primary active:bg-primary/10 rounded-lg transition-colors focus-visible:ring-2 focus-visible:ring-primary"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute left-0 right-0 top-full bg-white dark:bg-card border-b border-border shadow-lg">
            <div className="container mx-auto px-4 py-3 space-y-1 pb-[calc(12px+env(safe-area-inset-bottom))]">
              <Link
                href="/"
                onClick={closeMenu}
                data-testid="mobile-nav-link-home"
                className={`block py-3 px-4 -mx-4 rounded-lg text-base font-medium transition-colors ${
                  location === "/" ? "bg-primary/10 text-primary" : "text-foreground hover:bg-primary/5 active:bg-primary/10"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={closeMenu}
                data-testid="mobile-nav-link-about"
                className={`block py-3 px-4 -mx-4 rounded-lg text-base font-medium transition-colors ${
                  location === "/about" ? "bg-primary/10 text-primary" : "text-foreground hover:bg-primary/5 active:bg-primary/10"
                }`}
              >
                About
              </Link>
              <Link
                href="/services"
                onClick={closeMenu}
                data-testid="mobile-nav-link-services"
                className={`block py-3 px-4 -mx-4 rounded-lg text-base font-medium transition-colors ${
                  location === "/services" ? "bg-primary/10 text-primary" : "text-foreground hover:bg-primary/5 active:bg-primary/10"
                }`}
              >
                Services
              </Link>
              <Link
                href="/machinery"
                onClick={closeMenu}
                data-testid="mobile-nav-link-machinery"
                className={`block py-3 px-4 -mx-4 rounded-lg text-base font-medium transition-colors ${
                  location === "/machinery" ? "bg-primary/10 text-primary" : "text-foreground hover:bg-primary/5 active:bg-primary/10"
                }`}
              >
                Machinery
              </Link>
              <Link
                href="/contact"
                onClick={closeMenu}
                data-testid="mobile-nav-link-contact"
                className={`block py-3 px-4 -mx-4 rounded-lg text-base font-medium transition-colors ${
                  location === "/contact" ? "bg-primary/10 text-primary" : "text-foreground hover:bg-primary/5 active:bg-primary/10"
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
