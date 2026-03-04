import ServiceCard from "@/components/ServiceCard";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  Clock,
  Code2,
  Cpu,
  DollarSign,
  Globe,
  Headphones,
  Network,
  Radio,
  Star,
  TrendingUp,
  Tv,
  Users,
  Wrench,
} from "lucide-react";
import { useEffect } from "react";

interface HomeProps {
  onOpenQuote: () => void;
}

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Custom websites and web applications built with modern technologies for maximum performance and user experience.",
    features: [
      "Custom Website Design",
      "E-commerce Development",
      "UI/UX Design",
    ],
  },
  {
    icon: Code2,
    title: "Software Solutions",
    description:
      "Tailored software systems that streamline your operations, from ERP/CRM to cloud-based automation tools.",
    features: ["ERP & CRM Systems", "Cloud Applications", "Automation Tools"],
  },
  {
    icon: Radio,
    title: "Media Solutions",
    description:
      "End-to-end media infrastructure including live streaming setup, media server deployment, and content systems.",
    features: ["Live Streaming Setup", "Media Server Deployment", "CMS"],
  },
  {
    icon: Tv,
    title: "Streaming Services",
    description:
      "Scalable streaming infrastructure for OTT platforms, live events, and secure broadcasting systems.",
    features: ["Live Streaming Servers", "OTT Setup", "Event Streaming"],
  },
  {
    icon: Camera,
    title: "Surveillance Systems",
    description:
      "Professional security infrastructure including CCTV installation, IP cameras, and remote monitoring.",
    features: ["CCTV Installation", "IP Camera Solutions", "Remote Monitoring"],
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description:
      "Data-driven marketing strategies to boost your online presence through SEO, social media, and paid ads.",
    features: ["SEO Optimization", "Social Media Marketing", "Branding"],
  },
];

const whyUs = [
  {
    icon: CheckCircle2,
    title: "Technical Expertise",
    description:
      "Deep knowledge across web, software, media, and security domains.",
  },
  {
    icon: Wrench,
    title: "Customized Solutions",
    description:
      "Every project is tailored to your unique business requirements.",
  },
  {
    icon: DollarSign,
    title: "Affordable Pricing",
    description:
      "Premium quality delivered at competitive, transparent pricing.",
  },
  {
    icon: Headphones,
    title: "Reliable Support",
    description:
      "Dedicated after-sales support and maintenance for all projects.",
  },
  {
    icon: Cpu,
    title: "Modern Technologies",
    description:
      "We use the latest tools and frameworks for future-proof solutions.",
  },
  {
    icon: Network,
    title: "Scalable Infrastructure",
    description:
      "Systems designed to grow with your business, from startup to enterprise.",
  },
];

const stats = [
  { icon: Users, value: "200+", label: "Happy Clients" },
  { icon: Award, value: "350+", label: "Projects Delivered" },
  { icon: Clock, value: "5+", label: "Years Experience" },
  { icon: Star, value: "98%", label: "Client Satisfaction" },
];

const clients = [
  "Startups & SMBs",
  "Educational Institutions",
  "Corporate Businesses",
  "Media Houses",
  "Retail Establishments",
  "E-commerce Brands",
];

export default function Home({ onOpenQuote }: HomeProps) {
  useScrollReveal();

  useEffect(() => {
    document.title =
      "Implement Media Solution - Innovative Digital & Technology Solutions";
  }, []);

  return (
    <main>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg">
        {/* Grid overlay */}
        <div className="absolute inset-0 hero-grid opacity-40 pointer-events-none" />

        {/* Glow orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none animate-pulse-glow"
          style={{
            background:
              "radial-gradient(circle, oklch(0.65 0.2 220 / 0.12) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full pointer-events-none animate-pulse-glow"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.18 200 / 0.08) 0%, transparent 70%)",
            filter: "blur(50px)",
            animationDelay: "1.5s",
          }}
        />

        {/* Background image */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: "url(/assets/generated/hero-bg.dim_1920x1080.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center pt-24 pb-16">
          {/* Pill badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 text-xs font-semibold text-[oklch(0.75_0.18_200)] animate-fade-in"
            style={{
              background: "oklch(0.65 0.2 220 / 0.1)",
              border: "1px solid oklch(0.65 0.2 220 / 0.3)",
              animationDelay: "0.2s",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.75_0.18_200)] animate-pulse" />
            Technology & Media Solutions Company
          </div>

          <h1
            className="font-display font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-none tracking-tight text-white mb-6 animate-slide-up"
            style={{ animationDelay: "0.1s" }}
          >
            Innovative{" "}
            <span className="gradient-text">Digital & Technology</span>
            <br />
            Solutions for Modern
            <br />
            Businesses
          </h1>

          <p
            className="text-[oklch(0.65_0.06_240)] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            From web development and software engineering to media
            infrastructure and surveillance systems — we deliver end-to-end
            digital solutions that drive growth.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up"
            style={{ animationDelay: "0.3s" }}
          >
            <button
              type="button"
              data-ocid="hero.quote_button"
              onClick={onOpenQuote}
              className="btn-glow px-8 py-4 rounded-xl text-base font-bold text-white w-full sm:w-auto"
            >
              Get a Quote
            </button>
            <Link
              to="/services"
              data-ocid="hero.services_button"
              className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white w-full sm:w-auto justify-center transition-all duration-300 hover:bg-[oklch(0.65_0.2_220/0.15)]"
              style={{
                border: "1px solid oklch(0.65 0.2 220 / 0.35)",
                background: "oklch(0.15 0.03 252 / 0.5)",
              }}
            >
              Our Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
            <div className="w-px h-12 bg-gradient-to-b from-transparent to-[oklch(0.65_0.2_220)]" />
            <p className="text-xs text-[oklch(0.5_0.04_240)] tracking-widest uppercase">
              Scroll
            </p>
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="py-16 relative overflow-hidden">
        <div className="section-divider absolute top-0 left-0 right-0" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map(({ icon: Icon, value, label }, i) => (
              <div
                key={label}
                className={`stat-card reveal reveal-delay-${i + 1} rounded-xl p-6 text-center group hover:shadow-glow transition-all duration-300`}
              >
                <div className="flex justify-center mb-3">
                  <Icon className="w-6 h-6 text-[oklch(0.75_0.18_200)] group-hover:scale-110 transition-transform" />
                </div>
                <div className="font-display font-black text-3xl sm:text-4xl gradient-text mb-1">
                  {value}
                </div>
                <div className="text-xs sm:text-sm text-[oklch(0.6_0.04_240)] font-medium">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="section-divider absolute bottom-0 left-0 right-0" />
      </section>

      {/* ===== SERVICES PREVIEW ===== */}
      <section className="py-24 relative">
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 50%, oklch(0.65 0.2 220 / 0.06) 0%, transparent 70%)",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Section heading */}
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.65_0.2_220)] mb-3 reveal">
              What We Offer
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-4 reveal reveal-delay-1">
              Our Core <span className="gradient-text">Services</span>
            </h2>
            <p className="text-[oklch(0.6_0.04_240)] text-lg max-w-2xl mx-auto reveal reveal-delay-2">
              Comprehensive digital and technology solutions tailored for
              businesses of all sizes and industries.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <div key={svc.title} data-ocid={`services.item.${i + 1}`}>
                <ServiceCard
                  icon={svc.icon}
                  title={svc.title}
                  description={svc.description}
                  features={svc.features}
                  index={i}
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-12 reveal">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:gap-3"
              style={{
                border: "1px solid oklch(0.65 0.2 220 / 0.35)",
                background: "oklch(0.15 0.03 252 / 0.5)",
              }}
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-24 relative overflow-hidden">
        <div className="section-divider absolute top-0 left-0 right-0" />
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, transparent, oklch(0.65 0.2 220 / 0.04), transparent)",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: text */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.65_0.2_220)] mb-3 reveal">
                Why Choose Us
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-6 reveal reveal-delay-1">
                Why <span className="gradient-text">Implement Media</span>
                <br />
                Solution?
              </h2>
              <p className="text-[oklch(0.6_0.04_240)] text-lg leading-relaxed reveal reveal-delay-2">
                We combine deep technical expertise with a client-first approach
                to deliver solutions that truly make a difference. From concept
                to deployment, we're your trusted technology partner.
              </p>
              <div className="mt-8 reveal reveal-delay-3">
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="btn-glow px-6 py-3 rounded-xl text-sm font-bold text-white"
                >
                  Start Your Project
                </button>
              </div>
            </div>

            {/* Right: grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {whyUs.map(({ icon: Icon, title, description }, i) => (
                <div
                  key={title}
                  className={`glass-card reveal reveal-delay-${(i % 4) + 1} p-5 group`}
                >
                  <div
                    className="w-10 h-10 rounded-lg mb-4 flex items-center justify-center group-hover:scale-110 transition-transform"
                    style={{
                      background: "oklch(0.65 0.2 220 / 0.15)",
                      border: "1px solid oklch(0.65 0.2 220 / 0.25)",
                    }}
                  >
                    <Icon className="w-5 h-5 text-[oklch(0.75_0.18_200)]" />
                  </div>
                  <h3 className="font-heading font-bold text-white text-sm mb-2">
                    {title}
                  </h3>
                  <p className="text-[oklch(0.6_0.04_240)] text-xs leading-relaxed">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="section-divider absolute bottom-0 left-0 right-0" />
      </section>

      {/* ===== CLIENTS TRUST ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.65_0.2_220)] mb-3 reveal">
              Trusted By
            </p>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white mb-4 reveal reveal-delay-1">
              Industries We Serve
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {clients.map((client, i) => (
              <div
                key={client}
                className={`reveal reveal-delay-${(i % 6) + 1} px-6 py-3 rounded-full text-sm font-semibold text-[oklch(0.75_0.05_240)] hover:text-white transition-all duration-300 cursor-default`}
                style={{
                  border: "1px solid oklch(0.65 0.2 220 / 0.25)",
                  background: "oklch(0.15 0.03 252 / 0.5)",
                }}
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
      <section className="py-20 relative overflow-hidden">
        <div className="section-divider absolute top-0 left-0 right-0" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div
            className="relative rounded-2xl overflow-hidden p-10 sm:p-16 text-center reveal"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.15 0.05 245 / 0.9) 0%, oklch(0.13 0.04 265 / 0.9) 100%)",
              border: "1px solid oklch(0.65 0.2 220 / 0.25)",
            }}
          >
            {/* Glow orb */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, oklch(0.65 0.2 220 / 0.12) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />

            <div className="relative z-10">
              <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-4">
                Ready to Transform Your{" "}
                <span className="gradient-text">Business?</span>
              </h2>
              <p className="text-[oklch(0.65_0.06_240)] text-lg max-w-xl mx-auto mb-10">
                Let's discuss your project and build something extraordinary
                together. Get a free consultation today.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="btn-glow px-8 py-4 rounded-xl text-base font-bold text-white w-full sm:w-auto"
                >
                  Get a Free Quote
                </button>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white w-full sm:w-auto transition-all duration-300 hover:bg-[oklch(0.65_0.2_220/0.1)]"
                  style={{
                    border: "1px solid oklch(0.65 0.2 220 / 0.35)",
                  }}
                >
                  Contact Us <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
