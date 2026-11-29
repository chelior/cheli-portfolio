import React, { useState } from "react";

// Double Diamond process map for a case study.
// Two diamonds (diverge → converge, twice). Each half is one phase; hovering a
// phase (on the shape or its column) highlights both, and clicking jumps to
// that phase's section on the page via `phase.href`.
//
// phases: [{ num, name, mode, href, steps: [string] }]  — exactly 4.
export default function DoubleDiamondProcess({ phases, accent = "#F17E63" }) {
  const [hovered, setHovered] = useState(null);

  // Geometry: 1000×240 viewBox, two diamonds with a small gap between them.
  const H = 240;
  const mid = H / 2;
  const d1 = { l: 0, c: 240, r: 480 };
  const d2 = { l: 520, c: 760, r: 1000 };
  const pad = 8; // top/bottom inset of the diamond tips
  const halves = [
    `M${d1.l},${mid} L${d1.c},${pad} L${d1.c},${H - pad} Z`,
    `M${d1.c},${pad} L${d1.r},${mid} L${d1.c},${H - pad} Z`,
    `M${d2.l},${mid} L${d2.c},${pad} L${d2.c},${H - pad} Z`,
    `M${d2.c},${pad} L${d2.r},${mid} L${d2.c},${H - pad} Z`,
  ];
  const labelX = [d1.l + 150, d1.c + 90, d2.l + 150, d2.c + 90];

  const go = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{ "--accent": accent }}>
      {/* Diamonds */}
      <svg
        viewBox={`0 0 1000 ${H}`}
        className="w-full h-auto block overflow-visible"
        role="img"
        aria-label="Double Diamond process: Discover, Define, Develop, Deliver"
      >
        {/* Center axis */}
        <line x1="0" y1={mid} x2="1000" y2={mid} stroke="rgba(248,250,252,0.08)" strokeDasharray="4 6" />
        {halves.map((d, i) => {
          const active = hovered === i;
          return (
            <path
              key={i}
              d={d}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => go(phases[i].href)}
              style={{
                fill: accent,
                fillOpacity: active ? 0.28 : i % 2 === 0 ? 0.08 : 0.14,
                stroke: accent,
                strokeOpacity: active ? 0.9 : 0.45,
                strokeWidth: 1.5,
                cursor: "pointer",
                transition: "fill-opacity 200ms ease, stroke-opacity 200ms ease",
              }}
            />
          );
        })}
        {phases.map((p, i) => (
          <g key={p.name} pointerEvents="none">
            <text
              x={labelX[i]}
              y={mid - 6}
              textAnchor="middle"
              className="font-label"
              style={{ fill: "rgba(248,250,252,0.45)", fontSize: 13, letterSpacing: "0.12em" }}
            >
              {p.num}
            </text>
            <text
              x={labelX[i]}
              y={mid + 20}
              textAnchor="middle"
              className="font-subheading"
              style={{ fill: hovered === i ? accent : "#E2E8F0", fontSize: 24, transition: "fill 200ms ease" }}
            >
              {p.name}
            </text>
          </g>
        ))}
        {/* Problem / Solution markers under each diamond */}
        <text x={d1.c} y={H + 26} textAnchor="middle" className="font-label" style={{ fill: "rgba(248,250,252,0.4)", fontSize: 12, letterSpacing: "0.14em" }}>
          THE RIGHT PROBLEM
        </text>
        <text x={d2.c} y={H + 26} textAnchor="middle" className="font-label" style={{ fill: "rgba(248,250,252,0.4)", fontSize: 12, letterSpacing: "0.14em" }}>
          THE RIGHT SOLUTION
        </text>
      </svg>

      {/* Phase columns — aligned to the four halves above */}
      <ol className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 mt-14">
        {phases.map((p, i) => (
          <li
            key={p.name}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <button
              type="button"
              onClick={() => go(p.href)}
              className="text-left w-full rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              <span
                className={`block h-[2px] mb-4 rounded-full transition-colors duration-200 ${
                  hovered === i ? "bg-[var(--accent)]" : "bg-white/10"
                }`}
              />
              <h3
                className={`font-heading text-[20px] tracking-[-0.02em] mb-3 transition-colors duration-200 ${
                  hovered === i ? "text-[var(--accent)]" : "text-[#E2E8F0]"
                }`}
              >
                {p.name}
              </h3>
              <ul className="space-y-2">
                {p.steps.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 font-body text-sm text-[#94A3B8] leading-relaxed">
                    <span className="mt-[8px] w-1 h-1 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
