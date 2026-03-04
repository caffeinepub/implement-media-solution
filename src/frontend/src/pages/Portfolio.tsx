import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

type Category = "all" | "web" | "software" | "media" | "surveillance";

interface Project {
  id: number;
  title: string;
  category: Exclude<Category, "all">;
  description: string;
  tags: string[];
  image: string;
  bgGradient: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "ShopZone E-Commerce Platform",
    category: "web",
    description:
      "Full-featured e-commerce platform with product management, payment gateway integration, and advanced inventory system.",
    tags: ["React", "Node.js", "E-commerce"],
    image: "/assets/generated/portfolio-web-1.dim_600x400.jpg",
    bgGradient: "from-blue-900/60 to-cyan-900/60",
  },
  {
    id: 2,
    title: "EduConnect Learning Portal",
    category: "web",
    description:
      "Interactive learning management system for an educational institution with 5,000+ students and online course delivery.",
    tags: ["Next.js", "TypeScript", "LMS"],
    image: "",
    bgGradient: "from-indigo-900/60 to-blue-800/60",
  },
  {
    id: 3,
    title: "RetailPro Corporate Website",
    category: "web",
    description:
      "Premium corporate website for a retail chain with product catalog, branch locator, and CMS integration.",
    tags: ["WordPress", "WooCommerce", "UI/UX"],
    image: "",
    bgGradient: "from-sky-900/60 to-blue-900/60",
  },
  {
    id: 4,
    title: "InventoryMax ERP System",
    category: "software",
    description:
      "Custom ERP solution for a manufacturing company managing inventory, procurement, production, and finance modules.",
    tags: ["Python", "Django", "ERP"],
    image: "/assets/generated/portfolio-software-1.dim_600x400.jpg",
    bgGradient: "from-violet-900/60 to-purple-900/60",
  },
  {
    id: 5,
    title: "ClinicCare CRM Platform",
    category: "software",
    description:
      "Patient relationship management system for a healthcare clinic chain with appointment scheduling and records.",
    tags: ["React", "PostgreSQL", "CRM"],
    image: "",
    bgGradient: "from-purple-900/60 to-indigo-900/60",
  },
  {
    id: 6,
    title: "AutoTask Business Automation",
    category: "software",
    description:
      "Workflow automation suite for a logistics company, reducing manual processes by 70% and cutting costs significantly.",
    tags: ["Node.js", "MongoDB", "Automation"],
    image: "",
    bgGradient: "from-fuchsia-900/60 to-violet-900/60",
  },
  {
    id: 7,
    title: "NewsStream Live Media Server",
    category: "media",
    description:
      "High-availability media server infrastructure for a regional news channel with 24/7 live broadcast capability.",
    tags: ["RTMP", "HLS", "CDN"],
    image: "/assets/generated/portfolio-media-1.dim_600x400.jpg",
    bgGradient: "from-cyan-900/60 to-teal-900/60",
  },
  {
    id: 8,
    title: "EventLive OTT Platform",
    category: "media",
    description:
      "OTT streaming platform for a media house delivering live events and on-demand content to 50,000+ subscribers.",
    tags: ["OTT", "HLS", "Video"],
    image: "",
    bgGradient: "from-teal-900/60 to-emerald-900/60",
  },
  {
    id: 9,
    title: "BizTV Corporate Streaming",
    category: "media",
    description:
      "Internal corporate broadcast system for company-wide communications, training streams, and live events.",
    tags: ["Streaming", "Enterprise", "CDN"],
    image: "",
    bgGradient: "from-green-900/60 to-teal-900/60",
  },
  {
    id: 10,
    title: "SecureHub CCTV Network",
    category: "surveillance",
    description:
      "32-camera IP surveillance network for a commercial complex with remote monitoring and motion detection.",
    tags: ["CCTV", "IP Cameras", "NVR"],
    image: "/assets/generated/portfolio-surveillance-1.dim_600x400.jpg",
    bgGradient: "from-emerald-900/60 to-green-900/60",
  },
  {
    id: 11,
    title: "CampusSafe School Security",
    category: "surveillance",
    description:
      "Comprehensive surveillance setup for a school campus with 60+ cameras, access control, and alert systems.",
    tags: ["PTZ Cameras", "Access Control", "DVR"],
    image: "",
    bgGradient: "from-lime-900/60 to-emerald-900/60",
  },
  {
    id: 12,
    title: "WarehouseEye Industrial CCTV",
    category: "surveillance",
    description:
      "Industrial-grade surveillance and perimeter monitoring system for a large warehouse and logistics facility.",
    tags: ["Thermal Cameras", "Perimeter", "Remote"],
    image: "",
    bgGradient: "from-green-900/60 to-cyan-900/60",
  },
];

const filterTabs: { label: string; value: Category }[] = [
  { label: "All Projects", value: "all" },
  { label: "Web", value: "web" },
  { label: "Software", value: "software" },
  { label: "Media", value: "media" },
  { label: "Surveillance", value: "surveillance" },
];

const categoryColors: Record<Exclude<Category, "all">, string> = {
  web: "badge-web",
  software: "badge-software",
  media: "badge-media",
  surveillance: "badge-surveillance",
};

const categoryLabels: Record<Exclude<Category, "all">, string> = {
  web: "Web",
  software: "Software",
  media: "Media",
  surveillance: "Surveillance",
};

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<Category>("all");
  const [visibleProjects, setVisibleProjects] = useState<Project[]>(projects);
  useScrollReveal();

  useEffect(() => {
    document.title = "Portfolio | Implement Media Solution";
  }, []);

  useEffect(() => {
    const filtered =
      activeFilter === "all"
        ? projects
        : projects.filter((p) => p.category === activeFilter);
    setVisibleProjects(filtered);
  }, [activeFilter]);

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
            Our Work
          </p>
          <h1 className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-white mb-6 animate-slide-up">
            Our <span className="gradient-text">Portfolio</span>
          </h1>
          <p
            className="text-[oklch(0.65_0.06_240)] text-xl max-w-2xl mx-auto animate-slide-up"
            style={{ animationDelay: "0.15s" }}
          >
            A showcase of projects we've delivered across web, software, media,
            and surveillance domains.
          </p>
        </div>
      </section>

      {/* ===== PORTFOLIO GRID ===== */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
            {filterTabs.map((tab) => (
              <button
                type="button"
                key={tab.value}
                data-ocid="portfolio.tab"
                onClick={() => setActiveFilter(tab.value)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeFilter === tab.value
                    ? "text-white shadow-glow-sm"
                    : "text-[oklch(0.65_0.05_240)] hover:text-white"
                }`}
                style={
                  activeFilter === tab.value
                    ? {
                        background:
                          "linear-gradient(135deg, oklch(0.6 0.22 220), oklch(0.55 0.24 245))",
                        border: "1px solid oklch(0.65 0.2 220 / 0.5)",
                      }
                    : {
                        background: "oklch(0.15 0.03 252 / 0.6)",
                        border: "1px solid oklch(0.65 0.2 220 / 0.2)",
                      }
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, idx) => (
              <article
                key={project.id}
                data-ocid={`portfolio.item.${idx + 1}`}
                className="portfolio-card glass-card overflow-hidden group cursor-pointer"
              >
                {/* Image area */}
                <div className="relative h-48 overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  ) : (
                    <div
                      className={`w-full h-full bg-gradient-to-br ${project.bgGradient} flex items-center justify-center`}
                    >
                      <div className="text-center">
                        <div
                          className="w-12 h-12 rounded-xl mx-auto mb-2 flex items-center justify-center"
                          style={{
                            background: "oklch(0.65 0.2 220 / 0.2)",
                            border: "1px solid oklch(0.65 0.2 220 / 0.3)",
                          }}
                        >
                          <ExternalLink className="w-5 h-5 text-[oklch(0.75_0.18_200)]" />
                        </div>
                        <p className="text-xs text-[oklch(0.6_0.04_240)]">
                          View Project
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Overlay on hover */}
                  <div className="portfolio-overlay absolute inset-0 bg-[oklch(0.1_0.025_252/0.85)] flex items-center justify-center">
                    <button
                      type="button"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all"
                      style={{
                        background: "oklch(0.6 0.22 220 / 0.8)",
                        border: "1px solid oklch(0.65 0.2 220 / 0.5)",
                      }}
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Details
                    </button>
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-3 left-3">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${categoryColors[project.category]}`}
                    >
                      {categoryLabels[project.category]}
                    </span>
                  </div>
                </div>

                {/* Card body */}
                <div className="p-5">
                  <h3 className="font-heading font-bold text-white text-base mb-2 group-hover:text-[oklch(0.85_0.12_215)] transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <p className="text-[oklch(0.6_0.04_240)] text-xs leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-xs text-[oklch(0.65_0.04_240)]"
                        style={{
                          background: "oklch(0.2 0.04 252 / 0.6)",
                          border: "1px solid oklch(0.65 0.2 220 / 0.12)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {visibleProjects.length === 0 && (
            <div className="text-center py-20 text-[oklch(0.5_0.04_240)]">
              No projects found in this category.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
