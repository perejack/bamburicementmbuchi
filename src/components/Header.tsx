import { Phone } from "lucide-react";
import { Link } from "react-router-dom";
// Using the downloaded Simba logo from public directory

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border shadow-soft">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="/simba-logo.png" 
              alt="Simba Cement" 
              className="h-12 w-auto transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <a 
              href="#products" 
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
            >
              Products
            </a>
            <a 
              href="#about" 
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
            >
              About Us
            </a>
            <a 
              href="#why-choose-us" 
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
            >
              Why Choose Us
            </a>
          </nav>

          <a 
            href="tel:+254101658787"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 md:px-6 py-2.5 md:py-3 rounded-full hover:shadow-glow transition-all duration-300 font-semibold group text-sm md:text-base"
          >
            <Phone className="w-4 h-4 md:w-5 md:h-5 transition-transform duration-300 group-hover:rotate-12" />
            <span>+254101658787</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
