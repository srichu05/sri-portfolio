import type { Project } from "../types";

export const projects: Project[] = [
  {
    slug: "geospatial-air-quality-risk-modeling",
    title: "AI-Driven Geospatial Modeling and Risk Mapping",
    category: "Environmental AI / Deep Learning",
    description:
      "Localized environmental predictive risk modeling integrating satellite-derived data, GIS feature pipelines, and deep neural attention baselines.",
    problem:
      "Localized environmental hazards and microclimate variations are difficult to predict accurately using sparse ground sensor networks alone. Traditional models fail to capture complex spatial-temporal dynamics across fragmented geographical and satellite-derived indicators.",
    targetUsers: "Environmental researchers, urban planners, and public health agencies",
    role: "Lead ML/DL Engineer",
    contribution:
      "Architected an end-to-end ML/DL pipeline for localized air-quality prediction and health-risk assessment, integrating multisource environmental and geospatial datasets. Performed EDA and geospatial feature engineering combining satellite-derived and ground monitoring data with GIS features via GeoPandas; benchmarked classical ML baselines (Random Forest, SVM, Logistic Regression); developed and evaluated a CNN + BiLSTM + MLP + Attention deep learning model.",
    technologies: [
      "Python",
      "GeoPandas",
      "Deep Learning",
      "CNN",
      "BiLSTM",
      "Attention",
      "Machine Learning",
      "Random Forest",
      "SVM",
      "Pandas",
      "NumPy"
    ],
    status: "academic",
    statusLabel: "Research & Model Development",
    outcome:
      "Delivered a unified predictive modeling framework fusing multisource spatial-temporal indicators with attention-weighted neural risk estimation and classical ML baseline comparisons.",
    screenshot: "/assets/case-studies/flowphase-overview.webp",
    featured: true,
    sortOrder: 1,
    detail: {
      overview:
        "An end-to-end machine learning and deep learning pipeline designed to perform localized air-quality prediction and health-risk assessment by fusing multisource environmental and geospatial datasets through rigorous feature engineering and deep attention networks.",
      mySpecificBuilds: [
        "End-to-end data ingestion, spatial coordinate alignment, and topological feature extraction utilizing GeoPandas and spatial joins.",
        "Convolutional layers (CNN) for spatial pattern representation across contiguous micro-regions.",
        "Bidirectional LSTM layers capturing temporal dependencies across multi-week environmental sequences.",
        "Self-attention mechanism focusing on high-variance meteorological indicators during sudden pollution anomalies.",
        "Benchmarked Random Forest, SVM, and Logistic Regression as classical ML baselines."
      ],
      keyFeatures: [
        "Multisource environmental and satellite data integration",
        "Geospatial feature engineering with GeoPandas and GIS layers",
        "Classical ML baselines: Random Forest, SVM, Logistic Regression",
        "Hybrid CNN + BiLSTM + MLP + Attention deep neural architecture",
        "Predictive risk estimation and model explainability layer"
      ],
      systemArchitecture:
        "Data Ingestion (Multisource Environmental & Satellite Feeds) → GeoPandas GIS Spatial Feature Alignment → Preprocessing & Feature Engineering → Dual Modeling Branch (Classical ML Baselines vs. CNN + BiLSTM + MLP + Attention Architecture) → Model Evaluation & Explainability Layer.",
      challenges: [
        "Reconciling disparate temporal frequencies between daily satellite swaths and continuous ground monitoring stations.",
        "Preventing overfitting on sparse ground sensor regions via spatial regularization and attention masking."
      ],
      lessonsLearned: [
        "Combining spatial convolutions with bidirectional temporal modeling significantly outperforms isolated classical baselines on sudden atmospheric shifts.",
        "Geospatial feature engineering using GIS layers provides critical grounding for deep neural predictions."
      ]
    }
  },
  {
    slug: "mini-meta-agent-math-debate-system",
    title: "Mini-Meta Agent for Math Problem Solving & Multi-Agent Debate System",
    category: "Agentic AI / Multi-Agent Reasoning",
    description:
      "A Meta-Agent reasoning framework coordinating specialized autonomous agents (Solver, Retriever, Judge, Reflection) through dynamic debate graphs with hybrid RAG.",
    problem:
      "Single-LLM mathematical reasoning suffers from hallucination, lack of self-correction, and fragile retrieval over dense domain documentation, making autonomous solution verification challenging.",
    targetUsers: "Researchers, educators, and students requiring verifiable multi-step mathematical problem solving",
    role: "Agentic AI Systems Architect",
    contribution:
      "Architected a Meta-Agent framework for mathematical problem solving via multi-provider LLM orchestration (Gemini, Groq, Cohere) through a modular provider-routing architecture. Engineered a hybrid RAG pipeline integrating FAISS vector search, BGE embeddings, BM25, and PostgreSQL-based metadata storage. Implemented a multi-agent reasoning framework (Solver, Retriever, Judge, Reflection) on Flask and LangGraph with PDF/DOCX/OCR document ingestion.",
    technologies: [
      "LangGraph",
      "Python",
      "Flask",
      "Multi-Agent Systems",
      "Hybrid RAG",
      "FAISS",
      "BGE Embeddings",
      "BM25",
      "Gemini API",
      "Groq",
      "Cohere",
      "PostgreSQL",
      "OCR"
    ],
    status: "prototype",
    statusLabel: "Agentic System",
    outcome:
      "Implemented a dialectical multi-agent reasoning topology that mitigates reasoning hallucinations through autonomous debate rounds and hybrid reciprocal-rank retrieval.",
    screenshot: "/assets/case-studies/akun-ai-dashboard.webp",
    featured: true,
    sortOrder: 2,
    detail: {
      overview:
        "A meta-agent reasoning framework that coordinates specialized autonomous agents (Solver, Retriever, Judge, Reflection) through a dynamic debate graph to tackle complex mathematical problem solving with verifiable context retrieval.",
      mySpecificBuilds: [
        "Modular multi-provider gateway with dynamic routing and failover across Gemini, Groq, and Cohere APIs.",
        "Hybrid RAG combining dense BGE embeddings in FAISS with sparse lexical matching via BM25.",
        "LangGraph state machine coordinating competing Solver agents, moderated by a Judge agent.",
        "Reflection feedback loop that detects mathematical contradictions and triggers targeted document re-retrieval.",
        "Document ingestion pipeline supporting PDF, DOCX, and OCR with structure-aware semantic chunking."
      ],
      keyFeatures: [
        "Multi-provider LLM orchestration (Gemini, Groq, Cohere)",
        "Hybrid RAG with FAISS vector search, BM25, and BGE embeddings",
        "Multi-agent reasoning topology: Solver, Retriever, Judge, and Reflection agents",
        "LangGraph and Flask backend architecture",
        "PDF/DOCX/OCR document ingestion and semantic chunking"
      ],
      systemArchitecture:
        "Document Ingestion (PDF/DOCX/OCR) → Semantic Chunking → Hybrid Indexing (FAISS Vector Store + BM25 Lexical + PostgreSQL Metadata) → LangGraph Agent State Machine (Retriever ↔ Solver ↔ Judge ↔ Reflection) → Dynamic Multi-Provider Routing Gateway (Gemini, Groq, Cohere).",
      challenges: [
        "Handling provider rate limits and transient latency spikes across heterogeneous LLM APIs.",
        "Formulating reflection convergence criteria to prevent circular debate deadlocks."
      ],
      lessonsLearned: [
        "Combining dense vector search with sparse BM25 significantly improves keyword-sensitive mathematical formula retrieval.",
        "Dialectical multi-agent debate produces verifiable step-by-step reasoning that consistently outperforms solitary zero-shot prompts."
      ]
    }
  },
  {
    slug: "doc2learn-ai-course-generation-platform",
    title: "Doc2Learn-AI — AI-Powered PDF-to-Course Generation Platform",
    category: "Document AI / Educational Technology",
    description:
      "A full-stack Document AI platform built with Next.js, FastAPI, PostgreSQL/Supabase, and Groq LLMs that converts uploaded PDFs into structured learning courses.",
    problem:
      "Learners struggle to digest dense, multi-hundred-page technical PDFs and textbooks effectively without structured breakdowns, interactive assessment checks, and grounded reference citations.",
    targetUsers: "Students, self-directed learners, and curriculum developers",
    role: "Full-Stack AI Engineer",
    contribution:
      "Architected Doc2Learn-AI using Next.js, FastAPI, PostgreSQL/Supabase, and Groq LLMs to convert arbitrary PDFs into structured learning courses. Engineered a document intelligence pipeline with OCR, structure-aware semantic chunking, embeddings, and vector search feeding a RAG pipeline. Integrated an LLM generation pipeline producing course outlines, lessons, summaries, and AI-driven quizzes, backed by asynchronous FastAPI REST APIs.",
    technologies: [
      "FastAPI",
      "Next.js",
      "Python",
      "PostgreSQL",
      "Supabase",
      "Groq LLMs",
      "RAG",
      "Vector Search",
      "OCR",
      "Semantic Chunking",
      "REST APIs"
    ],
    status: "case-study",
    statusLabel: "Full-Stack AI Platform",
    outcome:
      "Built an end-to-end web platform capable of parsing unstructured textbook documents and synthesizing modular syllabi, interactive lessons, and grounded diagnostic quizzes.",
    screenshot: "/assets/case-studies/innofashion-landing.webp",
    featured: true,
    sortOrder: 3,
    detail: {
      overview:
        "A Document AI platform built with Next.js, FastAPI, PostgreSQL/Supabase, and Groq LLMs that converts raw uploaded documents into comprehensive learning courses with syllabus outlines, interactive lessons, summaries, and adaptive quizzes.",
      mySpecificBuilds: [
        "Structure-aware chunking preserving chapter boundaries, section headers, code blocks, and mathematical formulae.",
        "High-speed LLM inference utilizing Groq LPU architecture for near real-time course outline synthesis.",
        "Relational and vector data persistence with PostgreSQL and Supabase pgvector.",
        "Asynchronous task workers isolating heavy PDF rendering and OCR from user-facing REST APIs.",
        "Interactive quiz generation with automated explanation rubrics and direct source citations."
      ],
      keyFeatures: [
        "Automated PDF-to-course curriculum generation",
        "Layout-aware OCR and semantic document chunking",
        "Dense vector embeddings and contextual RAG pipeline",
        "AI-generated interactive quizzes, summaries, and lesson outlines",
        "Asynchronous FastAPI backend with secure document workflows"
      ],
      systemArchitecture:
        "Client Application (Next.js & TypeScript) → Asynchronous FastAPI REST Engine → Document Intelligence Pipeline (OCR & Semantic Chunking) → Supabase PostgreSQL & Vector Embeddings Store → Contextual RAG Synthesis (Groq LLMs) → Real-Time Course Builder & Interactive Quiz Engine.",
      challenges: [
        "Preserving hierarchy and structural context across complex multi-column textbook layouts.",
        "Minimizing RAG latency during multi-chapter course synthesis."
      ],
      lessonsLearned: [
        "Decoupling document parsing into asynchronous background workers ensures responsive user interfaces during heavy PDF processing.",
        "Grounding quiz questions with direct source citations eliminates LLM hallucination in educational content."
      ]
    }
  },
  {
    slug: "ai-museum-advanced-nlp-question-answering",
    title: "AI Museum — Advanced NLP & Question Answering System",
    category: "Computer Vision / Conversational AI",
    description:
      "An AI-powered museum guide that delivers context-aware question answering over historical archives while classifying artifacts via a hybrid computer vision pipeline.",
    problem:
      "Museum visitors lack interactive, accessible guides that can instantly identify diverse physical exhibits while reliably answering historical and archaeological inquiries without hallucinations.",
    targetUsers: "Museum visitors, cultural heritage institutions, and educational curators",
    role: "Multimodal AI Engineer",
    contribution:
      "Engineered an AI-powered museum guide enabling context-aware Question Answering over museum documents through document ingestion and preprocessing. Integrated a CNN-based artifact classification pipeline with a 70% confidence threshold, routing low-confidence predictions to a Groq-hosted multimodal Qwen model. Designed a QA pipeline (document preprocessing → NLP/DL representation → semantic retrieval → QA) on a Flask backend.",
    technologies: [
      "Flask",
      "Python",
      "Computer Vision",
      "CNN",
      "Groq",
      "Multimodal Qwen",
      "NLP",
      "Semantic Retrieval",
      "Question Answering",
      "Transformers"
    ],
    status: "case-study",
    statusLabel: "Multimodal AI Guide",
    outcome:
      "Engineered a production-ready museum companion linking edge visual classification with reliable archival question answering.",
    screenshot: "/assets/case-studies/tailor-dashboard.webp",
    featured: true,
    sortOrder: 4,
    detail: {
      overview:
        "An AI-powered museum guide that delivers context-aware question answering over historical archives while classifying physical artifacts via a hybrid computer vision pipeline with intelligent multimodal model failover.",
      mySpecificBuilds: [
        "Convolutional neural network fine-tuned on museum exhibit imagery for fast edge inference.",
        "Automated 70% confidence threshold gate routing low-confidence predictions to a Groq-hosted multimodal Qwen model.",
        "Multi-stage document QA pipeline (preprocessing → dense representation → semantic retrieval → QA).",
        "Flask REST backend serving real-time visual classification and context-grounded conversational answers."
      ],
      keyFeatures: [
        "Context-aware Question Answering over archival museum literature",
        "CNN-based visual artifact classification pipeline",
        "70% confidence threshold with automated fallback to multimodal Qwen",
        "Semantic document retrieval and grounded QA generation",
        "Modular Flask API backend"
      ],
      systemArchitecture:
        "Visitor Camera Input → CNN Artifact Classifier (Confidence Gate: >=70% vs. <70%) → Conditional Fallback to Groq Multimodal Qwen → Museum Archival Documents → Text Preprocessing & Embedding Representation → Semantic Retrieval Engine → Flask QA Backend → Grounded Response Output.",
      challenges: [
        "Variations in exhibit lighting and visitor angles impacting single-model CNN inference accuracy.",
        "Ensuring factual grounding on historical inquiries to prevent conversational hallucinations."
      ],
      lessonsLearned: [
        "Confidence gating with multimodal LLM fallback combines the speed of edge CNNs with the deep reasoning of large foundation models.",
        "Semantic retrieval over curated curatorial documents ensures visitor trust and archival accuracy."
      ]
    }
  }
];

export const additionalProjects: Project[] = [];
