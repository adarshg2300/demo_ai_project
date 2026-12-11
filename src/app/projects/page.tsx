import React from "react";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { profileData } from "@/data/profile";

export const dynamic = "force-static";

export default function ProjectsPage() {
  return (
    <div className="page-shell">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-orb bg-orb-green" aria-hidden="true" />
      <div className="bg-orb bg-orb-cyan" aria-hidden="true" />

      <Navbar />

      <main className="container" style={{ paddingTop: "40px" }}>
        <ProjectsSection />
        <ContactSection />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p className="footer-copy">
            &copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.
          </p>
          <p className="footer-note">
            Software Engineer &amp; Android Developer &bull; Static Next.js Profile
          </p>
        </div>
      </footer>
    </div>
  );
}
