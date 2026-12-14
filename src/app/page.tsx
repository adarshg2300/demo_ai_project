import React from "react";
import Link from "next/link";
import { profileData } from "@/data/profile";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import {
  AndroidIcon,
  ArrowRightIcon,
  CodeIcon,
  CpuIcon,
  DatabaseIcon,
  GithubIcon,
  LayersIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from "@/components/Icons";

export const dynamic = "force-static";

function getHighlightIcon(id: string) {
  switch (id) {
    case "android":
      return <AndroidIcon size={22} />;
    case "architecture":
      return <LayersIcon size={22} />;
    case "data":
      return <DatabaseIcon size={22} />;
    case "performance":
      return <CpuIcon size={22} />;
    default:
      return <CodeIcon size={22} />;
  }
}

export default function HomePage() {
  return (
    <div id="top" className="page-shell">
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-orb bg-orb-green" aria-hidden="true" />
      <div className="bg-orb bg-orb-cyan" aria-hidden="true" />

      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="status-badge">
                <span className="status-dot" />
                <span>{profileData.availability}</span>
              </div>

              <h1 className="hero-title">
                Hi, I&apos;m <span className="text-gradient">{profileData.name}</span>
              </h1>

              <p className="hero-role">
                <AndroidIcon size={20} className="role-icon" />
                <span>{profileData.title}</span>
              </p>

              <p className="hero-tagline">{profileData.tagline}</p>

              <div className="hero-actions">
                <Link href="/projects" className="btn btn-primary">
                  <span>View Projects</span>
                  <ArrowRightIcon size={16} />
                </Link>
                <a href="#contact" className="btn btn-secondary">
                  <span>Contact Me</span>
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href={profileData.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-link"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon size={18} />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-link"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon size={18} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  className="icon-link"
                  aria-label="Email Adarsh Gupta"
                >
                  <MailIcon size={18} />
                  <span>Email</span>
                </a>
              </div>
            </div>

            {/* Right Profile Card + Kotlin Snippet */}
            <aside className="hero-card-wrap" aria-label="Developer Profile Card">
              <div className="profile-card profile-card-dark">
                <div className="profile-card-header">
                  <div className="avatar-ring">
                    <div className="avatar-inner">{profileData.initials}</div>
                  </div>
                  <div className="profile-identity">
                    <h2 className="profile-name">{profileData.name}</h2>
                    <p className="profile-role">{profileData.title}</p>
                    <p className="profile-location">
                      <MapPinIcon size={14} />
                      <span>{profileData.location}</span>
                    </p>
                  </div>
                </div>

                <div className="code-window" aria-label="Kotlin Profile Summary">
                  <div className="code-window-bar">
                    <span className="window-dot red" />
                    <span className="window-dot yellow" />
                    <span className="window-dot green" />
                    <span className="code-filename">AdarshProfile.kt</span>
                  </div>
                  <pre className="code-block">
                    <code>
                      <span className="tok-kw">data class</span>{" "}
                      <span className="tok-type">Engineer</span>(
                      {"\n"}  <span className="tok-prop">name</span> ={" "}
                      <span className="tok-str">&quot;Adarsh Gupta&quot;</span>,
                      {"\n"}  <span className="tok-prop">role</span> ={" "}
                      <span className="tok-str">&quot;Software &amp; Android Engineer&quot;</span>,
                      {"\n"}  <span className="tok-prop">stack</span> ={" "}
                      <span className="tok-fn">listOf</span>(
                      {"\n"}    <span className="tok-str">&quot;Kotlin&quot;</span>,{" "}
                      <span className="tok-str">&quot;Jetpack Compose&quot;</span>,
                      {"\n"}    <span className="tok-str">&quot;Clean Architecture&quot;</span>,{" "}
                      <span className="tok-str">&quot;Hilt&quot;</span>
                      {"\n"}  ),
                      {"\n"}  <span className="tok-prop">focus</span> ={" "}
                      <span className="tok-str">&quot;Fast, Scalable Android Apps&quot;</span>
                      {"\n"})
                    </code>
                  </pre>
                </div>

                <div className="stats-grid">
                  {profileData.about.stats.map((stat) => (
                    <div key={stat.label} className="stat-item">
                      <span className="stat-value">{stat.value}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* About & Core Focus Section */}
        <section id="about" className="section">
          <div className="container">
            <div className="about-layout">
              <div className="about-copy">
                <span className="section-eyebrow">About Me</span>
                <h2 className="section-title">{profileData.about.heading}</h2>
                {profileData.about.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="body-text">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="highlights-grid">
                {profileData.highlights.map((item) => (
                  <div key={item.id} className="highlight-card">
                    <div className="highlight-icon">{getHighlightIcon(item.id)}</div>
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-text">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Technical Skills Section */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Tech Stack</span>
              <h2 className="section-title">Skills &amp; Android Ecosystem</h2>
              <p className="section-subtitle">
                Tools, languages, and frameworks I use to architect, test, and ship high-quality mobile and software products.
              </p>
            </div>

            <div className="skills-grid">
              {profileData.skills.map((group) => (
                <div key={group.category} className="skill-card">
                  <h3 className="card-title">{group.category}</h3>
                  <p className="skill-desc">{group.description}</p>
                  <div className="pill-list">
                    {group.items.map((skill) => (
                      <span key={skill} className="skill-pill">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Timeline Section */}
        <section id="experience" className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Journey</span>
              <h2 className="section-title">Experience &amp; Engineering Focus</h2>
              <p className="section-subtitle">
                Building production Android applications, clean architectures, and dependable software systems.
              </p>
            </div>

            <div className="timeline">
              {profileData.experience.map((item) => (
                <article key={`${item.role}-${item.period}`} className="timeline-item">
                  <div className="timeline-marker" aria-hidden="true" />
                  <div className="timeline-card">
                    <div className="timeline-top">
                      <div>
                        <h3 className="timeline-role">{item.role}</h3>
                        <p className="timeline-org">
                          {item.organization} &bull; {item.location}
                        </p>
                      </div>
                      <span className="timeline-period">{item.period}</span>
                    </div>

                    <p className="timeline-summary">{item.summary}</p>

                    <ul className="timeline-highlights">
                      {item.highlights.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Filterable Projects Section */}
        <ProjectsSection />

        {/* Contact Section */}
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
