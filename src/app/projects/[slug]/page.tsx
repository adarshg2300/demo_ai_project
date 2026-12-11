import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profileData } from "@/data/profile";
import { Navbar } from "@/components/Navbar";
import { ExternalLinkIcon, GithubIcon } from "@/components/Icons";

export const dynamic = "force-static";

export function generateStaticParams() {
  return profileData.projects.map((project) => ({
    slug: project.slug,
  }));
}

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export default function ProjectDetailsPage({ params }: ProjectPageProps) {
  const project = profileData.projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="page-shell">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-orb bg-orb-green" aria-hidden="true" />
      <div className="bg-orb bg-orb-cyan" aria-hidden="true" />

      <Navbar />

      <main className="project-detail-container container">
        <div className="detail-header-nav">
          <Link href="/#projects" className="back-btn">
            &larr; Back to Projects
          </Link>
        </div>

        <header className="project-detail-hero">
          <div className="hero-top-meta">
            <span className="project-category">{project.category}</span>
            <span className="project-metrics">{project.metrics}</span>
          </div>

          <h1 className="project-detail-title">{project.title}</h1>
          <p className="project-detail-subtitle">{project.subtitle}</p>

          <div className="project-detail-actions">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <GithubIcon size={18} />
              <span>Source Code</span>
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <ExternalLinkIcon size={17} />
                <span>Live Preview</span>
              </a>
            )}
          </div>
        </header>

        <div className="project-detail-grid">
          <section className="detail-main-content">
            <div className="detail-section-card">
              <h2 className="detail-card-title">Overview</h2>
              <p className="detail-body-text">{project.overview}</p>
            </div>

            <div className="detail-section-card">
              <h2 className="detail-card-title">Problem Statement</h2>
              <p className="detail-body-text">{project.problemStatement}</p>
            </div>

            <div className="detail-section-card">
              <h2 className="detail-card-title">Key Features &amp; Highlights</h2>
              <ul className="detail-feature-list">
                {project.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="detail-section-card">
              <h2 className="detail-card-title">Architecture Summary</h2>
              <p className="detail-body-text">{project.architecture}</p>
            </div>

            <div className="detail-section-card">
              <h2 className="detail-card-title">Challenges &amp; Technical Solutions</h2>
              <div className="challenges-list">
                {project.challenges.map((item, idx) => (
                  <div key={idx} className="challenge-item">
                    <h3 className="challenge-heading">Challenge: {item.challenge}</h3>
                    <p className="solution-text">Solution: {item.solution}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <aside className="detail-sidebar">
            <div className="detail-section-card">
              <h2 className="detail-card-title">Tech Stack</h2>
              <div className="tag-list">
                {project.techStack.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-section-card">
              <h2 className="detail-card-title">Quick Navigation</h2>
              <Link href="/#projects" className="btn btn-secondary full-width">
                &larr; Back to All Projects
              </Link>
            </div>
          </aside>
        </div>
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
