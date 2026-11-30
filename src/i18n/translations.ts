import { FORMATTED_FACTS, PORTFOLIO_FACTS } from "../data/facts";

export type Lang = "en" | "id";

export const translations = {
  en: {
    "nav.work": "Work",
    "nav.experience": "Experience",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.getInTouch": "Get in Touch",
    "nav.downloadCv": "Download Resume",
    "nav.openMenu": "Open menu",
    "nav.closeMenu": "Close menu",

    "hero.headline": "R Sri Charan Rao",
    "hero.role": "AI/ML Engineer · Agentic AI Developer · Full-Stack AI Builder",
    "hero.subheadline":
      "BUILDING INTELLIGENT SYSTEMS. ENGINEERING THE FUTURE.",
    "hero.availability": "Available for AI/ML engineering roles, internships, and research collaborations.",
    "hero.ctaPrimary": "View Selected Work",
    "hero.ctaSecondary": "Get in Touch",
    "hero.ctaCv": "Download Resume",
    "hero.github": "GitHub",
    "hero.linkedin": "LinkedIn",
    "hero.instagram": "Instagram",
    "hero.credential.real": "Real",
    "hero.credential.pixel": "Pixel",
    "hero.credential.showPixel": "Show pixel portrait",
    "hero.credential.showReal": "Show real portrait",
    "hero.credential.portraitAlt": "Portrait of R Sri Charan Rao",
    "hero.codeBlock.title": "sricharan.ts",
    "hero.codeBlock.focus": "Agentic Systems & ML",
    "hero.codeBlock.stacks": ["Multi-Agent Systems", "Hybrid RAG & Vector DBs", "Deep Learning & Attention"],
    "hero.codeBlock.approach": "Understand the problem.\n       Build the solution.",

    "proof.hackathon": "AI/ML Intern<br />IEEE IAMPro 2025",
    "proof.products": `${PORTFOLIO_FACTS.portfolio.documentedBuilds} documented AI systems<br />& pipelines`,
    "proof.gpa": `Official cumulative CGPA<br />${FORMATTED_FACTS.cumulativeGpa} / ${FORMATTED_FACTS.gpaScale}`,
    "proof.local": "Global Academy of Tech<br />Bangalore, India",
    "proof.availability": "Available for AI/ML roles<br />Bengaluru, India",

    "about.title": "About Sri Charan",
    "about.education.label": "Education",
    "about.education.school": "Global Academy of Technology, Bengaluru",
    "about.education.detail": `Artificial Intelligence & Machine Learning · CGPA ${FORMATTED_FACTS.cumulativeGpa} / ${FORMATTED_FACTS.gpaScale}`,

    "work.title": "Selected Projects",
    "work.subtitle":
      "Architectural case files detailing problem formulation, multi-agent flows, and deep learning implementations.",
    "work.moreProjects": "Explore More Builds",

    "experience.title": "Professional Experience",
    "experience.subtitle":
      "Hands-on engineering roles deploying conversational voice agents, integrating dynamic database schemas, and measuring production latency.",

    "awards.title": "Awards & Achievements",

    "capabilities.title": "Technical Capabilities",
    "capabilities.subtitle": "Grouped by domain, verified through end-to-end implementations.",

    "contact.heading": "Have an AI/ML project or internship opportunity?",
    "contact.subtitle":
      "I'm open to AI/ML engineering roles, agentic systems development, and applied research collaborations.",
    "contact.sendEmail": "Send an Email",
    "contact.linkedin": "LinkedIn",
    "contact.github": "GitHub",
    "contact.pathsLabel": "Ways to connect",
    "contact.softwareTitle": "Build an AI-powered system",
    "contact.softwareDescription":
      "For multi-agent orchestration, hybrid RAG pipelines, or production machine learning architectures.",
    "contact.upwork": "View profile",
    "contact.fiverrCatalog": "Services",
    "contact.fiverrFrom": "From",
    "contact.fiverrProfile": "View services",
    "contact.lessonsTitle": "AI & ML Technical Discussions",
    "contact.lessonsDescription":
      "Open to technical discussions on LLM architectures, agentic debate graphs, and geospatial deep learning.",
    "contact.superprof": "View profile",

    "contact.form.name": "Your Name",
    "contact.form.namePlaceholder": "John Doe",
    "contact.form.email": "Email Address",
    "contact.form.emailPlaceholder": "you@example.com",
    "contact.form.message": "Message",
    "contact.form.messagePlaceholder": "Tell me about your project or idea...",
    "contact.form.submit": "Send Message",
    "contact.form.sending": "Sending...",
    "contact.form.success": "Message sent! I'll get back to you within 24 hours.",
    "contact.form.error": "Something went wrong. Please email me directly at rsricharanrao@gmail.com.",
    "contact.form.or": "or reach me via",

    "footer.tagline":
      "AI/ML undergraduate specializing in Agentic AI, Multi-Agent Systems, Hybrid RAG pipelines, and production Machine Learning.",
    "footer.navigation": "Navigation",
    "footer.links": "Links",
    "footer.email": "Email",
    "footer.builtWith": "Built with Astro · TypeScript · Tailwind CSS · Three.js",

    "skipLink": "Skip to main content",

    "seo.title": "R Sri Charan Rao — AI/ML Engineer & Agentic Systems Developer",
    "seo.description":
      "Portfolio of R Sri Charan Rao, an AI/ML undergraduate specializing in Agentic AI, Multi-Agent Systems, Hybrid RAG, and production Machine Learning based in Bengaluru, India.",
  },

  id: {
    "nav.work": "Karya",
    "nav.experience": "Pengalaman",
    "nav.about": "Tentang",
    "nav.contact": "Kontak",
    "nav.getInTouch": "Hubungi Saya",
    "nav.downloadCv": "Download Resume",
    "nav.openMenu": "Buka menu",
    "nav.closeMenu": "Tutup menu",

    "hero.headline": "R Sri Charan Rao",
    "hero.role": "Mahasiswa AI & ML · Pengembang Agen Otonom & Full-Stack",
    "hero.subheadline":
      "MEMBANGUN SISTEM CERDAS. MEREKAYASA MASA DEPAN.",
    "hero.availability": "Terbuka untuk posisi magang dan rekayasa AI.",
    "hero.ctaPrimary": "Lihat Karya Pilihan",
    "hero.ctaSecondary": "Hubungi Saya",
    "hero.ctaCv": "Download Resume",
    "hero.github": "GitHub",
    "hero.linkedin": "LinkedIn",
    "hero.instagram": "Instagram",
    "hero.credential.real": "Nyata",
    "hero.credential.pixel": "Piksel",
    "hero.credential.showPixel": "Tampilkan potret piksel",
    "hero.credential.showReal": "Tampilkan potret asli",
    "hero.credential.portraitAlt": "Potret R Sri Charan Rao",
    "hero.codeBlock.title": "sricharan.ts",
    "hero.codeBlock.focus": "Sistem Agen & ML",
    "hero.codeBlock.stacks": ["Sistem Multi-Agen", "Hybrid RAG & Vector DB", "Deep Learning & Perhatian"],
    "hero.codeBlock.approach": "Pahami masalahnya.\n       Bangun solusinya.",

    "proof.hackathon": "Magang AI/ML<br />IEEE IAMPro 2025",
    "proof.products": `${PORTFOLIO_FACTS.portfolio.documentedBuilds} sistem & pipeline AI<br />terdokumentasi`,
    "proof.gpa": `IPK kumulatif resmi<br />${FORMATTED_FACTS.cumulativeGpa} / ${FORMATTED_FACTS.gpaScale}`,
    "proof.local": "Global Academy of Tech<br />Bangalore, India",
    "proof.availability": "Terbuka untuk magang dan kerja<br />Bengaluru, India",

    "about.title": "Tentang Sri Charan",
    "about.education.label": "Pendidikan",
    "about.education.school": "Global Academy of Technology, Bengaluru",
    "about.education.detail": `Kecerdasan Buatan & Machine Learning · IPK ${FORMATTED_FACTS.cumulativeGpa} / ${FORMATTED_FACTS.gpaScale}`,

    "work.title": "Karya Pilihan",
    "work.subtitle":
      "Studi kasus arsitektural yang merinci perumusan masalah, alur multi-agen, dan implementasi deep learning.",
    "work.moreProjects": "Jelajahi Build Lainnya",

    "experience.title": "Pengalaman Profesional",
    "experience.subtitle":
      "Pengalaman praktis mengimplementasikan agen suara percakapan, integrasi skema database dinamis, dan pengukuran latensi.",

    "awards.title": "Penghargaan & Prestasi",

    "capabilities.title": "Kemampuan Teknis",
    "capabilities.subtitle":
      "Dikelompokkan berdasarkan domain, terbukti melalui implementasi end-to-end.",

    "contact.heading": "Punya ide atau peluang proyek AI/ML?",
    "contact.subtitle":
      "Saya terbuka untuk magang, kolaborasi, dan peluang membangun sistem bertenaga AI.",
    "contact.sendEmail": "Kirim Email",
    "contact.linkedin": "LinkedIn",
    "contact.github": "GitHub",
    "contact.pathsLabel": "Cara bekerja bersama",
    "contact.softwareTitle": "Bangun fitur bertenaga AI",
    "contact.softwareDescription":
      "Untuk integrasi sistem multi-agen, hybrid RAG, dan pengembangan full-stack AI.",
    "contact.upwork": "Lihat profil",
    "contact.fiverrCatalog": "Layanan",
    "contact.fiverrFrom": "Mulai",
    "contact.fiverrProfile": "Lihat layanan",
    "contact.lessonsTitle": "Diskusi Teknis AI & ML",
    "contact.lessonsDescription":
      "Terbuka untuk diskusi teknis mengenai arsitektur LLM, grafik debat agen, dan geospatial deep learning.",
    "contact.superprof": "Lihat profil",

    "contact.form.name": "Nama Anda",
    "contact.form.namePlaceholder": "John Doe",
    "contact.form.email": "Alamat Email",
    "contact.form.emailPlaceholder": "anda@contoh.com",
    "contact.form.message": "Pesan",
    "contact.form.messagePlaceholder": "Ceritakan tentang proyek atau ide Anda...",
    "contact.form.submit": "Kirim Pesan",
    "contact.form.sending": "Mengirim...",
    "contact.form.success": "Pesan terkirim! Saya akan membalas dalam 24 jam.",
    "contact.form.error": "Terjadi kesalahan. Silakan email saya langsung di rsricharanrao@gmail.com.",
    "contact.form.or": "atau hubungi via",

    "footer.tagline":
      "Mahasiswa AI/ML yang fokus pada Agen Otonom, Multi-Agent Systems, Hybrid RAG, dan Machine Learning production-grade.",
    "footer.navigation": "Navigasi",
    "footer.links": "Tautan",
    "footer.email": "Email",
    "footer.builtWith": "Dibangun dengan Astro · TypeScript · Tailwind CSS · Three.js",

    "skipLink": "Langsung ke konten utama",

    "seo.title": "R Sri Charan Rao — Pengembang AI/ML & Sistem Agen Otonom",
    "seo.description":
      "Portofolio R Sri Charan Rao, mahasiswa AI/ML yang membangun sistem cerdas, agen multi-agen, dan pipeline machine learning di Bengaluru, India.",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];
