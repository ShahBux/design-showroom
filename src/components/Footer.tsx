import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="section-padding bg-card border-t border-border">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-12">
        <div>
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4">
            <span className="text-primary italic">Design</span> Showroom
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground font-body leading-relaxed">
            An immersive design destination in West London, featuring curated luxury interiors and exteriors from world-class brands.
          </p>
        </div>

        <div>
          <h5 className="font-heading text-base sm:text-lg text-foreground mb-3 sm:mb-4">Quick Links</h5>
          <nav className="flex flex-col gap-2 sm:gap-3">
            {["Home", "About", "Services", "Portfolio", "Testimonials"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-muted-foreground font-body text-xs sm:text-sm hover:text-primary transition-colors"
              >
                {link}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <h5 className="font-heading text-base sm:text-lg text-foreground mb-3 sm:mb-4">Contact</h5>
          <div className="flex flex-col gap-3 sm:gap-4 text-muted-foreground font-body text-xs sm:text-sm">
            <div className="flex items-center gap-2 sm:gap-3">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
              123 Design Street, New York, NY
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
              info@designshowroom.com
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary flex-shrink-0" />
              +123 456 7890
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-6 sm:pt-8 text-center">
        <p className="text-muted-foreground font-body text-xs sm:text-sm">
          © 2026 Design Showroom. All rights reserved. Designed by Shah Bux
        </p>
      </div>
    </footer>
  );
};

export default Footer;
