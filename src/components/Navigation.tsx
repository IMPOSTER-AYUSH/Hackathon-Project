import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", type: "page", to: "/" },
    { label: "Problem", type: "hash", to: "/#problem" },
    { label: "Solution", type: "hash", to: "/#solution" },
    { label: "Features", type: "hash", to: "/#features" },
    { label: "Impact", type: "hash", to: "/#impact" },
    { label: "Contact", type: "hash", to: "/#contact" },
    { label: "Student Dashboard", type: "page", to: "/student-dashboard" },
    { label: "Teacher Dashboard", type: "page", to: "/teacher-dashboard" },
  ];

  const renderLink = (link: any, className: string, onClick?: () => void) => {
    if (link.type === "hash") {
      return (
        <HashLink
          smooth
          to={link.to}
          onClick={onClick}
          className={className}
        >
          {link.label}
        </HashLink>
      );
    }
    return (
      <Link to={link.to} onClick={onClick} className={className}>
        {link.label}
      </Link>
    );
  };

  return (
    <nav className="fixed top-0 w-full bg-card/95 backdrop-blur-sm z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="text-xl font-heading font-bold bg-gradient-primary bg-clip-text text-transparent">
              Digital Shiksha
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
              renderLink(
                link,
                "text-foreground/80 hover:text-primary transition-colors duration-fast font-body"
              )
            )}
            <Button variant="hero" size="sm">
              Get Involved
            </Button>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            {navLinks.map((link) =>
              renderLink(
                link,
                "block py-2 text-foreground/80 hover:text-primary transition-colors duration-fast font-body",
                () => setIsOpen(false)
              )
            )}
            <Button variant="hero" size="sm" className="mt-4 w-full">
              Get Involved
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
