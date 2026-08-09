import React from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Education } from "@/components/education";
import { Skills } from "@/components/skills";
import { Projects } from "@/components/projects";
import { Leadership } from "@/components/leadership";
import { Certifications } from "@/components/certifications";
import { Services } from "@/components/services";
import { Interests } from "@/components/interests";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { BackgroundGrid } from "@/components/ui/background-grid";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#09090b] text-zinc-100 selection:bg-emerald-500 selection:text-white">
      {/* Ambient Background Grid Visuals */}
      <BackgroundGrid />

      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Page Sections */}
      <Hero />
      <About />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <Leadership />
      <Certifications />
      <Services />
      <Interests />
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
