import React from "react";

// The full-bleed "mission statement" banner used once per case study
// (e.g. "The Challenge" — a "How might we" question on a solid accent
// background). Not meant for anything else; for a normal content section
// with a heading, use SectionHeader instead.
// Pass `label` instead of eyebrow/kicker to get the same small uppercase
// label above the statement that SectionHeader uses on the other phases.
export default function StatementBanner({ bg, eyebrow = "The Challenge", kicker, label, statement }) {
  return (
    <section
      className="w-full py-20 md:py-28 min-h-[50vh] flex flex-col justify-center"
      style={{ backgroundColor: bg }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {label ? (
          <span className="font-label text-[11px] tracking-widest uppercase block mb-5 text-white/80">
            {label}
          </span>
        ) : (
        <div>
          <h2 className="font-subheading text-white text-[30px] md:text-[44px] leading-[1.1] tracking-[-0.025em] mt-0 mb-2">
            {eyebrow}
          </h2>
          {kicker && (
            <p className="font-label text-xs text-white/80 mb-12 block">{kicker}</p>
          )}
        </div>
        )}
        <p className="font-sans text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-medium text-white tracking-tight leading-[1.15] max-w-[1100px] text-balance">
          {statement}
        </p>
      </div>
    </section>
  );
}
