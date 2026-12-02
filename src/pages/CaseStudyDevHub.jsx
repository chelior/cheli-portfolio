import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, User, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import ZoomableImage from "@/components/portfolio/ZoomableImage";
import ImageLightbox from "@/components/portfolio/ImageLightbox";
import PrototypeSection from "@/components/portfolio/PrototypeSection";
import SectionHeader from "@/components/portfolio/SectionHeader";
import StatementBanner from "@/components/portfolio/StatementBanner";
import BeforeAfterBlock from "@/components/portfolio/BeforeAfterBlock";
import TakeawayGrid from "@/components/portfolio/TakeawayGrid";
import DevHubPrototype from "@/components/portfolio/DevHubPrototype";
import ContactModal from "@/components/portfolio/ContactModal";
import MoreProjects from "@/components/portfolio/MoreProjects";
import SiteFooter from "@/components/portfolio/SiteFooter";
import DoubleDiamondProcess from "@/components/portfolio/DoubleDiamondProcess";
import CaseStudyRail from "@/components/portfolio/CaseStudyRail";
import devhubPlusUrl from "@/assets/devhub-proto/plus.svg";
import devhubEllipsisUrl from "@/assets/devhub-proto/ellipsis.svg";
import AnimatedCounter from "@/components/portfolio/AnimatedCounter";

const PROJECT_META = [
  { label: "Company", value: "Tipalti, Fintech" },
  { label: "My role", value: "Product Designer" },
  { label: "Timeline", value: "Oct 2025 to Dec 2025" },
  { label: "Team", value: "Platform" },
];

const PERSONAS = [
  {
    icon: <User size={20} />,
    title: "The Internal Developer",
    where: "Inside the client company",
    context: "An engineer employed by the business using Tipalti, integrating Tipalti's API directly into their company's own internal systems.",
    need: "Manage API credentials, test against sandbox before going live, monitor usage through logs, and switch between apps and environments.",
  },
  {
    icon: <Building2 size={20} />,
    title: "The Agency Developer",
    where: "Outside the client company",
    context: "A third party or agency developer building the integration on behalf of a client company, without being employed by Tipalti or the client.",
    need: "The same tools the internal developer relies on day to day: credentials, sandbox testing, logs, and app and environment management, from outside the client's team.",
  },
];

const PROCESS_PHASES = [
  {
    num: "01",
    name: "Discover",
    mode: "Diverge",
    href: "#discover",
    steps: ["Legacy single app, single user model", "Mapped sandbox vs production friction", "Scaling bottlenecks across teams"],
  },
  {
    num: "02",
    name: "Define",
    mode: "Converge",
    href: "#define",
    steps: ["Tenant management friction", "High support overhead", "Framing the HMW"],
  },
  {
    num: "03",
    name: "Develop",
    mode: "Diverge",
    href: "#develop",
    steps: ["Competitive benchmarking", "Design System alignment", "Scoping the MVP"],
  },
  {
    num: "04",
    name: "Deliver",
    mode: "Converge",
    href: "#deliver",
    steps: ["Multi app hub & context switcher", "Live prototype", "Before & after"],
  },
];

const RAIL_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "process", label: "Process" },
  { id: "discover", label: "Discover" },
  { id: "users", label: "Users" },
  { id: "problem", label: "The Problem" },
  { id: "define", label: "Define" },
  { id: "develop", label: "Develop" },
  { id: "deliver", label: "Deliver" },
  { id: "reflection", label: "Reflection" },
];

const SOLUTIONS = [
  {
    num: "01",
    label: "Multiple Apps, Multiple Users",
    subtitle: "Flexible IA for today and tomorrow's teams",
    reason:
      "Legacy DevHub locked teams into a single app and user context. We redesigned the information architecture into a unified hub for multiple apps, while reserving deliberate UI touchpoints for future team permissions and collaboration in phase two.",
    beforeLabel: "BEFORE (PAIN)",
    beforeBody: "Locked to a single app + single user, blocking team collaboration.",
    afterLabel: "AFTER (SOLUTION)",
    afterBody: "A hub for multiple apps, with clear entry points for future team permissions.",
    image: "images/devhub/devhub - my apps.png",
  },
  {
    num: "02",
    label: "Context Visibility & Scalable Navigation",
    subtitle: "Clear environment context today, easy expansion tomorrow",
    reason:
      "To prevent costly mistakes across payer environments, we added a persistent context anchor in the global header. For the MVP, we intentionally kept it static, avoiding confusing dropdown affordances while keeping the navigation modular for upcoming switcher functionality.",
    beforeLabel: "BEFORE (PAIN)",
    beforeBody: "Legacy navigation either lacked clear visibility of the active payer context or offered confusing controls that caused workflow errors.",
    afterLabel: "AFTER (SOLUTION)",
    afterBody: "Kept the active payer context visible in the top header and removed the dropdown chevron for the MVP, so users aren't misled before we add support for switching between payers.",
    image: "images/devhub/prototype/payersnamemockup2.svg",
  },
  {
    num: "03",
    label: "Performant Data Grids",
    subtitle: "Audit logs at enterprise scale",
    reason:
      "Legacy logs were slow and difficult to scan. Using core Design System patterns, we introduced virtualized scrolling and filtering across multiple columns, transforming raw data dumps into an intuitive troubleshooting surface built for scale.",
    beforeLabel: "BEFORE (PAIN)",
    beforeBody: "Slow, unfiltered tables with poor scanability at scale.",
    afterLabel: "AFTER (SOLUTION)",
    afterBody: "Design System grids that are fast, filterable, and ready for audits.",
    image: "images/devhub/prototype/oldnew1.svg",
  },
];

const TAKEAWAYS = [
  {
    title: "MVP as a Finished Experience",
    body: "I learned to treat an MVP as a finished product: fully polished from day one, with the architecture ready for future scale.",
  },
  {
    title: "Designing Within Backend Reality",
    body: "Partnering with engineering early helped me turn rigid legacy constraints into clear, scalable user flows.",
  },
  {
    title: "Reducing Support Overhead",
    body: "External developers test on their own, so internal teams spend less time on support.",
  },
];

const STARTING_POINT_IMAGES = [
  { src: "images/devhub/f8a9b2071_Appdetails-Editmode52.png", alt: "App details: Edit mode" },
  { src: "images/devhub/c5c287de2_Authorizationcodeflow.png", alt: "Authorization code flow: View mode" },
  { src: "images/devhub/232ed612c_Createflow-clickonbackbutton381.png", alt: "Create application: Authorization code flow" },
  { src: "images/devhub/2bc144b05_Createflow-clickonbackbutton38.png", alt: "Create application: Client credentials flow" },
];

export default function CaseStudyDevHub() {

  const [contactOpen, setContactOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [startingLightbox, setStartingLightbox] = useState(null);
  const isStartingLightboxOpen = startingLightbox !== null;
  const startingPrev = () =>
    setStartingLightbox((prev) => (prev - 1 + STARTING_POINT_IMAGES.length) % STARTING_POINT_IMAGES.length);
  const startingNext = () =>
    setStartingLightbox((prev) => (prev + 1) % STARTING_POINT_IMAGES.length);


  return (
    <main className="bg-[#090D16] min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#090D16]/80 backdrop-blur-md border-b border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
          <Link
            to="/"
            state={{ scrollTo: "work" }}
            className="flex items-center gap-2 font-body text-[14px] font-normal uppercase tracking-[0.06em] text-[#F8FAFC]/50 hover:text-[#FF4E7E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4E7E] rounded"
          >
            <ArrowLeft size={15} />
            Back to Work
          </Link>
          <span className="font-label text-xs text-[#F8FAFC]/50 hidden md:block">
            Case Study · DevHub
          </span>
        </div>
      </nav>

      <CaseStudyRail items={RAIL_ITEMS} accent="#FF4E7E" />

      {/* ── Hero — vertical ambient gradient from accent tint to dark canvas ── */}
      <div id="overview" className="lg:min-h-[743px] xl:min-h-[647px] bg-gradient-to-b overflow-hidden relative pb-16 pt-12" style={{ background: "linear-gradient(to bottom, rgba(255,78,126,0.12) 0%, #090D16 75%)" }}>

        <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 pt-16 md:pt-20">
          <div className="cs-split items-center">
            {/* Left Column */}
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="text-[32px] sm:text-[42px] lg:text-[56px] font-extrabold tracking-tight leading-[1.1] mb-5"
              >
                <span className="text-[#E2E8F0]">Modernizing </span>
                <span className="text-[#FF4E7E]">DevHub</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-[#94A3B8] text-[17px] md:text-[20px] leading-relaxed max-w-xl mb-8"
              >
                I turned Tipalti's legacy tool, built for one app and one user, into a scalable developer portal that supports multiple tenants and lets developers test APIs themselves.
              </motion.p>

              {/* Project at a glance */}
              <motion.dl
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="grid grid-cols-2 gap-x-8 gap-y-6 max-w-[560px] pt-6 border-t border-white/[0.08]"
              >
                {PROJECT_META.map((m) => (
                  <div key={m.label}>
                    <dt className="font-label text-[11px] tracking-widest uppercase text-[#F8FAFC]/45 mb-1.5">
                      {m.label}
                    </dt>
                    <dd className="font-body text-[15px] text-[#E2E8F0] leading-snug">
                      {m.value ?? (
                        <span className="inline-block px-2 py-0.5 rounded border border-dashed border-[#FF4E7E]/50 text-[#FF4E7E]/80 text-[13px]">
                          fill in
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* Right Column — flat raw UI preview, vertically centred on the text */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center lg:justify-end"
            >
              <div className="w-full max-w-[560px]">
                <img
                  src="images/devhub/devhub - my apps.png"
                  alt="DevHub, a developer portal that supports multiple tenants"
                  className="w-full h-auto object-contain block rounded-lg border border-border"
                  loading="eager"
                />
              </div>
            </motion.div>
          </div>

          {/* Elevated UI showcase — raw interface, no device frames */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 md:mt-14 mb-4"
          >
            <div className="mx-auto">
              <ZoomableImage
                src="images/devhub/Herolargemockupdevhub 1.svg"
                alt="DevHub, the finalized developer portal supporting multiple tenants"
                imgClassName="w-full h-auto object-contain block"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Process map — the Double Diamond at a glance ── */}
      <section id="process" className="w-full py-14 md:py-20 scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <SectionHeader
            eyebrow="The Process"
            title="How I Worked"
            subtitle="I followed the Double Diamond: started with the legacy tool's constraints, narrowed down to the real bottleneck, explored directions against a tight MVP deadline, and delivered a scalable portal."
          />
          <DoubleDiamondProcess phases={PROCESS_PHASES} accent="#FF4E7E" />
        </div>
      </section>

      {/* ── The Starting Point ── */}
      <div id="discover" className="scroll-mt-20">
      <section className="w-full py-14 md:py-20 bg-[#111827]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          {/* Same layout as User Creation: text left, 2×2 screens right (shared cs-split grid) */}
          <div className="cs-split items-center">
            <motion.div>
              <SectionHeader as="h2" size="feature" eyebrow="Phase 01 · Discover" title="Where We Started: The Legacy Tool" className="mb-6" />
              <div className="space-y-4 max-w-xl">
                <p className="font-body text-[#94A3B8] text-base leading-[1.7]">
                  Tipalti’s legacy DevHub was originally built for a simple "one app, one user" model.
                </p>
                <p className="font-body text-[#94A3B8] text-base leading-[1.7]">
                  As enterprise customers scaled, engineering teams needed to collaborate across sandboxes and production environments. Instead, the legacy tool locked them into isolated setups with shared credentials, no hierarchy, and heavy reliance on internal support just to run baseline checks.
                </p>
              </div>
            </motion.div>

            <motion.div className="relative w-full">
              {/* 2×2 grid of the original screens, filling the right column. Click to see one full size.
                  On desktop the caption hangs below the grid (absolute), so the text on the left
                  is centred on the images themselves, not on images + caption. */}
              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {STARTING_POINT_IMAGES.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setStartingLightbox(i)}
                    className="min-w-0 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-90 transition-opacity duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] block"
                    aria-label={`Expand ${img.alt}`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-auto object-contain block rounded-lg"
                      loading="lazy"
                      draggable={false}
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <ImageLightbox
          src={STARTING_POINT_IMAGES[startingLightbox]?.src || ""}
          alt={STARTING_POINT_IMAGES[startingLightbox]?.alt || ""}
          isOpen={isStartingLightboxOpen}
          onClose={() => setStartingLightbox(null)}
          onPrev={startingPrev}
          onNext={startingNext}
        />
      </section>

      {/* ── Who Actually Uses DevHub ── */}
      <section id="users" className="w-full py-14 md:py-20 scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <SectionHeader
            size="feature"
            eyebrow="Phase 01 · Discover"
            title="Who Actually Uses DevHub?"
            subtitle="Both are developers, not admins: one works inside the client's own team, the other builds the integration from outside."
          />
          <div className="grid md:grid-cols-2 gap-8">
            {PERSONAS.map((p) => (
              <article
                key={p.title}
                className="bg-[#111827] border border-white/[0.08] rounded-2xl p-6 md:p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-11 h-11 rounded-full bg-[#FF4E7E]/12 border border-[#FF4E7E]/30 text-[#FF4E7E] flex items-center justify-center shrink-0">
                    {p.icon}
                  </span>
                  <div>
                    <h3 className="font-heading text-[#E2E8F0] text-[22px] tracking-[-0.02em] leading-tight">{p.title}</h3>
                    <p className="font-label text-[11px] tracking-widest uppercase text-[#F8FAFC]/45 mt-1">{p.where}</p>
                  </div>
                </div>
                <p className="font-body text-[#94A3B8] text-base leading-[1.7] mb-5">{p.context}</p>
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-4 py-3">
                  <p className="font-label text-[11px] tracking-widest uppercase text-[#FF4E7E] mb-1">What they need</p>
                  <p className="font-body text-[#E2E8F0] text-[15px] leading-relaxed">{p.need}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── The Problem: pure editorial, no cards ── */}
      <section id="problem" className="w-full py-14 md:py-20 scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="cs-split items-start">
            <motion.div>
              <SectionHeader as="h3" size="feature" eyebrow="The Problem" title="Scaling Beyond a Single Developer" className="mb-7" />
              <p className="font-body text-[#94A3B8] text-base leading-relaxed">
                As enterprise engineering teams grew, an architecture built for a single user created immediate operational bottlenecks across environments.
              </p>
            </motion.div>

            <motion.div>
              <div className="divide-y divide-white/10">
                {[
                  {
                    title: "Tenant Management Friction",
                    body: "No workspace hierarchy to manage multiple apps or switch between environments.",
                  },
                  {
                    title: "High Support Overhead",
                    body: "External developers relied on internal teams for basic testing and troubleshooting, stalling integrations.",
                  },
                  {
                    title: "Strict MVP Constraints",
                    body: "Needed to support multiple apps immediately, while structuring the foundation for future team governance.",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    className="flex items-start gap-4 py-7 first:pt-0 last:pb-0"
                  >
                    <span className="mt-0.5 w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[#FF4E7E] font-label text-[13px] tracking-wide flex items-center justify-center shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h4 className="font-heading text-[#E2E8F0] text-[17px] leading-[1.3] tracking-[-0.01em] mb-2.5">
                        {item.title}
                      </h4>
                      <p className="font-body text-[#94A3B8] text-sm leading-relaxed">{item.body}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      </div>

      {/* ── The Challenge — Top Hero (solid DevHub pink) ── */}
      <div id="define" className="scroll-mt-20">
      <StatementBanner
        bg="#FF4E7E"
        label="Phase 02 · Define"
        statement={
          <>How might we turn a single app tool into a multi tenant portal<br className="hidden md:block" />without missing our MVP deadline?</>
        }
      />
      </div>
      {/* ── Research & Business ROI ── */}
      <section id="develop" className="w-full py-14 md:py-20 scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="cs-split items-center mb-0">
            <motion.div>
              <SectionHeader title="Research & Business ROI" className="mb-6" />
              <div className="space-y-6 max-w-[450px]">
                {[
                  {
                    label: "Competitive Benchmarking",
                    body: "Analyzed YouTube demos and walkthroughs of leading developer portals to identify best practices and establish the core concept for DevHub.",
                  },
                  {
                    label: "Design System Alignment",
                    body: "Led the move to Tipalti's modern Design System instead of patching legacy code, so components stay consistent and reusable.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="w-8 h-8 rounded-full bg-[#FF4E7E]/8 border border-[#FF4E7E]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="font-label text-xs text-[#FF4E7E] font-normal">
                        {i + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-heading text-[#94A3B8] text-base mb-1">
                        {item.label}
                      </h3>
                      <p className="font-body text-[#94A3B8] text-sm leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div>
              <div className="rounded-2xl overflow-hidden">
                <img
                  src="images/devhub/Research & Business ROI.svg"
                  alt="Research and business ROI breakdown"
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Key Solutions & Features — rich alternating with mockups like Sdarim ── */}
      <div id="deliver" className="scroll-mt-20">
      <section className="py-14 md:py-20 bg-[#090D16]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <SectionHeader
            title="Key Solutions & Features"
            subtitle="I built the new developer portal around three solutions, each addressing a bottleneck from the legacy system and preparing it for future scale."
          />

          <div className="space-y-20 md:space-y-28">
            {SOLUTIONS.map((sol, i) => (
              <motion.div key={sol.num}>
                <div className="cs-split items-center">
                  {/* Content — text hierarchy like Sdarim */}
                  <motion.div className={`${i % 2 === 1 ? "lg:order-2" : ""} self-center`}>
                    <div>
                      <span className="inline-flex items-center font-label text-xs text-[#FF4E7E] bg-[#FF4E7E]/10 px-2.5 py-1 rounded-md border border-[#FF4E7E]/20 mb-3">
                        {sol.num}
                      </span>
                      <h3 className="font-heading text-[#F1F5F9] text-[22px] tracking-[-0.02em] mb-1">
                        {sol.label}
                      </h3>
                      {sol.subtitle && <p className="text-sm text-[#94A3B8] mb-6">{sol.subtitle}</p>}

                      <div className="relative">
                        <div className="grid grid-cols-2 gap-3 md:gap-4">
                          <div className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.07] rounded-2xl p-4">
                            <p className="text-[11px] font-label uppercase tracking-wider text-[#64748B] font-semibold mb-2">
                              {sol.beforeLabel}
                            </p>
                            <p className="text-sm text-[#94A3B8] leading-relaxed">{sol.beforeBody}</p>
                          </div>
                          <div className="bg-[#FF4E7E]/10 backdrop-blur-sm border border-[#FF4E7E]/20 rounded-2xl p-4">
                            <p className="text-[11px] font-label uppercase tracking-wider text-[#FF4E7E] font-bold mb-2">
                              {sol.afterLabel}
                            </p>
                            <p className="text-sm font-medium text-[#E2E8F0] leading-relaxed">{sol.afterBody}</p>
                          </div>
                        </div>
                        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[#111827] border border-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.35)] items-center justify-center text-white/20 text-sm leading-none">
                          →
                        </div>
                      </div>
                      <div className="flex md:hidden justify-center mt-3 text-white/20 text-sm leading-none">→</div>
                    </div>
                  </motion.div>

                  {/* Visual — mockup with dark translucent framing, contain, no cropping */}
                  <motion.div className={`${i % 2 === 1 ? "lg:order-1" : ""} self-center w-full`}>
                    <div
                      className="rounded-2xl overflow-hidden border border-white/[0.07] bg-slate-900/40 backdrop-blur-sm p-4 md:p-5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] cursor-pointer group hover:border-[#FF4E7E]/30 transition-colors duration-300"
                      onClick={() => sol.image && setLightbox({ src: sol.image, alt: sol.label })}
                    >
                      <img
                        src={sol.image}
                        alt={sol.label}
                        className="w-full h-auto object-contain rounded-xl block transition-transform duration-700 group-hover:scale-[1.01]"
                        loading="lazy"
                      />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quantifiable ROI — same card style as Sdarim's Quantitative Findings */}
          <motion.div className="mt-16 md:mt-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <motion.div
                className="bg-[#111827] border border-[#f1f5f9] rounded-2xl transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-md"
                style={{ padding: "32px 28px", boxShadow: "0 4px 20px -2px rgba(0, 0, 0, 0.04)", }}
              >
                <span className="inline-block font-label text-[11px] font-medium tracking-wider uppercase px-2.5 py-1 rounded-md mb-3 text-[#FF4E7E] bg-[#FF4E7E]/10 border border-[#FF4E7E]/20">
                  Quantifiable ROI
                </span>
                <motion.span className="block text-5xl font-bold tracking-tight text-[#E2E8F0] mb-3 tabular-nums">
                  <AnimatedCounter value={27} suffix="%" duration={1350} />
                </motion.span>
                <motion.div
                  className="rounded-full"
                  style={{ height: "5px", background: "linear-gradient(90deg, #FF4E7E, #FF8FAB)", borderRadius: "9999px", marginBottom: "16px", }}
                 />
                <p className="text-[14px] leading-[1.5] text-[#94A3B8]">
                  Reduction in engineering effort: we saved{" "}
                  <span className="text-[#E2E8F0]">35 dev days</span> (from 168 down to 133).
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <ImageLightbox src={lightbox?.src} alt={lightbox?.alt || ""} isOpen={!!lightbox} onClose={() => setLightbox(null)} />

      {/* ── Detailed Design: 3-column component craft showcase ── */}
      <section className="w-full py-14 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div>
            <SectionHeader as="h3" size="feature" eyebrow="Component Craft & Edge Cases" title="Detailed Design" className="mb-5" />
            <p className="font-body text-[#94A3B8] text-base leading-relaxed max-w-[720px]">
              Precision at the component level: balancing enterprise data density with developer clarity.
            </p>
          </motion.div>

          <div className="cs-split mt-12">
            {[
              {
                image: "images/devhub/Edit application - Client credentials flow.svg",
                imageAlt: "Edit application: Client credentials flow with client ID and secret",
                tag: "API Credentials & Security",
                title: "Persistent Trust & Controlled Exposure",
                body: "Masked secrets by default, revealed with one click, with instant clipboard feedback to prevent accidental exposure during workflows.",
              },
              {
                image: "images/devhub/authorization card.svg",
                imageAlt: "Authorization card showing app scopes and permissions",
                tag: "Dense Data Tables",
                title: "App Hierarchy & Lifecycle",
                body: "Filtering across multiple parameters, with sticky headers, designed for scanning large volumes of webhook events without a page reload.",
              },
              {
                image: "images/devhub/top bar.svg",
                imageAlt: "DevHub top bar with environment context and navigation",
                tag: "Environment Guardrails",
                title: "Context Anchors for Safer Staging",
                body: "Explicit environment badges ensuring developers never trigger live production actions while testing in sandboxes.",
              },
            ].map((item, i) => (
              <motion.div key={item.tag}>
                <div className="border border-white/10 rounded-xl bg-[#0B0F17] shadow-xl p-4">
                  <ZoomableImage
                    src={item.image}
                    alt={item.imageAlt}
                    imgClassName="block w-full h-auto"
                  />
                </div>
                <span className="font-label text-[11px] tracking-widest uppercase block mt-6 mb-3 text-[#F8FAFC]/45">
                  {item.tag}
                </span>
                <h4 className="font-heading text-[#E2E8F0] text-[18px] leading-[1.3] tracking-[-0.01em] mb-3">
                  {item.title}
                </h4>
                <p className="font-body text-[#94A3B8] text-sm leading-relaxed">{item.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Live Prototype Experience ── */}
      <PrototypeSection
        title="The Developer Portal: Built for Autonomy and Scale"
        subtitle="Interactive flow: create an app, edit its details, or delete it"
        instructions={
          <>
            This is a fully interactive prototype: click the{" "}
            {/* Visual replica of the prototype's yellow "Create app" button */}
            <span
              aria-label="Create app button"
              className="inline-flex items-center gap-1 h-8 pl-2 pr-3 mx-0.5 align-middle rounded-[4px] bg-[#FFBC00] text-[14px] text-[#021D2D] leading-none whitespace-nowrap"
              style={{ fontFamily: "Lato, system-ui, sans-serif" }}
            >
              <img src={devhubPlusUrl} alt="" width={20} height={20} className="block w-5 h-5" />
              Create app
            </span>{" "}
            button to set up a new app, or open an app card's{" "}
            {/* Visual replica of the app card's "more" menu button */}
            <span
              aria-label="More actions menu button"
              className="inline-flex items-center justify-center w-8 h-8 mx-0.5 align-middle rounded-[4px] bg-white border border-[#E1E7EA]"
            >
              <img src={devhubEllipsisUrl} alt="" width={16} height={16} className="block w-4 h-4" />
            </span>{" "}
            menu to view, edit or delete it.
          </>
        }
        expandable
      >
        <DevHubPrototype />
      </PrototypeSection>

      {/* ── Before & After ── */}
      <BeforeAfterBlock
        beforeImage={{ src: "images/devhub/f8a9b2071_Appdetails-Editmode52.png", alt: "Before, Legacy DevHub portal" }}
        afterImage={{ src: "images/devhub/devhub.after.mockup.svg", alt: "After, Modern DevHub" }}
      />
      </div>

      {/* ── Key Takeaways ── */}
      <div id="reflection" className="scroll-mt-20">
      <TakeawayGrid items={TAKEAWAYS} accent="#FF4E7E" numbered />
      </div>

      <MoreProjects currentSlug="/case-study/dev-hub" />

      <SiteFooter />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
  );
}