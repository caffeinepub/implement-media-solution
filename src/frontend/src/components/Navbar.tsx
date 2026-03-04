import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

interface NavbarProps {
  onOpenQuote: () => void;
}

const navLinks = [
  { label: "Home", to: "/", ocid: "nav.home_link" },
  { label: "About", to: "/about", ocid: "nav.about_link" },
  { label: "Services", to: "/services", ocid: "nav.services_link" },
  { label: "Portfolio", to: "/portfolio", ocid: "nav.portfolio_link" },
  { label: "Contact", to: "/contact", ocid: "nav.contact_link" },
];

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: location.pathname triggers the reset intentionally
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[oklch(0.12_0.025_252/0.95)] backdrop-blur-xl border-b border-[oklch(0.65_0.2_220/0.15)] shadow-[0_4px_32px_oklch(0_0_0/0.4)]"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 flex-shrink-0">
            <img
              src="/assets/generated/ims-logo-transparent.dim_400x100.png"
              alt="Implement Media Solution"
              className="h-10 md:h-12 w-auto"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={link.ocid}
                className={`nav-link text-sm font-medium tracking-wide pb-1 ${
                  location.pathname === link.to ? "active" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center">
            <button
              type="button"
              data-ocid="nav.quote_button"
              onClick={onOpenQuote}
              className="btn-glow px-5 py-2.5 rounded-lg text-sm font-semibold text-white cursor-pointer"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            data-ocid="nav.menu_toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-lg text-[oklch(0.75_0.05_240)] hover:text-white hover:bg-[oklch(0.65_0.2_220/0.15)] transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden transition-all duration-300 overflow-hidden ${
            menuOpen ? "max-h-96 opacity-100 pb-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="glass-card p-4 mt-2 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                data-ocid={link.ocid}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === link.to
                    ? "bg-[oklch(0.65_0.2_220/0.2)] text-white"
                    : "text-[oklch(0.75_0.05_240)] hover:bg-[oklch(0.65_0.2_220/0.1)] hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2 border-t border-[oklch(0.65_0.2_220/0.2)]">
              <Button
                data-ocid="nav.quote_button"
                onClick={onOpenQuote}
                className="w-full btn-glow text-white font-semibold"
              >
                Get a Quote
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
