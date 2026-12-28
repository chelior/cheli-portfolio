import React from "react";
import SectionHeader from "@/components/portfolio/SectionHeader";

// The "Key Takeaways" section repeated on every case study: a header plus a
// grid of icon + title + body cards. Column count follows the item count (2
// or 3) rather than being hardcoded, since case studies land on either.
// `measureNext` (optional) adds a closing "What I'd Measure Next" line.
export default function TakeawayGrid({ items, accent, headingSize = "standard", numbered = false, measureNext }) {
  const cols = items.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <section className="w-full py-14 md:py-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <SectionHeader size={headingSize} title="Key Takeaways" className="mb-12" />

        <div className={`grid ${cols} gap-8`}>
          {items.map((item, i) => (
            <div key={i} className="group" style={{ "--accent": accent }}>
              <div className="w-10 h-10 rounded-full border border-white/[0.08] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]/10 flex items-center justify-center mb-5 transition-all duration-300 text-[#F8FAFC]/60 group-hover:text-[var(--accent)]">
                {numbered ? (
                  <span className="font-label text-xs tracking-wide">{String(i + 1).padStart(2, "0")}</span>
                ) : (
                  item.icon
                )}
              </div>
              <h3 className="font-subheading text-[#E2E8F0] text-[24px] leading-[1.3] tracking-[-0.02em] mb-3 transition-colors duration-300 group-hover:text-[var(--accent)]">
                {item.title}
              </h3>
              <p className="font-body text-[#94A3B8] text-base leading-[1.7]">{item.body}</p>
            </div>
          ))}
        </div>

        {measureNext && (
          <div className="mt-12 pt-8 border-t border-white/[0.08]">
            <h3 className="font-label text-[11px] tracking-widest uppercase text-[#F8FAFC]/45 mb-3">
              What I'd Measure Next
            </h3>
            <p className="font-body text-[#94A3B8] text-base leading-[1.7] max-w-[660px]">{measureNext}</p>
          </div>
        )}
      </div>
    </section>
  );
}
