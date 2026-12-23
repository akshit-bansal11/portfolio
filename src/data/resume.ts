/*
 * resume.ts
 * Built-in content of the /resume page: the one-page resume.
 * Written for ATS parsing: standard section names, one date format, no
 * first person, plain-text links. Inline text supports **bold** and
 * [label](url). DEFAULT_RESUME is the fallback when no edited revision is
 * stored (lib/resume/store.ts).
 */

export interface ResumeLink {
  label: string;
  href: string;
}

export interface ResumeEntry {
  title: string;
  link?: ResumeLink;
  dates?: string;
  subtitle?: string;
  location?: string;
  intro?: string;
  bullets?: string[];
}

export type ResumeSection =
  | { kind: "text"; heading: string; text: string }
  | { kind: "entries"; heading: string; entries: ResumeEntry[] }
  | { kind: "list"; heading: string; items: string[] }
  | { kind: "pairs"; heading: string; pairs: { label: string; value: string }[] };

export interface ResumeDocument {
  sections: ResumeSection[];
}

export interface ResumeHeader {
  name: string;
  title: string;
  location: string;
  links: ResumeLink[];
}

// Everything the page renders; the editor saves this shape to D1.
export interface ResumeContent {
  header: ResumeHeader;
  one: ResumeDocument;
}

const RESUME_HEADER: ResumeHeader = {
  name: "Akshit Bansal",
  title: "Software Engineer",
  location: "Bengaluru, India | Open to Remote",
  links: [
    { label: "+91 70092 50361", href: "tel:+917009250361" },
    { label: "er.akshitbansal11@gmail.com", href: "mailto:er.akshitbansal11@gmail.com" },
    { label: "akshitbansal.dev", href: "https://akshitbansal.dev" },
    {
      label: "linkedin.com/in/akshit-bansal11",
      href: "https://www.linkedin.com/in/akshit-bansal11",
    },
    { label: "github.com/akshit-bansal11", href: "https://github.com/akshit-bansal11" },
  ],
};

const gh = (repo: string): ResumeLink => ({
  label: `github.com/akshit-bansal11/${repo}`,
  href: `https://github.com/akshit-bansal11/${repo}`,
});

const KITELOOM_LINK: ResumeLink = { label: "kiteloom.com", href: "https://kiteloom.com" };
/* ------------------------------------------------------------------ */
/* One page                                                            */
/* ------------------------------------------------------------------ */

const RESUME_ONE_PAGE: ResumeDocument = {
  sections: [
    {
      kind: "text",
      heading: "Summary",
      text: "Software engineer owning production systems from architecture and strategy through delivery. As founding engineer at a stealth real-estate startup, leads architecture, roadmap and hiring for a 0-to-1 platform. Specializes in distributed real-time sync (Yjs CRDTs, WebSockets), in-browser compute (WebAssembly) and LLM systems on TypeScript, React, Next.js, Node.js and PostgreSQL.",
    },
    {
      kind: "entries",
      heading: "Experience",
      entries: [
        {
          title: "Stealth Startup",
          dates: "Jul 2026 – Present",
          subtitle: "Founding Engineer",
          location: "India",
          intro: "Early-stage real-estate startup backed by multiple Indian development groups",
          bullets: [
            "Own technical strategy and co-own the product roadmap with the founders, defining the system architecture, tech stack and infrastructure for a greenfield real-estate platform built 0-to-1.",
            "Lead engineering hiring and technical interviews, and mentor interns and junior engineers while staying hands-on.",
            "Hold end-to-end ownership of product design, frontend, backend, data modeling, CI/CD and cloud infrastructure, taking the platform from first commit to production.",
            "Architected 4 automated lead-capture pipelines ingesting 100+ leads/month from web forms, Meta and Google ads, offline campaigns and referrals into an RBAC-gated operations console, backed by schema-validated REST APIs with rate limiting.",
          ],
        },
        {
          title: "Trupeer",
          dates: "Jan 2026 – Jul 2026",
          subtitle: "Full-Stack Intern",
          location: "Bengaluru, India",
          intro:
            "AI video platform used by 50,000+ teams in 100+ countries, backed by RTP Global and Salesforce Ventures",
          bullets: [
            "Re-architected the 4-stage AI subtitle pipeline to run client-side (FFmpeg compiled to WebAssembly, ElevenLabs Scribe v2), cutting server compute cost by ~70% and expanding subtitle support to 90+ languages.",
            "Rebuilt the Chrome extension recorder on WebCodecs and chunked IndexedDB writes, ending data loss on 30+ minute recordings.",
            "Shipped an LLM-powered landing-page generator (Anthropic API) that turns a written brief into a branded page across 5 templates.",
            "Hardened authentication against OWASP A07 with rate limiting, short-lived JWTs, reCAPTCHA v3 and honeypot fields, and built the typed API client layer for the Next.js App Router rewrite.",
          ],
        },
      ],
    },
    {
      kind: "entries",
      heading: "Projects",
      entries: [
        {
          title: "Kiteloom",
          link: KITELOOM_LINK,
          subtitle: "Next.js, TypeScript, Yjs, WebSockets, Convex",
          bullets: [
            "Architected a 0-to-1 real-time collaborative infinite-canvas platform unifying whiteboarding, flowcharting and UI design, featuring shape-to-CSS code generation and checkpoint-based state rollback.",
            "Engineered conflict-free distributed editing using Yjs CRDTs over a custom Node.js WebSocket sync server, implementing the Yjs awareness protocol for live cursors and presence, ephemeral in-memory room lifecycles, and local-first persistence via IndexedDB.",
            "Designed a Convex backend with role-based access control across boards, members, invites, revocable share links, version history and threaded comments. Enforced per-endpoint rate limiting and audit logging, and validated authorization boundaries against IDOR exploits with Playwright E2E test suites.",
            "Developed AI agents that participate as first-class CRDT peers, co-editing boards concurrently with users to generate diagrams and UI layouts from prompts and restyle or reorganize existing content.",
          ],
        },
        {
          title: "Edgepad",
          link: gh("edgepad"),
          subtitle: "Kotlin, C#, .NET, Swift, Bluetooth RFCOMM",
          bullets: [
            "Built an open-source Android app that turns a phone into a laptop trackpad, keyboard, Xbox gamepad, media remote and pen: 100+ GitHub stars, 12 forks, 2,600+ downloads across 29 releases, 25 merged PRs.",
            "Shipped native host apps for Windows (.NET), macOS (Swift) and Linux (BlueZ, uinput) over a single versioned binary protocol on Bluetooth RFCOMM, with variable-length 2–258-byte frames and pointer-move coalescing.",
            "Implemented multi-device support with trust-on-first-use (TOFU) pairing: trusted phones persist, a single active controller holds the session, and a takeover locks out the previous device for 30 seconds.",
            "Built bidirectional text and image clipboard sync, multi-finger and drawn-shape gestures, and a macro deck that launches apps, files and URLs from a host-owned action table, so a paired phone can never redirect a macro.",
          ],
        },
        {
          title: "Flick",
          link: gh("flick"),
          subtitle: "Rust, Tauri, React, TypeScript",
          bullets: [
            "Built a keyboard-first Windows launcher as a 7-crate Rust workspace on Tauri, with 5 modes (open, commands, calc, ask, projects) behind single-character prefixes.",
            "Achieved 4.7 ms p95 file search across 305K indexed paths (25 ms budget), 0.25 ms command matching across 2,000 apps and 0–1 ms launch latency, with typo-tolerant fuzzy matching and frecency ranking on a 7-day half-life.",
            "Integrated bring-your-own-model AI across 8 providers (Ollama, LM Studio, llama.cpp, OpenRouter, Anthropic, OpenAI and more) with automatic failover on errors, HTTP 429 and 5xx responses, and API keys stored write-only in Windows Credential Manager.",
          ],
        },
      ],
    },
    {
      kind: "pairs",
      heading: "Skills",
      pairs: [
        {
          label: "Languages",
          value: "TypeScript, JavaScript, Python, SQL, HTML, CSS, Rust, Kotlin, C#, Swift",
        },
        {
          label: "Frameworks & Data",
          value:
            "React, Next.js, Node.js, Express, PostgreSQL, Redis, MongoDB, Convex, WebAssembly",
        },
        {
          label: "AI",
          value:
            "LLM APIs (Anthropic, Gemini, OpenRouter) with failover, AI agents, Ollama, llama.cpp, ElevenLabs, MCP, Claude Code",
        },
        {
          label: "System Design",
          value:
            "REST API design, caching, Redis rate limiting, load balancing, real-time sync (WebSockets, CRDTs), RBAC, binary protocols",
        },
        {
          label: "Infra & DevOps",
          value: "Docker, Kubernetes, CI/CD (GitHub Actions), Vercel, Cloudflare, Sentry, PostHog",
        },
        {
          label: "Security & Testing",
          value: "OAuth, JWT, 2FA, AES-GCM, Argon2; Vitest, Playwright, React Testing Library",
        },
        {
          label: "Certifications",
          value: "HackerRank Certified in JavaScript, SQL, CSS, React and Node.js",
        },
      ],
    },
    {
      kind: "entries",
      heading: "Education",
      entries: [
        {
          title: "B.Tech, Computer Science and Engineering",
          dates: "Aug 2022 – Jun 2026",
          subtitle: "GZSCCET, Maharaja Ranjit Singh Punjab Technical University",
        },
      ],
    },
  ],
};

export const DEFAULT_RESUME: ResumeContent = {
  header: RESUME_HEADER,
  one: RESUME_ONE_PAGE,
};
