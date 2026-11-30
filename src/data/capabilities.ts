import type { CapabilityGroup } from "../types";

export const capabilities: CapabilityGroup[] = [
  {
    name: "Programming & Data",
    items: [
      { name: "Python", icon: "python" },
      { name: "Java", icon: "openjdk" },
      { name: "JavaScript", icon: "javascript" },
      { name: "SQL", icon: "postgresql" },
      { name: "Pandas", icon: "pandas" },
      { name: "NumPy", icon: "python" },
      { name: "Data Preprocessing", icon: "scikitlearn" },
      { name: "Data Cleaning", icon: "pandas" }
    ]
  },
  {
    name: "AI Frameworks & Machine Learning",
    items: [
      { name: "LangGraph", icon: "python" },
      { name: "TensorFlow", icon: "scikitlearn" },
      { name: "Transformers", icon: "openai" },
      { name: "OpenCV", icon: "python" },
      { name: "LangChain", icon: "openai" },
      { name: "PyTorch", icon: "scikitlearn" },
      { name: "Scikit-learn", icon: "scikitlearn" }
    ]
  },
  {
    name: "Agentic Workflows & RAG",
    items: [
      { name: "Large Language Models", icon: "openai" },
      { name: "Generative AI", icon: "googlegemini" },
      { name: "Retrieval-Augmented Generation", icon: "openai" },
      { name: "AI Agents", icon: "python" },
      { name: "Multi-Agent Systems", icon: "python" },
      { name: "AI Automations", icon: "githubactions" },
      { name: "FAISS", icon: "postgresql" },
      { name: "BM25", icon: "pandas" },
      { name: "BGE Embeddings", icon: "scikitlearn" },
      { name: "Model Context Protocol (MCP)", icon: "openrouter" }
    ]
  },
  {
    name: "NLP & Document AI",
    items: [
      { name: "Natural Language Processing", icon: "openai" },
      { name: "Transformer Models", icon: "openai" },
      { name: "Semantic Search", icon: "postgresql" },
      { name: "Question Answering", icon: "openai" },
      { name: "OCR", icon: "googlecloud" },
      { name: "Document Processing", icon: "pandas" }
    ]
  },
  {
    name: "AI Engineering & Deployment",
    items: [
      { name: "FastAPI", icon: "python" },
      { name: "Flask", icon: "python" },
      { name: "REST APIs", icon: "auth0" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Supabase", icon: "supabase" },
      { name: "n8n", icon: "githubactions" },
      { name: "Docker", icon: "docker" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" }
    ]
  }
];
