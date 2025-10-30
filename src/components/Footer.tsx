import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <img src="/simba-logo.png" alt="Simba Cement" className="h-12 mb-4" />
            <p className="text-primary-foreground/80 leading-relaxed">
              Empowering Kenya's construction industry with world-class materials and unwavering commitment to excellence.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#products" className="text-primary-foreground/80 hover:text-secondary transition-colors duration-300">
                  Products
                </a>
              </li>
              <li>
                <a href="#about" className="text-primary-foreground/80 hover:text-secondary transition-colors duration-300">
                  About Us
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="text-primary-foreground/80 hover:text-secondary transition-colors duration-300">
                  Why Choose Us
                </a>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-primary-foreground/80 hover:text-secondary transition-colors duration-300">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-of-service" className="text-primary-foreground/80 hover:text-secondary transition-colors duration-300">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-secondary" />
                <a href="tel:+254101658787" className="text-primary-foreground/80 hover:text-secondary transition-colors duration-300">
                  +254101658787
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-secondary" />
                <span className="text-primary-foreground/80">info@simbacement.co.ke</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-secondary flex-shrink-0 mt-1" />
                <span className="text-primary-foreground/80">Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Simba Cement. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
