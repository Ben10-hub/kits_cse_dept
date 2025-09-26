import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";
import myLogo from "@/assets/my-logo.png";

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/clubs", label: "Clubs" },
    { path: "/events", label: "Events" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="bg-primary text-primary-foreground sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Title */}
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <div>
              <img src={myLogo} alt="Logo" className="w-8 h-8" />
            </div>
            <div className="hidden sm:block">
              <div className="text-xl font-bold">CSE Department</div>
              <div className="text-sm opacity-90">KITS Akshar Institute</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-medium hover:text-accent transition-colors ${
                  isActive(link.path) ? "text-accent border-b-2 border-accent pb-1" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Login Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="outline" size="sm" asChild className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/faculty-login" className="!text-black">Faculty</Link>
            </Button>
            <Button variant="secondary" size="sm" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link to="/student-login">Student</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-primary-foreground/20">
            <div className="space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block py-2 px-4 rounded-lg font-medium transition-colors ${
                    isActive(link.path)
                      ? "bg-accent text-accent-foreground"
                      : "hover:bg-primary/10"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="flex space-x-3 pt-3 px-4">
                <Button variant="outline" size="sm" asChild className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary flex-1">
                  <Link to="/faculty-login" onClick={() => setIsMenuOpen(false)}>Faculty</Link>
                </Button>
                <Button variant="secondary" size="sm" asChild className="bg-accent hover:bg-accent/90 text-accent-foreground flex-1">
                  <Link to="/student-login" onClick={() => setIsMenuOpen(false)}>Student</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;