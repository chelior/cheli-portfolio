import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ChevronDown, Eye, Check, UserCog } from "lucide-react";
import DoubleDiamondProcess from "@/components/portfolio/DoubleDiamondProcess";
import CaseStudyRail from "@/components/portfolio/CaseStudyRail";
import ddUserPlusUrl from "@/assets/dd-menu/user-round-plus.svg";
import { Link } from "react-router-dom";
import ImageLightbox from "@/components/portfolio/ImageLightbox";
import UserCreationPrototype from "@/components/portfolio/UserCreationPrototype";
import ContactModal from "@/components/portfolio/ContactModal";
import MoreProjects from "@/components/portfolio/MoreProjects";
import SiteFooter from "@/components/portfolio/SiteFooter";
import SectionHeader from "@/components/portfolio/SectionHeader";
import StatementBanner from "@/components/portfolio/StatementBanner";
import BeforeAfterBlock from "@/components/portfolio/BeforeAfterBlock";
import TakeawayGrid from "@/components/portfolio/TakeawayGrid";
import PrototypeSection from "@/components/portfolio/PrototypeSection";

// Hero "project at a glance" row. Values set to null render as a dashed
// "fill in" placeholder so nothing made-up ships by accident.
const PROJECT_META = [
  { label: "Company", value: "Tipalti, Fintech" },
  { label: "My role", value: "Product Designer" },
  { label: "Timeline", value: "Oct 2025 to Jan 2026" },
  { label: "Team", value: "Platform" },
];

const PROCESS_PHASES = [
  {
    num: "01",
    name: "Discover",
    mode: "Diverge",
    href: "#discover",
    steps: ["Kickoff & inherited scope", "Understanding who adds users", "V1 launch & pushback"],
  },
  {
    num: "02",
    name: "Define",
    mode: "Converge",
    href: "#define",
    steps: ["Mapping the pain points", "Pinpointing the root flaw", "Framing the HMW"],
  },
  {
    num: "03",
    name: "Develop",
    mode: "Diverge",
    href: "#develop",
    steps: ["Ideation: 3 structural directions", "Tradeoff review", "Early design reviews"],
  },
  {
    num: "04",
    name: "Deliver",
    mode: "Converge",
    href: "#deliver",
    steps: ["Single screen modal", "Interactive prototype", "Before & after"],
  },
];

const RAIL_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "process", label: "Process" },
  { id: "discover", label: "Discover" },
  { id: "users", label: "Users & pain points" },
  { id: "define", label: "Define" },
  { id: "develop", label: "Develop" },
  { id: "deliver", label: "Deliver" },
  { id: "reflection", label: "Reflection" },
];

// Finance persona: same avatar as lucide's UserCog, with a $ in place of the cog,
// so the two persona icons read as a matching pair.
function FinanceAvatar({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="10" cy="7" r="4" />
      <path d="M10.3 15H6a4 4 0 0 0-4 4v2" />
      <path d="M18 12.5v9" />
      <path d="M20.2 14h-3a1.4 1.4 0 0 0 0 2.8h1.6a1.4 1.4 0 0 1 0 2.8h-3" />
    </svg>
  );
}

const PERSONAS = [
  {
    icon: <FinanceAvatar size={20} />,
    title: "The Finance Team Member",
    where: "Smaller companies",
    context: "Runs payables and approvals. In a small company, whoever owns finance also ends up adding new colleagues to the system.",
    need: "Add someone quickly, set the right role, and get back to their actual work.",
  },
  {
    icon: <UserCog size={20} />,
    title: "The IT Admin",
    where: "Larger companies",
    context: "Manages access across many tools. Adding a user to Tipalti is one request out of many.",
    need: "Assign the right roles and permissions without hunting through long lists.",
  },
];

const PAIN_POINTS = [
  {
    title: "Four screens for a short task",
    body: "The wizard took every admin through every step in a fixed order, even when they had nothing to fill in.",
  },
  {
    title: "Steps that didn't apply to them",
    body: "Only Approvers needed the extra fields, but everyone else still landed on a disabled step.",
  },
  {
    title: "An extra summary step",
    body: "Step 4 was added only so the wizard wouldn't end abruptly when step 3 was skipped.",
  },
  {
    title: "Long permission lists",
    body: "There was no filter, so setting basic access meant a lot of scrolling.",
  },
];

const STARTING_POINT_IMAGES = [
  { src: "/images/user-creation/starting point/1.svg", alt: "Step 1: Profile" },
  { src: "/images/user-creation/starting point/2.svg", alt: "Step 2: Roles" },
  { src: "/images/user-creation/starting point/3.svg", alt: "Step 3: Additional Info" },
  { src: "/images/user-creation/starting point/4.svg", alt: "Step 4: Summary" },
];

const USER_CREATION_SOLUTIONS = [
  {
    num: "01",
    label: "Taming the Infinite Role List",
    subtitle: "Turning a sprawled checklist into a quick, two second search",
    beforeBody: "An exposed checklist created endless vertical scrolling to locate edge case roles.",
    afterBody: "A compact input with integrated search and dismissible chips.",
    image: "/images/user-creation/Search field.svg?v=2",
    body: "Searching through open checklists created endless scrolling and cognitive drag. By combining inline search with dismissible chips inside a single compact field, we cut vertical space by 60% and made role assignment instant.",
  },
  {
    num: "02",
    label: "Dynamic Role Disclosure",
    subtitle: "Showing organization settings only when needed",
    beforeBody: "Users who weren't Approvers hit a confusing disabled Step 3, followed by a redundant summary step.",
    afterBody: "The Organization section reveals inline only when an approver role is selected.",
    image: "/images/user-creation/newmodal.svg",
    preview: {
      defaultIndex: 1,
      tabs: [
        {
          label: "Before: Legacy Wizard",
          image: "/images/user-creation/oldwizard.svg",
          alt: "Legacy wizard: a disconnected flow with multiple steps for user creation",
          badge: "Legacy wizard: disconnected steps",
          tone: "muted",
        },
        {
          label: "After: New Modal",
          image: "/images/user-creation/crops/role-disclosure.png",
          full: "/images/user-creation/newmodal.svg",
          alt: "New modal on a single screen: organization fields revealed inline",
          badge: "Single screen modal: progressive disclosure",
          tone: "accent",
        },
      ],
    },
    body: "Roles without approver access were hitting disabled screens and redundant steps in the old wizard. We moved organization settings into an inline progressive disclosure pattern, keeping the default form light and only revealing advanced fields when an approver role is selected.",
  },
  {
    num: "03",
    label: "Scannable Form Hierarchy",
    subtitle: "Replacing an overbuilt wizard with inline structure",
    beforeBody: "Wizards suit heavy flows, but here they created artificial friction across 4 screens.",
    afterBody: "A layout on a single view, grouped into clear logical sections with immediate primary actions.",
    image: "/images/user-creation/Sccanable form.svg",
    body: "Wizards with multiple steps work well for complex onboarding, but here they created unnecessary friction for a routine task. We collapsed four disconnected steps into a single scannable view with clear visual grouping, allowing admins to complete and submit the form in one continuous flow.",
  },
];

const ITERATIONS = [
  {
    num: "01",
    label: "Full Screen Page",
    tag: "Considered",
    tradeOff: "High Cognitive Load",
    reason: "Loss of orientation between pages.",
    image: "/images/user-creation/Design Explorations & Trade-offs /wireframe-01-full-page.png",
    alt: "Full Screen Page: wireframe concept",
    isWinner: false,
  },
  {
    num: "02",
    label: "Accordion (Inline Expansion)",
    tag: "Considered",
    tradeOff: "Layout Shifts",
    reason: "Configuring dynamic, conditional roles caused page jumping and layout shifts.",
    image: "/images/user-creation/Design Explorations & Trade-offs /wireframe-02-accordion.png",
    alt: "Accordion inline expansion: wireframe concept",
    isWinner: false,
  },
  {
    num: "03",
    label: "Dynamic Single Screen Modal",
    tag: "Selected",
    tradeOff: "Selected Direction",
    reason: "Kept users in their workspace, collapsed 4 steps into 1 screen, and matched the design system.",
    image: "/images/user-creation/Design Explorations & Trade-offs /wireframe-03-modal.png",
    alt: "Dynamic single screen modal: wireframe concept",
    isWinner: true,
  },
];

const TAKEAWAYS = [
  {
    title: "Stop Making Everyone Pay for One Role",
    body: "Only Approvers needed extra fields, yet a wizard with four steps pulled everyone through. A single screen now replaces all four.",
  },
  {
    title: "Design for a Side Task, Not a Heavy Flow",
    body: "Adding a user is a quick secondary task for Finance and IT. A modal over Team Management kept users in context.",
  },
  {
    title: "Replace Long Lists with Fast Filtering",
    body: "Inline search and removable chips replaced a long role checklist, speeding up access setup in a dense view.",
  },
];

function SolutionTabbedPreview({ preview, onOpenLightbox }) {
  const [active, setActive] = useState(preview.defaultIndex ?? 0);
  const tabRefs = useRef([]);
  const tab = preview.tabs[active];

  const onKeyDown = (e, idx) => {
    let next = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % preview.tabs.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (idx - 1 + preview.tabs.length) % preview.tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = preview.tabs.length - 1;
    if (next !== null) {
      e.preventDefault();
      setActive(next);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <div className="w-full">
      {/* Segmented pill control */}
      <div
        role="tablist"
        aria-label="Dynamic role disclosure preview"
        className="inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/[0.08] mb-5"
      >
        {preview.tabs.map((t, idx) => (
          <button
            key={t.label}
            ref={(el) => (tabRefs.current[idx] = el)}
            role="tab"
            id={`sol-tab-${idx}`}
            aria-selected={active === idx}
            aria-controls={`sol-panel-${idx}`}
            tabIndex={active === idx ? 0 : -1}
            onClick={() => setActive(idx)}
            onKeyDown={(e) => onKeyDown(e, idx)}
            className={`relative px-4 py-2 rounded-full text-[13px] font-body whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
              active === idx ? "text-white" : "text-[#94A3B8] hover:text-[#E2E8F0]"
            }`}
          >
            {active === idx && (
              <motion.span
                layoutId="activeTabDD"
                className="absolute inset-0 rounded-full bg-[#F17E63]/15 border border-[#F17E63]/40 shadow-[0_0_16px_rgba(241,126,99,0.18)]"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-[1]">{t.label}</span>
          </button>
        ))}
      </div>

      {/* Full-width visual container */}
      <div
        role="tabpanel"
        id={`sol-panel-${active}`}
        aria-labelledby={`sol-tab-${active}`}
        className="rounded-2xl border border-white/[0.07] bg-slate-900/40 backdrop-blur-sm overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.4)] cursor-pointer group hover:border-[#F17E63]/30 transition-colors duration-300"
        onClick={() => onOpenLightbox({ src: tab.full ?? tab.image, alt: tab.alt })}
      >
        {/* Contextual status badge */}
        <div className="flex items-center gap-3 px-4 md:px-5 py-3 border-b border-white/[0.06]">
          <AnimatePresence mode="wait">
            <motion.span
              key={active}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2 }}
              className={`inline-flex items-center text-[11px] font-label uppercase tracking-wide px-2.5 py-1 rounded-full border backdrop-blur-sm ${
                tab.tone === "accent"
                  ? "bg-[#F17E63]/10 text-[#F17E63] border-[#F17E63]/25"
                  : "bg-white/[0.05] text-[#94A3B8] border-white/[0.08]"
              }`}
            >
              {tab.badge}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Crossfading image */}
        <div className="p-4 md:p-5">
          <AnimatePresence mode="wait">
            <motion.img
              key={active}
              src={tab.image}
              alt={tab.alt}
              loading="lazy"
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.005 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-auto max-h-[400px] object-contain mx-auto rounded-xl block transition-transform duration-500 group-hover:scale-[1.01]"
            />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function CaseStudyUserCreationDoubleDiamond() {
  const [startingLightbox, setStartingLightbox] = useState(null);
  const [solutionsLightbox, setSolutionsLightbox] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  const spreadRef = useRef(null);
  const spreadInView = useInView(spreadRef, { once: true, amount: 0.3 });
  const reducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false
  );

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    const onChange = (e) => setIsMobile(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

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
            className="flex items-center gap-2 font-body text-[14px] font-normal uppercase tracking-[0.06em] text-[#F8FAFC]/50 hover:text-[#3B82F6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
          >
            <ArrowLeft size={15} />
            Back to Work
          </Link>
          <span className="font-label text-xs text-[#F8FAFC]/50 hidden md:block">
            Case Study · User Creation
          </span>
        </div>
      </nav>

      <CaseStudyRail items={RAIL_ITEMS} accent="#F17E63" />

      {/* ── 1. Overview & Impact ── */}
      <div id="overview" className="lg:min-h-[743px] xl:min-h-[647px] bg-gradient-to-b overflow-hidden relative pb-16 pt-12" style={{ background: "linear-gradient(to bottom, rgba(241,126,99,0.12) 0%, #090D16 75%)" }}>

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
                <span className="text-[#E2E8F0]">User Creation,</span>{" "}
                <span className="text-[#F17E63]">Simplified</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-[#94A3B8] text-[17px] md:text-[20px] lg:text-[18px] xl:text-[19px] 2xl:text-[20px] leading-relaxed max-w-[660px] mb-8"
              >
                Adding a user is a quick, secondary task for Finance (smaller companies) and IT admins (larger ones). It's not their main job. Only the Approver role needed extra fields, but the flow ran everyone through four steps for them. We cut four screens down to one.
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
                        <span className="inline-block px-2 py-0.5 rounded border border-dashed border-[#F17E63]/50 text-[#F17E63]/80 text-[13px]">
                          fill in
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* Right Column — clean product UI */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center lg:justify-end"
            >
              <div className="w-full max-w-[560px]">
                <img
                  src="/images/user-creation/User creation-hero.svg?v=3"
                  alt="User Creation: single screen dynamic modal"
                  className="w-full h-auto object-contain block"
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
              <img
                src="/images/user-creation/Herolargemockup.svg?v=3"
                alt="User Creation: finalized single screen flow"
                className="w-full h-auto object-contain block"
                loading="eager"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── 1b. Process map — the Double Diamond at a glance ── */}
      <section id="process" className="w-full py-14 md:py-20 scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <SectionHeader
            size="feature-lg"
            eyebrow="The Process"
            title="How I Worked"
            subtitle="V1 went straight to a solution. For the redesign I followed the Double Diamond. I started with the users, narrowed it down to one problem, explored a few directions and then picked one."
          />
          <DoubleDiamondProcess phases={PROCESS_PHASES} accent="#F17E63" />
        </div>
      </section>

      {/* ── 2. Discover ── */}
      <div id="discover" className="scroll-mt-20">
      <section className="w-full py-14 md:py-20 bg-[#111827]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="cs-split items-center">
              <div>
                <SectionHeader
                  as="h2"
                  size="feature-lg"
                  eyebrow="Phase 01 · Discover"
                  title="Where We Started"
                  className="mb-6"
                />
                <ul className="space-y-5 max-w-xl">
                  {[
                    {
                      label: "Kickoff",
                      body: "When I joined Tipalti, user creation was a wizard with two steps, still in progress. A new Approver role needed extra fields, so the team planned a 3rd step that only opened for that role.",
                    },
                    {
                      label: "The V1 compromise",
                      body: "To keep the wizard from feeling cut off when step 3 was skipped, a 4th summary step was added. I flagged that this bloated a simple task into 4 screens, but deadlines pushed V1 forward.",
                    },
                    {
                      label: "The pushback",
                      body: "Soon after release, the flow met friction and abandonment. That gave the team the backing to step back, understand who actually adds users, and rethink it from scratch.",
                    },
                  ].map((item) => (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className="mt-[10px] w-1.5 h-1.5 rounded-full bg-[#F17E63] shrink-0" aria-hidden="true" />
                      <p className="font-body text-[#94A3B8] text-base leading-[1.7]">
                        <span className="text-[#E2E8F0] font-medium">{item.label}:</span> {item.body}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="w-full max-w-[360px] mx-auto lg:mx-0">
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
              </div>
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

      {/* ── 2b. Discover — Users & pain points ── */}
      <section id="users" className="w-full py-14 md:py-20 scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <SectionHeader
            size="feature-lg"
            eyebrow="Phase 01 · Discover"
            title="Who Actually Adds a User?"
            subtitle="There's no dedicated admin team. In smaller companies it's usually someone from Finance, and in larger ones an IT admin. For both, adding a user is a side task they want to finish quickly."
          />

          {/* Personas */}
          <div className="grid md:grid-cols-2 gap-8 mb-16 md:mb-20">
            {PERSONAS.map((p) => (
              <article
                key={p.title}
                className="bg-[#111827] border border-white/[0.08] rounded-2xl p-6 md:p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-11 h-11 rounded-full bg-[#F17E63]/12 border border-[#F17E63]/30 text-[#F17E63] flex items-center justify-center shrink-0">
                    {p.icon}
                  </span>
                  <div>
                    <h3 className="font-heading text-[#E2E8F0] text-[22px] tracking-[-0.02em] leading-tight">{p.title}</h3>
                    <p className="font-label text-[11px] tracking-widest uppercase text-[#F8FAFC]/45 mt-1">{p.where}</p>
                  </div>
                </div>
                <p className="font-body text-[#94A3B8] text-base leading-[1.7] mb-5">{p.context}</p>
                <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-4 py-3">
                  <p className="font-label text-[11px] tracking-widest uppercase text-[#F17E63] mb-1">What they need</p>
                  <p className="font-body text-[#E2E8F0] text-[15px] leading-relaxed">{p.need}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Shared pain points */}
          <div className="cs-split items-start">
            <div>
              <SectionHeader
                as="h3"
                size="feature-lg"
                eyebrow="Pain points"
                title="What Got in Their Way"
                className="mb-6"
              />
              <p className="font-body text-[#94A3B8] text-base leading-relaxed max-w-xl">
                Both ran into the same problems in V1. Right after launch we got complaints, and users dropped off in the middle of the flow.
              </p>
            </div>
            <ul className="divide-y divide-white/10">
              {PAIN_POINTS.map((pp, i) => (
                <li key={pp.title} className="flex items-start gap-4 py-6 first:pt-0 last:pb-0">
                  <span className="mt-0.5 w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[#F17E63] font-label text-[13px] tracking-wide flex items-center justify-center shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="font-heading text-[#E2E8F0] text-[17px] leading-[1.3] tracking-[-0.01em] mb-1.5">{pp.title}</h4>
                    <p className="font-body text-[#94A3B8] text-sm leading-relaxed">{pp.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      </div>

      {/* ── 3. Define ── */}
      <div id="define" className="scroll-mt-20">
      <StatementBanner
        bg="#F17E63"
        label="Phase 02 · Define"
        statement={
          <>How might we let anyone add a user in seconds, without forcing <span className="whitespace-nowrap">Approver only</span> steps on roles that don't need them?</>
        }
      />

      {/* ── Competitive Research ── */}
      <section className="w-full py-14 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="cs-split items-center mb-0">
            <motion.div>
              <SectionHeader title="Competitive Research" className="mb-6" />
              <p className="font-body text-[#94A3B8] text-base leading-[1.7] mb-6 max-w-[450px]">
                I looked at Mobbin for inspiration on how real products handle adding a new user, searching for something simple and intuitive. Three patterns came up again and again.
              </p>
              <div className="space-y-6 max-w-[450px]">
                {[
                  {
                    label: "Full Page",
                    body: "A dedicated page for adding a user, giving each field room to breathe.",
                  },
                  {
                    label: "Accordion Modal",
                    body: "Fields grouped into collapsible sections inside a single modal.",
                  },
                  {
                    label: "Modal with Multiple Select Fields",
                    body: "A compact modal using multiple select inputs to keep role and permission fields dense but scannable.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-5">
                    <div className="w-8 h-8 rounded-full bg-[#F17E63]/8 border border-[#F17E63]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="font-label text-xs text-[#F17E63] font-normal">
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
                  src="/images/user-creation/competition research.svg"
                  alt="Competitive research of add user patterns: full page, accordion modal, and modal with multi select fields"
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      </div>

      {/* ── 4. Develop ── */}
      <section id="develop" className="w-full py-14 md:py-20 overflow-x-clip scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <SectionHeader
            size="feature-lg"
            eyebrow="Phase 03 · Develop"
            title="Three Ways to Fix the Flow"
            subtitle="We didn't touch the roles and permissions data model. The problem was the flow, not the data. I sketched three directions and compared them on consistency, cognitive load and edge cases."
          />

          <div ref={spreadRef} className="grid md:grid-cols-3 gap-8 md:gap-6 mb-0 items-stretch pr-5 md:pr-0">
            {ITERATIONS.map((iter, i) => {
              const simpleMotion = isMobile || reducedMotion;
              const spreadHidden = simpleMotion
                ? { opacity: 0, y: 40 }
                : {
                    opacity: 1,
                    x: i === 0 ? "110%" : i === 2 ? "-110%" : 0,
                    y: 24,
                    rotate: [-3, 0, 3][i],
                    scale: 0.94,
                  };
              const spreadVisible = simpleMotion
                ? { opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] } }
                : {
                    opacity: 1,
                    x: 0,
                    y: 0,
                    rotate: 0,
                    scale: iter.isWinner ? 1.03 : 1,
                    transition: { duration: 0.95, delay: 0.15 + i * 0.14, ease: [0.22, 1, 0.36, 1] },
                  };

              return (
                <motion.div
                  key={i}
                  className="relative"
                  style={{ zIndex: 10 + i }}
                  initial="hidden"
                  animate={spreadInView ? "visible" : "hidden"}
                  variants={{ hidden: spreadHidden, visible: spreadVisible }}
                >
                  <motion.div
                    className={`relative bg-[#111827] rounded-xl flex flex-col h-full ${
                      iter.isWinner
                        ? "border-2 border-[#22C55E] shadow-[0_8px_24px_rgba(34,197,94,0.12)]"
                        : "border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
                    }`}
                    initial="rest"
                    whileHover={iter.isWinner ? "hover" : "hover"}
                    variants={
                      iter.isWinner
                        ? {
                            rest: { y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
                            hover: { y: -6, transition: { type: "spring", stiffness: 300, damping: 24 } },
                          }
                        : {
                            rest: { opacity: 1, y: 0, transition: { duration: 0.25 } },
                            hover: { opacity: 0.72, y: 0, transition: { duration: 0.25 } },
                          }
                    }
                  >
                    {/* Winner — animated gradient border beam sweeping along the green border */}
                    {iter.isWinner && (
                      <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none" aria-hidden>
                        {!reducedMotion && spreadInView && (
                          <motion.div
                            className="absolute left-1/2 top-1/2 w-[220%] aspect-square -translate-x-1/2 -translate-y-1/2"
                            style={{
                              background:
                                "conic-gradient(from 0deg, transparent 0deg, transparent 250deg, rgba(134,239,172,0.85) 285deg, rgba(34,197,94,1) 315deg, transparent 345deg)",
                            }}
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, ease: "linear", duration: 3.5 }}
                          />
                        )}
                        {/* Cover the center so only the 2px border ring shows the beam */}
                        <div className="absolute inset-[2px] rounded-[10px] bg-[#111827]" />
                      </div>
                    )}

                    {/* Winner — glow aura, radius expands on hover */}
                    {iter.isWinner && (
                      <motion.div
                        aria-hidden
                        className="absolute -inset-2 rounded-2xl bg-[#22C55E]/25 blur-xl pointer-events-none -z-10"
                        variants={{
                          rest: { opacity: 0.35, scale: 1 },
                          hover: { opacity: 0.6, scale: 1.04, transition: { duration: 0.35, ease: "easeOut" } },
                        }}
                      />
                    )}

                    <div className="relative z-[1] flex flex-col flex-1">
                      {/* Wireframe concept preview — fully visible, no cropping */}
                      <div className="w-full bg-[#111827] border-b border-white/[0.08] p-3 flex items-center justify-center rounded-t-[10px] overflow-hidden">
                        <img
                          src={iter.image}
                          alt={iter.alt}
                          className="w-full h-auto object-contain block"
                          loading="lazy"
                        />
                      </div>

                      <div className="p-6 md:p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="font-label text-[11px] text-[#F8FAFC]/40 tracking-wide">{iter.num}</span>
                        </div>

                        <h3 className="font-heading text-[#E2E8F0] text-[18px] leading-[1.3] tracking-[-0.02em] mb-2">
                          {iter.label}
                        </h3>

                        <p className="font-body text-sm leading-relaxed text-[#94A3B8] mb-0">
                          {iter.reason}
                        </p>
                      </div>
                    </div>

                    {/* Selected badge — centred on the card's top-right corner, half inside, half outside */}
                    {iter.isWinner && (
                      <span className="absolute top-0 right-0 z-20 translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-1 whitespace-nowrap text-[10px] font-label uppercase tracking-wide px-3 py-1.5 rounded-full bg-[#22C55E] text-[#052E16] shadow-[0_4px_12px_rgba(0,0,0,0.35)]">
                        <Check size={10} /> {iter.tag}
                      </span>
                    )}

                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 5. Deliver — Key Solutions ── */}
      <div id="deliver" className="scroll-mt-20">
      <section className="w-full py-14 md:py-20 bg-[#0F172A] border-y border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <SectionHeader
            size="feature-lg"
            eyebrow="Phase 04 · Deliver"
            title="Key Solutions"
            subtitle="Review caught the sharpest case: users without approver access were hitting a step built only for Approvers. Progressive disclosure fixed it, and we used the same pattern in the rest of the flow."
          />

          <div className="space-y-20 md:space-y-28">
            {USER_CREATION_SOLUTIONS.map((sol, i) => (
              <motion.div key={sol.num}>
                {sol.preview ? (
                  <div className="cs-split items-center">
                    <div className="self-center">
                      <SolutionTabbedPreview
                        preview={sol.preview}
                        onOpenLightbox={setSolutionsLightbox}
                      />
                    </div>

                    <div className="self-center">
                      <span className="inline-flex items-center font-label text-xs tracking-wide text-[#F17E63] bg-[#F17E63]/10 px-2.5 py-1 rounded-md border border-[#F17E63]/20 mb-3">
                        {sol.num}
                      </span>
                      <h3 className="font-heading font-semibold text-[#F1F5F9] text-[22px] tracking-[-0.02em] mb-1">
                        {sol.label}
                      </h3>
                      <p className="text-sm text-[#94A3B8] mb-6">
                        {sol.subtitle}
                      </p>

                      <div className="relative">
                        <div className="grid grid-cols-2 gap-3 md:gap-4">
                          <div className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.07] rounded-2xl p-4">
                            <p className="text-[11px] font-label uppercase tracking-wider text-[#64748B] font-semibold mb-2">
                              BEFORE (PAIN)
                            </p>
                            <p className="text-sm text-[#94A3B8] leading-relaxed">
                              {sol.beforeBody}
                            </p>
                          </div>
                          <div className="bg-[#F17E63]/10 backdrop-blur-sm border border-[#F17E63]/20 rounded-2xl p-4">
                            <p className="text-[11px] font-label uppercase tracking-wider text-[#F17E63] font-bold mb-2">
                              AFTER (SOLUTION)
                            </p>
                            <p className="text-sm font-medium text-[#E2E8F0] leading-relaxed">
                              {sol.afterBody}
                            </p>
                          </div>
                        </div>
                        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[#111827] border border-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.35)] items-center justify-center text-white/20 text-sm leading-none">
                          →
                        </div>
                      </div>
                      <div className="flex md:hidden justify-center mt-3 text-white/20 text-sm leading-none">→</div>
                    </div>
                  </div>
                ) : (
                <div className="cs-split items-center">
                  <div className={`${i % 2 === 1 ? "lg:order-2" : ""} self-center`}>
                    <span className="inline-flex items-center font-label text-xs tracking-wide text-[#F17E63] bg-[#F17E63]/10 px-2.5 py-1 rounded-md border border-[#F17E63]/20 mb-3">
                      {sol.num}
                    </span>
                    <h3 className="font-heading font-semibold text-[#F1F5F9] text-[22px] tracking-[-0.02em] mb-1">
                      {sol.label}
                    </h3>
                    <p className="text-sm text-[#94A3B8] mb-6">
                      {sol.subtitle}
                    </p>

                    <div className="relative">
                      <div className="grid grid-cols-2 gap-3 md:gap-4">
                        <div className="bg-white/[0.03] backdrop-blur-sm border border-white/[0.07] rounded-2xl p-4">
                          <p className="text-[11px] font-label uppercase tracking-wider text-[#64748B] font-semibold mb-2">
                            BEFORE (PAIN)
                          </p>
                          <p className="text-sm text-[#94A3B8] leading-relaxed">
                            {sol.beforeBody}
                          </p>
                        </div>
                        <div className="bg-[#F17E63]/10 backdrop-blur-sm border border-[#F17E63]/20 rounded-2xl p-4">
                          <p className="text-[11px] font-label uppercase tracking-wider text-[#F17E63] font-bold mb-2">
                            AFTER (SOLUTION)
                          </p>
                          <p className="text-sm font-medium text-[#E2E8F0] leading-relaxed">
                            {sol.afterBody}
                          </p>
                        </div>
                      </div>
                      <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded-full bg-[#111827] border border-slate-200 shadow-[0_8px_32px_rgba(0,0,0,0.35)] items-center justify-center text-white/20 text-sm leading-none">
                        →
                      </div>
                    </div>
                    <div className="flex md:hidden justify-center mt-3 text-white/20 text-sm leading-none">→</div>
                  </div>

                  <div
                    className={`${i % 2 === 1 ? "lg:order-1" : ""} self-center w-full rounded-2xl overflow-hidden border border-white/[0.07] bg-slate-900/40 backdrop-blur-sm p-4 md:p-5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] cursor-pointer group hover:border-[#F17E63]/30 transition-colors duration-300 flex items-center justify-center`}
                    onClick={() => setSolutionsLightbox({ src: sol.image, alt: sol.label })}
                  >
                    <img
                      src={sol.image}
                      alt={sol.label}
                      className="w-full h-auto object-contain rounded-xl block transition-transform duration-700 group-hover:scale-[1.01]"
                      loading="lazy"
                    />
                  </div>
                </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        <ImageLightbox
          src={solutionsLightbox?.src}
          alt={solutionsLightbox?.alt || ""}
          isOpen={!!solutionsLightbox}
          onClose={() => setSolutionsLightbox(null)}
        />
      </section>

      {/* ── 5b. Deliver — Before & After ── */}
      <BeforeAfterBlock
        headingSize="feature-lg"
        beforeImage={{ src: "/images/user-creation/0ea01fb79_AddnewuserTM4.png", alt: "Before: Wizard with four steps for user creation flow" }}
        afterImage={{ src: "/images/user-creation/202bc23cf_Addnewusercollapes.svg", alt: "After: single screen dynamic modal" }}
        captions={{
          before: "4 disconnected steps, heavy abandonment, zero context.",
          after: "A single unified modal with progressive disclosure.",
        }}
      />

      {/* ── 5c. Deliver — live prototype ── */}
      <PrototypeSection
        headingSize="feature-lg"
        title="The Unified Flow: Designed for Speed and Certainty"
        subtitle="We combined the entire setup into one continuous screen instead of a rigid wizard. Complex settings only appear when relevant, so admins fill in one screen instead of four."
        instructions={
          <>
            This is a fully interactive prototype: click the{" "}
            {/* Visual replica of the prototype's yellow "Add user" button */}
            <span
              aria-label="Add user button"
              className="inline-flex items-center gap-1 h-7 px-3 mx-0.5 align-middle rounded-[4px] bg-[#FFBC00] text-[13px] text-[#021D2D] leading-none whitespace-nowrap"
              style={{ fontFamily: "Lato, system-ui, sans-serif" }}
            >
              Add user <ChevronDown size={13} />
            </span>{" "}
            button in the toolbar, then select{" "}
            {/* Visual replica of the dropdown's "Add users manually" menu item */}
            <span
              aria-label="Add users manually menu item"
              className="inline-flex items-center gap-2 h-8 px-2.5 mx-0.5 align-middle rounded-[4px] bg-white border border-[#E1E7EA] shadow-[0px_1px_6px_rgba(0,0,0,0.1)] text-[14px] text-[#021D2D] leading-none whitespace-nowrap"
              style={{ fontFamily: "Lato, system-ui, sans-serif" }}
            >
              <img src={ddUserPlusUrl} alt="" width={16} height={16} className="block w-4 h-4" />
              Add users manually
            </span>{" "}
            to open the single-screen flow below.
          </>
        }
        expandable
      >
        <UserCreationPrototype />
      </PrototypeSection>
      </div>

      {/* ── 6. Reflection & Next Steps ── */}
      <div id="reflection" className="scroll-mt-20">
      <TakeawayGrid items={TAKEAWAYS} accent="#F17E63" headingSize="feature-lg" numbered measureNext="How many admins finish adding a user once they open the modal, how long it takes them, and whether approvers and other roles differ." />
      </div>

      <MoreProjects currentSlug="/case-study/user-creation" />

      <SiteFooter />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
  );
}
