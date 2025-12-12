'use client';

import { Button } from "@/components/ui/button";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Hire Accountant", href: "#" },
    { label: "Features", href: "#" },
    { label: "Services", href: "#", hasDropdown: true },
    { label: "E invoices", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Contact", href: "#" },
  ];

  return (
    <nav className="fixed top-4 left-4 right-4 z-50">
      <div className="container mx-auto px-6 lg:px-8 bg-[hsl(220,70%,25%)] rounded-2xl shadow-lg">
        <div className="flex items-center justify-between h-14 lg:h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">C</span>
            </div>
            <span className="font-bold text-xl text-white">Contataxpay</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors"
              >
                {link.label}
                {link.hasDropdown && <ChevronDown className="w-4 h-4" />}
              </a>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-primary bg-white rounded-full hover:bg-white/90 transition-colors">
              <Globe className="w-4 h-4" />
              <span>ENG</span>
              <ChevronDown className="w-3 h-3" />
            </button>
            <a href="#" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              Help
            </a>
            <a href="#" className="text-sm font-medium text-white/80 hover:text-white transition-colors">
              Login
            </a>
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-lg px-5">
              Sign up
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/20">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="flex items-center justify-between px-4 py-3 text-sm font-medium text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                >
                  {link.label}
                  {link.hasDropdown && <ChevronDown className="w-4 h-4" />}
                </a>
              ))}
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-white/20">
                <button className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-white/80">
                  <Globe className="w-4 h-4" />
                  <span>ENG</span>
                </button>
                <a href="#" className="px-4 py-3 text-sm font-medium text-white/80">
                  Help
                </a>
                <a href="#" className="px-4 py-3 text-sm font-medium text-white/80">
                  Login
                </a>
                <Button className="mx-4 bg-primary hover:bg-primary/90 text-white">
                  Sign up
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
