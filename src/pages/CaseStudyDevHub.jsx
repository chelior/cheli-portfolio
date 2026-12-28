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

const PROJECT_META = [
  { label: "Company", value: "Tipalti, Fintech" },
  { label: "My role", value: "Sole Product Designer" },
  { label: "Timeline", value: "Oct 2025 to Dec 2025, shipped" },
  { label: "Team", value: "Platform: PM, 3 engineers" },
];

const PERSONAS = [
  {
    icon: <User size={20} />,
    title: "The Internal Developer",
    where: "Inside the client company",
    context: "An engineer employed by the business using Tipalti, integrating Tipalti's API directly into their company's own internal systems.",
    need: "Create apps, manage their API credentials, pick the scopes each app needs, and run separate apps to test different integrations.",
  },
  {
    icon: <Building2 size={20} />,
    title: "The Agency Developer",
    where: "Outside the client company",
    context: "A third party or agency developer building the integration on behalf of a client company, without being employed by Tipalti or the client.",
    need: "The same tools the internal developer relies on, from outside the client's team, often for more than one client company (payer).",
  },
];

const PROCESS_PHASES = [
  {
    num: "01",
    name: "Discover",
    mode: "Diverge",
    href: "#discover",
    steps: ["Legacy tool: one app, one page", "Two developer personas", "Reliance on Tipalti support"],
  },
  {
    num: "02",
    name: "Define",
    mode: "Converge",
    href: "#define",
    steps: ["The original brief", "The MVP scope cut", "Framing the HMW"],
  },
  {
    num: "03",
    name: "Develop",
    mode: "Diverge",
    href: "#develop",
    steps: ["Benchmarking developer portals", "Exploring layouts and flows", "Design System alignment"],
  },
  {
    num: "04",
    name: "Deliver",
    mode: "Converge",
    href: "#deliver",
    steps: ["Four key decisions", "Live prototype", "Before & after"],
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
    label: "From One Page to a Home Page",
    subtitle: "How to show many apps at once",
    reason:
      "With one app, the legacy tool had no home page. With many, I had to decide how to show them: a table, cards, widgets, or a toggle between table and cards. I wanted the toggle, since cards suit a few apps and tables suit many. But at launch most developers would have only a few apps, so I went with cards only. Benchmarking developer portals showed a clear split between what goes on the card and what stays on the app page, so each card shows only what developers need at a glance: app name, Client ID with one-click copy, and who created it and when.",
    beforeLabel: "BEFORE",
    beforeBody: "One app, one page. No way to run separate apps for different integrations.",
    afterLabel: "MY DECISION",
    afterBody: "A home page of app cards, sized for the few apps each developer has at launch.",
    image: "/images/devhub/crops/app-cards.png",
    full: "/images/devhub/devhub - my apps.png",
  },
  {
    num: "02",
    label: "Creating an App with Two Flow Types",
    subtitle: "A modal or a page, and when to choose the flow",
    reason:
      "Client credentials flow was added alongside Authorization code flow, and each needs different settings. I had to decide where creation lives, a full page or a modal, and when developers pick the flow, before creation or inside it. I chose a modal with the flow type as the first field, and the fields adapt to that choice: Return URLs only appear for Authorization code flow. Modals are Tipalti's existing pattern for creating items, and developers are likely to set up several apps in a row, then refine each one on its full edit page.",
    beforeLabel: "BEFORE",
    beforeBody: "One flow type with one fixed set of settings.",
    afterLabel: "MY DECISION",
    afterBody: "One creation modal for both flows. The fields change with the flow type.",
    image: "/images/devhub/crops/create-app.png",
    full: "/images/devhub/9d97eb3bc_2createapppopup.svg",
  },
  {
    num: "03",
    label: "Showing Context Without a False Promise",
    subtitle: "The payer name in the header",
    reason:
      "The original brief included switching between payers, so agency developers could move between the client companies they work for. Switching was cut from the MVP, so each developer works under one payer. I kept the payer name visible but removed the dropdown chevron, so the header doesn't suggest an action that doesn't exist yet.",
    beforeLabel: "THE RISK",
    beforeBody: "A chevron next to the payer name would suggest switching, which the MVP doesn't support.",
    afterLabel: "MY DECISION",
    afterBody: "The payer name stays visible, with no chevron, so it doesn't look clickable.",
    image: "/images/devhub/prototype/payersnamemockup2.svg",
  },
  {
    num: "04",
    label: "Finding the Right Scopes Fast",
    subtitle: "Search in both the create modal and the edit page",
    reason:
      "Every app needs a set of API scopes, permissions like tipalti.api.payee.read. There are dozens of them, with long names that look almost the same. In the legacy tool, developers picked them from a long checkbox list with no search, scanning line by line. I replaced it with a multi-select field with search, used in both the create modal and the edit page. Developers type part of a name and the list filters instantly. Selected scopes collapse into chips, and the full selection appears below in columns, so it's easy to review.",
    beforeLabel: "BEFORE",
    beforeBody: "A long checkbox list with no search. Developers scanned dozens of near-identical names.",
    afterLabel: "MY DECISION",
    afterBody: "A searchable multi-select. Type part of a name, pick it, and review the full selection at a glance.",
    image: "/images/devhub/crops/scopes.png",
    full: "/images/devhub/prototype/oldnew1.svg",
  },
];

const TAKEAWAYS = [
  {
    title: "Scoping Is a Design Decision",
    body: "Choosing what not to ship, and how to hide the gaps, shaped the MVP more than any single screen.",
  },
  {
    title: "Every Cut Needs a UI Decision",
    body: "When a feature is cut, the interface still has to handle its absence, like removing the chevron so the header doesn't promise switching.",
  },
  {
    title: "Decide What Shows at a Glance",
    body: "Going from one app to many meant choosing what earns a spot on the card, and what waits for the app page.",
  },
];

const STARTING_POINT_IMAGES = [
  { src: "/images/devhub/f8a9b2071_Appdetails-Editmode52.png", alt: "App details: Edit mode" },
  { src: "/images/devhub/c5c287de2_Authorizationcodeflow.png", alt: "Authorization code flow: View mode" },
  { src: "/images/devhub/232ed612c_Createflow-clickonbackbutton381.png", alt: "Create application: Authorization code flow" },
  { src: "/images/devhub/2bc144b05_Createflow-clickonbackbutton38.png", alt: "Create application: Client credentials flow" },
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
            className="flex items-center gap-2 font-body text-[14px] font-normal uppercase tracking-[0.06em] text-[#F8FAFC]/50 hover:text-[#3B82F6] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded"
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
                Tipalti's developer portal supported one app per developer, on a single page. As the sole designer, I redesigned it into a hub for multiple apps, then scoped it down to an MVP that could ship on deadline.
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
                  src="/images/devhub/Desktop mockup.png"
                  alt="DevHub, a developer portal for multiple apps"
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
              <ZoomableImage
                src="/images/devhub/Herolargemockupdevhub 1.svg"
                alt="DevHub, the redesigned developer portal for multiple apps"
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
            subtitle="I followed the Double Diamond: mapped the legacy tool's limits, defined the brief and the MVP cut, explored layouts and flows, and delivered four key decisions."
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
                  Tipalti’s legacy DevHub was built around one app and one developer. The whole product was a single app page.
                </p>
                <p className="font-body text-[#94A3B8] text-base leading-[1.7]">
                  Developers couldn't run separate apps to test different integrations, and many needed help from Tipalti's team just to test an API connection. For a tool built for the product's most technical users, it did very little.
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
              <SectionHeader as="h3" size="feature" eyebrow="The Problem" title="The Brief, and What Changed" className="mb-7" />
              <div className="space-y-4">
                <p className="font-body text-[#94A3B8] text-base leading-relaxed">
                  The brief was to turn DevHub into a place where multiple developers manage multiple apps, including agency developers who work across several payers (client companies). At the same time, a second authorization type, Client credentials flow, was added alongside Authorization code flow, which changed how apps are created.
                </p>
                <p className="font-body text-[#94A3B8] text-base leading-relaxed">
                  Midway, the MVP deadline cut the scope to multiple apps only. My job became to decide what the first version shows, and make sure it doesn't feel cut or promise features that aren't there.
                </p>
              </div>
            </motion.div>

            <motion.div>
              <div className="divide-y divide-white/10">
                {[
                  {
                    title: "One App, One Page",
                    body: "No way to manage multiple apps, or run separate apps for different integrations.",
                  },
                  {
                    title: "Dependence on Support",
                    body: "Developers needed help from Tipalti's team for basic API testing, which slowed integrations down.",
                  },
                  {
                    title: "Strict MVP Constraints",
                    body: "Only multiple apps made the MVP. Team features and payer switching were cut for the deadline.",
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
          <>How might we turn a one-app tool into a multi-app hub,<br className="hidden md:block" />within a tight MVP scope?</>
        }
      />
      </div>
      {/* ── Research ── */}
      <section id="develop" className="w-full py-14 md:py-20 scroll-mt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <div className="cs-split items-center mb-0">
            <motion.div>
              <SectionHeader title="Research" className="mb-6" />
              <div className="space-y-6 max-w-[450px]">
                {[
                  {
                    label: "Competitive Benchmarking",
                    body: "Compared demos and walkthroughs of leading developer portals. They showed a consistent pattern for what belongs on an app card and what belongs on the app page, which shaped the DevHub home page.",
                  },
                  {
                    label: "Design System Alignment",
                    body: "Built DevHub on Tipalti's modern Design System instead of patching the legacy UI, so it matches the rest of the product.",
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
                  src="/images/devhub/Research & Business ROI.svg"
                  alt="Benchmarked developer portals"
                  className="w-full h-auto block"
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Key Design Decisions: alternating text and mockups like Sdarim ── */}
      <div id="deliver" className="scroll-mt-20">
      <section className="py-14 md:py-20 bg-[#090D16]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <SectionHeader
            title="Key Design Decisions"
            subtitle="As the sole designer, I made four decisions that shaped the MVP. Each one balanced what developers needed now against what the deadline allowed."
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
                      {sol.subtitle && <p className="text-sm text-[#94A3B8] mb-4">{sol.subtitle}</p>}
                      {sol.reason && <p className="font-body text-[#94A3B8] text-base leading-relaxed mb-6">{sol.reason}</p>}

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
                      onClick={() => sol.image && setLightbox({ src: sol.full ?? sol.image, alt: sol.label })}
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

        </div>
      </section>

      <ImageLightbox src={lightbox?.src} alt={lightbox?.alt || ""} isOpen={!!lightbox} onClose={() => setLightbox(null)} />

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
        beforeImage={{ src: "/images/devhub/f8a9b2071_Appdetails-Editmode52.png", alt: "Before, Legacy DevHub portal" }}
        afterImage={{ src: "/images/devhub/devhub.after.mockup.svg", alt: "After, Modern DevHub" }}
      />
      </div>

      {/* ── Key Takeaways ── */}
      <div id="reflection" className="scroll-mt-20">
      <TakeawayGrid items={TAKEAWAYS} accent="#FF4E7E" numbered measureNext="How many apps each developer creates, how long it takes to set one up, and how many support requests are about basic API testing." />
      </div>

      <MoreProjects currentSlug="/case-study/dev-hub" />

      <SiteFooter />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </main>
  );
}