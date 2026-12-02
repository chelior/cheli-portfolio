import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import ProjectCard from "./ProjectCard";

export default function WorkSection({ projects, onOpenProject }) {
  const [hoveredId, setHoveredId] = useState(null);
  const reduce = useReducedMotion();

  return (
    // Curtain: pulled up 100vh over the hero's tall wrapper so it slides up over the
    // pinned hero, with rounded top corners and a shadow cast upward.
    <section
      id="work"
      className={`relative z-10 px-6 md:px-12 py-16 md:py-20 bg-[#090D16] ${
        reduce ? "" : "-mt-[100vh] rounded-t-[32px] md:rounded-t-[48px] border-t border-white/[0.08] shadow-[0_-30px_60px_rgba(0,0,0,0.55)]"
      }`}
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section header — aligned with project grid tracks */}
        <motion.div className="mb-8 md:mb-10">
          <h2 className="font-subheading text-[#F8FAFC] text-[26px] md:text-[32px] leading-[1.2] tracking-[-0.02em]">
            Work
          </h2>
        </motion.div>

        {/* Stacking cards — on desktop each card sticks near the top and the next one
            slides over it. Each sticks a little lower than the one before, so a thin
            edge of every earlier card stays visible, like a pile. Mobile scrolls normally. */}
        <ol onMouseLeave={() => setHoveredId(null)}>
          {projects.map((project, i) => (
            <li
              key={project.id}
              onMouseEnter={() => setHoveredId(project.id)}
              className="mb-6 md:mb-[120px] last:mb-0 md:sticky"
              style={{ top: `${96 + i * 20}px` }}
            >
              <ProjectCard
                project={project}
                index={i}
                onOpen={onOpenProject}
                isDimmed={hoveredId !== null && hoveredId !== project.id}
                isActive={hoveredId === project.id}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}