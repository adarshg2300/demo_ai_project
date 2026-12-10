import Link from "next/link";
import { profileData } from "@/data/profile";

export default function NotFound() {
  return (
    <main className="not-found-shell">
      <div className="bg-grid" aria-hidden="true" />
      <div className="not-found-card">
        <span className="section-eyebrow">Error 404</span>
        <h1 className="not-found-title">Page Not Found</h1>
        <p className="not-found-text">
          The page you are looking for doesn&apos;t exist. Return to {profileData.name}&apos;s
          profile.
        </p>
        <Link href="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </main>
  );
}
