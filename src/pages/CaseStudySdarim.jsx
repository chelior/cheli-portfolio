import React, { useState, useEffect } from "react";
import ZoomableImage from "@/components/portfolio/ZoomableImage";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Type, Split, Columns, Palette, ExternalLink, Compass, Layers, Layout, CheckCircle, PlayCircle, Play, Workflow, GitFork, Route, LayoutTemplate, Maximize2, UserRoundCog } from "lucide-react";
import { Link } from "react-router-dom";
import ImageLightbox from "@/components/portfolio/ImageLightbox";
import ContactModal from "@/components/portfolio/ContactModal";
import MoreProjects from "@/components/portfolio/MoreProjects";
import SiteFooter from "@/components/portfolio/SiteFooter";
import AnimatedCounter from "@/components/portfolio/AnimatedCounter";
import SectionHeader from "@/components/portfolio/SectionHeader";
import StatementBanner from "@/components/portfolio/StatementBanner";
import BeforeAfterBlock from "@/components/portfolio/BeforeAfterBlock";
import TakeawayGrid from "@/components/portfolio/TakeawayGrid";
import CaseStudyRail from "@/components/portfolio/CaseStudyRail";

const PROJECT_META = [
  { label: "Company", value: "OneDatAI for Harav.net" },
  { label: "My role", value: "UX/UI Designer" },
  { label: "Timeline", value: "Apr 2023 to Jan 2024" },
  { label: "Team", value: "1 UX/UI designer (Me), 1 UX Lead, 2 Devs from Harav.net" },
];

// Custom avatar icons in the same line style as lucide (24 grid, currentColor).
// Manager: avatar with a tie.
function ManagerAvatar({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="7.5" r="3.8" />
      <path d="M4.5 21a7.5 7.5 0 0 1 15 0" />
      <path d="M11.2 13.8h1.6l-.3 1.2.9 4.2-1.4 1.3-1.4-1.3.9-4.2z" fill="currentColor" strokeWidth="1" />
    </svg>
  );
}

// Avrech: avatar with a black brimmed hat and curled peyot by the temples.
function AvrechAvatar({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="9" r="3.4" />
      <path d="M8.8 6.2 9.3 2.9Q12 2 14.7 2.9l.5 3.3z" fill="currentColor" strokeWidth="1.2" />
      <path d="M5.6 6.4h12.8" />
      <path d="M7.9 9.4c-1 .6-1 1.4 0 2s1 1.4 0 2" strokeWidth="1.3" />
      <path d="M16.1 9.4c1 .6 1 1.4 0 2s-1 1.4 0 2" strokeWidth="1.3" />
      <path d="M5 21a7 7 0 0 1 14 0" />
    </svg>
  );
}

// Three roles inside each Kollel, from full control to clock-in only.
const PERSONAS = [
  {
    icon: <ManagerAvatar size={20} />,
    title: "The Kollel Manager",
    where: "Primary user",
    context: "Runs the Kollel day to day: tracks Avrechim attendance and approves reports, often switching between two screens to do it.",
    need: "See who's present and what needs approval at a glance, without digging through tabs.",
  },
  {
    icon: <UserRoundCog size={20} />,
    title: "The Admin Employee",
    where: "Full access",
    context: "Handles the daily operations: adding Avrechim, entering reports and preparing the monthly summary.",
    need: "Clear forms for fast, safe data entry that prevent costly mistakes.",
  },
  {
    icon: <AvrechAvatar size={20} />,
    title: "The Avrech",
    where: "Observer · Limited access",
    context: "The yeshiva student himself. He reports when he arrives and leaves, and in some Kollels can also view his own details.",
    need: "A quick, obvious way to report attendance, with nothing else in the way.",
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


const CHALLENGES = [
  {
    title: "Zero Prior Characterization",
    body: "4 years of organic growth driven by developers led to feature bloat and a confusing structure.",
  },
  {
    title: "Hidden Power Features",
    body: "Heavy navigation and overcrowded pages of ambiguous icons made advanced tools hard to find.",
  },
  {
    title: "Non Tech Audience & Rigid Flows",
    body: "Primary users (managers and admins) struggled with long, manual processes like onboarding observers without flexible date pickers.",
  },
];

const RESEARCH = [
  {
    label: "System Auditing",
    body: "Conducted 10 working sessions with the client to audit every page and map friction points.",
  },
  {
    label: "User Survey",
    body: "Sent a user survey to capture usage habits from managers and administrative staff.",
  },
  {
    label: "Key Personas",
    body: "Managers (operators tracking attendance and approvals across two screens), Admin Employees (daily operators), and Observers.",
  },
];

const SURVEY_SCREENS = [
  {
    src: "/images/sdarim/5d470fd86_formss1.png",
    alt: "Survey - Hard to find features in tiny icons",
    translation: "Hard to find features in tiny icons",
    category: "Icons & Visuals",
    hebrew: "דוחות, אני רוצה להשתמש בעוד דברים, אך זה מאוד קשה למצוא כל דבר בתמונות הזעירות למעלה.",
    bg: "bg-[#FEF9C3]/70",
    border: "border-amber-200/40",
    accent: "bg-[#3B82F6]",
  },
  {
    src: "/images/sdarim/22626aae5_formss2.png",
    alt: "Survey - Report updates need separate window",
    translation: "Report updates need a separate window",
    category: "Workflow Friction",
    hebrew: "עדכון הדוחות, צריך אפשרות לעדכן על הדוח בלי שכל דבר נצטרך להיכנס לחלון נפרד ולעשות שמירה.",
    bg: "bg-[#FFEDD5]/60",
    border: "border-orange-200/40",
    accent: "bg-[#F59E0B]",
  },
  {
    src: "/images/sdarim/ce784e0a4_formss3.png",
    alt: "Survey - Need parallel view of active Avrechim",
    translation: "Need a parallel view of active Avrechim",
    category: "Bulk Management",
    hebrew: "לראות במקביל ובאופן פשוט את כל האברכים שכעת פעילים, או שהיו פעילים היום. בנוסף, השינוי של תעריף לשעה וכו', נעשה כיום באופן מסורבל מאד.",
    bg: "bg-[#DCFCE7]/60",
    border: "border-emerald-200/40",
    accent: "bg-[#B47AFF]",
  },
  {
    src: "/images/sdarim/ca1fe5223_formss5.png",
    alt: "Survey - Add new fingerprint",
    translation: "Add new fingerprint",
    category: "System Age",
    hebrew: "להוסיף טביעת אצבע חדשה",
    bg: "bg-[#FFE4E6]/60",
    border: "border-rose-200/40",
    accent: "bg-[#10B981]",
  },
  {
    src: "/images/sdarim/9b36a8f55_formss6.png",
    alt: "Survey - Settings changes one by one",
    translation: "Settings changes one by one",
    category: "Workflow Friction",
    hebrew: "הוספת פרטים ושינוי הגדרות לאברכים קיימים (שצריך לעשות אחד אחד ואין אפשרות לבחירת אברכים ולסמן על כולם את ההגדרה הנצרכת)",
    bg: "bg-[#F3E8FF]/60",
    border: "border-purple-200/40",
    accent: "bg-[#F59E0B]",
  },
  {
    src: "/images/sdarim/5775f5330_formss8.png",
    alt: "Survey - Inaccessible, outdated system",
    translation: "Inaccessible, outdated system",
    category: "System Age",
    hebrew: "מערכת לא נגישה , מיושנת קצת",
    bg: "bg-[#E0F2FE]/60",
    border: "border-sky-200/40",
    accent: "bg-[#E91103]",
  },
];

const SOLUTIONS = [
  {
    icon: <Type size={18} />,
    title: "Text First Navigation & Decluttering",
    subtitle: "Replacing icon clutter with clear text filters.",
    beforeLabel: "BEFORE (PAIN)",
    beforeBody: "Navigation relied on redundant tabs and ambiguous icons that hid core actions.",
    afterLabel: "AFTER (SOLUTION)",
    afterBody: "Replaced redundant tabs with contextual filters and swapped ambiguous icons for clear text labels.",
    // legacy fallback
    painPoint: "Navigation relied on redundant tabs and ambiguous icons that hid core actions.",
    body: "Replaced redundant tabs with contextual filters and swapped ambiguous icons for clear text labels.",
    image: "/images/sdarim/crops/filters.png",
    full: "/images/sdarim/2.2.1 Abrechim List - Default@1x (3).png",
  },
  {
    icon: <Split size={18} />,
    title: "Dual Path Onboarding",
    subtitle: "Redesigning the intake flow to fit daily work.",
    beforeLabel: "BEFORE (PAIN)",
    beforeBody: "Monolithic wizard forced 14 required fields before saving a draft.",
    afterLabel: "AFTER (SOLUTION)",
    afterBody: "A small modal captures the essentials and defers the rest.",
    // keep legacy fields for fallback
    painPoint: "Monolithic wizard forced 14 required fields before saving a draft.",
    body: "A small modal captures the essentials and defers the rest.",
    image: "/images/sdarim/Dual-Path Onboarding/DD.svg",
    processMap: "/images/sdarim/Dual-Path Onboarding/UpdatedFlow.png",
    prototypeUrl:
      "https://www.figma.com/proto/Wa7MyQVZa55sZ6DlO1Qsbd/Sdarim---New?page-id=0%3A1&node-id=1-414&t=HSZkFFsXpd11c6rs-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A414",
    prototypeLabel: "View Interactive Prototype",
  },
  {
    icon: <Columns size={18} />,
    title: "Avrech Profile Architecture",
    subtitle: "Condensing an overloaded profile into a focused system with three tabs.",
    beforeLabel: "BEFORE (PAIN)",
    beforeBody: "The legacy profile exposed too many fields and tabs at once, making it hard to navigate.",
    afterLabel: "AFTER (SOLUTION)",
    afterBody: "Replaced the cluttered legacy profile view with a clean 3 tab structure. Collapsible accordion sections within each tab cut cognitive load and make specific information quick to find.",
    painPoint: "The legacy profile exposed too many fields and tabs at once, making it hard to navigate.",
    body: "Replaced the cluttered legacy profile view with a clean 3 tab structure. Collapsible accordion sections within each tab cut cognitive load and make specific information quick to find.",
    image: "/images/sdarim/crops/profile-tabs.png",
    full: "/images/sdarim/2.3.1 .Avrechim List - Edit Avrech t Tab1@1x.png",
  },
  {
    icon: <Palette size={18} />,
    title: "Homepage Redesign",
    subtitle: "Turning a cluttered dashboard into a home screen users can customize.",
    beforeLabel: "BEFORE (PAIN)",
    beforeBody: "The legacy homepage was crowded with bulky graphs, and attendance reports sat behind several tabs, which made them hard to access.",
    afterLabel: "AFTER (SOLUTION)",
    afterBody: "Consolidated the pie charts into one interactive chart with a toggle. Added quick access to attendance reports and a customizable shortcut area, so users can pin the features they use most and reach them from the home screen.",
    painPoint: "The legacy homepage was crowded with bulky graphs, and attendance reports sat behind several tabs, which made them hard to access.",
    body: "Consolidated the pie charts into one interactive chart with a toggle. Added quick access to attendance reports and a customizable shortcut area, so users can pin the features they use most and reach them from the home screen.",
    image: "/images/sdarim/crops/home-shortcuts.png",
    full: "/images/sdarim/1.1 Home Page_1x.png",
    prototypeUrl:
      "https://www.figma.com/proto/Wa7MyQVZa55sZ6DlO1Qsbd/Sdarim---New?node-id=43-12912&t=YSVNA9KN6vnLo1jW-1&scaling=scale-down&content-scaling=fixed&page-id=43%3A12911",
    prototypeLabel: "View Interactive Prototype",
  },
];

const STARTING_POINT_IMAGES = [
  { src: "/images/sdarim/old system/771c2c716_Oldsystem-HomePage.png", alt: "Old system: Main dashboard" },
  { src: "/images/sdarim/old system/70d5f602e_Oldsystem2.png", alt: "Old system: Avrechim list" },
  { src: "/images/sdarim/old system/a47b4b146_Oldsystem3.png", alt: "Old system: Report form" },
  { src: "/images/sdarim/old system/cbde4d24c_Oldsystem5.png", alt: "Old system: Monthly report" },
];

const TAKEAWAYS = [
  {
    title: "Clarity for Non Tech Users",
    body: "Clear text labels and explicit hierarchy outperform cryptic icons and minimalism that hides what things do.",
  },
  {
    title: "The Answer Was Already There",
    body: "Many useful tools existed but were hidden. Surfacing them beat building new ones.",
  },
  {
    title: "Let Users Decide What Matters",
    body: "Instead of guessing one perfect home screen, I let users pin the tools they use most.",
  },
];

function ImagePlaceholder({ alt, className = "" }) {
  return (
    <div className={`aspect-[4/3] rounded-lg border-2 border-dashed border-white/[0.08] flex items-center justify-center bg-[#F5F5F7] ${className}`}>
      <div className="text-center px-4">
        <span className="font-label text-xs text-[#F8FAFC]/40 uppercase block">{alt}</span>
        <span className="font-label text-[10px] text-[#F8FAFC]/30 uppercase block mt-1">Image coming soon</span>
      </div>
    </div>
  );
}

export default function CaseStudySdarim() {

  const [surveyLightbox, setSurveyLightbox] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <main className="bg-[#090D16] min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#090D16]/80 backdrop-blur-md border-b border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
          <Link
            to="/"
            state={{ scrollTo: "work" }}
            className="flex items-center gap-2 font-body text-[14px] font-normal uppercase tracking-[0.06em] text-[#F8FAFC]/50 hover:text-[#3B82F6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
          >
            <ArrowLeft size={15} />
            Back to Work
          </Link>
          <span className="font-label text-xs text-[#F8FAFC]/50 hidden md:block">
            Case Study · Sdarim
          </span>
        </div>
      </nav>

      <CaseStudyRail items={RAIL_ITEMS} accent="#B47AFF" />

      {/* ── Hero — vertical ambient gradient from accent tint to dark canvas ── */}
      <div id="overview" className="lg:min-h-[743px] xl:min-h-[647px] bg-gradient-to-b overflow-hidden relative pb-16 pt-12" style={{ background: "linear-gradient(to bottom, rgba(180,122,255,0.12) 0%, #090D16 75%)" }}>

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
                <span className="text-[#E2E8F0]">Simplifying </span>
                <span className="text-[#B47AFF]">Sdarim's Workflow</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-[#94A3B8] text-[17px] md:text-[20px] leading-relaxed max-w-xl mb-8"
              >
                I turned a cluttered, uncharacterized enterprise platform, four years old, into a system that users without a technical background could navigate, reducing cognitive load and uncovering hidden features.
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
                        <span className="inline-block px-2 py-0.5 rounded border border-dashed border-[#B47AFF]/50 text-[#B47AFF]/80 text-[13px]">
                          fill in
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* Right Column — flat raw UI preview */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center lg:justify-end"
            >
              <div className="w-full max-w-[420px]">
                <ZoomableImage
                  src="/images/sdarim/Mockup.sdarim.png"
                  alt="Sdarim redesigned home page"
                  imgClassName="w-full h-auto object-contain block"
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
                src="/images/sdarim/Herolargemockupsdarim.svg?v=3"
                alt="Sdarim finalized redesigned flow"
                imgClassName="w-full h-auto object-contain block"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Process map — horizontal timeline ── */}
      <section id="process" className="w-full py-14 md:py-20 scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <SectionHeader
            title="How I Worked"
            subtitle="A straightforward process: research and discovery, wireframing and prototyping, design iterations, and delivery and handoff."
          />

          <div className="relative">
            {/* Horizontal spine — desktop only, runs through the icon nodes */}
            <div className="hidden md:block absolute left-0 right-0 top-[22px] h-0.5 bg-gradient-to-r from-[#B47AFF]/10 via-[#B47AFF]/30 to-[#B47AFF]/10" />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-6">
              {[
                {
                  num: "01",
                  title: "Research & Discovery",
                  desc: "Conducted 10 stakeholder sessions and surveys, mapped workflows, and ran competitive research.",
                  color: "#B47AFF",
                  border: "border-[#B47AFF]/20",
                  glow: "rgba(180,122,255,0.25)",
                },
                {
                  num: "02",
                  title: "Wireframing & Prototyping",
                  desc: "Designed low fidelity flows and quick sketches to align on requirements.",
                  color: "#B47AFF",
                  border: "border-[#B47AFF]/20",
                  glow: "rgba(180,122,255,0.25)",
                },
                {
                  num: "03",
                  title: "Design Iterations",
                  desc: "Defined visual language, responsive layouts, and accessible components.",
                  color: "#B47AFF",
                  border: "border-[#B47AFF]/20",
                  glow: "rgba(180,122,255,0.25)",
                },
                {
                  num: "04",
                  title: "Delivery & Handoff",
                  desc: "Prepared the final screens and interactive prototypes for handoff.",
                  color: "#B47AFF",
                  border: "border-[#B47AFF]/20",
                  glow: "rgba(180,122,255,0.25)",
                },
              ].map((phase) => (
                <div key={phase.num} className="relative flex flex-col items-start">
                  <div
                    className={`w-11 h-11 rounded-full bg-[#111827] border-2 shadow-[0_8px_32px_rgba(0,0,0,0.35)] flex items-center justify-center relative z-10 mb-4 ${phase.border}`}
                    style={{ boxShadow: `0 2px 8px ${phase.glow}` }}
                  >
                    <span className="font-label text-[13px] tracking-wide" style={{ color: phase.color }}>
                      {phase.num}
                    </span>
                  </div>
                  <h3 className="font-heading text-[#E2E8F0] text-[16px] leading-[1.3] mb-2">
                    {phase.title}
                  </h3>
                  <p className="font-body text-[#94A3B8] text-[13px] leading-[1.6]">{phase.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How It Started — narrative legacy-state block ── */}
      <div id="discover" className="scroll-mt-20">
      <section className="py-14 md:py-20 overflow-hidden" style={{ boxSizing: "border-box" }}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 overflow-hidden">
          <motion.div className="cs-split items-center">
            <div>
              <SectionHeader as="h2" size="feature" title="Where We Started: The Legacy System" className="mb-6 relative z-10" />
              <p className="font-body text-[#94A3B8] text-base leading-[1.75]">
                Built without dedicated design for four years, features were just added as they came. The result was a messy dashboard with cluttered charts and confusing tables that overwhelmed admins.
              </p>
            </div>
            {/* Collage: three legacy screens stacked on the left, the tall monthly
                report on the right, both columns exactly the same height.
                Each column's flex-grow is its aspect ratio (width / height), so at any
                width they come out equally tall. Inside the left column each screen
                grows by its own height share; the images are absolutely positioned
                (object-cover) so they fill their slot and the small gaps cost only a
                hairline of cropping. */}
            <div className="flex items-stretch gap-2 md:gap-3 w-full">
              <div className="flex flex-col gap-2 md:gap-3 min-w-0" style={{ flex: "0.602 1 0%" }}>
                {STARTING_POINT_IMAGES.slice(0, 3).map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSurveyLightbox({ src: img.src, alt: img.alt })}
                    style={{ flex: `${[0.689, 0.486, 0.486][i]} 1 0%` }}
                    className="relative min-h-0 w-full rounded-lg overflow-hidden cursor-zoom-in border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:opacity-90 transition-opacity duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B47AFF] block"
                    aria-label={`Expand ${img.alt}`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="absolute inset-0 w-full h-full object-cover object-top"
                      loading="lazy"
                      draggable={false}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSurveyLightbox({ src: STARTING_POINT_IMAGES[3].src, alt: STARTING_POINT_IMAGES[3].alt })}
                style={{ flex: "0.619 1 0%" }}
                className="min-w-0 self-start rounded-lg overflow-hidden cursor-zoom-in border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.35)] hover:opacity-90 transition-opacity duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B47AFF] block"
                aria-label={`Expand ${STARTING_POINT_IMAGES[3].alt}`}
              >
                <img
                  src={STARTING_POINT_IMAGES[3].src}
                  alt={STARTING_POINT_IMAGES[3].alt}
                  className="w-full h-auto block"
                  loading="lazy"
                  draggable={false}
                />
              </button>
            </div>
          </motion.div>
        </div>
      </section>
      </div>

      {/* ── Who Uses Sdarim ── */}
      <section id="users" className="w-full py-14 md:py-20 scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <SectionHeader
            size="feature"
            title="Who Uses Sdarim?"
            subtitle="Three roles inside each Kollel (a Torah study institution for Avrechim, yeshiva students), each with a very different level of access."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {PERSONAS.map((p) => (
              <article
                key={p.title}
                className="bg-[#111827] border border-white/[0.08] rounded-2xl p-6 md:p-7 flex flex-col"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-11 h-11 rounded-full bg-[#B47AFF]/12 border border-[#B47AFF]/30 text-[#C9A0FF] flex items-center justify-center shrink-0">
                    {p.icon}
                  </span>
                  <div>
                    <h3 className="font-heading text-[#E2E8F0] text-[22px] tracking-[-0.02em] leading-tight">{p.title}</h3>
                    <p className="font-label text-[11px] tracking-widest uppercase text-[#F8FAFC]/45 mt-1">{p.where}</p>
                  </div>
                </div>
                <p className="font-body text-[#94A3B8] text-base leading-[1.7] mb-5 flex-1">{p.context}</p>
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-4 py-3">
                  <p className="font-label text-[11px] tracking-widest uppercase text-[#C9A0FF] mb-1">What they need</p>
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
              <SectionHeader as="h3" size="feature" title="Bridging the Gap for Non Technical Educators" className="mb-7" />
              <p className="font-body text-[#94A3B8] text-base leading-relaxed">
                The primary users are not digital natives; they are school administrators and educators managing hundreds of Avrechim. They did not need a complex analytics dashboard. They needed clear, dependable answers to daily operational tasks.
              </p>
            </motion.div>

            <motion.div>
              <div className="divide-y divide-white/10">
                {[
                  {
                    title: "Action First, Not Data Dumps",
                    body: "Replaced decorative charts and unactionable widgets with instant daily workflows and live Avrechim status.",
                  },
                  {
                    title: "Calm, Jargon Free UX",
                    body: "Restructured dense, multiple level navigation into plain language and predictable paths that feel intuitive from day one.",
                  },
                  {
                    title: "Safe Workflows",
                    body: "Prevented costly data entry mistakes during Avrechim onboarding through guided progressive disclosure.",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.title}
                    className="flex items-start gap-4 py-7 first:pt-0 last:pb-0"
                  >
                    <span className="mt-0.5 w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[#B47AFF] font-label text-[13px] tracking-wide flex items-center justify-center shrink-0">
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

      {/* ── The Challenge — Top Hero (solid Sdarim blue) ── */}
      <div id="define" className="scroll-mt-20">
      <StatementBanner
        bg="#B47AFF"
        label="Define"
        statement="How might we make a complex admin system intuitive for non technical users?"
      />
      </div>

      <div id="develop" className="scroll-mt-20">
      {/* ── Research & Discovery ── */}
      <section className="py-14 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="cs-split items-start">
            <div>
              <SectionHeader title="Research & Discovery" />

              <div className="space-y-6 max-w-[450px] mt-8">
            {RESEARCH.map((item, i) => (
              <motion.div
                key={i}
                className="flex gap-5"
              >
                <div className="w-8 h-8 rounded-full bg-[#B47AFF]/15 border border-[#B47AFF]/20 flex items-center justify-center shrink-0 mt-0.5">
                  <span className="font-label text-xs text-[#B47AFF] font-normal">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-[#94A3B8] text-base mb-2 leading-[1.4]">
                    {item.label}
                  </h3>
                  <p className="font-body text-[#94A3B8] text-sm leading-[1.7] mt-1">
                    {item.body}
                  </p>
                </div>
              </motion.div>
            ))}
              </div>
            </div>

            {/* Research Synthesis / Affinity Board — interactive sticky notes */}
            <motion.div
              className="rounded-2xl border border-white/[0.08] p-4 md:p-5"
              style={{ backgroundColor: "#fcfcfd", backgroundImage: "radial-gradient(#e2e8f0 1px, transparent 1px)", backgroundSize: "20px 20px", }}
            >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
              <span className="font-label text-xs text-[#C9A0FF] tracking-wide uppercase">User Survey - Pain Points</span>
              <span className="font-label text-xs text-[#F8FAFC]/50">Direct quotes from users</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SURVEY_SCREENS.map((screen, i) => {
                const rotations = [-2.5, 1.8, -1.5, 2.2, -2, 1.5];
                return (
                  <motion.div
                    key={screen.src}
                    whileHover={{ rotate: 0, scale: 1.02, y: -4 }}
                    className="cursor-pointer"
                    style={{ transformOrigin: "center", transition: "transform 0.25s ease-out" }}
                    onClick={() => setSurveyLightbox({ src: screen.src, alt: screen.alt })}
                  >
                    <div
                      className={`relative h-full min-h-[175px] flex flex-col p-3 ${screen.bg}`}
                      style={{
                        borderRadius: "2px",
                        boxShadow: "2px 8px 16px -2px rgba(0, 0, 0, 0.08), 0 2px 4px -1px rgba(0, 0, 0, 0.04)",
                        boxSizing: "border-box",
                        border: "none",
                      }}
                    >
                      {/* Tape — semi-transparent masking tape overlapping top center edge */}
                      <div
                        className="absolute rounded-sm"
                        style={{
                          top: "-10px",
                          left: "50%",
                          transform: "translateX(-50%)",
                          width: "56px",
                          height: "18px",
                          background: "rgba(255, 255, 255, 0.6)",
                          backdropFilter: "blur(2px)",
                          borderRadius: "2px",
                          boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
                        }}
                      />

                      {/* Dog-ear / folded corner — bottom-right */}
                      <div
                        className="absolute bottom-0 right-0"
                        style={{
                          width: "14px",
                          height: "14px",
                          background: "linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.06) 50%)",
                          filter: "drop-shadow(-2px -2px 2px rgba(0,0,0,0.06))",
                          clipPath: "polygon(100% 0, 0 100%, 100% 100%)",
                          borderBottomRightRadius: "2px",
                        }}
                      />

                      {/* Category — subtle muted pill, not saturated */}
                      <span className="inline-flex self-start text-[10px] font-label uppercase tracking-wider text-black/60 bg-black/5 px-2 py-0.5 rounded-full mt-1 mb-2">
                        {screen.category}
                      </span>

                      {/* Hebrew — centered, 16px, 1.6, #1e293b */}
                      <div className="flex-1 flex flex-col justify-center py-1">
                        <p
                          className="text-[12px] leading-[1.45]"
                          style={{ direction: "rtl", textAlign: "right", fontFamily: "'Assistant', 'Heebo', sans-serif", color: "#1e293b" }}
                        >
                          {screen.hebrew}
                        </p>
                      </div>

                      {/* English Takeaway — subtle, no divider */}
                      <div className="mt-auto pt-2">
                        <p className="font-label text-[10px] text-[#94A3B8] leading-snug">{screen.translation}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
              </div>
            </motion.div>
          </div>

          {/* Quantitative research findings — metric visualization */}
          <motion.div className="mt-16 md:mt-20">
            <div className="flex items-center gap-3 mb-8">
              <span className="font-label text-xs text-[#C9A0FF] tracking-wide uppercase">
                Quantitative Findings
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8">
              {[
                {
                  value: 83,
                  label: 'reported difficulty finding core actions in the main menu',
                  badge: 'DISCOVERABILITY',
                  badgeClass: 'text-[#C9A0FF] bg-[#B47AFF]/10 border border-[#B47AFF]/20',
                  bar: 'linear-gradient(90deg, #B47AFF, #C9A0FF)',
                  width: '83%',
                },
                {
                  value: 76,
                  label: 'felt the system was "overloaded with unnecessary information"',
                  badge: 'COGNITIVE LOAD',
                  badgeClass: 'text-[#C9A0FF] bg-[#B47AFF]/10 border border-[#B47AFF]/20',
                  bar: 'linear-gradient(90deg, #B47AFF, #C9A0FF)',
                  width: '76%',
                },
                {
                  value: 64,
                  label: 'expressed a lack of confidence when performing new actions',
                  badge: 'CONFIDENCE',
                  badgeClass: 'text-[#C9A0FF] bg-[#B47AFF]/10 border border-[#B47AFF]/20',
                  bar: 'linear-gradient(90deg, #B47AFF, #C9A0FF)',
                  width: '64%',
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="bg-[#111827] border border-[#f1f5f9] rounded-2xl transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-md"
                  style={{ padding: '32px 28px', boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.04)', }}
                >
                  <span
                    className={`inline-block font-label text-[11px] font-medium tracking-wider uppercase px-2.5 py-1 rounded-md mb-3 ${item.badgeClass}`}
                  >
                    {item.badge}
                  </span>
                  <motion.span className="block text-5xl font-bold tracking-tight text-[#E2E8F0] mb-3 tabular-nums">
                    <AnimatedCounter value={item.value} suffix="%" duration={1350} />
                  </motion.span>
                  <motion.div
                    className="rounded-full"
                    style={{ height: '5px', background: item.bar, borderRadius: '9999px', marginBottom: '16px', }}
                   />
                  <p className="text-[14px] leading-[1.5] text-[#94A3B8]">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Competitive Research */}
          <motion.div className="mt-16 md:mt-20">
            <div className="flex items-center gap-3 mb-8">
              <span className="font-label text-xs text-[#C9A0FF] tracking-wide uppercase">
                Competitive Research
              </span>
            </div>

            <div className="cs-split">
              {/* Mashov */}
              <motion.div
                className="bg-[#111827] rounded-2xl border border-white/[0.08] p-8 shadow-[0_8px_32px_rgba(0,0,0,0.35)] hover:shadow-md transition-all"
              >
                <div
                  className="overflow-hidden rounded-lg cursor-pointer"
                  style={{ borderRadius: "8px" }}
                  onClick={() => setSurveyLightbox({ src: "/images/sdarim/inspiration/mashov.png", alt: "Mashov, competitor screenshot" })}
                >
                  <img src="/images/sdarim/inspiration/mashov.png" alt="Mashov" className="w-full h-auto object-contain object-top block rounded-lg" style={{ borderRadius: "8px" }} />
                </div>
                <h4 className="font-heading text-lg text-[#E2E8F0] mt-5 mb-3 leading-[1.4]">Mashov</h4>
                <ul className="space-y-2.5">
                  {["Heavy, text based interface", "Minimal, outdated design", "Focus on function, not UX"].map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#94A3B8] leading-[1.6]">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#B47AFF]/70 border border-[#B47AFF]/20 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* OpenEduCat */}
              <motion.div
                className="bg-[#111827] rounded-2xl border border-white/[0.08] p-8 shadow-[0_8px_32px_rgba(0,0,0,0.35)] hover:shadow-md transition-all"
              >
                <div
                  className="overflow-hidden rounded-lg cursor-pointer"
                  style={{ borderRadius: "8px" }}
                  onClick={() => setSurveyLightbox({ src: "/images/sdarim/inspiration/OpenEduCat.png", alt: "OpenEduCat, competitor screenshot" })}
                >
                  <img src="/images/sdarim/inspiration/OpenEduCat.png" alt="OpenEduCat" className="w-full h-auto object-contain object-top block rounded-lg" style={{ borderRadius: "8px" }} />
                </div>
                <h4 className="font-heading text-lg text-[#E2E8F0] mt-5 mb-3 leading-[1.4]">OpenEduCat</h4>
                <ul className="space-y-2.5">
                  {["Basic dashboard with icon grid", "Practical but cluttered", "Lacks visual hierarchy"].map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#94A3B8] leading-[1.6]">
                      <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-[#B47AFF]/70 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Old System Mapping ── */}
      <section className="py-14 md:py-20">
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12">
          <motion.div className="flex items-start justify-between gap-6 mb-12">
            <SectionHeader title="Old System Mapping" className="mb-0" />
            {/* Reused expand button — identical to WizardStepsMockup image preview expand */}
            <button
              onClick={() => setSurveyLightbox({ src: "/images/sdarim/old system mapping2.svg", alt: "Old System Mapping" })}
              className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-white transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B47AFF] shrink-0 shadow-sm"
              aria-label="Expand Old System Mapping diagram"
            >
              <Maximize2 size={14} className="text-[#0A0F1D]" />
            </button>
          </motion.div>
          <motion.div
            className="relative group w-full cursor-pointer rounded-2xl overflow-hidden border border-white/[0.07] bg-slate-900/40 backdrop-blur-sm p-4 md:p-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            onClick={() => setSurveyLightbox({ src: "/images/sdarim/old system mapping2.svg", alt: "Old System Mapping" })}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSurveyLightbox({ src: "/images/sdarim/old system mapping2.svg", alt: "Old System Mapping" }); } }}
            aria-label="Expand Old System Mapping diagram"
          >
            <img
              src="/images/sdarim/old system mapping2.svg"
              alt="Old System Mapping, Information Architecture site tree of the legacy system"
              className="w-full h-auto object-contain rounded-xl block"
            />
          </motion.div>
        </div>
      </section>
      </div>

      {/* ── Key Solutions & Design Decisions ── */}
      <div id="deliver" className="scroll-mt-20">
      <section className="py-14 md:py-20 bg-[#111827] border-y border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <SectionHeader title="Key Solutions & Design Decisions" className="mb-12" />

          {/* Alternating text + mockup rows — refined like Chaachie: tight grid, caption above image, staggered scroll animations */}
          <div className="space-y-20 md:space-y-28">
            {SOLUTIONS.map((solution, i) => (
              <motion.div key={i}>
                <div className="cs-split items-center">
                  {/* Text — standardized to Dual-Path Onboarding template for every solution */}
                  <motion.div className={`${i % 2 === 1 ? "lg:order-2" : ""} self-center`}>
                    <div>
                      <span className="inline-flex items-center font-label text-xs text-[#B47AFF] bg-[#B47AFF]/10 px-2.5 py-1 rounded-md border border-[#B47AFF]/20 mb-3">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-heading text-[#E2E8F0] text-[22px] tracking-[-0.02em] mb-1">
                        {solution.title}
                      </h3>
                      {solution.subtitle && (
                        <p className="text-sm text-[#94A3B8] mb-6">
                          {solution.subtitle}
                        </p>
                      )}

                      <div className="relative">
                        <div className="grid grid-cols-2 gap-3 md:gap-4 items-stretch">
                          <div className="bg-[#111827]/80 backdrop-blur-sm border border-white/[0.08] rounded-2xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
                            <p className="text-[11px] font-label uppercase tracking-wider text-[#64748B] font-semibold mb-2">
                              {solution.beforeLabel || "BEFORE (PAIN)"}
                            </p>
                            <p className="text-sm text-[#94A3B8] leading-relaxed">
                              {solution.beforeBody || solution.painPoint}
                            </p>
                          </div>
                          <div className="bg-[#B47AFF]/10 backdrop-blur-sm border border-[#B47AFF]/20 rounded-2xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
                            <p className="text-[11px] font-label uppercase tracking-wider text-[#C9A0FF] font-bold mb-2">
                              {solution.afterLabel || "AFTER (SOLUTION)"}
                            </p>
                            <p className="text-sm font-medium text-[#E2E8F0] leading-relaxed">
                              {solution.afterBody || solution.body}
                            </p>
                          </div>
                        </div>
                        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[#111827] border border-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.35)] items-center justify-center text-white/20 text-sm leading-none">
                          →
                        </div>
                      </div>
                      <div className="flex md:hidden justify-center mt-3 text-white/20 text-sm leading-none">→</div>

                      {solution.prototypeUrl && (
                        <a
                          href={solution.prototypeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#B47AFF] hover:bg-[#0062D1] text-white border border-[#B47AFF] hover:border-[#0062D1] hover:shadow-[0_0_20px_rgba(180,122,255,0.35)] text-xs font-semibold px-5 py-2.5 rounded-full inline-flex items-center gap-2 shadow-[0_8px_32px_rgba(0,0,0,0.35)] transition-all mt-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B47AFF] focus-visible:ring-offset-2"
                        >
                          {solution.prototypeLabel || "View Interactive Prototype"}
                          <span className="text-[11px] leading-none">↗</span>
                        </a>
                      )}
                    </div>
                  </motion.div>

                  {/* Mockup — subtle scale + y, like Chaachie’s image reveal */}
                  <motion.div className={`${i % 2 === 1 ? "lg:order-1" : ""} self-center w-full`}>
                    {solution.title === "Text First Navigation & Decluttering" ? (
                      <div
                        className="bg-white/[0.06]/70 border border-white/[0.08] rounded-2xl p-6 shadow-xs cursor-pointer group"
                        onClick={() => setSurveyLightbox({ src: solution.full ?? solution.image, alt: solution.title })}
                      >
                        <img
                          src={solution.image}
                          alt={solution.title}
                          className="w-full h-auto object-contain rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.35)] block"
                        />
                      </div>
                    ) : solution.title === "Dual Path Onboarding" ? (
                      <div className="bg-white/[0.06]/60 rounded-2xl border border-white/[0.08] p-6 md:p-7 overflow-hidden">
                        {/* Balanced two-zone layout: dedicated trigger column beside Start, flowchart breathing room */}
                        <div className="grid grid-cols-1 md:grid-cols-[190px_1fr] gap-6 md:gap-8 items-start">
                          {/* UI TRIGGER — offset to sit beside Start area, not jammed top-left */}
                          <div className="flex flex-col md:pt-10">
                            <span className="font-label text-[10px] text-[#C9A0FF] font-semibold uppercase tracking-wider mb-2">
                              [ UI TRIGGER ]
                            </span>
                            <div
                              className="rounded-xl border border-slate-200/90 shadow-lg bg-[#111827] p-2.5 cursor-pointer hover:shadow-xl transition-shadow"
                              onClick={() => setSurveyLightbox({ src: solution.image, alt: "UI Trigger: Dropdown" })}
                            >
                              <img src={solution.image} alt="DD: UI Trigger" className="w-full h-auto block" />
                            </div>
                            <p className="font-label text-[10px] text-[#64748B] mt-2 leading-relaxed">Dropdown entry → initiates flow</p>
                          </div>
                          {/* Process Flowchart — transparent PNG blends seamlessly into card canvas */}
                          <div
                            className="relative min-w-0 cursor-pointer group"
                            onClick={() => setSurveyLightbox({ src: solution.processMap, alt: `${solution.title}: Updated Flow` })}
                          >
                            <img
                              src={solution.processMap}
                              alt={`${solution.title}: Updated Flow, Process Map`}
                              className="w-full h-auto object-contain block"
                              style={{ maxHeight: "520px" }}
                              loading="lazy"
                            />
                          </div>
                        </div>
                        <p className="font-label text-[11px] text-[#94A3B8] mt-5 text-center">
                          Process Map, Short vs Long form flow
                        </p>
                      </div>
                    ) : solution.image ? (
                      <div className="space-y-4">
                        <div
                          className="rounded-xl overflow-hidden shadow-lg border border-white/[0.08] cursor-pointer group bg-[#111827]"
                          onClick={() => setSurveyLightbox({ src: solution.full ?? solution.image, alt: solution.title })}
                        >
                          <img
                            src={solution.image}
                            alt={solution.title}
                            className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.01]"
                          />
                        </div>
                        {solution.processMap && (
                          <div
                            className="rounded-xl overflow-hidden shadow-lg border border-white/[0.08] cursor-pointer bg-[#111827] group"
                            onClick={() => setSurveyLightbox({ src: solution.processMap, alt: `${solution.title}: Process Map` })}
                          >
                            <img
                              src={solution.processMap}
                              alt={`${solution.title} process map`}
                              className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.01]"
                            />
                            <p className="font-label text-[11px] text-[#F8FAFC]/60 px-4 py-3 border-t border-white/[0.08] bg-[#F5F5F7]">
                              Process Map, Short vs Long form flow
                            </p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <ImagePlaceholder alt={`Mockup: ${solution.title}`} className="shadow-lg" />
                    )}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Visual Architecture ── */}
      <section className="py-14 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="mb-10">
            <SectionHeader title="Clarity Over Decoration" className="mb-6" />
            {/* Both paragraphs stacked in the left column of the shared grid */}
            <div className="cs-split">
              <div className="space-y-4">
              <p className="font-body text-[#94A3B8] text-[16px] leading-[1.7]">
                With almost no existing brand guidelines and a requirement to keep the old logo, the focus was purely on functional clarity.
              </p>
              <p className="font-body text-[#94A3B8] text-[16px] leading-[1.7]">
                We relied on a simple blue palette, clean typography, and plenty of whitespace to make dense screens easy to read and keep key actions obvious.
              </p>
              </div>
            </div>
          </div>

          {/* Primary screen — full-width anchor */}
          <motion.div className="mt-14 md:mt-16">
            <div className="w-full rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
              <ZoomableImage
                src="/images/sdarim/1.1 Home Page_1x.png"
                alt="Sdarim primary overview home page"
                imgClassName="w-full h-auto block"
                loading="eager"
              />
            </div>
            <p className="mt-4 font-label text-[11px] tracking-widest uppercase text-[#F8FAFC]/45">
              Primary Overview: high level Avrechim activity &amp; quick actions
            </p>
          </motion.div>

          {/* Secondary workflows — 2-column grid */}
          <div className="cs-split mt-12">
            {[
              { src: "/images/sdarim/2.2.1 Abrechim List - Default@1x (3).png", alt: "Avrechim management deep list view", caption: "Avrechim Management: deep list view with inline search & filters" },
              { src: "/images/sdarim/2.3.1 Avrechim List - Edit Avrech t Tab1@1x (4).png", alt: "Avrechim onboarding detail form", caption: "Avrechim Onboarding: guided step by step form with progressive disclosure" },
            ].map((screen, i) => (
              <motion.figure
                key={screen.src}
                className="flex flex-col"
              >
                <div className="rounded-xl border border-white/10 shadow-xl overflow-hidden bg-[#111827]">
                  <ZoomableImage src={screen.src} alt={screen.alt} imgClassName="w-full h-auto block" />
                </div>
                <figcaption className="mt-3 font-label text-[11px] tracking-widest uppercase text-[#F8FAFC]/45">
                  {screen.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>

          <div className="cs-split mt-16 md:mt-20">
            <motion.div className="flex flex-col">
              <h3 className="font-label text-xs text-[#C9A0FF] tracking-wide uppercase mb-6">
                Typography
              </h3>
              <div className="flex-1 rounded-xl border border-white/[0.08] p-6 md:p-8 bg-[#111827] shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
                <p className="font-label text-xs text-[#F8FAFC]/50 mb-6">Assistant, אבגד 1234</p>
                <div className="divide-y divide-[#E5E7EB]/60">
                  {[
                    { label: "H1", size: "24px", weight: "Bold 700", sample: "Heading One, אבגד", style: { fontFamily: "'Assistant', sans-serif", fontSize: "24px", fontWeight: 700, lineHeight: "1.3" } },
                    { label: "H2", size: "20px", weight: "Bold 700", sample: "Heading Two, אבגד", style: { fontFamily: "'Assistant', sans-serif", fontSize: "20px", fontWeight: 700, lineHeight: "1.4" } },
                    { label: "H3", size: "18px", weight: "SemiBold 600", sample: "Heading Three, אבגד", style: { fontFamily: "'Assistant', sans-serif", fontSize: "18px", fontWeight: 600, lineHeight: "1.4" } },
                    { label: "H4", size: "16px", weight: "SemiBold 600", sample: "Heading Four, אבגד", style: { fontFamily: "'Assistant', sans-serif", fontSize: "16px", fontWeight: 600, lineHeight: "1.5" } },
                    { label: "Paragraph", size: "14px", weight: "Regular 400", sample: "The quick brown fox jumps over the lazy dog. אבגד הוזחטי", style: { fontFamily: "'Assistant', sans-serif", fontSize: "14px", fontWeight: 400, lineHeight: "1.7" } },
                    { label: "Small Text", size: "12px", weight: "Regular 400", sample: "Small descriptive text, טקסט קטן", style: { fontFamily: "'Assistant', sans-serif", fontSize: "12px", fontWeight: 400, lineHeight: "1.6" } },
                  ].map((item) => (
                    <div key={item.label} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="font-label text-[11px] font-normal text-[#C9A0FF] uppercase tracking-wide">
                          {item.label}
                        </span>
                        <span className="font-label text-[11px] text-[#F8FAFC]/30">•</span>
                        <span className="font-label text-[11px] text-[#F8FAFC]/50">{item.size}</span>
                        <span className="font-label text-[11px] text-[#F8FAFC]/30">•</span>
                        <span className="font-label text-[11px] text-[#F8FAFC]/50">{item.weight}</span>
                      </div>
                      <div style={item.style} className="text-[#E2E8F0] antialiased">
                        {item.sample}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div className="flex flex-col">
              <h3 className="font-label text-xs text-[#C9A0FF] tracking-wide uppercase mb-6">
                Color Palette
              </h3>
              <div className="flex-1 rounded-xl border border-white/[0.08] p-6 md:p-8 bg-[#111827] shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
                {/* Primary & Core Neutrals */}
                <div className="mb-8">
                  <p className="font-label text-[11px] text-[#F8FAFC]/50 uppercase tracking-wide mb-4">
                    Primary & Core Neutrals
                  </p>
                  <div className="flex flex-wrap gap-5 md:gap-6">
                    {[
                      { hex: "#0077FF", label: "Primary Blue" },
                      { hex: "#232222", label: "Dark Neutral" },
                      { hex: "#B2B2B2", label: "Gray" },
                      { hex: "#E4F1FF", label: "Light Tint" },
                      { hex: "#728090", label: "Slate" },
                    ].map((c) => (
                      <div key={c.hex} className="flex flex-col items-center gap-2">
                        <div
                          className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
                          style={{ backgroundColor: c.hex }}
                          aria-label={c.label}
                        />
                        <span className="font-label text-[11px] text-[#F8FAFC]/70">{c.hex}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Secondary & Accent Colors */}
                <div className="mb-8">
                  <p className="font-label text-[11px] text-[#F8FAFC]/50 uppercase tracking-wide mb-4">
                    Secondary & Accent Colors
                  </p>
                  <div className="flex flex-wrap gap-5 md:gap-6">
                    {[
                      { hex: "#00DEE8", label: "Teal" },
                      { hex: "#E3FBFF", label: "Teal Tint" },
                      { hex: "#F17E63", label: "Coral" },
                      { hex: "#FBD8CF", label: "Peach" },
                      { hex: "#B47AFF", label: "Purple" },
                    ].map((c) => (
                      <div key={c.hex} className="flex flex-col items-center gap-2">
                        <div
                          className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
                          style={{ backgroundColor: c.hex }}
                          aria-label={c.label}
                        />
                        <span className="font-label text-[11px] text-[#F8FAFC]/70">{c.hex}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* System / Feedback */}
                <div className="mb-8">
                  <p className="font-label text-[11px] text-[#F8FAFC]/50 uppercase tracking-wide mb-4">
                    System / Feedback
                  </p>
                  <div className="flex flex-wrap gap-5 md:gap-6">
                    <div className="flex flex-col items-center gap-2">
                      <div
                        className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
                        style={{ backgroundColor: "#E91103" }}
                        aria-label="Error Red"
                      />
                      <span className="font-label text-[11px] text-[#F8FAFC]/70">#E91103</span>
                      <span className="font-label text-[10px] text-[#F8FAFC]/40 -mt-1">Error</span>
                    </div>
                  </div>
                </div>

                {/* Gradient */}
                <div className="pt-6 border-t border-white/[0.08]">
                  <p className="font-label text-[11px] text-[#F8FAFC]/50 uppercase tracking-wide mb-4">
                    Gradient
                  </p>
                  <div className="flex flex-col items-center gap-2 w-fit">
                    <div
                      className="w-14 h-14 md:w-16 md:h-16 rounded-full border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
                      style={{ background: "linear-gradient(135deg, #C1DFFF 0%, #E4F1FF 100%)" }}
                      aria-label="Gradient C1DFFF to E4F1FF"
                    />
                    <span className="font-label text-[11px] text-[#F8FAFC]/70">#C1DFFF → #E4F1FF</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Before & After ── */}
      <BeforeAfterBlock
        beforeImage={{ src: "/images/sdarim/old system/771c2c716_Oldsystem-HomePage.png", alt: "Before, Old System Home Page" }}
        afterImage={{ src: "/images/sdarim/3d0fd9abf_11HomePage_1x.png", alt: "After, Redesigned Home Page" }}
      />
      </div>

      {/* ── Key Takeaways ── */}
      <div id="reflection" className="scroll-mt-20">
      <TakeawayGrid items={TAKEAWAYS} accent="#B47AFF" numbered measureNext="How long it takes to add a new Avrech, which shortcuts users pin to the home screen, and the same three survey questions, asked again after launch." />
      </div>

      <MoreProjects currentSlug="/case-study/sdarim" />

      <SiteFooter />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
      <ImageLightbox
        src={surveyLightbox?.src}
        alt={surveyLightbox?.alt}
        isOpen={!!surveyLightbox}
        onClose={() => setSurveyLightbox(null)}
        solid
      />
    </main>
  );
}