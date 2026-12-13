# Dorian Moy — Fullstack Developer

> French Fullstack Developer. Proficient with TypeScript-based stacks and Web3.

- Website: https://dorianmoy.fr
- Email: contact@dorianmoy.fr
- GitHub: https://github.com/Croos3r
- LinkedIn: https://www.linkedin.com/in/dorian-moy/

## About me

Hello, I am Dorian "Crooser" Moy, a french Fullstack Developer. I currently work as Web Development Tools Engineer at Balyo, and I graduated from Epitech (Master, August 2026), where I was also a Teaching Assistant.

I am mostly proficient with TypeScript-based stacks but I can also work with C/C++, Python, Java and Rust.

Lastly, if you cannot find me in front of my desk, I am probably in the nearest EDM festival or club dancing Hakken.

## Experience

### Web Development Tools Engineer at Balyo (Sep 2026 to present, current)

Arcueil, France. Full-time. Development of an ecosystem of complex internal tools for teams from sales to operations, from project specification generators to project follow-up.

- Stack: TypeScript, Deno, Hono, React, Postgres, GitLab, Rust

### Teaching Assistant (APE) at Epitech (Aug 2025 to Aug 2026)

Paris, France. Supporting 1st to 3rd year students on their projects. The role became more technical in later missions.

### Frontend Developer at Thales LAS (Feb 2024 to Jun 2024)

Massy, France. Internship. Rewrite of a cross-cutting component shared across several company projects.

### Fullstack Developer at Zozio (Jul 2022 to Dec 2022)

Paris, France. Internship. Second version of the web interface and new backend features for the main product.

- Stack: TypeScript, React, Express, Python, Redis, MongoDB, MySQL

### Fullstack Developer, self-employed (2019 to present)

Remote. Freelance. Fullstack websites and applications for B2B and B2C clients, from Web2 to Web3.

## Competencies

### Languages
- TypeScript — daily
- Python — shipped
- Java — shipped
- C/C++ — shipped
- Rust — daily
- Haskell — shipped
- Go — learning

### Frontend
- React — daily
- Vue — shipped
- Next.js — daily
- React-Native — shipped
- Tailwind — daily
- Leptos — learning
- TanStack Start — learning

### Backend
- NestJS — shipped
- Hono — daily
- Postgres — daily
- MySQL — shipped
- MongoDB — shipped
- Redis — shipped
- gRPC — shipped

### Tools
- Docker — daily
- Git — daily
- Linux — daily
- Claude Code — daily
- opencode — daily
- Jenkins — shipped
- Dokploy — daily

## Projects

### Student Repo Checker — Epitech (2026)

Automated checking and plagiarism detection for student GitHub repositories.

A platform that checks student projects automatically. It scans each repository with ripgrep and the git metadata to verify project rules, and analyzes contributor activity with git log, git blame and the GitHub API. A plagiarism pipeline compares submissions with JPlag, with MOSS as a complement, for C, C++, Python and Rust. Checks run as background jobs in a queue, so whole classes can be processed at the same time. It has scanned more than 15,000 repositories against 15 rules, from git history to the actual codebase. Sole developer, from design to deployment.

- Stack: Adonis, React, TypeScript, BullMQ, Redis, Postgres, JPlag, MOSS, GitHub API, Claude Code, opencode

### remcontrol (2026)

A Rust server on your PC plus a React Native app that turns your phone into a secure trackpad and keyboard over the LAN.

The phone acts as a trackpad and keyboard; a Rust WebSocket server on the PC injects the input events on Linux/X11 and Windows. Connect by scanning a QR code, picking the server from the mDNS list, or entering the details manually. One-finger pan moves the pointer, taps click, two-finger gestures scroll and right-click, and a bottom toolbar exposes the keyboard, arrow keys and speed presets. Every connection runs a PSK-ECDH handshake that derives ChaCha20-Poly1305 session keys from the pairing token, so all input traffic is encrypted and replay-protected, and the token lives in the OS keychain rather than plain app storage.

- Stack: Rust, React-Native, WebSocket, Bluetooth, Claude Code, opencode
- Link: https://github.com/Croos3r/remcontrol

### dj-track-organizer (2026)

Dependency-free command-line tools, packaged as Claude skills, for keeping a music / DJ library tidy end to end.

Four small CLI tools that run in sequence: normalize filenames to one consistent 'Artist - Title (Mix)' scheme, write the clean names back into the file tags for WAV/MP3/AIFF without re-encoding, relink the renamed files inside a Rekordbox collection while preserving cues, beatgrids and playlists, and move duplicates aside. Everything is dry-run by default with a rollback CSV, the Rekordbox step always backs up master.db before writing, and the dedup tool moves extras rather than deleting them. Each tool is a self-contained skill Claude triggers when you ask it to organise, tag, sync or dedup a library.

- Stack: Python, Rekordbox, Claude Code
- Link: https://github.com/Croos3r/dj-track-organizer

### dorianmoy.fr (2026)

A simple portfolio for my personal use, the one you're currently browsing.

The site you're looking at right now. A neovim-flavoured Vue 3 single-page app: container-query responsive, themed light/dark/system, fully bilingual (EN/FR) and driven by keyboard motions if you like that sort of thing.

- Stack: Vue, TypeScript, Tailwind, Claude Code
- Link: https://dorianmoy.fr

### Sorting algorithm visualizer (2026)

A pure-Rust visualizer for classic sorting algorithms, rendered with raylib bindings.

A small native app that animates how different sorting algorithms move data around. Bubble, insertion, selection, quick, merge, heap, radix and a few weirder ones, all running side-by-side or one at a time on a tunable input size and speed. Pure Rust on top of the raylib bindings, no engine, no GC pauses, just bars and frames.

- Stack: Rust, Raylib

### pigeactive.fr — Freelance (2025)

A simple and efficient SaaS tool to allow french real estate agents to find and manage their leads.

Built for independent agents who used to chase leads across half a dozen listing sites and spreadsheets. Pigeactive aggregates new listings, scores them, and routes the promising ones into a single inbox with one-click contact templates.

- Stack: Adonis, TypeScript, Postgres, Tailwind, Docker, Claude Code

### app.bedrock.im — School project (2025)

My End of Studies project, an all-in-one suite for managing your personal and professional documents. The next decentralized and confidential Office 365/Google Suite.

A full drive for personal and professional files: upload, organize, share and collaborate on documents, images, videos, notes and more, with previews and editing for the formats that matter. End-to-end encrypted, decentralized at the storage layer so no single provider holds the data.

- Stack: Next.js, TypeScript, Python, Solidity, Tailwind, thirdweb, Aleph.cloud, ENS, Docker, Claude Code

### Scroll indexer — Freelance (2025)

A high-throughput blockchain indexer for Scroll, written in Rust, for the Cryptio crypto-accounting platform.

Built for Cryptio, a crypto-accounting platform that needs reliable on-chain data to reconcile client portfolios. The indexer ingests Scroll's full history, normalizes transactions, traces and logs into the shape Cryptio's pipelines consume, and keeps up with the chain head in real time. Written in Rust for the performance and the guarantees the type system gives around concurrent state.

- Stack: Rust, Scroll

### libertai.io — Freelance (2024)

The LibertAI website, explaining the project and its goals.

Marketing site for LibertAI, an open and decentralized AI platform. Static-ish Next.js build focused on quick edits, smooth landing-page animations, and a no-tracking footprint.

- Stack: Vue, TypeScript, Tailwind
- Link: https://libertai.io

### Schema-driven HMI — Thales Internship (2024)

A brand-new HMI for a Thales transversal component, generating forms from XML Schemas of military communication protocols.

Thales has dozens of military communication protocols, each formally specified as an XML Schema. Operators need to fill those messages by hand, fast, and without ambiguity. The HMI parses any XSD on the fly, derives a JSON intermediate representation, and renders a typed, validated React form for it. Adding support for a new protocol no longer means writing a new screen, just dropping in its schema.

- Stack: React, TypeScript

### Observer, Comprendre, Agir — Freelance (2024)

A mobile guide for the security guards of the Paris Olympic Games, helping them understand, analyze and respond to threats from weak to critical.

Built ahead of the Paris Olympics for the private security staff deployed across venues. The app is a stylized list of files, organized by threat severity from weak to critical, that operators can browse in the field. Each file walks through how to observe the situation, comprehend what is actually happening, and act with the right response, supported by visuals.

- Stack: React-Native, TypeScript

### bedrock.im — 72h Hackathon Winner (2023)

The first iteration of my End of Studies project, a confidential and decentralized version of Notion/Obsidian.

Built in 72 hours during a hackathon and shipped to a working demo. Markdown-based note-taking with a block editor, end-to-end encryption, and decentralized sync between devices. Won first place and became the foundation for the full bedrock.im suite.

- Stack: React, TypeScript, Vite, Tailwind
- Link: https://old.bedrock.im

### Area — School project (2023)

Mobile and web fullstack application that automates communications and tasks between internet services.

An IFTTT/Zapier clone built from scratch as an Epitech team project. Users wire "actions" from one service (a new GitHub issue, a Discord message) to "reactions" on another (an email, a calendar event). Web client, Flutter mobile client, and a NestJS backend with an extensible service-plugin system.

- Stack: NestJS, TypeScript, Next.js, Flutter, Dart, Go, gRPC, Docker, Postgres
- Link: https://github.com/RezaRahemtola/Area

### GlaDOS — School project (2023)

A high-level, bytecode-interpreted language built entirely in pure Haskell, with custom parsing, bytecode, virtual machine, package system and closures.

End-to-end implementation of a small programming language, written in pure Haskell. Custom parser, custom bytecode instruction set, custom virtual machine to execute it, with a package system for splitting programs across modules and proper closure handling so functions can capture and carry their lexical environment. Every layer hand-rolled, no third-party runtime or VM borrowed.

- Stack: Haskell

### Trombiday — School project (2023)

A small mobile application featuring a customisable dashboard composed of different widgets based on your geolocation.

A widget-based homescreen for your phone: weather, transit, local news, anything tied to where you are at that moment. Drag-and-drop layout, offline-friendly data sync, and a clean widget API so new widget types are easy to add.

- Stack: NestJS, React-Native, TypeScript, Docker, Postgres
- Link: https://github.com/RezaRahemtola/Survivor

### IoT battery analysis — Zozio Internship (2022)

A predictive tool that mines battery logs to anticipate when IoT devices deployed across a site are about to die.

Zozio's hardware tracks thousands of battery-powered IoT devices in industrial sites. Replacing them reactively means downtime; replacing them too early wastes money. The tool pulls years of battery telemetry from the production Postgres, models per-device discharge curves, and flags the devices likely to die within the next few weeks so field teams can schedule replacements in a single sweep. A lot of the work went into making the SQL fast enough that the whole site can be analyzed in seconds rather than hours.

- Stack: Python, Postgres

### Core platform maintenance — Zozio Internship (2022)

Day-to-day maintenance and feature work on Zozio's core backend, plus tightening up the CI/CD around it.

Worked across the Express/JavaScript backend that powers Zozio's real-time tracking platform: bug fixes, small features, Redis-backed performance improvements, and Docker-ization of the dev environment. Also took a pass at the GitLab pipelines so test + build + deploy stopped being a manual ritual.

- Stack: Express, JavaScript, Redis, Docker, GitLab CI

### Legacy UI migration — Zozio Internship (2022)

Incremental migration of the old PHP/JS UI to React + TypeScript components, embedded via iframes so users could move over without a big-bang rewrite.

The legacy interface was a sprawling PHP/JS app that couldn't be rewritten in one shot without taking the product offline. Instead, each modernized screen was built as a standalone React + TypeScript component and embedded into the legacy shell through an iframe, with a tiny postMessage bridge for navigation and auth. Users got a steadily better experience while the rest of the app kept working, and the team could replace the legacy screens one at a time.

- Stack: React, TypeScript

### Hermes — Freelance (2020)

A homegrown anticheat for a Minecraft server I co-founded, written in Java with a MySQL store and RabbitMQ messaging.

From my early Minecraft-freelance years, Hermes was a simple but practical server-side anticheat for one of the Minecraft servers I co-founded. It caught 6 distinct flying techniques, 3 different speed exploits, and over 10 miscellaneous cheats (reach, kill-aura variants, fast-place, no-fall, and friends). Java for the in-server checks, MySQL for the violation log, and RabbitMQ to fan out detection events to the rest of the network.

- Stack: Java, MySQL, RabbitMQ

### DracoJump — Freelance (2020)

A fully configurable double-jump mechanic plugin with scriptable animations, built for an external Minecraft client.

Commissioned by an external Minecraft server owner who wanted a polished, configurable double-jump feel. The plugin exposes every knob (jump height, cooldown, recharge mode, per-permission tuning) and ships a small scripting layer for the in-air animations so server admins can author their own particle / sound / motion sequences without touching code. MongoDB powers the cosmetics shop on top: players buy custom double-jump animations, and the store records each transaction and tracks which cosmetics a player owns and has currently equipped.

- Stack: Java, MongoDB
