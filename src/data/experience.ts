import type { Experience } from "../types";

export const experiences: Experience[] = [
  {
    organization: "IEEE Computer Society – IAMPro 2025",
    role: "AI/ML Intern | AI Hotel Receptionist",
    period: "04-2025 – 09-2025",
    description:
      "Engineered a voice-based conversational AI receptionist, orchestrating LLM agents with LangChain to autonomously handle bookings, cancellations, and hotel guest queries.",
    highlights: [
      "Engineered a voice-based conversational AI receptionist, orchestrating LLM agents with LangChain to autonomously handle bookings, cancellations, and general hotel queries.",
      "Integrated Speech-to-Text (Deepgram) and Text-to-Speech (ElevenLabs) models to power real-time, low-latency voice interaction.",
      "Designed a custom MongoDB-based hotel-management service (supporting dynamic inventory and booking schemas) and connected it to the agent for live operational data and tool-calling.",
      "Optimized the pipeline to achieve sub-5ms latency on general queries and sub-15s latency on complete operation workflows."
    ],
    skills: [
      "LangChain",
      "Deepgram",
      "ElevenLabs",
      "MongoDB",
      "FastAPI",
      "HTML",
      "CSS",
      "JavaScript"
    ]
  }
];
