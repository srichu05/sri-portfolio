# Content Editing Guide for R Sri Charan Rao

Welcome to your AI/ML Engineering portfolio codebase. This site was engineered with **Astro 5**, **TypeScript**, and **Tailwind CSS 4**, designed around a **100% data-driven content architecture**.

You do not need to modify HTML or component templates to update your information. All content, projects, metrics, certifications, and links are managed through structured TypeScript files in `src/data/`.

---

## Quick Start: Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. View in browser
# Open http://localhost:4321
```

To create a production build:
```bash
npm run build
# Outputs static HTML, CSS, and JS into dist/
```

---

## Directory of Content Files

```
src/data/
├── site.ts             # Identity, headlines, bio, contact info, social links, availability
├── projects.ts         # The 4 featured case studies (architecture, problem, solution, tech)
├── experience.ts       # Internship experience, latency metrics, and academic degrees
├── capabilities.ts     # 5 technical categories and verified tools
├── certifications.ts   # Industry credentials, issuers, and verification URLs
└── achievements.ts     # Project archive, hackathons, papers, and awards
```

---

## 1. Updating Personal Information (`src/data/site.ts`)

Open `src/data/site.ts`:

```typescript
export const SITE: SiteConfig = {
  name: 'R Sri Charan Rao',
  firstName: 'SRI CHARAN',
  lastName: 'RAO',
  email: 'rsricharanrao@gmail.com',
  github: 'https://github.com/srichu05',
  linkedin: 'https://www.linkedin.com/in/r-sri-charan-rao/',
  
  // To add your portrait photograph:
  // 1. Drop your image into public/images/portrait.jpg
  // 2. Change avatarUrl from null to '/images/portrait.jpg'
  avatarUrl: null, 

  availability: {
    status: 'AVAILABLE FOR ROLES & COLLABORATION',
    badge: 'OPEN FOR WORK',
    subtext: 'Internships, Research Collaborations, and AI Engineering Roles'
  },
  // ...
};
```

---

## 2. Updating Featured Projects & Case Studies (`src/data/projects.ts`)

Each project in `featuredProjects` drives both its card on the homepage and its dedicated case-study page at `/work/[slug]/`.

### Adding GitHub / Live Demo Links:
```typescript
{
  slug: 'mini-meta-agent-math-debate-system',
  // ...
  githubUrl: 'https://github.com/srichu05/mini-meta-agent', // ← Add URL here
  liveUrl: 'https://mini-meta-agent.demo.com',             // ← Add URL here
}
```
*Note: If `githubUrl` or `liveUrl` is `""`, the button is automatically hidden from public view.*

### Adding Results & Benchmark Metrics:
```typescript
resultsAndEvaluation: 'Achieved 89.4% accuracy across MATH dataset benchmarks, reducing reasoning hallucinations by 42% through dialectical debate rounds.',
metrics: [
  { value: '89.4%', label: 'Benchmark Accuracy', context: 'MATH Competition Dataset' },
  { value: '-42%', label: 'Hallucination Reduction', context: 'Compared to baseline single-LLM' },
  { value: '< 2.4s', label: 'Average Consensus Time', context: '3-agent debate rounds' }
],
```

### Adding Architecture Diagrams:
1. Place your image in `public/images/projects/your-diagram.png`
2. Set `architectureDiagram: '/images/projects/your-diagram.png'`

---

## 3. Updating Experience & Benchmarks (`src/data/experience.ts`)

To add new internship highlights or update metrics:
```typescript
export const experiences: Experience[] = [
  {
    company: 'IEEE Computer Society – IAMPro 2025',
    role: 'AI/ML Intern | AI Hotel Receptionist',
    // ...
    metrics: [
      { value: '< 5ms', label: 'General Query Latency', context: 'Direct agent routing' },
      { value: '< 15s', label: 'End-to-End Workflow Latency', context: 'Complete booking transaction' }
    ],
    // Add certificate link when received:
    internshipCertificateUrl: '/documents/ieee-internship-certificate.pdf'
  }
];
```

---

## 4. Updating Technical Skills (`src/data/capabilities.ts`)

Skills are grouped into 5 domains:
1. Programming & Data
2. AI Frameworks & Machine Learning
3. Agentic Workflows & RAG
4. NLP & Document AI
5. AI Engineering & Deployment

To add a new tool or highlight an existing one:
```typescript
{
  id: 'agentic-rag',
  title: 'Agentic Workflows & RAG',
  skills: [
    { name: 'LangGraph', highlighted: true },
    { name: 'CrewAI', highlighted: false }, // ← Simply add items here
  ]
}
```

---

## 5. Adding Credentials & Verification Links (`src/data/certifications.ts`)

When you obtain verification URLs or credential IDs from Oracle, IBM, or NPTEL:
```typescript
{
  title: 'Oracle Cloud Application Foundation Certified Implementation Specialist – Generative AI',
  issuer: 'Oracle',
  credentialId: 'OCP-GENAI-2025', // ← Add your ID
  verificationUrl: 'https://catalog-education.oracle.com/pls/certview/sharebadge?id=...', // ← Add link
}
```

---

## 6. Populating the Project Archive (`src/data/achievements.ts`)

To list additional projects in the archive table:
```typescript
export const archiveProjects: ArchiveProject[] = [
  {
    projectName: 'Autonomous Financial News Classifier',
    shortDescription: 'Zero-shot classification with FinBERT and automated RSS ingestion.',
    category: 'NLP & Finance',
    technologies: ['Python', 'Transformers', 'FastAPI'],
    repositoryUrl: 'https://github.com/srichu05/fin-news',
    liveUrl: '',
    thumbnail: '',
    completionDate: '2025'
  }
];
```

---

## 7. Deployment Instructions

### Deploy to Vercel (Recommended):
1. Push your repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your `sri-charan-portfolio` repository.
4. Vercel automatically detects **Astro** as the framework.
5. Click **Deploy**.

### Deploy to Netlify:
1. Connect your GitHub repository to [Netlify](https://www.netlify.com).
2. Build command: `npm run build`
3. Publish directory: `dist/`
4. Deploy!
