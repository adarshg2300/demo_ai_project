import type { Metadata } from "next";
import { profileData } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profileData.name} | ${profileData.title}`,
  description: profileData.tagline,
  keywords: [
    "Krishna Mohan Singh",
    "Software Engineer",
    "Android Developer",
    "Kotlin",
    "Jetpack Compose",
    "Mobile App Developer",
    "Portfolio",
  ],
  authors: [{ name: profileData.name }],
  openGraph: {
    title: `${profileData.name} | ${profileData.title}`,
    description: profileData.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
