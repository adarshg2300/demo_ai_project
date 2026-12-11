"use client";

import React, { useState } from "react";
import { profileData, ProjectItem } from "@/data/profile";
import Link from "next/link";
import { ExternalLinkIcon, GithubIcon } from "./Icons";

type CategoryFilter = "All" | ProjectItem["category"];

const categories: CategoryFilter[] = ["All", "Android", "Architecture", "Tools"];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");

  const filteredProjects =
    activeCategory === "All"
      ? profileData.projects
      : profileData.projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">Featured Work</span>
            <h2 className="section-title">Android &amp; Engineering Projects</h2>
            <p className="section-subtitle">
              Selected apps, architecture showcases, and developer tools built with Kotlin and modern Android APIs.
            </p>
          </div>

          <div className="filter-group" role="tablist" aria-label="Filter projects by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${activeCategory === category ? "active" : ""}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.title} className="project-card">
              <div className="project-top">
                <span className="project-category">{project.category}</span>
                <span className="project-metrics">{project.metrics}</span>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
              <p className="project-description">{project.description}</p>

              <div className="tag-list">
                {project.techStack.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <Link
                  href={`/projects/${project.slug}`}
                  className="project-link accent-btn"
                >
                  <span>View Project</span>
                </Link>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  <GithubIcon size={16} />
                  <span>Source Code</span>
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link accent"
                  >
                    <ExternalLinkIcon size={15} />
                    <span>Preview</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
