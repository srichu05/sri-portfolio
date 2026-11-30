# Content Completion Checklist for R Sri Charan Rao

This document catalogs every placeholder and optional field across your portfolio. All components are programmed to **gracefully hide** any field that is empty (`""`, `null`, or `[]`), ensuring your public-facing site remains polished and never displays broken links, empty cards, or "TODO" notices.

---

## 1. Personal Profile (`src/data/site.ts`)

| Field | Current Status | Description | File Location |
| :--- | :--- | :--- | :--- |
| **`avatarUrl`** | `null` | Path to your high-resolution professional portrait (e.g., `/images/profile/sri-charan.jpg`). When `null`, an architectural placeholder with your monogram and campus coordinates is displayed. | `src/data/site.ts` |
| **`personalWebsiteDomain`** | `""` | Your custom production domain (e.g., `https://sricharan.dev`). | `src/data/site.ts` |
| **`calendlyUrl`** | `""` | Optional meeting scheduling link (e.g., Calendly / Cal.com). | `src/data/site.ts` |
| **`alternativeContact`** | `""` | Secondary email or communication channel. | `src/data/site.ts` |
| **`additionalSocials`** | `[]` | Additional profiles (e.g., X / Twitter, Kaggle, Hugging Face, Substack). | `src/data/site.ts` |
| **Extended Biography** | Optional | Expanded personal narrative, philosophy, or long-term career aspirations. | `src/data/site.ts` |

---

## 2. Project Documentation (`src/data/projects.ts`)

### Project 1: AI-Driven Geospatial Modeling and Risk Mapping
*Slug:* `geospatial-air-quality-risk-modeling`

- [ ] **GitHub Repository URL (`githubUrl`):** Add your repository link when ready to make it public.
- [ ] **Live Demo URL (`liveUrl`):** Add live deployment / interactive dashboard link.
- [ ] **Dataset Sources (`datasetSources`):** Specify satellite sensors (e.g., Sentinel-5P, MODIS) and ground station networks (e.g., CPCB).
- [ ] **Geographic Coverage (`geographicCoverage`):** Define the spatial bounding box or target metropolitan zones (e.g., Bengaluru urban region).
- [ ] **Model Evaluation Metrics (`modelEvaluationMetrics`):** Add quantitative metrics (e.g., RMSE, MAE, R² score).
- [ ] **Accuracy & Benchmark Results (`accuracyBenchmarks`):** Comparison table against Random Forest, SVM, and Logistic Regression baselines.
- [ ] **Architecture Diagram (`architectureDiagram`):** Add path to neural architecture diagram (e.g., `/images/projects/geospatial-arch.png`).
- [ ] **Project Screenshots (`screenshots`):** Add screenshot objects with captions and image paths.
- [ ] **Individual Contributions (`individualContributionDetailed`):** Granular description of modules authored.
- [ ] **Challenges & Solutions (`challengesAndSolutions`):** Spatial-temporal alignment, handling missing satellite swaths, or attention layer tuning.
- [ ] **Future Improvements (`futureImprovements`):** Scaling to multi-pollutant prediction or real-time edge deployment.

---

### Project 2: Mini-Meta Agent for Math Problem Solving & Multi-Agent Debate System
*Slug:* `mini-meta-agent-math-debate-system`

- [ ] **GitHub Repository URL (`githubUrl`):** Add repository URL.
- [ ] **Live Demo URL (`liveUrl`):** Add live demo or Streamlit / Gradio / WebUI link.
- [ ] **Agent Architecture Diagram (`architectureDiagram`):** LangGraph state machine diagram showing Solver, Retriever, Judge, and Reflection nodes.
- [ ] **Sample Execution Trace (`sampleExecution`):** Step-by-step example of a mathematical theorem or competition problem resolved via debate.
- [ ] **Retrieval Evaluation Results (`modelEvaluationMetrics`):** Precision@k, Recall@k, or reciprocal rank fusion (RRF) metrics for FAISS + BM25 vs. dense alone.
- [ ] **Screenshots (`screenshots`):** Visual captures of agent reasoning traces or debate outputs.
- [ ] **Challenges & Solutions (`challengesAndSolutions`):** Provider rate limit mitigation, avoiding circular debate deadlocks, or prompt alignment.
- [ ] **Future Improvements (`futureImprovements`):** Integration of symbolic math solvers (SymPy) or test-time compute scaling.

---

### Project 3: Doc2Learn-AI — AI-Powered PDF-to-Course Generation Platform
*Slug:* `doc2learn-ai-course-generation-platform`

- [ ] **GitHub Repository URL (`githubUrl`):** Add repository link.
- [ ] **Live Deployment URL (`liveUrl`):** Add live web application link (e.g., Vercel / Render deployment).
- [ ] **Application Screenshots (`screenshots`):** Screenshots of the Next.js UI, course generator dashboard, and interactive quizzes.
- [ ] **Sample Generated Course (`sampleExecution`):** Example module generated from a real academic textbook chapter.
- [ ] **Architecture Diagram (`architectureDiagram`):** End-to-end FastAPI + Supabase pgvector + Groq diagram.
- [ ] **OCR Performance Benchmarks (`ocrPerformance`):** Processing time per 100 pages, character error rate (CER), or formula preservation accuracy.
- [ ] **Supported Document Formats (`supportedFormats`):** e.g., PDF, EPUB, scanned documents.
- [ ] **User Workflow Demonstration (`userWorkflowDemo`):** Loom or short video walkthrough.
- [ ] **Future Improvements (`futureImprovements`):** Multi-modal audio lectures generation or spaced repetition flashcards.

---

### Project 4: AI Museum — Advanced NLP & Question Answering System
*Slug:* `ai-museum-advanced-nlp-question-answering`

- [ ] **GitHub Repository URL (`githubUrl`):** Add repository URL.
- [ ] **Live Demo URL (`liveUrl`):** Add interactive museum guide demo link.
- [ ] **Museum Dataset Specification (`museumDataset`):** Details of exhibits, image resolution, and curatorial archives used.
- [ ] **Artifact Classification Evaluation (`accuracyBenchmarks`):** CNN top-1 / top-5 accuracy and percentage of queries routed to multimodal Qwen fallback.
- [ ] **Screenshots (`screenshots`):** Visual demonstrations of artifact classification and question-answering dialogues.
- [ ] **Sample Question-Answer Interactions (`sampleQAInteractions`):** Example Q&A demonstrating grounding without hallucination.
- [ ] **Architecture Diagram (`architectureDiagram`):** Diagram showing confidence gate (>=70% vs <70%) and Groq Qwen routing.
- [ ] **Future Improvements (`futureImprovements`):** Augmented Reality (AR) overlay or multilingual audio guides.

---

## 3. Professional Experience (`src/data/experience.ts`)

### IEEE Computer Society – IAMPro 2025 (AI/ML Intern)
- [ ] **Organization Website (`websiteUrl`):** Official link for the IAMPro initiative or chapter.
- [ ] **Project Repository (`githubUrl`):** Codebase repository for the AI Hotel Receptionist.
- [ ] **Internship Certificate (`internshipCertificateUrl`):** Document link or PDF scan.
- [ ] **Experience Letter (`experienceCertificateUrl`):** Formal recommendation letter.
- [ ] **System Architecture Diagram (`architectureDiagram`):** Diagram of LangChain + Deepgram + ElevenLabs + MongoDB flow.
- [ ] **Mentor / Lead Information (`mentorInfo`):** Name, title, and LinkedIn of supervising engineer.
- [ ] **Project Screenshots (`screenshots`):** Interface or audio workflow visuals.

---

## 4. Certifications & Verification Links (`src/data/certifications.ts`)

| Certification | Issuer | Missing Items |
| :--- | :--- | :--- |
| **Oracle Generative AI Specialist** | Oracle | Verification URL (`verificationUrl`), Credential ID (`credentialId`), Badge image |
| **Oracle AI Foundations Specialist** | Oracle | Verification URL (`verificationUrl`), Credential ID (`credentialId`), Badge image |
| **Large Language Model Basics** | IBM | Credential verification link or Coursera certificate ID |
| **The Joy of Computing with Python** | NPTEL | Roll number / e-certificate verification link |
| **Mastering the Art of Prompting** | IBM | Credential verification link |
| **Introduction to Artificial Intelligence** | Infosys Springboard | Certificate completion verification link |

---

## 5. Achievements & Community Registry (`src/data/achievements.ts`)

Reserve slots are prepared and awaiting your entries:
- [ ] **Hackathons (`achievements.hackathons`):** Event name, award/placement, date, and description.
- [ ] **Research Publications (`achievements.publications`):** Paper title, conference/journal venue, preprint URL, and abstract.
- [ ] **Conference Presentations (`achievements.conferences`):** Talk title, event name, slides link.
- [ ] **Technical Awards (`achievements.technicalAwards`):** Academic or industry honors.
- [ ] **Open-Source Contributions (`achievements.openSource`):** PRs, bug fixes, or maintained AI packages.

---

## 6. Project Archive (`src/data/achievements.ts`)

- [ ] **`archiveProjects` array:** Add any past course projects, CLI tools, or experimental repositories you wish to list in the archive table.
