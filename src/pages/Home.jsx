import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/portfolio/Navbar";
import HeroSection from "@/components/portfolio/HeroSection";
import WorkSection from "@/components/portfolio/WorkSection";
import AboutSection from "@/components/portfolio/AboutSection";
import SiteFooter from "@/components/portfolio/SiteFooter";
import ProjectLightbox from "@/components/portfolio/ProjectLightbox";

const PROJECTS = [
  {
    id: 1,
    title: "Simplifying User Creation Flow",
    slug: "/case-study/user-creation",
    company: "Tipalti",
    category: "B2B SaaS · FinTech",
    year: "2026",
    image: "images/user-creation/TM mockup.png",
    video: "images/user-creation/user-creation-prototype.mp4",
    accent: "#F17E63",
    problem: "A wizard modal with four steps where admins gave up partway.",
    solution: "A dynamic modal on one screen, using progressive disclosure to flatten four steps into one flow.",
    impact: "Abandonment disappeared, the flow matched the platform's patterns, and admins filled in one screen instead of four.",
  },
  {
    id: 2,
    title: "Modernizing DevHub",
    slug: "/case-study/dev-hub",
    company: "Tipalti",
    category: "B2B SaaS · FinTech",
    year: "2025",
    image: "images/devhub/devhub - my apps.png",
    video: "images/devhub/devhub-prototype.mp4",
    accent: "#FF4E7E",
    problem: "A rigid, legacy tool built for one app and one user, unable to scale with Tipalti's growing client base.",
    solution: "Rebuilt DevHub on Tipalti's modern Design System with support for multiple tenants, a global context switcher, and API testing developers can run themselves.",
    impact: "DevHub scales across every client and app now, and developers test their own API integrations without waiting on engineering.",
  },
  {
    id: 5,
    title: "Simplifying Sdarim's Workflow",
    slug: "/case-study/sdarim",
    company: "Sdarim",
    category: "B2B/Enterprise SaaS · Operations",
    year: "2023",
    image: "images/sdarim/1.1 Home Page_1x.png",
    video: "images/sdarim/sdarim-prototype.mp4",
    accent: "#B47AFF",
    problem: "A cluttered, uncharacterized enterprise platform, four years old, with feature bloat and hidden power features.",
    solution: "Redesigned with navigation built around text labels, onboarding split into two paths, a master and detail model, and a modern aesthetic while keeping all existing functionality.",
    impact: "Reduced cognitive load for users without a technical background, uncovered hidden features, and gave the system a structure people could follow.",
  },
];

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null);
  const location = useLocation();

  // Case study pages navigate back here with state={{ scrollTo: "work" }} instead of
  // a literal "/#work" link, which HashRouter can't resolve (it would double up the hash).
  useEffect(() => {
    const id = location.state?.scrollTo;
    if (!id) return;
    // "instant" = returning to where the visitor was (e.g. back from the CV to About):
    // jump straight there instead of scrolling past the whole page.
    const behavior = location.state?.instant ? "auto" : "smooth";
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior });
    }, 0);
    return () => clearTimeout(t);
  }, [location.state]);

  return (
    <main className="bg-[#090D16] min-h-screen">
      <Navbar />
      <HeroSection />
      <WorkSection
        projects={PROJECTS}
        onOpenProject={setSelectedProject}
      />
      <AboutSection />
      <SiteFooter />
      <ProjectLightbox
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}