import { Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features?: string[];
  index?: number;
  className?: string;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  features = [],
  index = 0,
  className = "",
}: ServiceCardProps) {
  const delayClass = [
    "reveal-delay-1",
    "reveal-delay-2",
    "reveal-delay-3",
    "reveal-delay-4",
    "reveal-delay-5",
    "reveal-delay-6",
  ][index % 6];

  return (
    <div
      className={`glass-card reveal ${delayClass} p-6 group cursor-pointer ${className}`}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl mb-5 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.65 0.2 220 / 0.2), oklch(0.75 0.18 200 / 0.1))",
          border: "1px solid oklch(0.65 0.2 220 / 0.3)",
          boxShadow: "0 0 20px oklch(0.65 0.2 220 / 0.15)",
        }}
      >
        <Icon className="w-6 h-6 text-[oklch(0.75_0.18_200)] icon-glow" />
      </div>

      <h3 className="font-heading font-bold text-white text-lg mb-3 group-hover:text-[oklch(0.85_0.12_215)] transition-colors">
        {title}
      </h3>
      <p className="text-[oklch(0.6_0.04_240)] text-sm leading-relaxed mb-4">
        {description}
      </p>

      {features.length > 0 && (
        <ul className="flex flex-col gap-1.5 mb-5">
          {features.map((feat) => (
            <li
              key={feat}
              className="flex items-center gap-2 text-xs text-[oklch(0.65_0.04_240)]"
            >
              <span
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ background: "oklch(0.75 0.18 200)" }}
              />
              {feat}
            </li>
          ))}
        </ul>
      )}

      <Link
        to="/services"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[oklch(0.65_0.2_220)] hover:text-[oklch(0.75_0.18_200)] transition-colors"
      >
        Learn More
        <svg
          className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </Link>
    </div>
  );
}
