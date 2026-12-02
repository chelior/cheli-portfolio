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
    category: "B2B SaaS · Admin Experience",
    year: "2026",
    image: "images/user-creation/TM mockup.png",
    accent: "#F17E63",
    problem: "A wizard modal with four steps where admins gave up partway.",
    solution: "A dynamic modal on one screen, using progressive disclosure to flatten four steps into one flow.",
    impact: "Abandonment disappeared, the flow matched the platform's patterns, and admins filled in one screen instead of four.",
  },
  {
    id: 2,
    title: "Modernizing DevHub",
    slug: "/case-study/dev-hub",
    category: "B2B SaaS · MVP to Scale",
    year: "2025",
    image: "images/devhub/devhub - my apps.png",
    accent: "#FF4E7E",
    problem: "A rigid, legacy tool built for one app and one user, unable to scale with Tipalti's growing client base.",
    solution: "Rebuilt DevHub on Tipalti's modern Design System with support for multiple tenants, a global context switcher, and API testing developers can run themselves.",
    impact: "27% faster time to market, cutting development effort by 35 dev days (from 168 to 133).",
  },
  {
    id: 5,
    title: "Simplifying Sdarim's Workflow",
    slug: "/case-study/sdarim",
    category: "B2B/Enterprise SaaS · System Redesign",
    year: "2023",
    image: "images/sdarim/1.1 Home Page_1x.png",
    accent: "#0077FF",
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
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: "smooth" });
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