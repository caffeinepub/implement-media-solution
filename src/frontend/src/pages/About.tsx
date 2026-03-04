import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Camera,
  CheckCircle,
  Code2,
  Eye,
  Globe,
  Lightbulb,
  Radio,
  Shield,
  Target,
  TrendingUp,
  Tv,
  Zap,
} from "lucide-react";
import { useEffect } from "react";

interface AboutProps {
  onOpenQuote: () => void;
}

const expertiseItems = [
  { icon: Globe, label: "Web Development", color: "220" },
  { icon: Code2, label: "Software Engineering", color: "245" },
  { icon: Radio, label: "Media Solutions", color: "195" },
  { icon: Tv, label: "Streaming Services", color: "200" },
  { icon: Camera, label: "Surveillance Systems", color: "165" },
  { icon: TrendingUp, label: "Digital Marketing", color: "255" },
];

const differentiators = [
  {
    icon: Lightbulb,
    title: "Innovation-First Mindset",
    description:
      "We constantly explore emerging technologies to bring cutting-edge solutions to every project we undertake.",
  },
  {
    icon: Shield,
    title: "Security & Reliability",
    description:
      "Every system we build is engineered with security best practices and reliability as non-negotiable pillars.",
  },
  {
    icon: Zap,
    title: "Agile Delivery",
    description:
      "Our streamlined processes ensure fast delivery without compromising quality, keeping your business moving.",
  },
  {
    icon: CheckCircle,
    title: "End-to-End Ownership",
    description:
      "From requirements to post-launch support, we take full ownership of your project's success.",
  },
];

export default function About({ onOpenQuote }: AboutProps) {
  useScrollReveal();

  useEffect(() => {
    document.title = "About Us | Implement Media Solution";
  }, []);

  return (
    <main className="pt-20">
      {/* ===== PAGE HERO ===== */}
      <section className="relative py-24 overflow-hidden hero-bg">
        <div className="absolute inset-0 hero-grid opacity-30 pointer-events-none" />
        <div
          className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, oklch(0.65 0.2 220 / 0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.65_0.2_220)] mb-4 animate-fade-in">
            About Us
          </p>
          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-white mb-6 animate-slide-up">
            Who We <span className="gradient-text">Are</span>
          </h1>
          <p
            className="text-[oklch(0.65_0.06_240)] text-xl max-w-2xl mx-auto animate-slide-up"
            style={{ animationDelay: "0.15s" }}
          >
            A technology-driven company delivering integrated digital and IT
            solutions that empower businesses to thrive in the digital era.
          </p>
        </div>
      </section>

      {/* ===== COMPANY INTRO ===== */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.65_0.2_220)] mb-3 reveal">
                Our Story
              </p>
              <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-6 reveal reveal-delay-1">
                Implement Media Solution{" "}
                <span className="gradient-text">Pvt Ltd</span>
              </h2>
              <div className="flex flex-col gap-4 reveal reveal-delay-2">
                <p className="text-[oklch(0.65_0.04_240)] leading-relaxed">
                  Implement Media Solution Pvt Ltd is a technology-driven
                  company dedicated to delivering integrated digital and IT
                  solutions. We specialize in designing, developing, and
                  deploying scalable systems that empower businesses to grow in
                  the digital era.
                </p>
                <p className="text-[oklch(0.65_0.04_240)] leading-relaxed">
                  With expertise across web technologies, software engineering,
                  media infrastructure, and surveillance systems, we provide
                  end-to-end solutions tailored to client requirements —
                  delivering reliability, innovation, and measurable impact.
                </p>
                <p className="text-[oklch(0.65_0.04_240)] leading-relaxed">
                  Our team of experienced professionals combines technical depth
                  with industry knowledge to deliver projects that meet and
                  exceed expectations for startups, corporates, and institutions
                  alike.
                </p>
              </div>
            </div>

            {/* Visual card */}
            <div className="reveal reveal-delay-3">
              <div
                className="rounded-2xl p-8 relative overflow-hidden"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.15 0.04 252 / 0.9), oklch(0.18 0.05 240 / 0.8))",
                  border: "1px solid oklch(0.65 0.2 220 / 0.2)",
                }}
              >
                <div
                  className="absolute top-0 right-0 w-64 h-64 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.65 0.2 220 / 0.1) 0%, transparent 70%)",
                    filter: "blur(30px)",
                  }}
                />
                <div className="relative z-10 grid grid-cols-2 gap-6">
                  {[
                    { value: "200+", label: "Happy Clients" },
                    { value: "350+", label: "Projects Done" },
                    { value: "5+", label: "Years Active" },
                    { value: "6", label: "Service Areas" },
                  ].map(({ value, label }) => (
                    <div key={label} className="text-center">
                      <div className="font-display font-black text-4xl gradient-text mb-1">
                        {value}
                      </div>
                      <div className="text-sm text-[oklch(0.6_0.04_240)]">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="section-divider my-6" />
                <p className="text-center text-sm text-[oklch(0.6_0.04_240)] italic">
                  "To become a trusted technology partner for businesses by
                  delivering smart, secure, and scalable solutions."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== MISSION & VISION ===== */}
      <section className="py-20 relative">
        <div className="section-divider absolute top-0 left-0 right-0" />
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 50%, oklch(0.65 0.2 220 / 0.06) 0%, transparent 70%)",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white reveal">
              Mission & <span className="gradient-text">Vision</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Mission */}
            <div className="glass-card reveal reveal-delay-1 p-8 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 w-full h-1 rounded-t-xl"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.65 0.2 220), oklch(0.75 0.18 200))",
                }}
              />
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{
                  background: "oklch(0.65 0.2 220 / 0.15)",
                  border: "1px solid oklch(0.65 0.2 220 / 0.3)",
                }}
              >
                <Target className="w-6 h-6 text-[oklch(0.75_0.18_200)]" />
              </div>
              <h3 className="font-heading font-bold text-white text-xl mb-4">
                Our Mission
              </h3>
              <p className="text-[oklch(0.6_0.04_240)] leading-relaxed">
                To provide reliable, innovative, and high-performance digital
                solutions that help businesses improve efficiency, visibility,
                and profitability through smart technology adoption.
              </p>
            </div>

            {/* Vision */}
            <div className="glass-card reveal reveal-delay-2 p-8 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 w-full h-1 rounded-t-xl"
                style={{
                  background:
                    "linear-gradient(90deg, oklch(0.75 0.18 200), oklch(0.65 0.2 220))",
                }}
              />
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{
                  background: "oklch(0.75 0.18 200 / 0.15)",
                  border: "1px solid oklch(0.75 0.18 200 / 0.3)",
                }}
              >
                <Eye className="w-6 h-6 text-[oklch(0.75_0.18_200)]" />
              </div>
              <h3 className="font-heading font-bold text-white text-xl mb-4">
                Our Vision
              </h3>
              <p className="text-[oklch(0.6_0.04_240)] leading-relaxed">
                To become a trusted technology partner for businesses worldwide
                by delivering smart, secure, and scalable solutions that stand
                the test of time and drive lasting success.
              </p>
            </div>
          </div>
        </div>
        <div className="section-divider absolute bottom-0 left-0 right-0" />
      </section>

      {/* ===== EXPERTISE ===== */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.65_0.2_220)] mb-3 reveal">
              Our Expertise
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white reveal reveal-delay-1">
              What We Excel At
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {expertiseItems.map(({ icon: Icon, label, color }, i) => (
              <div
                key={label}
                className={`glass-card reveal reveal-delay-${(i % 6) + 1} p-5 text-center group cursor-default`}
              >
                <div
                  className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{
                    background: `oklch(0.65 0.2 ${color} / 0.15)`,
                    border: `1px solid oklch(0.65 0.2 ${color} / 0.3)`,
                  }}
                >
                  <Icon
                    className="w-6 h-6"
                    style={{ color: `oklch(0.75 0.18 ${color})` }}
                  />
                </div>
                <p className="text-xs font-semibold text-[oklch(0.75_0.05_240)] leading-tight">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== WHY DIFFERENT ===== */}
      <section className="py-20 relative overflow-hidden">
        <div className="section-divider absolute top-0 left-0 right-0" />
        <div
          className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
          style={{
            background:
              "linear-gradient(0deg, oklch(0.65 0.2 220 / 0.03) 0%, transparent 100%)",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.65_0.2_220)] mb-3 reveal">
              Our Difference
            </p>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white reveal reveal-delay-1">
              Why We're <span className="gradient-text">Different</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {differentiators.map(({ icon: Icon, title, description }, i) => (
              <div
                key={title}
                className={`glass-card reveal reveal-delay-${i + 1} p-6 group text-center`}
              >
                <div
                  className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.65 0.2 220 / 0.2), oklch(0.75 0.18 200 / 0.1))",
                    border: "1px solid oklch(0.65 0.2 220 / 0.25)",
                  }}
                >
                  <Icon className="w-7 h-7 text-[oklch(0.75_0.18_200)] icon-glow" />
                </div>
                <h3 className="font-heading font-bold text-white text-base mb-3">
                  {title}
                </h3>
                <p className="text-[oklch(0.6_0.04_240)] text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ABOUT CTA ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-6 reveal">
            Ready to Work <span className="gradient-text">Together?</span>
          </h2>
          <p className="text-[oklch(0.6_0.04_240)] text-lg mb-8 max-w-xl mx-auto reveal reveal-delay-1">
            Let's build something incredible. Reach out and let's discuss how we
            can help transform your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center reveal reveal-delay-2">
            <button
              type="button"
              onClick={onOpenQuote}
              className="btn-glow px-8 py-4 rounded-xl text-base font-bold text-white"
            >
              Get a Free Quote
            </button>
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white transition-all duration-300 hover:bg-[oklch(0.65_0.2_220/0.1)]"
              style={{ border: "1px solid oklch(0.65 0.2 220 / 0.35)" }}
            >
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
