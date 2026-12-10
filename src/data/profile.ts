export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  subtitle: string;
  category: "Android" | "Architecture" | "Tools";
  description: string;
  techStack: string[];
  metrics: string;
  githubUrl: string;
  liveUrl?: string;
}

export const profileData = {
  name: "Krishna Mohan Singh",
  initials: "KMS",
  title: "Software Engineer & Android Developer",
  tagline:
    "Crafting fast, reliable, and user-centric Android applications with Kotlin, Jetpack Compose, and scalable software architecture.",
  availability: "Open to Software & Android Engineering Roles",
  location: "India",
  email: "krishna.singh@example.com",
  social: {
    github: "https://github.com/adarshg2300",
    linkedin: "https://linkedin.com/in/krishnamohansingh",
    twitter: "https://x.com/krishnamohansingh",
  },
  about: {
    heading: "Engineering mobile experiences that feel effortless.",
    paragraphs: [
      "I am Krishna Mohan Singh, a Software Engineer specializing in native Android development. I focus on building responsive, maintainable, and production-grade mobile applications that solve real user problems at scale.",
      "From modern declarative UIs in Jetpack Compose to offline-first data layers, background sync, and clean modular architectures, I care deeply about code quality, app performance, and thoughtful user experiences.",
    ],
    stats: [
      { value: "Kotlin", label: "Primary Language" },
      { value: "Compose", label: "Modern Android UI" },
      { value: "Clean Arch", label: "MVVM / MVI Systems" },
      { value: "99.9%", label: "Crash-Free Focus" },
    ],
  },
  highlights: [
    {
      id: "android",
      title: "Native Android UI",
      description:
        "Building smooth, adaptive Material 3 interfaces with Jetpack Compose, custom animations, and accessibility best practices.",
    },
    {
      id: "architecture",
      title: "Scalable Architecture",
      description:
        "Designing testable multi-module codebases using Clean Architecture, MVVM/MVI, Hilt dependency injection, and unidirectional data flow.",
    },
    {
      id: "data",
      title: "Offline-First & APIs",
      description:
        "Integrating REST/GraphQL backends with Retrofit, Room persistence, Coroutines, StateFlow, and reliable WorkManager background sync.",
    },
    {
      id: "performance",
      title: "Performance & Quality",
      description:
        "Optimizing cold startup time, memory usage, and frame rendering with Baseline Profiles, Macrobenchmark, and automated CI pipelines.",
    },
  ],
  skills: [
    {
      category: "Languages",
      description: "Core programming languages for mobile and software engineering.",
      items: ["Kotlin", "Java", "TypeScript", "SQL", "XML", "C++"],
    },
    {
      category: "Android & Jetpack",
      description: "Modern Android SDK and Jetpack ecosystem.",
      items: [
        "Jetpack Compose",
        "Material 3",
        "Coroutines & Flow",
        "Room Database",
        "Navigation Compose",
        "WorkManager",
        "Paging 3",
        "Media3 / ExoPlayer",
      ],
    },
    {
      category: "Architecture & Testing",
      description: "Patterns and frameworks for maintainable apps.",
      items: [
        "Clean Architecture",
        "MVVM / MVI",
        "Hilt & Dagger",
        "Modularization",
        "JUnit 5",
        "MockK",
        "Espresso & Compose UI Test",
      ],
    },
    {
      category: "Cloud, Tools & DevOps",
      description: "Networking, analytics, build systems, and shipping.",
      items: [
        "Retrofit & OkHttp",
        "Firebase (Auth, FCM, Crashlytics)",
        "REST & GraphQL",
        "Gradle Kotlin DSL",
        "Git & GitHub Actions",
        "Google Play Console",
        "Android Profiler",
      ],
    },
  ] as SkillGroup[],
  experience: [
    {
      role: "Software Engineer — Android",
      organization: "Product Engineering Team",
      period: "2024 — Present",
      location: "India",
      summary:
        "Leading feature development and architectural modernization for consumer-facing Android applications.",
      highlights: [
        "Migrated legacy XML screens to Jetpack Compose with Material 3, cutting UI boilerplate and improving iteration speed.",
        "Implemented offline-first caching with Room + StateFlow and background synchronization via WorkManager.",
        "Reduced cold app startup latency using Baseline Profiles, lazy DI initialization, and startup profiling.",
      ],
    },
    {
      role: "Android Developer",
      organization: "Mobile App Development",
      period: "2022 — 2024",
      location: "India",
      summary:
        "Built end-to-end native Android features, SDK integrations, and Play Store releases in Kotlin.",
      highlights: [
        "Engineered modular MVVM architecture with Hilt, Retrofit, and Coroutines for clean separation of concerns.",
        "Integrated Firebase Cloud Messaging, Crashlytics, and Remote Config for real-time engagement and monitoring.",
        "Collaborated closely with designers and backend engineers to ship pixel-accurate, accessible mobile flows.",
      ],
    },
    {
      role: "Software Engineering Projects & Open Source",
      organization: "Independent & Community",
      period: "2021 — 2022",
      location: "India",
      summary:
        "Focused on computer science fundamentals, DSA, full-stack web tooling, and native Android apps.",
      highlights: [
        "Built multiple Android utilities, REST API clients, and developer productivity tools in Kotlin and Java.",
        "Practiced clean code principles, unit testing, and automated builds using GitHub Actions.",
      ],
    },
  ] as ExperienceItem[],
  projects: [
    {
      title: "PulsePay Android",
      subtitle: "Modern Expense & UPI Tracker",
      category: "Android",
      description:
        "A sleek Jetpack Compose personal finance app with biometric lock, real-time spending analytics, categorized budgets, and encrypted local storage.",
      techStack: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Biometric API"],
      metrics: "100% Kotlin • Material 3",
      githubUrl: "https://github.com/adarshgupta",
      liveUrl: "https://github.com/adarshgupta",
    },
    {
      title: "TrackFlow Sync",
      subtitle: "Offline-First Task & Habit Manager",
      category: "Architecture",
      description:
        "Demonstrates Clean Architecture and MVI with conflict-free offline synchronization, custom Compose widgets, and reliable WorkManager scheduling.",
      techStack: ["Clean Architecture", "MVI", "Coroutines", "WorkManager", "Glance"],
      metrics: "Multi-Module • Offline-First",
      githubUrl: "https://github.com/adarshgupta",
    },
    {
      title: "StreamCast Player",
      subtitle: "Adaptive Media & Podcast Client",
      category: "Android",
      description:
        "High-performance audio/video streaming Android app powered by Media3 ExoPlayer with background playback service, picture-in-picture, and download queue.",
      techStack: ["Media3", "ExoPlayer", "Kotlin Flow", "Paging 3", "Compose"],
      metrics: "60 FPS UI • PiP Support",
      githubUrl: "https://github.com/adarshgupta",
      liveUrl: "https://github.com/adarshgupta",
    },
    {
      title: "NetPulse Inspector",
      subtitle: "Lightweight Android Network Logger SDK",
      category: "Tools",
      description:
        "Drop-in OkHttp interceptor and debug overlay for inspecting API payloads, latency metrics, and mock responses directly on Android test devices.",
      techStack: ["Kotlin", "OkHttp", "Gradle Plugin", "Coroutines"],
      metrics: "Debug SDK • Zero Prod Overhead",
      githubUrl: "https://github.com/adarshgupta",
    },
    {
      title: "Demo AI Profile",
      subtitle: "Static Next.js Developer Portfolio",
      category: "Tools",
      description:
        "Fast, static-exported Next.js App Router developer portfolio with modular profile configuration, interactive project filters, and responsive UI.",
      techStack: ["Next.js", "TypeScript", "React", "Static Export"],
      metrics: "100% Static • App Router",
      githubUrl: "https://github.com/adarshg2300/demo_ai_project",
    },
  ] as ProjectItem[],
};
