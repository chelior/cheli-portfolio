import React from "react";

// The one section-header treatment used across the homepage and every case
// study: an optional eyebrow label, a heading, and an optional subtitle.
// `size` controls which heading scale applies:
//   "standard"    (26/32, the default) — most section titles
//   "feature"     (26/36)              — narrative/statement subsections
//     ("The Problem", "The Unified Flow", "Detailed Design")
//   "feature-lg"  (28/38)              — User Creation only, where every
//     section header was unified to one larger size per explicit request.
//     Don't use this on other case studies — it'd drift from "feature".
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
    size === "feature-lg"
      ? "text-[28px] md:text-[38px] leading-[1.15]"
      : size === "feature"
      ? "text-[26px] md:text-[36px] leading-[1.15]"
      : "text-[26px] md:text-[32px] leading-[1.2]";

  return (
    <div className={className}>
      {eyebrow && (
        <span className="font-label text-[11px] tracking-widest uppercase block mb-5 text-[#F8FAFC]/45">
          {eyebrow}
        </span>
      )}
      <Tag
        className={`font-subheading ${color} ${headingSize} tracking-[-0.02em] ${subtitle ? "mb-2" : ""}`}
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
