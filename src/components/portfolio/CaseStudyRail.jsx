import React, { useEffect, useState } from "react";

// Fixed progress rail on the right edge of a case study.
// One dot per section; the active section's dot opens into a labelled pill,
// and the line between dots fills as the reader moves through the page.
// This tracks scroll position only — it does not animate content in.
//
// items: [{ id, label }] — `id` is the DOM id of the section it points to.
export default function CaseStudyRail({ items, accent = "#F17E63" }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  // Hidden once the site footer scrolls in: the rail tracks the case study, not the footer.
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.innerHeight * 0.4;
      let idx = 0;
      items.forEach((it, i) => {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= marker) idx = i;
      });
      setActive(idx);

      // Partial progress inside the current section, for the filled line.
      const cur = document.getElementById(items[idx]?.id);
      const next = document.getElementById(items[idx + 1]?.id);
      let frac = 0;
      if (cur && next) {
        const a = cur.getBoundingClientRect().top;
        const b = next.getBoundingClientRect().top;
        frac = Math.min(1, Math.max(0, (marker - a) / Math.max(1, b - a)));
      }
      setProgress((idx + frac) / Math.max(1, items.length - 1));

      const footer = document.getElementById("contact") || document.querySelector("footer");
      setHidden(!!footer && footer.getBoundingClientRect().top < window.innerHeight * 0.85);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [items]);

  const go = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav
      aria-label="Case study sections"
      aria-hidden={hidden || undefined}
      className={`hidden xl:block fixed right-6 top-1/2 z-40 transition-all duration-500 ease-out ${
        hidden ? "opacity-0 translate-x-4 pointer-events-none" : "opacity-100 translate-x-0"
      }`}
      style={{ "--accent": accent, translate: "0 -50%" }}
    >
      <div className="relative">
        {/* Track + fill, running through the dot centres */}
        <span className="absolute right-[7px] top-[14px] bottom-[14px] w-px bg-white/15" aria-hidden="true" />
        <span
          className="absolute right-[7px] top-[14px] w-px bg-[var(--accent)] transition-[height] duration-150"
          style={{ height: `calc((100% - 28px) * ${progress})` }}
          aria-hidden="true"
        />
        <ol className="relative flex flex-col gap-5">
          {items.map((it, i) => {
            const isActive = i === active;
            const isPast = i < active;
            return (
              <li key={it.id} className="flex justify-end">
                <button
                  type="button"
                  onClick={() => go(it.id)}
                  aria-current={isActive ? "step" : undefined}
                  className="group flex items-center gap-2.5 h-7 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-full"
                >
                  <span
                    className={`font-label text-[12px] whitespace-nowrap rounded-full transition-all duration-200 ${
                      isActive
                        ? "px-3 py-1 opacity-100 bg-[#111827] border border-[var(--accent)]/50 text-[var(--accent)] shadow-[0_4px_16px_rgba(0,0,0,0.35)]"
                        : "px-3 py-1 opacity-0 group-hover:opacity-100 bg-[#111827] border border-white/10 text-[#E2E8F0] shadow-[0_4px_16px_rgba(0,0,0,0.35)]"
                    }`}
                  >
                    {it.label}
                  </span>
                  <span
                    className={`block w-[15px] h-[15px] rounded-full border-2 shadow-[0_0_0_2px_#090D16] transition-colors duration-200 ${
                      isActive
                        ? "bg-[var(--accent)] border-[var(--accent)]"
                        : isPast
                        ? "bg-[#090D16] border-[var(--accent)]"
                        : "bg-[#090D16] border-white/25"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
