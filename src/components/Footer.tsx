import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, GraduationCap } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted border-t">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Department Info */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-6 h-6 text-accent" />
              <span className="font-bold text-lg">CSE Department</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Computer Science & Engineering Department at KITS Akshar Institute of Technology,
              fostering innovation and excellence in technology education.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">Quick Links</h3>
            <div className="space-y-2">
              {[
                { to: "/about", label: "About Department" },
                { to: "/clubs", label: "Student Clubs" },
                { to: "/events", label: "Events & Notices" },
                { to: "/contact", label: "Contact Us" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-muted-foreground hover:text-accent transition-colors text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Login Portals */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">Portals</h3>
            <div className="space-y-2">
              <Link
                to="/faculty-login"
                className="block text-muted-foreground hover:text-accent transition-colors text-sm"
              >
                Faculty Login
              </Link>
              <Link
                to="/student-login"
                className="block text-muted-foreground hover:text-accent transition-colors text-sm"
              >
                Student Login
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">Contact Info</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-accent flex-shrink-0" />
                <span>KITS Akshar ,Guntur,Andhara Pradesh</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-accent flex-shrink-0" />
                <span>+91 8099 456789</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-accent flex-shrink-0" />
                <span>cse@kitsakshar.ac.in</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>
            © {currentYear} KITS Akshar Institute of Technology - Computer Science & Engineering Department.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;