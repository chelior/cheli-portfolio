import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll, useReducedMotion } from "framer-motion";

// Scroll choreography: the hero stays pinned while the page scrolls PIN_VH of the
// viewport. Over that distance the shapes fly outward, the glows swell and the title
// fades; then the Work section (pulled up by the same amount) slides over like a curtain.
// WorkSection pulls itself up by 100vh so its top edge sits PIN_VH down the page.
export const PIN_VH = 170;
const WRAPPER_VH = PIN_VH + 100;

export default function HeroSection() {
  const containerRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  // 0 at the top of the page, 1 when the curtain has fully covered the hero.
  // scrollY is sprung first so the choreography eases between scroll ticks
  // instead of snapping to the raw, jumpy scroll position.
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, { stiffness: 120, damping: 24, mass: 0.5 });
  const progress = useTransform(smoothScrollY, (v) =>
    reduce ? 0 : Math.min(1, Math.max(0, v / ((window.innerHeight * PIN_VH) / 100)))
  );
  const titleScale = useTransform(progress, [0, 0.6], [1, 0.82]);
  const titleOpacity = useTransform(progress, [0, 0.55], [1, 0]);
  const titleY = useTransform(progress, [0, 0.6], [0, -60]);
  const subOpacity = useTransform(progress, [0, 0.35], [1, 0]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    // Tall wrapper gives the pinned hero room to play out; with reduced motion it's a normal block.
    <div style={{ height: reduce ? "auto" : `${WRAPPER_VH}vh` }}>
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="sticky top-0 h-screen min-h-[560px] flex flex-col justify-center items-center px-6 md:px-12 overflow-hidden bg-[#090D16]"
    >
      <HeroGlows springX={springX} springY={springY} progress={progress} />
      <FloatingShapes springX={springX} springY={springY} progress={progress} />

      <motion.div
        style={{ scale: titleScale, opacity: titleOpacity, y: titleY }}
        className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col items-center text-center"
      >
        <h1 className="font-heading text-[#F8FAFC] tracking-[-0.02em] text-[9vw] sm:text-[64px] md:text-[112px] lg:text-[148px] leading-[1.05] md:leading-[0.95] max-w-[1400px]">
          <Line delay={0.4}>
            {/* Mobile: bigger, on two lines ("Hi, I'm" / "Cheli Gan Mor,"). sm and up: as before. */}
            <span className="block text-[13vw] leading-[1] sm:inline sm:text-[1em] sm:leading-[inherit]">
              Hi, I'm<br className="sm:hidden" /> Cheli Gan Mor,
            </span>
          </Line>{" "}
          <Line delay={0.55}>
            {/* Mobile: same bigger size, on two lines ("product" / "designer."). */}
            <span
              className="block text-[13vw] leading-[1] sm:inline sm:text-[1em] sm:leading-[inherit] bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(90deg, #F17E63 0%, #FF4E7E 45%, #4DA3FF 100%)" }}
            >
              product<br className="sm:hidden" /> designer.
            </span>
          </Line>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          style={{ opacity: subOpacity }}
          className="font-body font-normal text-[18px] sm:text-[21px] md:text-[24px] leading-[1.5] text-[#F8FAFC]/70 max-w-[560px] md:max-w-none mt-8"
        >
          Untangling complex tech into clear, human experiences
        </motion.p>
      </motion.div>

    </section>
    </div>
  );
}

function Line({ children, delay }) {
  return (
    <motion.span
      className="inline-block"
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  );
}

// The project colors (User Creation coral, DevHub pink, Sdarim blue, InSightec purple) as soft,
// blurred glows behind the title. They drift slightly with the mouse, slower than the shapes.
const GLOWS = [
  { color: "#F17E63", top: "22%", left: "18%", size: 560 },
  { color: "#FF4E7E", top: "30%", left: "62%", size: 520 },
  { color: "#0077FF", top: "58%", left: "38%", size: 600 },
  { color: "#B47AFF", top: "62%", left: "74%", size: 540 },
];

function HeroGlows({ springX, springY, progress }) {
  const x = useTransform(springX, (v) => v * 30);
  const y = useTransform(springY, (v) => v * 30);
  // While scrolling, the glows swell and get stronger, blending into one color field.
  const scale = useTransform(progress, [0, 0.8], [1, 2.2]);
  const glowOpacity = useTransform(progress, [0, 0.7], [0.22, 0.42]);
  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none"
      style={{ x, y, scale }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.6, delay: 0.3 }}
    >
      {GLOWS.map((g, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            opacity: glowOpacity,
            top: g.top,
            left: g.left,
            width: g.size,
            height: g.size,
            marginLeft: -g.size / 2,
            marginTop: -g.size / 2,
            background: `radial-gradient(circle, ${g.color} 0%, transparent 65%)`,
            filter: "blur(40px)",
          }}
        />
      ))}
    </motion.div>
  );
}

const SHAPES = [
  // Desktop set: evenly spaced around the perimeter, clear of the centered text block.
  // Top band — clear above the text on every breakpoint
  { type: "ring", color: "#FF4E7E", top: "9%", left: "8%", size: 52, depth: 1.5 },
  { type: "diamond", color: "#F17E63", top: "11%", left: "30%", size: 28, depth: 2.4 },
  { type: "diamond", color: "#4DA3FF", top: "11%", left: "70%", size: 28, depth: 2.2 },
  { type: "cross", color: "#FF4E7E", top: "9%", left: "88%", size: 32, depth: 1.6 },
  // Side gutters
  { type: "triangle", color: "#4DA3FF", top: "44%", left: "6%", size: 30, depth: 2.2 },
  { type: "square", color: "#F17E63", top: "44%", left: "90%", size: 34, depth: 1.8 },
  // Bottom band — below the text block
  { type: "cross", color: "#F17E63", top: "88%", left: "8%", size: 30, depth: 1.4 },
  { type: "zigzag", color: "#4DA3FF", top: "86%", left: "30%", size: 44, depth: 2.5 },
  { type: "ring", color: "#FF4E7E", top: "86%", left: "70%", size: 26, depth: 1.7 },
  { type: "diamond", color: "#F17E63", top: "88%", left: "88%", size: 36, depth: 2 },
  // InSightec purple — one in each band, all clear of the title
  { type: "square", color: "#B47AFF", top: "5%", left: "50%", size: 26, depth: 2.1 },
  { type: "ring", color: "#B47AFF", top: "26%", left: "4%", size: 36, depth: 1.9 },
  { type: "triangle", color: "#B47AFF", top: "26%", left: "93%", size: 28, depth: 2.3 },
  { type: "zigzag", color: "#B47AFF", top: "68%", left: "92%", size: 36, depth: 1.6 },
  { type: "cross", color: "#B47AFF", top: "70%", left: "5%", size: 26, depth: 2.4 },
  { type: "diamond", color: "#B47AFF", top: "93%", left: "62%", size: 24, depth: 1.8 },
];

// Mobile has its own set: smaller shapes scattered through the whole hero, from just
// under the navbar to the bottom edge. Only the band holding the title and subtitle
// (about 31-69% of the height) stays clear, so no shape ever sits on the text.
const MOBILE_SHAPES = [
  // Above the text
  { type: "ring", color: "#FF4E7E", top: "13%", left: "12%", size: 36, depth: 1.5 },
  { type: "diamond", color: "#F17E63", top: "12%", left: "55%", size: 20, depth: 2.4 },
  { type: "cross", color: "#4DA3FF", top: "16%", left: "86%", size: 24, depth: 1.6 },
  { type: "square", color: "#B47AFF", top: "21%", left: "34%", size: 20, depth: 2.1 },
  { type: "triangle", color: "#F17E63", top: "22%", left: "70%", size: 22, depth: 2.2 },
  { type: "zigzag", color: "#4DA3FF", top: "27%", left: "8%", size: 30, depth: 1.8 },
  { type: "diamond", color: "#B47AFF", top: "28%", left: "88%", size: 20, depth: 2 },
  // Below the text
  { type: "cross", color: "#FF4E7E", top: "72%", left: "14%", size: 22, depth: 1.4 },
  { type: "ring", color: "#4DA3FF", top: "72%", left: "62%", size: 28, depth: 1.7 },
  { type: "triangle", color: "#B47AFF", top: "79%", left: "38%", size: 22, depth: 2.3 },
  { type: "square", color: "#F17E63", top: "79%", left: "86%", size: 20, depth: 2 },
  { type: "diamond", color: "#4DA3FF", top: "86%", left: "12%", size: 22, depth: 2.2 },
  { type: "zigzag", color: "#FF4E7E", top: "86%", left: "60%", size: 30, depth: 1.6 },
  { type: "cross", color: "#F17E63", top: "92%", left: "34%", size: 22, depth: 2.4 },
  { type: "ring", color: "#B47AFF", top: "91%", left: "82%", size: 30, depth: 1.9 },
];

function FloatingShapes({ springX, springY, progress }) {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {SHAPES.map((shape, i) => (
        <FloatingShape key={`d${i}`} shape={shape} index={i} springX={springX} springY={springY} progress={progress} className="hidden md:block" />
      ))}
      {MOBILE_SHAPES.map((shape, i) => (
        <FloatingShape key={`m${i}`} shape={shape} index={i} springX={springX} springY={springY} progress={progress} className="md:hidden" />
      ))}
    </div>
  );
}

function FloatingShape({ shape, index, springX, springY, progress, className }) {
  // Direction from the center of the hero to this shape: on scroll it flies further
  // out along that line, spins (alternating directions) and grows a little.
  const dx = parseFloat(shape.left) - 50;
  const dy = parseFloat(shape.top) - 50;
  const spin = (index % 2 ? 1 : -1) * shape.depth * 70;
  const tx = useTransform([springX, progress], ([m, p]) => m * shape.depth * 40 + p * (dx / 100) * window.innerWidth * 1.3);
  const ty = useTransform([springY, progress], ([m, p]) => m * shape.depth * 40 + p * (dy / 100) * window.innerHeight * 1.3);
  const rot = useTransform([springX, progress], ([m, p]) => m * shape.depth * 20 + p * spin);
  const grow = useTransform(progress, [0, 1], [1, 1.6]);

  const style = { x: tx, y: ty, rotate: rot, position: "absolute", top: shape.top, left: shape.left };

  return (
    <motion.div style={style} className={className} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.5 + index * 0.08 }}>
      <motion.div style={{ scale: grow }}>
        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 3 + index * 0.3, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}>
          <ShapeSVG shape={shape} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function ShapeSVG({ shape }) {
  const { type, color, size } = shape;

  if (type === "ring") return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <circle cx="30" cy="30" r="26" stroke={color} strokeWidth="2" />
    </svg>
  );
  if (type === "diamond") return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <rect x="12" y="12" width="36" height="36" stroke={color} strokeWidth="2" transform="rotate(45 30 30)" />
    </svg>
  );
  if (type === "zigzag") return (
    <svg width={size * 1.4} height={size} viewBox="0 0 70 50" fill="none">
      <path d="M5 40 L18 10 L31 40 L44 10 L57 40" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (type === "square") return (
    <svg width={size} height={size} viewBox="0 0 50 50" fill="none">
      <rect x="6" y="6" width="38" height="38" stroke={color} strokeWidth="2" />
    </svg>
  );
  if (type === "cross") return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none">
      <path d="M15 5 V25 M5 15 H25" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
  if (type === "triangle") return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <path d="M30 8 L52 48 L8 48 Z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
  return null;
}