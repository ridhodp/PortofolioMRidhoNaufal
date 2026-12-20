// English text for src/data/portfolio.ts. Only translated fields live here; links, images and tech
// come from the Indonesian data. When an entry is added there, add its translation here too:
// the build fails on a missing entry or a list of a different length.
import type {
  Achievement,
  Certificate,
  Education,
  Experience,
  NavItem,
  PersonalInfo,
  Project,
  Research,
} from "@/types/portfolio";
import * as base from "@/data/portfolio";

function translate<T extends { id: string }>(items: T[], texts: Record<string, Partial<T>>): T[] {
  return items.map((item) => {
    const text = texts[item.id];
    if (!text) throw new Error(`portfolio.en.ts: missing English text for "${item.id}"`);
    for (const key of Object.keys(text) as (keyof T)[]) {
      const from = item[key];
      const to = text[key];
      if (Array.isArray(from) && Array.isArray(to) && from.length !== to.length) {
        throw new Error(`portfolio.en.ts: "${item.id}.${String(key)}" has ${to.length} items, expected ${from.length}`);
      }
    }
    return { ...item, ...text };
  });
}

export const personalInfo: PersonalInfo = {
  ...base.personalInfo,
  summary:
    "Informatics Engineering graduate of Universitas Ahmad Dahlan with Cum Laude honors (GPA 3.54/4.00). Experienced as a Technical Policy Reviewer (Maganghub Batch 2) at the Planning Bureau of the Ministry of Communication and Digital Affairs of the Republic of Indonesia, building an AI website that reviews TOR and RAB (budget plan) documents; as a Laboratory Assistant for the Distributed Systems Practicum at Universitas Ahmad Dahlan; and as a Junior Web Developer Intern at the Office of Communication, Informatics, Statistics and Encryption of Karimun Regency, building a Digital Guest Book System. Web Developer with a focus on Cyber Security & Penetration Testing, and Data and Artificial Intelligence, with certifications in Certified Cybersecurity Educator Professional (CCEP), Data Science Essentials, and Data Analytics Essentials (Cisco).",
  location: "Tanah Abang, Central Jakarta, Indonesia",
};

const NAV_LABELS: Record<string, string> = {
  "#home": "Home",
  "#about": "About",
  "#experience": "Experience",
  "#projects": "Projects",
  "#research": "Research",
  "#skills": "Skills",
  "#education": "Education",
  "#certificates": "Certificates",
  "#achievement": "Achievements",
  "#contact": "Contact",
};

export const navItems: NavItem[] = base.navItems.map((item) => ({
  ...item,
  label: NAV_LABELS[item.href] ?? item.label,
}));

export const experiences: Experience[] = translate(base.experiences, {
  "kemkomdigi-intern": {
    role: "Technical Policy Reviewer (Planning Digitalization and Partnerships)",
    organization: "Planning Bureau, Ministry of Communication and Digital Affairs of the Republic of Indonesia",
    location: "Central Jakarta, DKI Jakarta, Indonesia",
    period: "September 2026 - Present",
    description:
      "Maganghub Batch 2 participant focusing on planning digitalization and partnerships. Working with the AITF UGM Batch 2 team to build an AI that reviews the Ministry's TOR and RAB (budget plan) documents, matching human reviewers on 87.7% of checklist items.",
    responsibilities: [
      "Helped the AITF UGM Batch 2 team build an AI that reviews TOR and RAB documents, matching human reviewers on 87.7% of checklist items, catching 85.7% of manual findings, and processing each submission in about 31 seconds on average.",
      "Built a RAG pipeline (Docling, E5 embeddings, Qdrant hybrid dense + BM25) and integrated language models through vLLM to assess document substance against the RPJMN (national medium-term development plan), Renstra (strategic plan), and PMK (Minister of Finance regulations).",
      "Fine-tuned (SFT) models and prepared a synthetic TOR dataset for training and evaluation.",
      "Automated document extraction (PDF, DOCX, XLSX, scans), format completeness checks based on PMK rules, and matching of account codes and unit prices against the BAS (chart of accounts) and SBM (standard cost) tables.",
      "Designed a human-in-the-loop workflow with an audit trail and role-based access control, so every finding comes with page evidence and a quote.",
      "Built and deployed the full-stack application (FastAPI, Celery, Redis, PostgreSQL, React, TypeScript) to a VPS with Docker Compose, Caddy, and GitHub Actions.",
    ],
  },
  "lab-assistant": {
    role: "Laboratory Assistant, Distributed Systems Practicum",
    organization: "Informatics Laboratory, Universitas Ahmad Dahlan",
    location: "Bantul Regency, Special Region of Yogyakarta, Indonesia",
    period: "March 2026 - July 2026",
    description:
      "Assisted lecturers and supported students in the distributed systems practicum on Google Cloud Platform (GCP), following the Google Cloud Computing Foundations learning path, which covers courses, hands-on labs, and skill badges on the basics of cloud and distributed computing.",
    responsibilities: [
      "Helped the lecturer supervise practicum sessions.",
      "Mentored students during the practicum.",
      "Guided students through the courses, hands-on labs, and skill badges in the Google Cloud Computing Foundations learning path.",
      "Explained Google Cloud basics such as Compute Engine, Cloud Storage, networking (VPC), and resource and IAM management.",
      "Helped students solve technical problems while working on labs in the Google Cloud Console and Cloud Shell.",
      "Monitored students' lab progress and their completion of the Google Cloud Computing Foundations certificate.",
    ],
  },
  "junior-web-developer": {
    organization: "Office of Communication, Informatics, Statistics and Encryption of Karimun Regency",
    location: "Karimun Regency, Riau Islands, Indonesia",
    period: "August 2025 - November 2025",
    description:
      "Developed a web-based Digital Guest Book Information System in the ICT division to modernize the recording of official visits.",
    responsibilities: [
      "Built a web-based digital guest book with a CRUD architecture that replaced manual visit records.",
      "Designed a MySQL database to manage guest visits, user accounts, and website content.",
      "Created visit reports with time and department filters that can be exported to PDF.",
      "Developed an admin panel for editing website content without changing code.",
      "Implemented login with two user levels (Admin and User).",
    ],
  },
  "esport-manager": {
    role: "Esports Manager, PUBG Mobile Division",
    location: "Special Region of Yogyakarta, Indonesia",
    period: "April 2024 - August 2025",
    description:
      "Led UAD's PUBGM division, planned training strategies, managed the player roster, and took the team to 3rd place nationally.",
    responsibilities: [
      "Led operations and roster management for the UAD PUBG Mobile division",
      "Planned practice schedules, competition strategy, and player performance reviews",
      "Took the UAD esports team to 3rd place in the 2024 PMKC (PUBG Mobile Kalijaga Championship) tournament",
    ],
  },
});

export const projects: Project[] = translate(base.projects, {
  "ai-tor-rab-review": {
    title: "AI-Powered TOR & RAB Document Review Website with vLLM",
    organization: "Planning Bureau, Ministry of Communication and Digital Affairs of the Republic of Indonesia",
    description:
      "An Artificial Intelligence (AI) web platform running on vLLM, designed to speed up and validate the review of Terms of Reference (TOR) and budget plan (RAB) documents for ministry projects automatically and accurately. Its results match human reviewers on 87.7% of checklist items and catch 85.7% of manual findings, taking about 31 seconds per submission on average.",
    features: [
      "AI vLLM Assisted Document Review",
      "TOR & RAB Alignment Analysis & Checklist",
      "Digital Planning & Budgeting",
      "Automated Budget Feasibility Validation",
      "Document Monitoring Dashboard",
      "PostgreSQL Database",
      "RAG Pipeline (Docling, E5 Embeddings, Qdrant Hybrid Dense + BM25)",
      "Substance Assessment against RPJMN, Renstra & PMK",
      "Model Fine-tuning (SFT) & Synthetic TOR Dataset",
      "Automated Document Extraction (PDF, DOCX, XLSX, Scans)",
      "Account Code & Unit Price Matching with BAS & SBM Tables",
      "Human-in-the-Loop with Audit Trail & Role-Based Access Control",
      "VPS Deployment with Docker Compose, Caddy & GitHub Actions",
    ],
    liveDemoNote:
      "Demo with sample data, in Indonesian; click Masuk (Sign in), then pick a role (Satuan Kerja, ROCAN, or Super Admin). No account needed.",
  },
  "digital-guest-book": {
    title: "Digital Guest Book Information System",
    organization: "Office of Communication, Informatics, Statistics and Encryption of Karimun Regency",
    description:
      "A web-based digital guest book used at the Office of Communication, Informatics, Statistics and Encryption of Karimun Regency to make recording, archiving, filtering, and reporting official visits easier and paperless.",
    features: [
      "CRUD Architecture Replacing Manual Visit Records",
      "MySQL Database (Guests, User Accounts & Website Content)",
      "Visit Reports with Time & Department Filters + PDF Export",
      "Admin Panel for Editing Website Content Without Code",
      "Two-Level User Login (Admin & User)",
    ],
    liveDemoNote: "Demo with sample data, in Indonesian; the admin / demo123 account is filled in automatically.",
  },
  "ayatul-quran": {
    title: "AyatulQuran: Qur'an Reading Web App with an AI Assistant",
    organization: "Personal Project",
    description:
      "A web app for reading the Qur'an with Arabic text, transliteration, and the Indonesian Ministry of Religious Affairs translation, recitations by imams of Masjid al-Haram, and a Google Gemini-based AI Assistant that answers questions from the translation and tafsir with verified verse references. No login, no ads, and no trackers.",
    features: [
      "Typo-Tolerant Surah Search & Jump Straight to a Verse",
      "Verse-by-Verse Recitation with Verse Highlighting & Lock Screen Controls",
      "AI Assistant with Verified Verse References & Voice Questions",
      "Tahlil, Prayer Collection & Prayer Times",
      "Light/Dark Theme, Responsive on All Devices & Fully Usable with a Keyboard",
    ],
  },
  "web-pentest-research": {
    title: "Security Analysis of the SMAN 1 Pundong Website Using the PTES Method",
    organization: "Undergraduate Thesis, Informatics Engineering",
    description:
      "In-depth penetration testing and analysis of an institution's web application to find information security vulnerabilities, test the server's resilience against exploits, and recommend fixes based on OWASP standards.",
    features: [
      "Vulnerability Assessment & Scanning",
      "Penetration Testing Methodology",
      "Web Application Security Hardening",
      "Risk Analysis & Recommendation Report (technical details available on request)",
    ],
  },
});

export const research: Research[] = translate(base.research, {
  "security-analysis": {
    title: "Security Analysis of the SMAN 1 Pundong Website Using the PTES Method",
    target: "SMAN 1 Pundong website",
    field: "Information Security",
    description:
      "Undergraduate thesis research in Information Security, specifically Penetration Testing with the PTES (Penetration Testing Execution Standard) method, to analyze the security of the SMAN 1 Pundong web application, test its defenses against exploitation, and design a data protection mitigation plan.",
  },
});

const SKILLS: Record<string, string> = {
  "Sistem Terdistribusi": "Distributed Systems",
  "Analisis Data": "Data Analysis",
  "Data Visualisasi": "Data Visualization",
  "Pemrosesan Data": "Data Processing",
};

export const skillCategories = base.skillCategories.map((category) => ({
  ...category,
  skills: category.skills.map((skill) => SKILLS[skill] ?? skill),
}));

export const education: Education[] = translate(base.education, {
  uad: {
    degree: "Bachelor's Degree (S1) - Informatics Engineering",
    field: "Faculty of Industrial Technology | Bantul Regency, Special Region of Yogyakarta",
    predicate: "Cum Laude",
    description:
      "Graduated Cum Laude. Web Developer with a focus on Information Security, Cloud Computing, Distributed Systems, and Artificial Intelligence (AI) and Data. Experienced as a Practicum Laboratory Assistant, Junior Web Developer, and AI Engineer.",
  },
  "sman-1-karimun": {
    degree: "Senior High School",
    field: "Natural Sciences | Karimun Regency, Riau Islands",
    description: "Completed senior high school in the Natural Sciences track with a final average score of 82.32.",
  },
});

export const certificates: Certificate[] = translate(base.certificates, {
  "magang-diskominfostaper": {
    title: "Internship Certificate",
    issuer: "Office of Communication, Informatics, Statistics and Encryption of Karimun Regency",
    year: "November 2025",
  },
  toefl: {
    title: "TOEFL Certificate, Ahmad Dahlan Language Center",
    year: "June 2026 - June 2027",
    validity: "June 2026 - June 2027",
  },
  "asisten-praktikum": {
    title: "Practicum Assistant Certificate",
    issuer: "Informatics Computer Laboratory, Universitas Ahmad Dahlan",
    year: "July 2026",
  },
  "k3-cert": {
    title: "Basic OHS Awareness Training (Occupational Health and Safety)",
    year: "August 2026",
    validity: "August 2026",
  },
  "qhse-cert": {
    title: "QHSE Awareness Training (Quality, Health, Safety, and Environment)",
    year: "August 2026",
    validity: "August 2026",
  },
  ccep: { year: "October 2026", validity: "October 2026" },
  "data-science": { year: "October 2026", validity: "October 2026" },
  "data-analytics": { year: "October 2026", validity: "October 2026" },
  "lulus-tepat-waktu": {
    title: "On-Time Graduation Certificate",
    issuer: "Faculty of Industrial Technology, Universitas Ahmad Dahlan",
    year: "October 29, 2026",
  },
});

export const achievements: Achievement[] = translate(base.achievements, {
  "pubg-championship": {
    title: "3rd Place",
    context:
      "As Esports Manager of the PUBGM division, led the Universitas Ahmad Dahlan esports team to 3rd place in the national PMKC tournament.",
    images: [
      { src: "/achievements/Dokumentasi Juara 3 PMKC.jpg", caption: "PMKC 2024 3rd place photo" },
      { src: "/achievements/Sertifikat Apresiasi Manager PUBG Mobile E-Sports UAD.jpg", caption: "Certificate of Appreciation, PUBG Mobile Manager, E-Sports UAD 2024/2025" },
    ],
  },
});
