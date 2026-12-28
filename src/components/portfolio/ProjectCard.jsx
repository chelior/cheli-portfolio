import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Wide dark project card with a faint project-accent wash toward the image side.
// Image panel — inset inside the card. Tinted with the project accent,
// fills with the full accent on hover.
const CARD_OUTER = "relative overflow-hidden rounded-[18px] aspect-[4/3] flex items-center justify-center p-6 md:p-8 lg:p-10 m-3 md:m-4 transition-colors duration-300 ease-in-out";
const CARD_INNER_PLAIN = "relative w-[80%] mx-auto overflow-hidden shadow-lg bg-[#0F172A] transition-transform duration-700 ease-out";

// Resting: an upright screen turned to the side, running off the panel's corner, with
// pieces of the UI floating in front of it. Hover: the same screen turns to face the
// viewer, the pieces settle back into it, and the recording plays from its first frame.
const COVER_REST = "translate(15%, 5%) rotateY(24deg) rotateX(3deg) scale(1.14)";
const COVER_FLAT = "translate(0%, 0%) rotateY(0deg) rotateX(0deg) scale(1)";
// Strong ease in-out, like Easy Ease with the handles pulled in.
const COVER_EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const COVER_MS = { piece: 520, stagger: 70, screenDelay: 220, screen: 900 };
// The recording waits until the screen has landed. The still under it is the
// recording's first frame, so the swap isn't visible.
const COVER_PLAY_AT = COVER_MS.screenDelay + COVER_MS.screen;

// In: pieces sink into the screen one after another. Out: they come back in the same
// order, once the screen is most of the way back to its angle.
function pieceTransition(i, isLifted) {
  const delay = (isLifted ? 0 : COVER_MS.screen * 0.55) + i * COVER_MS.stagger;
  const fadeDelay = isLifted ? delay + COVER_MS.piece * 0.35 : delay;
  return `transform ${COVER_MS.piece}ms ${COVER_EASE} ${delay}ms, opacity ${COVER_MS.piece * 0.65}ms ${COVER_EASE} ${fadeDelay}ms`;
}

function ProjectCover({ project, isLifted, videoRef }) {
  const { screen, pieces } = project.cover;

  return (
    <div className="absolute inset-0 flex items-center px-[5%]" style={{ perspective: "1300px" }}>
      <div
        className="relative w-full"
        style={{
          transform: isLifted ? COVER_FLAT : COVER_REST,
          transformStyle: "preserve-3d",
          transition: `transform ${COVER_MS.screen}ms ${COVER_EASE} ${isLifted ? COVER_MS.screenDelay : 0}ms`,
        }}
      >
        <div
          className="relative overflow-hidden rounded-[10px] md:rounded-[14px] border-[4px] md:border-[7px] border-[#0A0F1D] bg-[#0A0F1D]"
          style={{
            boxShadow: isLifted ? "0px 24px 48px rgba(9,13,22,0.35)" : "-20px 36px 70px rgba(9,13,22,0.45)",
            transition: `box-shadow ${COVER_MS.screen}ms ${COVER_EASE} ${isLifted ? COVER_MS.screenDelay : 0}ms`,
          }}
        >
          <img src={screen} alt={project.title} className="w-full h-auto block" loading="lazy" />
          {project.video && (
            <video
              ref={videoRef}
              src={project.video}
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                opacity: isLifted ? 1 : 0,
                transition: `opacity 200ms linear ${isLifted ? COVER_PLAY_AT - 200 : 0}ms`,
              }}
            />
          )}
        </div>
        {pieces.map((piece, i) => (
          <img
            key={piece.src}
            src={piece.src}
            alt=""
            loading="lazy"
            className="absolute h-auto rounded-[8px]"
            style={{
              right: piece.right,
              bottom: piece.bottom,
              width: piece.width,
              opacity: isLifted ? 0 : 1,
              transform: `translateZ(${isLifted ? 1 : piece.depth}px) scale(${isLifted ? 0.86 : 1})`,
              transition: pieceTransition(i, isLifted),
              boxShadow: "-18px 30px 50px rgba(9,13,22,0.35), 0 4px 12px rgba(9,13,22,0.18)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function ProjectCard({ project, index, onOpen, isDimmed, isActive }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);
  const videoRef = useRef(null);

  // Cursor spotlight: track the pointer in CSS variables (no re-render per move).
  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const isWip = project.wip;
  const accent = project.accent || "#3B82F6";
  // Cards always show their project color. Hover adds emphasis on top:
  // a stronger lift, a brighter border and glow, and a bigger image.
  const showAccent = !isWip;
  const isLifted = (isActive || isHovered) && !isWip;

  // Hover video: zoom happens first (the card-wide scale transition), then this
  // crossfades the still mockup into the looping screen recording.
  useEffect(() => {
    if (!project.video || !videoRef.current) return;
    if (!isLifted) {
      videoRef.current.pause();
      return;
    }
    videoRef.current.currentTime = 0;
    const timer = window.setTimeout(
      () => videoRef.current?.play().catch(() => {}),
      project.cover ? COVER_PLAY_AT : 0
    );
    return () => window.clearTimeout(timer);
  }, [isLifted, project.video, project.cover]);

  // Cards with a page are real links, so they can be opened in a new tab and
  // followed by crawlers. Only cards without a page stay buttons.
  const isLink = Boolean(project.slug) && !isWip;
  const CardElement = isLink ? Link : "button";
  const cardProps = isLink
    ? { to: project.slug }
    : { onClick: () => !isWip && onOpen(project) };

  return (
    <motion.article
      style={{ "--accent": accent }}
      className="group relative transition-opacity duration-300"
    >
      <CardElement
        {...cardProps}
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseEnter={() => !isWip && setIsHovered(true)}
        onMouseLeave={() => !isWip && setIsHovered(false)}
        className={`relative grid grid-cols-1 md:grid-cols-2 items-center w-full text-left rounded-[24px] border overflow-hidden transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-4 focus-visible:ring-offset-[#090D16] ${isLifted ? "-translate-y-2" : ""} ${isWip ? "cursor-default" : ""}`}
        style={{
          // Links inherit the site-wide font-size-adjust, buttons don't. Reset it
          // so the card text keeps its size.
          fontSizeAdjust: "none",
          background: `linear-gradient(100deg, #111827 0%, #111827 45%, ${accent}14 100%), #111827`,
          borderColor: isLifted ? accent : showAccent ? `${accent}66` : "rgba(255,255,255,0.08)",
          boxShadow: isLifted
            ? `0 0 56px ${accent}40, 0 28px 64px rgba(0,0,0,0.55)`
            : "0 8px 24px rgba(0,0,0,0.3)",
        }}
      >
        {/* Cursor spotlight — a soft accent glow that follows the pointer */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isLifted ? 1 : 0,
            background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${accent}26, transparent 65%)`,
          }}
        />

        {/* Text — company, meta, title, short impact line, CTA */}
        <div className="relative px-7 pt-8 pb-2 md:px-12 md:py-12 lg:px-14">
          {project.company && (
            <p className="font-subheading text-[15px] md:text-base text-[#F8FAFC]/90 mb-2">
              {project.company}
            </p>
          )}
          <p className="font-label text-[11px] md:text-xs text-[#94A3B8] tracking-widest uppercase mb-4">
            {project.category}
            {project.year ? ` · ${project.year}` : ""}
          </p>
          <h3 className="font-heading text-[26px] md:text-[32px] lg:text-[36px] tracking-[-0.02em] leading-[1.15] mb-4 transition-colors duration-300" style={{ color: showAccent ? accent : "#F8FAFC" }}>
            {project.title}
          </h3>
          {project.impact && (
            <p className="font-body text-[#94A3B8] text-base leading-[1.7] max-w-[480px] mb-6">
              {project.impact}
            </p>
          )}
          {!isWip && (
            <span
              className="inline-flex items-center font-label text-[13px] tracking-wide px-5 py-2.5 rounded-full border transition-colors duration-300"
              style={{
                backgroundColor: showAccent ? accent : "transparent",
                borderColor: showAccent ? accent : "rgba(248,250,252,0.25)",
                color: showAccent ? "#FFFFFF" : "rgba(248,250,252,0.85)",
              }}
            >
              View case study
            </span>
          )}
        </div>

        {/* Image container — mockup stays 100% visible, no overlay; background tints edge-to-edge */}
        <div
          className={`${CARD_OUTER} relative`}
          style={{ backgroundColor: showAccent ? accent : `${accent}24` }}
        >
          <div className="w-full h-full flex items-center justify-center overflow-hidden">
            {project.cover ? (
              <ProjectCover project={project} isLifted={isLifted} videoRef={videoRef} />
            ) : project.composite ? (
              /* InSightec — desktop smaller, mobile fully visible right-down, both transparent */
              <div className="relative w-[78%] md:w-[75%] mx-auto h-full flex items-center justify-center overflow-visible">
                <img
                  src={project.composite.desktop}
                  alt={project.title}
                  className={`w-full h-auto object-contain block transition-transform duration-700 ease-out ${isLifted ? "scale-110" : "scale-100"}`}
                  style={{ filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.25))" }}
                  loading="lazy"
                />
                <img
                  src={project.composite.mobile}
                  alt=""
                  className={`absolute right-0 bottom-0 md:right-1 md:bottom-1 w-[40%] md:w-[36%] h-auto object-contain block transition-transform duration-700 ease-out ${
                    isLifted ? "scale-110" : "scale-100"
                  }`}
                  style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.32))" }}
                />
              </div>
            ) : isWip ? (
              <div
                className={`w-[80%] h-[80%] mx-auto rounded-xl flex items-center justify-center transition-transform duration-700 ease-out ${showAccent ? "scale-105" : "scale-100"}`}
                style={{ background: showAccent ? "white" : "linear-gradient(135deg, #E0E7FF 0%, #F0F4FF 50%, #F5F5F7 100%)" }}
              >
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full border-2 border-[#3B82F6]/30 flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full border-2 border-[#3B82F6] border-t-transparent animate-spin" />
                  </div>
                  <span className="font-label text-xs text-[#3B82F6] uppercase tracking-wide">Work in Progress</span>
                </div>
              </div>
            ) : project.id === 6 ? (
              /* InSightec — same size as other 3 cards (80% + centered), transparent, no white box */
              <img
                src={project.image}
                alt={project.title}
                className={`w-[80%] mx-auto h-auto object-contain object-center block transition-transform duration-700 ease-out ${
                  isLifted ? "scale-110" : "scale-100"
                }`}
                loading="lazy"
              />
            ) : (
              <div className={`${CARD_INNER_PLAIN} ${isLifted ? "scale-125" : "scale-100"}`}>
                <img
                  src={project.image}
                  alt={project.title}
                  className={`w-full h-auto object-contain block transition-opacity ease-in-out ${
                    project.video && isLifted ? "opacity-0 duration-700 delay-150" : "opacity-100 duration-500"
                  }`}
                  loading="lazy"
                />
                {project.video && (
                  <video
                    ref={videoRef}
                    src={project.video}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity ease-in-out ${
                      isLifted ? "opacity-100 duration-700 delay-150" : "opacity-0 duration-500"
                    }`}
                  />
                )}
              </div>
            )}
          </div>
          {/* WIP overlay — noticeable but image remains visible */}
          {isWip && (
            <div className="absolute inset-0 bg-[#090D16]/70 backdrop-blur-[1px] flex flex-col items-center justify-center gap-2.5 z-20 rounded-[20px]">
              <span
                className="inline-flex items-center gap-2 text-white font-label text-[11px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border"
                style={{ backgroundColor: "#0A0F1D", borderColor: `${accent}66`, boxShadow: `0 4px 16px ${accent}40` }}
              >
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accent }} />
                In Progress
              </span>
              <span className="font-label text-[11px] text-white/70 uppercase tracking-wide">Coming soon</span>
            </div>
          )}
        </div>
      </CardElement>
    </motion.article>
  );
}
