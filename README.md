# Nikhilendar Sai Tirupathi — Portfolio


[![Framework: Next.js 15+](https://img.shields.io/badge/Framework-Next.js%2015+-black?logo=next.js)](https://nextjs.org/)
[![UI: React 19 & TypeScript](https://img.shields.io/badge/UI-React%2019%20%7C%20TypeScript-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![Icons: Lucide React](https://img.shields.io/badge/Icons-Lucide%20React-f2c678)](https://lucide.dev/)
[![Design: Dark Glassmorphic](https://img.shields.io/badge/Design-Glassmorphism-5ee4d1.svg)](#-tech-stack--architecture)

The official engineering portfolio and project showcase of **Nikhilendar Sai Tirupathi** — Software Engineer, Full-Stack Developer, and AI Application Builder based in Hyderabad, India.

---

## 🌟 Overview

This portfolio presents a curated collection of production applications, AI systems, full-stack architectures, and product experiments. It emphasizes end-to-end problem solving: bridging intuitive user interfaces with robust backend services, structured relational databases, vector retrieval pipelines, and dependable AI workflows.

### 👤 Profile Summary
- **Role:** Software Engineer · Full-Stack Developer · AI Application Builder
- **Background:** B.Tech in Electrical and Electronics Engineering (Bharat Institute of Engineering and Technology, 2026, 7.8 CGPA) + NxtWave CCBP 4.0 Full-Stack Specialization
- **Core Focus:** Practical AI applications (RAG pipelines, vector search, LLM integrations), scalable web applications, transactional database systems, and Forward Deployed Engineering (FDE)

---

## 🚀 Key Featured Projects

### 1. [DocuChat — Multi-Tenant PDF RAG Platform](https://github.com/TNS119/DocuChat-1.0v)
- **Live Demo:** [docu-chat-tns.vercel.app](https://docu-chat-tns.vercel.app/)
- **Stack:** React 19, Python, FastAPI, Qdrant, MongoDB Atlas, Groq, Hugging Face, Modal, IBM Docling
- **Highlights:** Multi-tenant document intelligence with isolated user sessions, layout-aware PDF extraction via IBM Docling on Modal, Qdrant vector retrieval, Groq generation, JWT cookie authentication, and robust out-of-scope grounding guardrails to eliminate hallucinations.

### 2. [MILTRACK — Multi-Base Asset Management System](https://github.com/TNS119/MILTRACK)
- **Live Demo:** [miltrack-seven.vercel.app](https://miltrack-seven.vercel.app/)
- **Stack:** React.js, Node.js, Express.js, PostgreSQL, SQL CTEs, JWT, RBAC, Recharts
- **Highlights:** Enterprise-style inventory operations platform tracking equipment purchases, inter-base transfers, personnel assignments, and expenditures. Employs raw SQL Common Table Expressions for real-time stock computation, transactional integrity, and immutable audit logs.

### 3. [Kritunga Website — Hospitality Web Experience](https://github.com/TNS119/KritungaWebsite-)
- **Live Demo:** [kritunganlg.tns119.dpdns.org](https://kritunganlg.tns119.dpdns.org/)
- **Stack:** Next.js 14, TypeScript, Express, Prisma, Tailwind CSS
- **Highlights:** Hospitality web platform featuring interactive scrollytelling, reservation and ordering workflows, and decoupled microservice communication.

### Additional Showcase Projects
- **[PlacementGenie](https://github.com/TNS119/PlacementGenie):** AI-powered placement platform with resume parsing, Gemini semantic job matching, and candidate ranking.
- **[Nexora / VoiceLock AI](https://github.com/TNS119/Nexora):** Real-time conversational scam-call detection system.
- **[FormAloud](https://github.com/TNS119/FormAloud):** Telugu voice-driven structured form automation with Web Speech API and FastAPI.
- **[SnapTutor](https://github.com/TNS119/SnapTutor):** Multimodal AI vision educational tutor.
- **[AI Travel Guide](https://github.com/TNS119/AI_TRAVEL_GUIDE):** Context-aware itinerary generation and travel intelligence.
- **[AgenticAudit](https://github.com/TNS119/AgenticAudit):** AI-assisted automated code and document review.

---

## 🛠️ Tech Stack & Architecture

- **Framework:** [Next.js](https://nextjs.org/) (App Router architecture)
- **UI & State:** [React 19](https://react.dev/) (`"use client"` hooks, `useState`, `useEffect`, `useMemo`)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict type safety for projects, workflows, and media controls)
- **Icons:** [Lucide React](https://lucide.dev/) (`ArrowUpRight`, `RotateCcw`, `Volume2`, `VolumeX`)
- **Styling & Design System:**
  - Deep obsidian glassmorphism (`#090b10`) with multi-stop atmospheric gradients
  - Native CSS Custom Properties (`:root` tokens)
  - Responsive CSS Grid and Flexbox layouts with fluid scaling (`clamp()`)
  - Motion accessibility support via `@media (prefers-reduced-motion: reduce)`
- **Media Streaming:** Next.js static asset streaming (`public/assets/`) with H.264 video playback and instant poster fallback
- **Code Quality:** ESLint (`eslint-config-next`)

---

## 📂 Repository Structure

```
TNS_Portfolio/
├── app/
│   ├── globals.css          # Design system, glassmorphism tokens & responsive styles
│   ├── layout.tsx           # Root Next.js layout & global metadata
│   └── page.tsx             # Interactive portfolio client component
├── public/
│   └── assets/              # Hero video, preview cards, and fallback imagery
├── .gitignore               # Production Next.js & Node.js ignore rules
├── next-env.d.ts            # Next.js TypeScript declarations
├── package.json             # Scripts and dependencies (Next.js, React 19, Lucide)
├── tsconfig.json            # TypeScript configuration
└── README.md                # Primary repository documentation
```

---

## 💻 Local Development & Quickstart

### Prerequisites
- Node.js 18.18+ or 20+ installed
- npm, pnpm, or yarn

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### 3. Production Build & Linting
```bash
# Type check and build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)
This repository is pre-configured for zero-configuration deployment on **Vercel**:

1. Push your code to your GitHub repository.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Framework preset **Next.js** will be detected automatically.
5. Click **Deploy**.

---

## 📬 Connect with Me

- **LinkedIn:** [linkedin.com/in/t-nikhiendar-sai](https://www.linkedin.com/in/t-nikhiendar-sai/)
- **GitHub:** [github.com/TNS119](https://github.com/TNS119)
- **X (Twitter):** [x.com/TNS__25119](https://x.com/TNS__25119)
