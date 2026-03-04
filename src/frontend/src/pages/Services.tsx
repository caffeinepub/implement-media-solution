import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  ArrowRight,
  Camera,
  CheckCircle,
  Code2,
  Globe,
  Radio,
  TrendingUp,
  Tv,
} from "lucide-react";
import { useEffect } from "react";

interface ServicesProps {
  onOpenQuote: () => void;
}

const services = [
  {
    id: "web-development",
    icon: Globe,
    title: "Web Development",
    tagline: "Build Your Digital Presence",
    description:
      "We design and develop high-performance websites and web applications that make a lasting impression. From corporate sites to full-featured e-commerce platforms, we craft digital experiences that convert visitors into customers.",
    features: [
      "Custom Website Design & Development",
      "Dynamic & Static Website Solutions",
      "E-commerce Platform Development",
      "WordPress Development & Customization",
      "UI/UX Design & Prototyping",
      "Progressive Web Apps (PWA)",
      "Website Performance Optimization",
      "Mobile-First Responsive Design",
    ],
    benefits: [
      "Increased online visibility and brand credibility",
      "Higher conversion rates with optimized UX",
      "Scalable architecture for future growth",
      "SEO-ready structure for better rankings",
    ],
    color: "220",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    id: "software-solutions",
    icon: Code2,
    title: "Software Solutions",
    tagline: "Automate, Optimize, Scale",
    description:
      "Custom-built software systems that transform how your business operates. From robust ERP systems to intelligent automation tools, we engineer solutions that drive efficiency and competitive advantage.",
    features: [
      "Custom Business Software Development",
      "ERP & CRM System Implementation",
      "Cloud-Based Application Development",
      "Business Process Automation Tools",
      "API Development & Integration",
      "Database Design & Management",
      "Legacy System Modernization",
      "Ongoing Maintenance & Support",
    ],
    benefits: [
      "Streamlined operations and reduced manual work",
      "Real-time data insights for smarter decisions",
      "Seamless integration with existing tools",
      "24/7 system reliability and uptime",
    ],
    color: "245",
    gradient: "from-indigo-600 to-blue-500",
  },
  {
    id: "media-solutions",
    icon: Radio,
    title: "Media Solutions",
    tagline: "Power Your Media Infrastructure",
    description:
      "Comprehensive media infrastructure solutions for content creators, broadcasters, and businesses. We deploy and manage the technical backbone that makes high-quality media delivery possible.",
    features: [
      "Live Streaming Setup & Configuration",
      "Media Server Deployment & Management",
      "Video Production Technical Support",
      "Content Management System (CMS) Setup",
      "Video-on-Demand (VOD) Infrastructure",
      "Encoder & Transcoding Configuration",
      "CDN Integration for Global Reach",
      "Media Storage & Archive Solutions",
    ],
    benefits: [
      "Professional-grade broadcast quality output",
      "Reliable infrastructure for uninterrupted delivery",
      "Scalable capacity for growing audiences",
      "Cost-effective media operations",
    ],
    color: "195",
    gradient: "from-cyan-600 to-teal-500",
  },
  {
    id: "streaming-services",
    icon: Tv,
    title: "Streaming Services",
    tagline: "Broadcast Without Boundaries",
    description:
      "End-to-end streaming infrastructure for businesses, media houses, and event organizers. From OTT platform setup to live event broadcasts, we ensure your content reaches audiences globally with zero compromise on quality.",
    features: [
      "Live Streaming Server Setup & Management",
      "OTT Platform Configuration & Launch",
      "Event Streaming Infrastructure",
      "Secure & Encrypted Broadcasting Systems",
      "Multi-Platform Stream Distribution",
      "Low-Latency Streaming Solutions",
      "Adaptive Bitrate (ABR) Streaming",
      "Audience Analytics & Monitoring",
    ],
    benefits: [
      "Reach global audiences with minimal latency",
      "Revenue generation through OTT monetization",
      "Scalable to any event size — from 100 to 1M viewers",
      "Enterprise-grade security and DRM protection",
    ],
    color: "200",
    gradient: "from-sky-600 to-blue-500",
  },
  {
    id: "surveillance-systems",
    icon: Camera,
    title: "Surveillance Systems",
    tagline: "Protect What Matters Most",
    description:
      "Professional security infrastructure designed for businesses, institutions, and residential complexes. Our surveillance solutions integrate advanced technology with practical deployment to give you complete peace of mind.",
    features: [
      "CCTV Camera Installation & Commissioning",
      "IP Camera Solutions & Network Setup",
      "Remote Monitoring System Configuration",
      "Security Infrastructure Design",
      "NVR/DVR Setup & Management",
      "Night Vision & PTZ Camera Deployment",
      "Access Control Integration",
      "Alert & Notification System Setup",
    ],
    benefits: [
      "24/7 property monitoring and deterrence",
      "Remote access from any device, anywhere",
      "Reduced security incidents and theft",
      "Comprehensive evidence documentation",
    ],
    color: "165",
    gradient: "from-emerald-600 to-teal-600",
  },
  {
    id: "digital-marketing",
    icon: TrendingUp,
    title: "Digital Marketing",
    tagline: "Grow Your Brand Online",
    description:
      "Data-driven digital marketing strategies that put your brand in front of the right audience at the right time. We combine creative storytelling with analytical precision to deliver measurable results.",
    features: [
      "Search Engine Optimization (SEO)",
      "Social Media Marketing & Management",
      "Paid Advertising (Google, Meta, LinkedIn)",
      "Branding & Visual Identity Development",
      "Content Marketing & Strategy",
      "Email Marketing Campaigns",
      "Conversion Rate Optimization",
      "Analytics & Performance Reporting",
    ],
    benefits: [
      "Higher search engine rankings and organic traffic",
      "Stronger brand recognition and customer loyalty",
      "Measurable ROI on every campaign",
      "Reach your exact target audience effectively",
    ],
    color: "255",
    gradient: "from-violet-600 to-purple-600",
  },
];

export default function Services({ onOpenQuote }: ServicesProps) {
  useScrollReveal();

  useEffect(() => {
    document.title = "Services | Implement Media Solution";
  }, []);

  return (
    <main className="pt-20">
      {/* ===== PAGE HERO ===== */}
      <section className="relative py-24 overflow-hidden hero-bg">
        <div className="absolute inset-0 hero-grid opacity-30 pointer-events-none" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-72 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, oklch(0.65 0.2 220 / 0.15) 0%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[oklch(0.65_0.2_220)] mb-4 animate-fade-in">
            What We Offer
          </p>
          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-white mb-6 animate-slide-up">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p
            className="text-[oklch(0.65_0.06_240)] text-xl max-w-2xl mx-auto animate-slide-up"
            style={{ animationDelay: "0.15s" }}
          >
            Comprehensive technology solutions crafted to meet the evolving
            demands of modern businesses.
          </p>
        </div>
      </section>

      {/* ===== SERVICE SECTIONS ===== */}
      {services.map((service, index) => {
        const Icon = service.icon;
        const isEven = index % 2 === 0;
        return (
          <section
            key={service.id}
            id={service.id}
            className="py-24 relative overflow-hidden"
            style={{
              background:
                index % 2 === 0
                  ? "transparent"
                  : "linear-gradient(180deg, transparent, oklch(0.14 0.03 252 / 0.4), transparent)",
            }}
          >
            {index > 0 && (
              <div className="section-divider absolute top-0 left-0 right-0" />
            )}

            {/* Ambient glow */}
            <div
              className={`absolute ${isEven ? "left-0" : "right-0"} top-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none`}
              style={{
                background: `radial-gradient(circle, oklch(0.65 0.2 ${service.color} / 0.08) 0%, transparent 70%)`,
                filter: "blur(60px)",
              }}
            />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
              <div
                className={`grid lg:grid-cols-2 gap-14 items-start ${!isEven ? "lg:grid-flow-dense" : ""}`}
              >
                {/* Content */}
                <div className={`${!isEven ? "lg:col-start-2" : ""}`}>
                  {/* Icon + tag */}
                  <div className="flex items-center gap-4 mb-6 reveal">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `oklch(0.65 0.2 ${service.color} / 0.15)`,
                        border: `1px solid oklch(0.65 0.2 ${service.color} / 0.3)`,
                        boxShadow: `0 0 20px oklch(0.65 0.2 ${service.color} / 0.15)`,
                      }}
                    >
                      <Icon
                        className="w-7 h-7"
                        style={{ color: `oklch(0.75 0.18 ${service.color})` }}
                      />
                    </div>
                    <div>
                      <p
                        className="text-xs font-bold uppercase tracking-widest mb-1"
                        style={{ color: `oklch(0.65 0.2 ${service.color})` }}
                      >
                        {service.tagline}
                      </p>
                      <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-[oklch(0.65_0.04_240)] leading-relaxed mb-8 reveal reveal-delay-1">
                    {service.description}
                  </p>

                  {/* Benefits */}
                  <div className="mb-8 reveal reveal-delay-2">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[oklch(0.6_0.04_240)] mb-4">
                      Key Benefits
                    </h3>
                    <ul className="flex flex-col gap-3">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <CheckCircle
                            className="w-4 h-4 mt-0.5 flex-shrink-0"
                            style={{
                              color: `oklch(0.75 0.18 ${service.color})`,
                            }}
                          />
                          <span className="text-sm text-[oklch(0.7_0.04_240)]">
                            {benefit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-4 reveal reveal-delay-3">
                    <button
                      type="button"
                      onClick={onOpenQuote}
                      className="btn-glow flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white"
                    >
                      Get a Quote <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Features card */}
                <div
                  className={`${!isEven ? "lg:col-start-1 lg:row-start-1" : ""} reveal reveal-delay-2`}
                >
                  <div
                    className="rounded-2xl p-7 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, oklch(0.15 0.04 ${service.color} / 0.7), oklch(0.13 0.03 252 / 0.8))`,
                      border: `1px solid oklch(0.65 0.2 ${service.color} / 0.2)`,
                    }}
                  >
                    <div
                      className="absolute top-0 right-0 w-48 h-48 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle, oklch(0.65 0.2 ${service.color} / 0.12) 0%, transparent 70%)`,
                        filter: "blur(30px)",
                      }}
                    />
                    <h3
                      className="font-heading font-bold text-sm uppercase tracking-widest mb-6 relative z-10"
                      style={{ color: `oklch(0.65 0.2 ${service.color})` }}
                    >
                      What's Included
                    </h3>
                    <ul className="flex flex-col gap-3 relative z-10">
                      {service.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3">
                          <span
                            className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                            style={{
                              background: `oklch(0.65 0.2 ${service.color} / 0.2)`,
                              border: `1px solid oklch(0.65 0.2 ${service.color} / 0.4)`,
                            }}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{
                                background: `oklch(0.75 0.18 ${service.color})`,
                              }}
                            />
                          </span>
                          <span className="text-sm text-[oklch(0.72_0.04_240)]">
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ===== BOTTOM CTA ===== */}
      <section className="py-20 relative">
        <div className="section-divider absolute top-0 left-0 right-0" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white mb-5 reveal">
            Don't See What You Need?
          </h2>
          <p className="text-[oklch(0.6_0.04_240)] text-lg mb-8 max-w-xl mx-auto reveal reveal-delay-1">
            We build custom solutions. Tell us your requirements and we'll craft
            the perfect technology solution for your business.
          </p>
          <button
            type="button"
            onClick={onOpenQuote}
            className="btn-glow px-8 py-4 rounded-xl text-base font-bold text-white reveal reveal-delay-2"
          >
            Discuss Your Project
          </button>
        </div>
      </section>
    </main>
  );
}
