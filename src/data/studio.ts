import { projects, additionalProjects } from './projects';
import type { Project, ProjectArtifact } from '../types';

// This collection is the only boundary used by pages and interactive islands.
export const publicProjects = [...projects, ...additionalProjects].filter(p => !p.isPrivate);
export const selectedSlugs = [
  'geospatial-air-quality-risk-modeling',
  'mini-meta-agent-math-debate-system',
  'doc2learn-ai-course-generation-platform',
  'ai-museum-advanced-nlp-question-answering'
];

export const displayName = (p: Project) => ({
  'geospatial-air-quality-risk-modeling': 'Geospatial Air Quality',
  'mini-meta-agent-math-debate-system': 'Mini-Meta Agent',
  'doc2learn-ai-course-generation-platform': 'Doc2Learn-AI',
  'ai-museum-advanced-nlp-question-answering': 'AI Museum'
}[p.slug] ?? p.title);

export function artifacts(p: Project): ProjectArtifact[] {
  const items = [...(p.screenshot ? [{src:p.screenshot,alt:p.title,caption:p.description}] : []), ...(p.proofArtifacts ?? [])];
  return items.filter((a,i) => items.findIndex(b => a.src === b.src) === i);
}

export {studioCopy} from '../i18n/studio';

export function deploymentLabel(p: Project, lang: "en" | "id") {
  if (p.liveUrl || p.liveLinks?.length) {
    return lang === "id" ? "Situs live" : "Live website";
  }
  return p.statusLabel;
}

// Short presentation copy derived from the project records
const cardCopy: Record<string, Record<'en' | 'id', { category: string; summary?: string }>> = {
  'geospatial-air-quality-risk-modeling': {
    en: {
      category: 'Environmental AI / Deep Learning',
      summary: 'Localized air-quality prediction and health-risk assessment integrating multisource environmental datasets with CNN + BiLSTM + Attention deep architectures.'
    },
    id: {
      category: 'AI Lingkungan & Deep Learning',
      summary: 'Prediksi kualitas udara terlokalisasi dan penilaian risiko kesehatan mengintegrasikan data lingkungan dan deep learning CNN + BiLSTM + Attention.'
    }
  },
  'mini-meta-agent-math-debate-system': {
    en: {
      category: 'Agentic AI / Multi-Agent Reasoning',
      summary: 'Meta-Agent reasoning framework via multi-provider LLM orchestration (Gemini, Groq, Cohere) with hybrid RAG and Solver-Retriever-Judge debate agents.'
    },
    id: {
      category: 'Agentic AI & Penalaran Multi-Agen',
      summary: 'Framework penalaran Meta-Agent dengan orkestrasi multi-provider LLM (Gemini, Groq, Cohere), hybrid RAG, dan agen debat Solver-Retriever-Judge.'
    }
  },
  'doc2learn-ai-course-generation-platform': {
    en: {
      category: 'Document AI / Educational Technology',
      summary: 'Full-stack Document AI platform built with Next.js, FastAPI, PostgreSQL/Supabase, and Groq LLMs that converts uploaded PDFs into structured learning courses.'
    },
    id: {
      category: 'Document AI & Teknologi Pendidikan',
      summary: 'Platform Document AI full-stack dengan Next.js, FastAPI, PostgreSQL/Supabase, dan Groq LLM yang mengubah PDF menjadi kursus pembelajaran terstruktur.'
    }
  },
  'ai-museum-advanced-nlp-question-answering': {
    en: {
      category: 'Computer Vision / Conversational AI',
      summary: 'AI-powered museum guide enabling context-aware question answering with a CNN artifact classifier and confidence-gated fallback to multimodal Qwen.'
    },
    id: {
      category: 'Computer Vision & AI Konversasional',
      summary: 'Panduan museum bertenaga AI dengan Question Answering berbasis dokumen, klasifikasi artefak CNN, dan fallback otomatis ke multimodal Qwen.'
    }
  }
};

export function projectCardCopy(p: Project, lang: 'en' | 'id') {
  const copy = cardCopy[p.slug]?.[lang];
  return { category: copy?.category ?? p.category, summary: copy?.summary ?? p.description };
}
