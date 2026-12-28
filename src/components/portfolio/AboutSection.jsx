import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const INTERESTS = [
  { image: "/images/shared/cfa292972_image.png", caption: "Forever student" },
  { image: "/images/shared/d436789e1_image.png", caption: "Outdoor lover" },
  { image: "/images/shared/209c7f586_image.png", caption: "Always reading" },
  { image: "/images/shared/233f92a8c_image.png", caption: "Sunset chaser" },
];

// Bio, split into a short lede and two short paragraphs. Key phrases ([[...]]) are
// picked out in the site's neutral blue instead of bold, so the text stays light.
const LEDE = "I'm a product designer who enjoys untangling messy workflows and turning them into clear, human experiences.";
const PARAGRAPHS = [
  "Over 5 years of experience, most recently in [[fintech at Tipalti]], designing B2B tools for [[finance and admin teams]].",
  "Outside of design, you'll often find me reading, hosting family and friends, or down some rabbit hole. I love [[learning new things]], and having a [[full stack developer partner]] means tech conversations never stop at the office.",
];

function Highlighted({ text }) {
  return text.split(/(\[\[.*?\]\])/).map((part, i) =>
    part.startsWith("[[") ? (
      <span key={i} className="text-[#4DA3FF]">{part.slice(2, -2)}</span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

// Polaroid layout: each photo sits slightly tilted and offset, straightening on hover.
const POLAROID = [
  { rotate: -4, y: 0 },
  { rotate: 3, y: 28 },
  { rotate: 2.5, y: -8 },
  { rotate: -3, y: 20 },
];

const currentThinking = [
  "Where will my next workplace be?",
  "Should I start learning to DJ?",
  "What will my next book be?",
  "What will I watch on TV tonight?",
  "Which skills should I strengthen?",
  "Should I start studying numerology?",
  "When will the end of Figma come?",
  "When will AI take over the world?",
];

// Fisher-Yates shuffle: the ticker order is different on every visit.
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const IMAGE_FILTER = "contrast(1.05) saturate(0.9)";

export default function AboutSection() {
  // Shuffled once per page load, so the ticker doesn't reorder mid-scroll.
  const [thoughts] = useState(() => shuffle(currentThinking));
  return (
    <section id="about" className="relative px-6 md:px-12 py-24 md:py-32 bg-[#0F172A] border-t border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-14 lg:gap-20 items-center">
          {/* Text: heading, lede, two short paragraphs, CV link */}
          <div>
            <h2 className="font-subheading text-[#F8FAFC] text-[26px] md:text-[32px] leading-[1.2] tracking-[-0.02em] mb-8">
              About
            </h2>
            <p className="font-body font-semibold text-[#F8FAFC] text-[15px] md:text-[16px] leading-[1.75] mb-4 max-w-[540px]">
              {LEDE}
            </p>
            <div className="space-y-4 max-w-[540px]">
              {PARAGRAPHS.map((p, i) => (
                <p key={i} className="font-body font-normal text-[#CBD5E1]/80 text-[15px] md:text-[16px] leading-[1.75]">
                  <Highlighted text={p} />
                </p>
              ))}
            </div>
            <Link
              to="/cv"
              state={{ returnTo: "about" }}
              className="inline-flex items-center mt-8 font-label text-[13px] tracking-wide px-5 py-2.5 rounded-full border border-[#F8FAFC]/25 text-[#F8FAFC]/85 hover:bg-[#3B82F6] hover:border-[#3B82F6] hover:text-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              View my CV
            </Link>
          </div>

          {/* Interests as tilted polaroids */}
          <div className="grid grid-cols-2 gap-5 md:gap-7 px-2 md:px-0 pb-6">
            {INTERESTS.map((interest, i) => (
              <motion.figure
                key={i}
                initial={false}
                style={{ rotate: POLAROID[i].rotate, y: POLAROID[i].y }}
                whileHover={{ rotate: 0, scale: 1.06, zIndex: 20 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="relative bg-[#F8FAFC] p-2 pb-0 rounded-md shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
              >
                <div className="aspect-square overflow-hidden rounded-sm bg-[#111827]">
                  <img
                    src={interest.image}
                    alt={interest.caption}
                    className="w-full h-full object-cover"
                    style={{ filter: IMAGE_FILTER }}
                    loading="lazy"
                  />
                </div>
                <figcaption className="font-body text-[13px] text-[#0F172A]/75 text-center py-2.5">
                  {interest.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>

        {/* Current Thinking ticker */}
        <motion.div className="mt-16 md:mt-24 border-t border-white/[0.08] pt-6 md:pt-8 overflow-hidden">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-2 h-2 rounded-full bg-[#3B82F6] shadow-[0_0_20px_rgba(59,130,246,0.35)] animate-pulse" />
            <span className="font-label text-xs text-[#F8FAFC]/50 tracking-wide uppercase">
              Currently Thinking About
            </span>
          </div>

          {/* Two identical copies + w-max: translating -50% lands exactly on the seam, so the loop is invisible */}
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="flex w-max will-change-transform"
          >
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center gap-8 pr-8"
              >
                {thoughts.map((item, i) => (
                  <span key={i} className="flex items-center gap-8">
                    <span className="font-body text-[15px] md:text-[16px] leading-[1.4] tracking-[-0.015em] text-[#F8FAFC]/75">
                      {item}
                    </span>
                    <span className="text-[#3B82F6]/60 leading-none">•</span>
                  </span>
                ))}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
