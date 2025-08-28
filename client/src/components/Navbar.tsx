import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/products/umbra", label: "Products" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-4 left-4 right-4 z-50 glass-card-strong rounded-[24px] border border-white/20">
      <nav className="container mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="hover:scale-105 transition-transform duration-300">
              <img 
                src="/attached_assets/generated_images/Safience_logo_transparent_background_daf09f6a.png" 
                alt="Company Logo" 
                className="h-12 w-auto"
                data-testid="navbar-logo"
              />
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-all duration-300 hover:text-primary px-4 py-2 rounded-2xl hover:bg-white/20 ${
                  location === item.href ? 'text-primary bg-white/30' : 'text-foreground'
                }`}
                data-testid={`nav-link-${item.label.toLowerCase()}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant="outline" 
              size="sm"
              className="morphism-hover border-white/30 text-foreground hover:text-primary bg-white/20 backdrop-blur-sm rounded-2xl font-semibold"
              data-testid="button-request-demo"
            >
              Request Demo
            </Button>
            <Button 
              size="sm"
              className="premium-button shadow-lg"
              data-testid="button-get-started"
            >
              Get Started
            </Button>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={toggleMobileMenu}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu fixed top-24 left-4 right-4 rounded-[24px] border border-white/20 z-40 md:hidden ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="p-8 space-y-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block text-xl font-semibold text-foreground hover:text-primary transition-colors duration-300 py-2"
              onClick={() => setIsMobileMenuOpen(false)}
              data-testid={`mobile-nav-link-${item.label.toLowerCase()}`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-8 space-y-4">
            <Button 
              variant="outline" 
              className="w-full morphism-hover border-white/30 bg-white/20 backdrop-blur-sm rounded-2xl font-semibold py-3"
              data-testid="mobile-button-request-demo"
            >
              Request Demo
            </Button>
            <Button 
              className="w-full premium-button py-3"
              data-testid="mobile-button-get-started"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
