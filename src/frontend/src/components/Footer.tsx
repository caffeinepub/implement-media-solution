import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiX } from "react-icons/si";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Contact", to: "/contact" },
];

const services = [
  "Web Development",
  "Software Solutions",
  "Media Solutions",
  "Streaming Services",
  "Surveillance Systems",
  "Digital Marketing",
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="relative mt-0">
      {/* Top gradient divider */}
      <div className="section-divider" />

      <div
        className="pt-16 pb-8"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.12 0.025 252) 0%, oklch(0.09 0.02 252) 100%)",
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-4">
                <img
                  src="/assets/generated/ims-logo-transparent.dim_400x100.png"
                  alt="Implement Media Solution"
                  className="h-10 w-auto"
                />
              </Link>
              <p className="text-[oklch(0.6_0.04_240)] text-sm leading-relaxed mb-5">
                Delivering innovative digital & technology solutions that
                empower businesses to grow in the modern era.
              </p>
              {/* Social Links */}
              <div className="flex gap-3">
                {[
                  { Icon: SiFacebook, label: "Facebook", href: "#" },
                  { Icon: SiX, label: "X (Twitter)", href: "#" },
                  { Icon: SiLinkedin, label: "LinkedIn", href: "#" },
                  { Icon: SiInstagram, label: "Instagram", href: "#" },
                ].map(({ Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-[oklch(0.6_0.04_240)] hover:text-[oklch(0.75_0.18_200)] hover:bg-[oklch(0.65_0.2_220/0.15)] border border-[oklch(0.65_0.2_220/0.2)] transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-heading font-bold text-white text-sm uppercase tracking-widest mb-5">
                Quick Links
              </h3>
              <ul className="flex flex-col gap-2.5">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="flex items-center gap-2 text-sm text-[oklch(0.6_0.04_240)] hover:text-[oklch(0.75_0.18_200)] transition-colors group"
                    >
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-heading font-bold text-white text-sm uppercase tracking-widest mb-5">
                Services
              </h3>
              <ul className="flex flex-col gap-2.5">
                {services.map((svc) => (
                  <li key={svc}>
                    <Link
                      to="/services"
                      className="flex items-center gap-2 text-sm text-[oklch(0.6_0.04_240)] hover:text-[oklch(0.75_0.18_200)] transition-colors group"
                    >
                      <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                      {svc}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-heading font-bold text-white text-sm uppercase tracking-widest mb-5">
                Contact Us
              </h3>
              <ul className="flex flex-col gap-4">
                <li>
                  <a
                    href="mailto:inc.mohsin@gmail.com"
                    className="flex items-start gap-3 text-sm text-[oklch(0.6_0.04_240)] hover:text-[oklch(0.75_0.18_200)] transition-colors"
                  >
                    <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-[oklch(0.65_0.2_220)]" />
                    inc.mohsin@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+916301573320"
                    className="flex items-start gap-3 text-sm text-[oklch(0.6_0.04_240)] hover:text-[oklch(0.75_0.18_200)] transition-colors"
                  >
                    <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-[oklch(0.65_0.2_220)]" />
                    +91 6301573320
                  </a>
                </li>
                <li>
                  <a
                    href="tel:+917842315100"
                    className="flex items-start gap-3 text-sm text-[oklch(0.6_0.04_240)] hover:text-[oklch(0.75_0.18_200)] transition-colors"
                  >
                    <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-[oklch(0.65_0.2_220)]" />
                    +91 7842315100
                  </a>
                </li>
                <li>
                  <div className="flex items-start gap-3 text-sm text-[oklch(0.6_0.04_240)]">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[oklch(0.65_0.2_220)]" />
                    India
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="section-divider mb-6" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[oklch(0.5_0.03_240)]">
            <p>
              &copy; {currentYear} Implement Media Solution Pvt Ltd. All rights
              reserved.
            </p>
            <p>
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[oklch(0.65_0.2_220)] hover:text-[oklch(0.75_0.18_200)] transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
