import { PROJECT_LINKS } from "../constants";
import bullmq from "../Logos/bullmq.png";
import portfolio from "../Logos/portfolio.png";

// Categories shown as filters on the Work page, in this order.
export const categories = ["Apps", "AI & Security", "Hardware & IoT", "Web & Backend"];

/**
 * status:     "production", "research" or "progress". Shown as a badge.
 * timeline:   when it was built, shown on the card and in the popup.
 * image:      a file in public/projects or an imported image. Leave it out to show `icon` on the accent colours.
 * icon:       a key of ICONS in components/ProjectCard.js.
 * accent:     two colours used for the card's glow and cover.
 * featured:   shown larger, at the top.
 * basedOn:    credit for projects that build on someone else's open-source work.
 */
export const projects = [
  {
    id: "untube",
    title: "UnTube",
    status: "production",
    timeline: "Dec 2026",
    tagline: "YouTube music and your own library in one native player.",
    category: "Apps",
    platforms: ["Android", "iOS", "macOS"],
    image: "/projects/untube.jpg",
    accent: ["#ec4899", "#3b82f6"],
    featured: true,
    description:
      "A cross-platform music and video player that brings YouTube and the songs you already own into one app. It runs without a server of its own: no accounts, no crash reports, no statistics.",
    highlights: [
      "Time-synced lyrics, a ten-band equalizer and endless radio",
      "Party mode plays the same song on every device on your Wi-Fi",
      "Native Mac app with colours that follow the cover art",
      "Trim any song and set it as a ringtone",
    ],
    technologies: ["Kotlin Multiplatform", "Compose", "Swift", "Rust", "FFmpeg"],
  },
  {
    id: "lyriclock",
    title: "LyricLock",
    status: "progress",
    timeline: "Dec 2026",
    tagline: "Your Mac as a living album cover, with lyrics word by word.",
    category: "Apps",
    platforms: ["macOS"],
    image: "/projects/lyriclock.jpg",
    accent: ["#a855f7", "#f97316"],
    featured: true,
    description:
      "A full-screen lyrics experience for macOS. Lyrics arrive word by word as they are sung, over a liquid backdrop made from the album art, while the edges of the screen glow to the beat.",
    highlights: [
      "Works with Apple Music, Spotify and YouTube Music",
      "Beat-reactive glow driven by a Core Audio tap, never the microphone",
      "Playback controls and a big clock on the same screen",
    ],
    technologies: ["Swift", "SwiftUI", "AppKit", "Core Audio", "Metal"],
  },
  {
    id: "drive-collab",
    title: "Drive Collab",
    status: "progress",
    timeline: "Dec 2026",
    tagline: "Every Google Drive you own, in one place.",
    category: "Apps",
    platforms: ["macOS", "Web"],
    image: "/projects/drive-collab.jpg",
    accent: ["#22d3ee", "#6366f1"],
    description:
      "Browse, search, preview and upload across any number of Google Drive accounts from a single interface. It ships as a Touch ID-locked Mac app and as a web app.",
    highlights: [
      "Search and recent files across every connected account",
      "Previews for images (HEIC too), video, audio, PDF and Google Docs",
      "Mac app stores accounts encrypted with AES-256-GCM, with the key in the Keychain",
      "Web app isolates each user's data with row-level security",
    ],
    technologies: ["Next.js", "TypeScript", "Electron", "Supabase", "Google Drive API"],
    repoUrl: PROJECT_LINKS.driveCollabCode,
  },
  {
    id: "confidential-guard",
    title: "Confidential Guard",
    status: "research",
    timeline: "Sep - Oct 2026",
    tagline: "Stops secrets from reaching your AI coding assistant.",
    category: "AI & Security",
    platforms: ["CLI", "Claude Code hook"],
    icon: "shield",
    accent: ["#10b981", "#0ea5e9"],
    stat: { value: "97.1%", label: "recall at 100% precision on 600 synthetic test prompts" },
    description:
      "A confidentiality guardrail for Claude Code. It checks each prompt before it is processed and decides to allow, redact, block or send it for review, telling real disclosure apart from harmless discussion.",
    highlights: [
      "Local rules settle the obvious cases without any network call",
      "Ambiguous prompts go to TypeSafe AI's Jev model for typed probabilities instead of prose",
      "Benchmarked against plain rules and an LLM classifier on a synthetic dataset",
    ],
    technologies: ["Python", "Claude Code Hooks", "Jev API"],
    repoUrl: PROJECT_LINKS.confidentialGuardCode,
  },
  {
    id: "tripper",
    title: "Tripper",
    status: "progress",
    timeline: "Dec 2026",
    tagline: "A round navigation display for motorcycles.",
    category: "Hardware & IoT",
    platforms: ["ESP32", "iOS"],
    image: "/projects/tripper.jpg",
    accent: ["#22c55e", "#eab308"],
    description:
      "Custom turn-by-turn navigation on a small round screen. The iPhone app plans the route and streams it over Bluetooth to an ESP32-S3, which draws turns, roundabouts and arrival time.",
    highlights: [
      "Own Bluetooth protocol for the route, nearby roads and roundabout exits",
      "Motorcycle routing and search from the iPhone app",
      "Display screens can be previewed on a computer, without the hardware",
      "A second firmware turns the same display into an animated bag charm",
    ],
    technologies: ["C++", "Arduino", "ESP32-S3", "Swift", "Core Bluetooth"],
  },
  {
    id: "watchbridge",
    title: "WatchBridge",
    status: "production",
    timeline: "Dec 2026",
    tagline: "A Samsung Galaxy Watch that works with an iPhone.",
    category: "Hardware & IoT",
    platforms: ["Wear OS", "iOS"],
    image: "/projects/watchbridge.jpg",
    accent: ["#8b5cf6", "#06b6d4"],
    description:
      "Galaxy Watches officially don't support the iPhone. This connects the two over Bluetooth Low Energy using Apple's own notification and media services, with an iPhone app I built to go with the watch side.",
    highlights: [
      "iPhone notifications, calls and music controls on the watch",
      "iPhone app for watch status, battery alerts and settings",
      "Syncs health data from the watch to Apple Health",
    ],
    technologies: ["Swift", "SwiftUI", "Kotlin", "Wear OS", "Bluetooth LE", "HealthKit"],
    basedOn: { name: "WatchBridge (MIT)", url: PROJECT_LINKS.watchBridgeOriginal },
  },
  {
    id: "my-room",
    title: "My Room",
    status: "progress",
    timeline: "Dec 2026",
    tagline: "An LED strip that listens to Siri, Alexa and the music.",
    category: "Hardware & IoT",
    platforms: ["iOS", "macOS", "ESP32"],
    icon: "lightbulb",
    accent: ["#f43f5e", "#f59e0b"],
    description:
      "Turns an ordinary Bluetooth LED strip into a smart light. An iPhone app controls it directly, and an ESP32 board joins Wi-Fi through Matter so Alexa can control it too.",
    highlights: [
      "Colours, scenes and effects, plus lighting that follows music",
      "Siri and Shortcuts support through App Intents",
      "Matter bridge with a round status display and wireless updates",
    ],
    technologies: ["Swift", "App Intents", "C++", "ESP32", "Matter", "Bluetooth LE"],
  },
  {
    id: "follow-leads",
    title: "Follow Leads",
    status: "progress",
    timeline: "Dec 2026",
    tagline: "A calling CRM that runs on one Google Sheet.",
    category: "Apps",
    platforms: ["Android"],
    icon: "phone",
    accent: ["#3b82f6", "#14b8a6"],
    description:
      "Two Android apps for a sales team: one for the admin, one for callers. Leads come from a Google Sheet, each gets three scheduled follow-up calls, and every result is saved back to the same sheet.",
    highlights: [
      "Shares new opportunities between active callers in turn",
      "Checks each reported result against the phone's call log",
      "Analytics and call activity for the admin",
    ],
    technologies: ["Kotlin", "Jetpack Compose", "Material 3", "Google Sheets API"],
  },
  {
    id: "mac-apps-store",
    title: "Mac Apps Store",
    status: "progress",
    timeline: "Dec 2026",
    tagline: "A storefront and licensing backend for my own apps.",
    category: "Web & Backend",
    platforms: ["Web"],
    image: "/projects/mac-apps-store.jpg",
    accent: ["#d946ef", "#6366f1"],
    description:
      "Everything needed to sell desktop apps independently: product pages with interactive demos, checkout, licence keys, device activation, signed downloads and an admin console.",
    highlights: [
      "One interface over Stripe, Razorpay, PayPal and Payoneer",
      "Ed25519-signed, device-bound licences that verify offline",
      "Refunds and disputes revoke licences automatically",
      "Local pricing in ₹ and $",
    ],
    technologies: ["Next.js", "TypeScript", "FastAPI", "Python", "Docker"],
  },
  {
    id: "reel-analyzer",
    title: "Reel Analyzer",
    status: "research",
    timeline: "Dec 2026",
    tagline: "Turns a reel into a reusable video template.",
    category: "AI & Security",
    platforms: ["Claude Code skill"],
    icon: "clapperboard",
    accent: ["#f97316", "#db2777"],
    description:
      "Give it a link to a short video and it measures the cuts, camera moves, on-screen text and beat, then rebuilds that structure as a FilmCraft template for your own footage.",
    highlights: [
      "Detects transitions, zooms, layouts, fonts and tempo",
      "Renders the result and checks it against the original, repairing it in a loop",
      "Reports exactly what still differs when a match isn't perfect",
    ],
    technologies: ["Python", "Claude Code", "FFmpeg", "FilmCraft"],
  },
  {
    id: "bullmq-dashboard",
    title: "BullMQ Dashboard",
    status: "production",
    timeline: "Oct 2024",
    tagline: "See and manage your job queues from the browser.",
    category: "Web & Backend",
    platforms: ["Web", "Docker"],
    image: bullmq,
    accent: ["#ef4444", "#6366f1"],
    description:
      "A web interface for monitoring and managing BullMQ queues, packaged as a Docker image so it can run next to any Redis instance.",
    highlights: ["Shows the state of jobs and queues at a glance", "Published on Docker Hub"],
    technologies: ["Node.js", "Redis", "Docker"],
    demoUrl: PROJECT_LINKS.bullmqDemo,
    demoLabel: "Docker Hub",
    repoUrl: PROJECT_LINKS.bullmqCode,
  },
  {
    id: "grpc-benchmark",
    title: "gRPC vs REST",
    status: "research",
    timeline: "Jun 2026",
    tagline: "A side-by-side latency benchmark.",
    category: "Web & Backend",
    platforms: ["Proof of concept"],
    icon: "gauge",
    accent: ["#0ea5e9", "#84cc16"],
    description:
      "The same user lookup served over REST and over gRPC, with a Python client that sends 10,000 requests to each and compares total time and average latency.",
    highlights: ["Shared Protocol Buffers contract between Node.js and Python"],
    technologies: ["Node.js", "Express", "gRPC", "Protocol Buffers", "Python"],
  },
  {
    id: "portfolio",
    title: "Portfolio Website",
    status: "production",
    timeline: "Dec 2024 - Present",
    tagline: "The site you are looking at.",
    category: "Web & Backend",
    platforms: ["Web"],
    image: portfolio,
    accent: ["#6366f1", "#a855f7"],
    description: "My personal portfolio, built with Next.js and Tailwind CSS and animated with Framer Motion.",
    highlights: [],
    technologies: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
    demoUrl: PROJECT_LINKS.portfolioDemo,
    demoLabel: "Visit site",
    repoUrl: PROJECT_LINKS.portfolioCode,
  },
];
