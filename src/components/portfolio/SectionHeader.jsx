import React from "react";

// The one section-header treatment used across the homepage and every case
// study: an optional eyebrow label, a heading, and an optional subtitle.
// `size` controls which of the two heading scales on the site applies:
//   "standard" (30/44, the default) — most section titles
//   "feature"  (30/48)              — narrative/statement subsections
//     ("The Problem", "The Unified Flow", "Detailed Design")
export default function SectionHeader({
  as: Tag = "h2",
  size = "standard",
  eyebrow,
  title,
  subtitle,
  color = "text-[#E2E8F0]",
  className = "",
}) {
  const headingSize =
    size === "feature"
      ? "text-[30px] md:text-[48px] leading-[1.08]"
      : "text-[30px] md:text-[44px] leading-[1.1]";

  return (
    <div className={className}>
      {eyebrow && (
        <span className="font-label text-[11px] tracking-widest uppercase block mb-5 text-[#F8FAFC]/45">
          {eyebrow}
        </span>
      )}
      <Tag
        className={`font-subheading ${color} ${headingSize} tracking-[-0.025em] ${subtitle ? "mb-2" : ""}`}
      >
        {title}
      </Tag>
      {subtitle && (
        <p className="font-body text-[#94A3B8] text-[16px] leading-relaxed max-w-[640px] mb-12 md:mb-16">
          {subtitle}
        </p>
      )}
    </div>
  );
}
