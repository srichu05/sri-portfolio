# R Sri Charan Rao — AI/ML Engineering Portfolio

Personal portfolio and engineering case studies website for **R Sri Charan Rao**, an AI/ML Engineer specializing in Agentic AI, Multi-Agent Systems, Hybrid RAG Pipelines, and Production Machine Learning.

Built with **Astro 5**, **TypeScript**, and **Tailwind CSS 4**.

---

## Technical Positioning & Focus

- **Role:** AI/ML Engineer · Agentic AI Developer · Full-Stack AI Builder
- **Education:** B.E. in Artificial Intelligence & Machine Learning, Global Academy of Technology, Bengaluru (2023–Present, CGPA: 7.9/10.0)
- **Specializations:**
  - Multi-Agent Systems & Debate Topologies (LangGraph, Solver-Retriever-Judge graphs)
  - Hybrid RAG & Dense-Sparse Retrieval (FAISS, BGE Embeddings, BM25, PostgreSQL pgvector)
  - Deep Learning & Spatial Attention Networks (CNN + BiLSTM + Attention architectures)
  - Document Intelligence & Fast Inference (OCR, semantic chunking, Groq LLM inference)
  - Conversational Voice AI & Sub-5ms Query Latency (LangChain, Deepgram, ElevenLabs, FastAPI)

---

## Architecture & Technology Stack

- **Framework:** [Astro 5](https://astro.build) — High performance, static HTML output, island hydration.
- **Language:** [TypeScript](https://www.typescriptlang.org) — End-to-end typed data contracts and component props.
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com) via `@tailwindcss/vite` — Custom design tokens, dark technical palette, micro-interactions.
- **Typography:** Display (`Space Grotesk`), Body (`Source Sans 3` / `Manrope`), Monospace (`IBM Plex Mono`).
- **Icons & Graphics:** Inline accessible SVGs with semantic labels.
- **Animation & Motion:** CSS hardware-accelerated transitions with full `prefers-reduced-motion` compliance.

---

## Project Structure

```
├── public/
│   ├── favicon.svg              # Custom monogram SVG favicon
│   ├── robots.txt               # Search crawler directives
│   ├── resume/
│   │   └── Sri_Charan_Rao_Resume.pdf  # Generated verified PDF resume
│   └── images/                  # Project diagrams and asset placeholders
├── src/
│   ├── types/
│   │   └── index.ts             # Complete TypeScript schemas for all entities
│   ├── data/
│   │   ├── site.ts              # Personal info, headline, availability, coordinates
│   │   ├── projects.ts          # 4 core engineering projects & case studies
│   │   ├── experience.ts        # IEEE IAMPro internship & academic history
│   │   ├── capabilities.ts      # 5 categorized technical skill domains
│   │   ├── certifications.ts    # Oracle, IBM, NPTEL, Infosys credentials
│   │   └── achievements.ts      # Archive table and achievement registries
│   ├── components/
│   │   ├── layout/
│   │   │   ├── BaseLayout.astro # Global HTML document, progress bar, metadata
│   │   │   ├── SiteHeader.astro # Sticky navigation with monogram brand
│   │   │   └── SiteFooter.astro # Technical footer, links, back-to-top
│   │   ├── sections/
│   │   │   ├── HeroSection.astro         # Typographic hero & portrait placeholder
│   │   │   ├── ApproachSection.astro     # 3-phase methodology (Research, Engineer, Deploy)
│   │   │   ├── FeaturedProjects.astro    # Project cards & case study links
│   │   │   ├── AboutSection.astro        # Personal story, metrics & education
│   │   │   ├── ExperienceSection.astro   # Expandable experience cards & benchmarks
│   │   │   ├── StackSection.astro        # Categorized tech tools & frameworks
│   │   │   ├── ArchiveSection.astro      # Future-proof project table
│   │   │   ├── CertificationsSection.astro # Credentials gallery & empty registries
│   │   │   └── ContactSection.astro      # Email copy button, location & IST clock
│   │   ├── ui/
│   │   │   ├── SectionHeading.astro      # Numbered section headers
│   │   │   ├── ProjectCard.astro         # Modular case study card
│   │   │   └── TechBadge.astro           # Reusable technical badges
│   │   └── interactive/
│   │       └── ActiveNav.astro           # Fixed desktop section indicator
│   ├── pages/
│   │   ├── index.astro          # Landing page with all sections
│   │   ├── work/
│   │   │   └── [slug].astro     # Dynamic case study detail template
│   │   └── 404.astro            # Custom 404 error page
│   └── styles/
│       ├── global.css           # Design tokens, color system, noise overlay
│       └── portfolio.css        # Section layouts, accordions, and cards
├── CONTENT_COMPLETION_CHECKLIST.md  # Detailed checklist of items to populate
└── CONTENT_EDITING_GUIDE.md         # Guide explaining how to edit data files
```

---

## Local Setup & Development

```bash
# 1. Clone your repository
git clone https://github.com/srichu05/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Launch local development server
npm run dev

# Server runs at http://localhost:4321
```

---

## Production Verification & Build

```bash
# Run production build
npm run build

# Preview production build locally
npm run preview
```

---

## How to Edit Portfolio Content

All personal content is strictly decoupled from the presentation components.
See [CONTENT_EDITING_GUIDE.md](file:///c:/Users/R%20Raghavendra/Downloads/PROJECTS/portfolio/CONTENT_EDITING_GUIDE.md) and [CONTENT_COMPLETION_CHECKLIST.md](file:///c:/Users/R%20Raghavendra/Downloads/PROJECTS/portfolio/CONTENT_COMPLETION_CHECKLIST.md) for complete instructions.
