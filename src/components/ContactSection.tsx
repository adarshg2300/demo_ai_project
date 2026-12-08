"use client";

import React, { useState } from "react";
import { profileData } from "@/data/profile";
import {
  CheckIcon,
  CopyIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from "./Icons";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-card">
          <div className="contact-glow" aria-hidden="true" />
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="contact-title">Let&apos;s build great software together.</h2>
          <p className="contact-description">
            Looking for a Software Engineer or Android Developer to build reliable mobile apps,
            modernize an existing Android codebase, or collaborate on a product? Reach out anytime.
          </p>

          <div className="contact-meta">
            <span className="meta-chip">
              <MapPinIcon size={15} />
              {profileData.location}
            </span>
            <span className="meta-chip">
              <span className="status-dot" />
              {profileData.availability}
            </span>
          </div>

          <div className="contact-actions">
            <a href={`mailto:${profileData.email}`} className="btn btn-primary">
              <MailIcon size={17} />
              <span>Send Email</span>
            </a>

            <button type="button" onClick={handleCopyEmail} className="btn btn-secondary">
              {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
              <span>{copied ? "Email Copied!" : profileData.email}</span>
            </button>
          </div>

          <div className="social-row">
            <a
              href={profileData.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <GithubIcon size={17} />
              <span>GitHub</span>
            </a>
            <a
              href={profileData.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
            >
              <LinkedinIcon size={17} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
