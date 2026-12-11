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
  slug: string;
  title: string;
  subtitle: string;
  category: "Android" | "Architecture" | "Tools";
  description: string;
  overview: string;
  problemStatement: string;
  features: string[];
  techStack: string[];
  architecture: string;
  challenges: { challenge: string; solution: string }[];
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
      slug: "pulsepay-android",
      title: "PulsePay Android",
      subtitle: "Modern Expense & UPI Tracker",
      category: "Android",
      description:
        "A sleek Jetpack Compose personal finance app with biometric lock, real-time spending analytics, categorized budgets, and encrypted local storage.",
      overview:
        "PulsePay Android is a native mobile finance application engineered for privacy-conscious users needing quick expense tracking, monthly budget insights, and secure transactions. Built with modern Android Jetpack libraries, it provides smooth Material 3 animations and instantaneous local database persistence.",
      problemStatement:
        "Existing finance apps often require mandatory cloud syncs and present heavy latency during quick daily logging. Users need a privacy-first, biometric-secured expense recorder that works seamlessly offline and presents clear analytics without clutter.",
      features: [
        "Biometric authentication (Fingerprint & Face Lock) via Android Biometric API",
        "Interactive expense & income visual graphs powered by Compose Canvas",
        "Encrypted local data storage utilizing SQLCipher & Room Database",
        "Automated SMS transaction parsing for instantaneous expense entries",
        "Custom monthly budget goals with local push notifications",
      ],
      techStack: ["Kotlin", "Jetpack Compose", "Room", "Hilt", "Biometric API"],
      architecture:
        "Follows MVVM + Clean Architecture principles separated into presentation, domain, and data layers. UI state is exposed via StateFlow and managed deterministically through Hilt ViewModels.",
      challenges: [
        {
          challenge: "Ensuring zero frame drops when rendering complex real-time expense charts.",
          solution: "Utilized Compose Canvas hardware acceleration and pre-calculated data points outside the UI recomposition scope.",
        },
        {
          challenge: "Securing sensitive local database files against unauthorized device access.",
          solution: "Integrated SQLCipher database encryption tied to hardware-backed Android KeyStore key generation.",
        },
      ],
      metrics: "100% Kotlin • Material 3",
      githubUrl: "https://github.com/adarshgupta",
      liveUrl: "https://github.com/adarshgupta",
    },
    {
      slug: "trackflow-sync",
      title: "TrackFlow Sync",
      subtitle: "Offline-First Task & Habit Manager",
      category: "Architecture",
      description:
        "Demonstrates Clean Architecture and MVI with conflict-free offline synchronization, custom Compose widgets, and reliable WorkManager scheduling.",
      overview:
        "TrackFlow Sync is an architectural blueprint and app for offline-first habit tracking. It guarantees continuous user operation regardless of connectivity state by deferring and merging network actions via persistent WorkManager queues.",
      problemStatement:
        "Mobile applications frequently crash or lose state when connection drops occur during data submission. TrackFlow Sync addresses connectivity fragility through guaranteed eventual consistency.",
      features: [
        "Unidirectional Data Flow (MVI) with explicit user Intent handling",
        "Conflict-free offline database sync using vector clock timestamps",
        "Home Screen Widgets built with Jetpack Glance",
        "Reliable background periodic sync executing via WorkManager",
      ],
      techStack: ["Clean Architecture", "MVI", "Coroutines", "WorkManager", "Glance"],
      architecture:
        "Modular Clean Architecture with dynamic feature modules. Utilizes MVI (Model-View-Intent) pattern for reactive, immutable state management.",
      challenges: [
        {
          challenge: "Managing multi-device sync conflicts without data loss.",
          solution: "Implemented last-write-wins with logical vector clocks and local fallback delta queues.",
        },
      ],
      metrics: "Multi-Module • Offline-First",
      githubUrl: "https://github.com/adarshgupta",
    },
    {
      slug: "streamcast-player",
      title: "StreamCast Player",
      subtitle: "Adaptive Media & Podcast Client",
      category: "Android",
      description:
        "High-performance audio/video streaming Android app powered by Media3 ExoPlayer with background playback service, picture-in-picture, and download queue.",
      overview:
        "StreamCast Player is a native media playback client delivering smooth background audio playback and video streaming using the Android Media3 suite. Features custom playback controls, offline caching, and automatic adaptive bitrate switching.",
      problemStatement:
        "Building robust media playback requires managing complex lifecycle events, foreground service notifications, state synchronization, and background audio focus changes across heterogeneous Android OS versions.",
      features: [
        "Seamless background audio playback via MediaSessionService",
        "Picture-in-Picture (PiP) mode support for continuous video watching",
        "Offline media downloading with download state persistence",
        "Custom ExoPlayer UI integration in Jetpack Compose",
      ],
      techStack: ["Media3", "ExoPlayer", "Kotlin Flow", "Paging 3", "Compose"],
      architecture:
        "Service-oriented Android architecture decoupling MediaSession player instances from Compose UI elements via StateFlow streams.",
      challenges: [
        {
          challenge: "Preventing memory leaks and unexpected playback stops on Android 14 background restrictions.",
          solution: "Implemented proper Media3 MediaSessionService lifecycle bindings and explicit foreground service type declarations.",
        },
      ],
      metrics: "60 FPS UI • PiP Support",
      githubUrl: "https://github.com/adarshgupta",
      liveUrl: "https://github.com/adarshgupta",
    },
    {
      slug: "netpulse-inspector",
      title: "NetPulse Inspector",
      subtitle: "Lightweight Android Network Logger SDK",
      category: "Tools",
      description:
        "Drop-in OkHttp interceptor and debug overlay for inspecting API payloads, latency metrics, and mock responses directly on Android test devices.",
      overview:
        "NetPulse Inspector is an open-source Android developer tool that injects an OkHttp interceptor to capture and display HTTP/HTTPS traffic directly within a floating overlay window, eliminating the need for proxy software during QA testing.",
      problemStatement:
        "Mobile QA testers and developers frequently lose time setting up desktop HTTP proxies like Charles or Fiddler. NetPulse provides instant on-device inspection without setup friction.",
      features: [
        "Zero-dependency OkHttp network logging interceptor",
        "Floating debug overlay UI displaying headers, body payload, and latency",
        "JSON syntax highlighting & response search",
        "Automatic stripping from production builds via Gradle no-op artifact",
      ],
      techStack: ["Kotlin", "OkHttp", "Gradle Plugin", "Coroutines"],
      architecture:
        "Modular library SDK architecture exposing an OkHttp Interceptor interface while maintaining an isolated UI layer.",
      challenges: [
        {
          challenge: "Avoiding memory overhead when logging large response payloads in memory.",
          solution: "Implemented streaming byte buffers with configurable response body truncation limits.",
        },
      ],
      metrics: "Debug SDK • Zero Prod Overhead",
      githubUrl: "https://github.com/adarshgupta",
    },
    {
      slug: "demo-ai-profile",
      title: "Demo AI Profile",
      subtitle: "Static Next.js Developer Portfolio",
      category: "Tools",
      description:
        "Fast, static-exported Next.js App Router developer portfolio with modular profile configuration, interactive project filters, and responsive UI.",
      overview:
        "Demo AI Profile is a personal portfolio template and implementation engineered for static hosting. Built with Next.js 14 App Router, TypeScript, and custom CSS design tokens for ultra-fast performance.",
      problemStatement:
        "Developer portfolios often suffer from bloated client bundles or rely on backend servers when static generation delivers better speed, security, and hosting cost efficiency.",
      features: [
        "100% Static HTML Export compatibility (output: 'export')",
        "Dynamic static dynamic parameter generation for project details pages",
        "Category filtering and dark developer aesthetic styling",
        "TypeScript strict mode and modular content configuration",
      ],
      techStack: ["Next.js", "TypeScript", "React", "Static Export"],
      architecture:
        "Next.js App Router static export architecture using centralized TypeScript data structures for zero-CMS dynamic renders.",
      challenges: [
        {
          challenge: "Supporting dynamic URL routes without dynamic server-side runtimes.",
          solution: "Utilized generateStaticParams to pre-render all project routes at compile time.",
        },
      ],
      metrics: "100% Static • App Router",
      githubUrl: "https://github.com/adarshg2300/demo_ai_project",
    },
  ] as ProjectItem[],
};
