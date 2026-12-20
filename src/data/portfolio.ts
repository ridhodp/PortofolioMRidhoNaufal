// Indonesian content. When text changes here, update its English version in portfolio.en.ts too.
import type {
  PersonalInfo,
  Experience,
  Project,
  Research,
  SkillCategory,
  Education,
  Certificate,
  Achievement,
  SocialLink,
  NavItem,
} from "@/types/portfolio";

export const personalInfo: PersonalInfo = {
  name: "M. Ridho Naufal Dwinanda Pakpahan",
  firstName: "M. Ridho Naufal",
  lastName: "Dwinanda Pakpahan",
  monogram: "RN",
  title: "Web Developer, Cyber Security, Data & AI Enthusiast",
  headline: [
    "Junior Web Developer",
    "Penelaah Teknis Kebijakan",
    "Cyber Security Analyst & Pentester",
    "Cloud Computing & AI Specialist",
  ],
  summary:
    "Lulusan S1 Teknik Informatika Universitas Ahmad Dahlan berpredikat Cumlaude (IPK 3.54/4.00). Berpengalaman sebagai Penelaah Teknis Kebijakan (Maganghub Batch 2) di Biro Perencanaan Kementerian Komunikasi dan Digital Republik Indonesia dalam membangun website AI untuk review dokumen TOR dan RAB, Asisten Laboratorium Praktikum Sistem Terdistribusi di Universitas Ahmad Dahlan, serta Junior Web Developer Intern di Dinas Komunikasi, Informatika, Statistik dan Persandian Kab. Karimun dalam membangun Sistem Buku Tamu Digital. Berfokus pada Web Developer, Cyber Security & Penetration Testing, serta Data dan Artificial Intelligence, didukung sertifikasi Certified Cybersecurity Educator Professional (CCEP), Data Science Essentials, dan Data Analytics Essentials (Cisco).",
  email: "ridhopakpahan@gmail.com",
  phone: "085229989866",
  phoneUrl: "https://wa.me/6285229989866",
  location: "Tanah Abang, Kota Administrasi Jakarta Pusat",
  address: "Jl. Tanah Abang 5 No.54F, RT.14/RW.2, Petojo Selatan, Kecamatan Gambir, Kota Jakarta Pusat",
  githubUrl: "https://github.com/ridhodp",
  linkedinUrl: "https://www.linkedin.com/in/m-ridho-naufal-dwinanda-pakpahan-9296662a2/",
  profileImage: "/profile-wisuda.jpg",
  cvUrl: "/CV-Fresh Graduate S1 Teknik Informatika-M.Ridho Naufal D.P, S.Kom.pdf?v=20261220h",
};

export const navItems: NavItem[] = [
  { label: "Beranda", href: "#home" },
  { label: "Tentang", href: "#about" },
  { label: "Pengalaman", href: "#experience" },
  { label: "Proyek", href: "#projects" },
  { label: "Riset", href: "#research" },
  { label: "Keahlian", href: "#skills" },
  { label: "Pendidikan", href: "#education" },
  { label: "Sertifikat", href: "#certificates" },
  { label: "Prestasi", href: "#achievement" },
  { label: "Kontak", href: "#contact" },
];

export const experiences: Experience[] = [
  {
    id: "kemkomdigi-intern",
    role: "Penelaah Teknis Kebijakan (Digitalisasi Perencanaan dan Kemitraan)",
    organization: "Biro Perencanaan Kementerian Komunikasi dan Digital RI",
    location: "Kota Adm. Jakarta Pusat, DKI Jakarta, Indonesia",
    period: "September 2026 - Sekarang",
    description:
      "Peserta Maganghub Batch 2 yang berfokus pada digitalisasi perencanaan dan kemitraan. Bersama tim AITF UGM Batch 2 membangun AI untuk me-review dokumen TOR dan RAB Kementerian Komunikasi dan Digital Republik Indonesia, dengan hasil yang sama dengan reviewer manusia pada 87,7% butir checklist.",
    responsibilities: [
      "Membantu tim AITF UGM Batch 2 membangun AI untuk me-review dokumen TOR dan RAB yang hasilnya sama dengan reviewer manusia pada 87,7% butir checklist, menemukan 85,7% temuan manual, dan memproses setiap pengajuan dalam rata-rata ±31 detik.",
      "Membangun pipeline RAG (Docling, embedding E5, Qdrant hybrid dense + BM25) dan mengintegrasikan model bahasa melalui vLLM untuk menilai substansi dokumen terhadap RPJMN, Renstra, dan PMK.",
      "Melakukan fine-tuning (SFT) model dan menyusun dataset sintetis TOR untuk pelatihan dan evaluasi.",
      "Mengotomatiskan ekstraksi dokumen (PDF, DOCX, XLSX, scan), pemeriksaan kelengkapan format berbasis aturan PMK, dan pencocokan kode akun serta harga satuan dengan tabel BAS dan SBM.",
      "Merancang alur human-in-the-loop dengan jejak audit dan kontrol akses berbasis peran, sehingga setiap temuan disertai bukti halaman dan kutipan.",
      "Membangun dan men-deploy aplikasi full-stack (FastAPI, Celery, Redis, PostgreSQL, React, TypeScript) ke VPS dengan Docker Compose, Caddy, dan GitHub Actions.",
    ],
    type: "work",
  },
  {
    id: "lab-assistant",
    role: "Asisten Laboratorium Praktikum Sistem Terdistribusi",
    organization: "Laboratorium Informatika UAD",
    location: "Kab. Bantul, D.I. Yogyakarta, Indonesia",
    period: "Maret 2026 - Juli 2026",
    description:
      "Membantu dosen dan memfasilitasi mahasiswa dalam pelaksanaan praktikum sistem terdistribusi berbasis Google Cloud Platform (GCP), mengikuti alur pembelajaran Google Cloud Computing Foundations yang mencakup kursus, hands-on lab, dan skill badge untuk memahami dasar-dasar cloud computing dan distributed computing.",
    responsibilities: [
      "Membantu dosen mengawasi jalannya praktikum.",
      "Mendampingi praktikan atau mahasiswa praktikum.",
      "Memandu praktikan menyelesaikan kursus, hands-on lab, dan skill badge pada alur pembelajaran Google Cloud Computing Foundations.",
      "Menjelaskan dasar-dasar Google Cloud seperti Compute Engine, Cloud Storage, jaringan (VPC), serta pengelolaan resource dan IAM kepada praktikan.",
      "Membantu praktikan mengatasi kendala teknis saat mengerjakan lab di Google Cloud Console dan Cloud Shell.",
      "Memantau progres penyelesaian lab dan perolehan sertifikat Google Cloud Computing Foundations oleh praktikan.",
    ],
    type: "academic",
  },
  {
    id: "junior-web-developer",
    role: "Junior Web Developer Intern",
    organization: "Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Karimun",
    location: "Kab. Karimun, Kepulauan Riau, Indonesia",
    period: "Agustus 2025 - November 2025",
    description:
      "Mengembangkan Sistem Informasi Buku Tamu Digital berbasis website di Bidang TIK untuk memodernisasi pencatatan data tamu kedinasan.",
    responsibilities: [
      "Membangun buku tamu digital berbasis website dengan arsitektur CRUD yang menggantikan pencatatan kunjungan manual.",
      "Merancang database MySQL untuk mengelola data kunjungan tamu, akun pengguna, dan konten website.",
      "Membuat laporan kunjungan dengan filter waktu dan bidang, yang bisa diekspor ke PDF.",
      "Mengembangkan panel admin untuk mengubah isi website tanpa mengubah kode.",
      "Menerapkan login dengan dua tingkat pengguna (Admin dan User).",
    ],
    type: "internship",
  },
  {
    id: "esport-manager",
    role: "Manager Esport Divisi Game PUBG Mobile",
    organization: "Esport Universitas Ahmad Dahlan",
    location: "D.I. Yogyakarta, Indonesia",
    period: "April 2024 - Agustus 2025",
    description:
      "Memimpin divisi game PUBGM UAD, menyusun strategi latihan, mengelola roster pemain, dan berhasil membawa tim meraih prestasi Juara 3 Nasional.",
    responsibilities: [
      "Memimpin operasional dan manajemen roster divisi PUBG Mobile UAD",
      "Menyusun jadwal latihan, strategi kompetisi, dan evaluasi performa pemain",
      "Membawa tim Esport UAD meraih Juara 3 Turnamen PMKC (Pubg Mobile Kalijaga Championship) 2024",
    ],
    type: "organization",
  },
];

export const projects: Project[] = [
  {
    id: "ai-tor-rab-review",
    title: "Website Review Dokumen TOR & RAB Berbasis AI vLLM",
    category: "AI & Web Application",
    organization: "Biro Perencanaan Kementerian Komunikasi dan Digital RI",
    tech: ["React", "TypeScript", "FastAPI", "PostgreSQL", "vLLM", "Qdrant", "Celery", "Redis", "Docker Compose"],
    description:
      "Platform web cerdas berbasis Artificial Intelligence (AI) dengan vLLM yang dirancang untuk mempercepat dan memvalidasi proses telaah dokumen Term of Reference (TOR) serta Rencana Anggaran Biaya (RAB) perencanaan proyek kementerian secara otomatis dan akurat. Hasil review sama dengan reviewer manusia pada 87,7% butir checklist, menemukan 85,7% temuan manual, dengan rata-rata ±31 detik per pengajuan.",
    features: [
      "AI vLLM Assisted Document Review",
      "Analisis Keselarasan & Checklist TOR & RAB",
      "Digitalisasi Perencanaan & Penganggaran",
      "Validasi Kelayakan Anggaran Otomatis",
      "Dashboard Pemantauan Dokumen",
      "Database PostgreSQL",
      "Pipeline RAG (Docling, Embedding E5, Qdrant Hybrid Dense + BM25)",
      "Penilaian Substansi terhadap RPJMN, Renstra & PMK",
      "Fine-tuning (SFT) Model & Dataset Sintetis TOR",
      "Ekstraksi Dokumen Otomatis (PDF, DOCX, XLSX, Scan)",
      "Pencocokan Kode Akun & Harga Satuan dengan Tabel BAS & SBM",
      "Human-in-the-Loop dengan Jejak Audit & Kontrol Akses Berbasis Peran",
      "Deploy ke VPS dengan Docker Compose, Caddy & GitHub Actions",
    ],
    repositoryUrl: "https://github.com/ridhodp/AITF-AI-Review-TOR-dan-RAB-Maganghub",
    liveDemoUrl: "https://jeli-reviu-tor-rab-demo.vercel.app",
    liveDemoNote: "Demo dengan data contoh; klik Masuk lalu pilih peran (Satuan Kerja, ROCAN, atau Super Admin) tanpa akun.",
    imageUrl: "/projects/tor-rab/landing.webp",
  },
  {
    id: "digital-guest-book",
    title: "Sistem Informasi Buku Tamu Digital",
    category: "Web Application",
    organization: "Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Karimun",
    tech: ["PHP", "MySQL", "Bootstrap", "DataTables", "Dompdf"],
    description:
      "Sistem informasi buku tamu digital berbasis web yang diterapkan di Dinas Komunikasi, Informatika, Statistik dan Persandian Kab. Karimun untuk mempermudah pencatatan, pengarsipan, penyaringan, dan pelaporan kunjungan dinas secara paperless.",
    features: [
      "Arsitektur CRUD Pengganti Pencatatan Kunjungan Manual",
      "Database MySQL (Tamu, Akun Pengguna & Konten Website)",
      "Laporan Kunjungan dengan Filter Waktu & Bidang + Ekspor PDF",
      "Panel Admin untuk Mengubah Isi Website Tanpa Kode",
      "Login Dua Tingkat Pengguna (Admin & User)",
    ],
    repositoryUrl: "https://github.com/ridhodp/BukutamudigitaldiskominfostaperKabKarimun",
    // Static snapshot of the app with dummy data, built by deploy/build_static_demo.py in the app repo.
    liveDemoUrl: "https://bukutamu-karimun-demo.vercel.app/login.html",
    liveDemoNote: "Demo dengan data contoh; akun admin / demo123 sudah terisi otomatis.",
    imageUrl: "/projects/guest-book/dashboard.webp",
  },
  {
    id: "ayatul-quran",
    title: "AyatulQuran: Web App Baca Al-Qur'an dengan Asisten AI",
    category: "AI & Web Application",
    organization: "Proyek Pribadi",
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Google Gemini", "TanStack Query", "Zustand", "Vitest", "Vercel"],
    description:
      "Web app untuk membaca Al-Qur'an dengan teks Arab, transliterasi, dan terjemahan Kemenag, murottal imam Masjidil Haram, serta Asisten AI berbasis Google Gemini yang menjawab pertanyaan dari terjemahan dan tafsir dengan rujukan ayat yang diverifikasi. Tanpa login, tanpa iklan, dan tanpa tracker.",
    features: [
      "Pencarian Surah Toleran Ejaan & Lompat Langsung ke Ayat",
      "Murottal per Ayat dengan Sorotan Ayat & Kontrol Lock Screen",
      "Asisten AI dengan Rujukan Ayat Terverifikasi & Tanya Lewat Suara",
      "Tahlil, Kumpulan Doa & Jadwal Sholat",
      "Tema Terang/Gelap, Responsif di Semua Device & Bisa Dipakai Penuh dengan Keyboard",
    ],
    repositoryUrl: "https://github.com/ridhodp/AyatulQuran",
    liveDemoUrl: "https://ayatulquran.vercel.app",
    imageUrl: "/projects/ayatul-quran/home.webp",
  },
  {
    id: "web-pentest-research",
    title: "Analisis Keamanan Website SMAN 1 Pundong Menggunakan Metode PTES",
    category: "Cyber Security & Research",
    organization: "Tugas Akhir S1 Teknik Informatika",
    tech: ["PTES", "OWASP", "Penetration Testing", "Vulnerability Assessment"],
    description:
      "Pengujian dan analisis penetrasi mendalam pada aplikasi web institusi untuk mendeteksi celah kerentanan keamanan informasi, menguji ketahanan server terhadap exploit, serta merumuskan rekomendasi penanganan sesuai standar OWASP.",
    features: [
      "Vulnerability Assessment & Scanning",
      "Penetration Testing Methodology",
      "Web Application Security Hardening",
      "Analisis Risiko & Laporan Rekomendasi (detail teknologi tersedia sesuai permintaan)",
    ],
    repositoryUrl: "#",
    liveDemoUrl: "https://drive.google.com/drive/folders/1j_mVux5lwBWRLQqj58uolqxLtFPLjdP_?hl=en",
    imageUrl: "/projects/pentest.svg",
  },
];

export const research: Research[] = [
  {
    id: "security-analysis",
    title: "Analisis Keamanan Website SMAN 1 Pundong Menggunakan Metode PTES",
    target: "Website SMAN 1 Pundong",
    field: "Keamanan Informasi (Information Security)",
    focus: [
      "PTES (Penetration Testing Execution Standard)",
      "Penetration Testing",
      "Web Application Security",
      "Vulnerability Assessment",
      "Security Analysis & Hardening",
    ],
    description:
      "Melakukan penelitian tugas akhir di bidang Keamanan Informasi, khususnya Penetration Testing dengan metode PTES (Penetration Testing Execution Standard) untuk menganalisis keamanan aplikasi website SMAN 1 Pundong, menguji postur pertahanan terhadap eksploitasi celah, dan merancang skema mitigasi proteksi data.",
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "web-development",
    title: "Web & Software Developer",
    icon: "Code",
    skills: [
      "Web Developer",
      "PHP Developer",
      "Building Website",
      "CRUD Developer",
      "Database Management",
      "MySQL",
      "PostgreSQL",
      "Frontend Developer",
      "Backend Developer",
      "Fullstack Developer",
      "Laravel Framework",
      "React Framework",
      "TypeScript",
      "FastAPI",
      "Celery & Redis",
      "Docker",
      "Docker Compose",
      "Caddy",
      "GitHub Actions",
      "MobaXterm",
    ],
  },
  {
    id: "cyber-security",
    title: "Cyber Security & Pentesting",
    icon: "Shield",
    skills: [
      "Cyber Security Analyst",
      "Network Security Analyst",
      "Pentester",
      "Web Application Security",
      "Mobile Application Security",
      "Security Research",
      "Network Analyst",
    ],
  },
  {
    id: "ai-cloud",
    title: "AI & Cloud Computing",
    icon: "Cloud",
    skills: [
      "Artificial Intelligence (AI)",
      "AI Engineer",
      "Large Language Model (LLM)",
      "vLLM (AI Model Serving)",
      "Natural Language Processing (NLP)",
      "Retrieval-Augmented Generation (RAG)",
      "Fine-tuning (SFT) LLM",
      "Qdrant (Vector Database)",
      "Docling (Document Parsing)",
      "Python",
      "Google Cloud Platform (GCP)",
      "Cloud Computing",
      "Machine Learning",
      "Deep Learning",
      "Sistem Terdistribusi",
    ],
  },
  {
    id: "data-analytics",
    title: "Data & Analytics",
    icon: "Database",
    skills: [
      "Python",
      "Analisis Data",
      "Data Analyst",
      "Data Visualisasi",
      "Pemrosesan Data",
      "Big Data",
      "Data Entry",
      "Data Preparation",
    ],
  },
  {
    id: "competencies",
    title: "Core Competencies",
    icon: "Cpu",
    skills: [
      "Problem Solving",
      "Analytical Thinking",
      "Communication",
      "Adaptability",
      "Team Leadership",
      "Policy Technical Review",
    ],
  },
];

export const education: Education[] = [
  {
    id: "uad",
    institution: "Universitas Ahmad Dahlan",
    degree: "S1 - Teknik Informatika",
    field: "Fakultas Teknologi Industri | Kab. Bantul, D.I. Yogyakarta",
    period: "2022 - 2026",
    gpa: "3.54",
    gpaScale: "4.00",
    predicate: "Cumlaude",
    description:
      "Lulus dengan predikat Cumlaude. Berfokus pada Web Developer, Keamanan Informasi, Cloud Computing, Sistem Terdistribusi, serta Artificial Intelligence (AI) dan Data. Berpengalaman sebagai Asisten Laboratorium Praktikum, Junior Web Developer, dan AI Engineer.",
  },
  {
    id: "sman-1-karimun",
    institution: "SMAN 1 Karimun",
    degree: "SMA / Sederajat",
    field: "IPA | Kab. Karimun, Kepulauan Riau",
    period: "2020 - 2022",
    gpa: "82.32",
    gpaScale: "100",
    description:
      "Menyelesaikan pendidikan tingkat menengah pada jurusan IPA dengan nilai akhir rata-rata 82.32.",
  },
];

export const certificates: Certificate[] = [
  {
    id: "magang-diskominfostaper",
    title: "Sertifikat Praktek Magang",
    issuer: "Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Karimun",
    year: "November 2025",
    url: "/certificates/Sertifikat Penghargaan Magang - M.Ridho Naufal Dwinanda Pakpahan.pdf",
    type: "certification",
  },
  {
    id: "toefl",
    title: "Sertifikat TOEFL Ahmad Dahlan Language Center",
    issuer: "Ahmad Dahlan Language Center (ADLC)",
    year: "Juni 2026 - Juni 2027",
    validity: "Juni 2026 - Juni 2027",
    url: "/certificates/toefl.pdf",
    type: "certification",
  },
  {
    id: "asisten-praktikum",
    title: "Sertifikat Asisten Praktikum",
    issuer: "Laboratorium Komputer S1 Informatika Universitas Ahmad Dahlan",
    year: "Juli 2026",
    // Image, not PDF: the preview falls back to the file itself.
    url: "/certificates/Sertifikat Asisten Praktikum - M.Ridho Naufal D.P.jpeg",
    type: "certification",
  },
  {
    id: "k3-cert",
    title: "Pelatihan Awareness Dasar K3 (Keselamatan dan Kesehatan Kerja)",
    issuer: "Ahmad Dahlan Training Center (ADTC)",
    year: "Agustus 2026",
    validity: "Agustus 2026",
    url: "/certificates/k3.pdf",
    type: "certification",
  },
  {
    id: "qhse-cert",
    title: "Pelatihan Awareness QHSE (Quality, Health, Safety, and Environment)",
    issuer: "Ahmad Dahlan Training Center (ADTC)",
    year: "Agustus 2026",
    validity: "Agustus 2026",
    url: "/certificates/qhse.pdf",
    type: "certification",
  },
  {
    id: "ccep",
    title: "Certified Cybersecurity Educator Professional (CCEP)",
    issuer: "Red Team Leaders Cybersecurity Training",
    year: "Oktober 2026",
    validity: "Oktober 2026",
    url: "/certificates/CCEP Sertifikat - M.Ridho Naufal D.P S.Kom.pdf",
    type: "certification",
  },
  {
    id: "data-science",
    title: "Data Science Essentials with Python",
    issuer: "Cisco Networking Academy",
    year: "Oktober 2026",
    validity: "Oktober 2026",
    url: "/certificates/Data Science Essentials.pdf",
    type: "certification",
  },
  {
    id: "data-analytics",
    title: "Data Analytics Essentials",
    issuer: "Cisco Networking Academy",
    year: "Oktober 2026",
    validity: "Oktober 2026",
    url: "/certificates/data-analytics.pdf",
    type: "certification",
  },
  {
    id: "lulus-tepat-waktu",
    title: "Sertifikat Lulus Tepat Waktu",
    issuer: "Fakultas Teknologi Industri, Universitas Ahmad Dahlan",
    year: "29 Oktober 2026",
    url: "/certificates/Sertifikat Lulus Tepat Waktu - M.Ridho Naufal Dwinanda Pakpahan.pdf",
    type: "certification",
  },
];

export const achievements: Achievement[] = [
  {
    id: "pubg-championship",
    title: "Juara 3 (3rd Place)",
    event: "PUBG Mobile Kalijaga Championship (PMKC)",
    year: "2024",
    context:
      "Sebagai Manager Esport Divisi Game PUBGM, berhasil membawa tim Esport Universitas Ahmad Dahlan meraih Juara 3 pada turnamen nasional PMKC.",
    rank: "3rd Place",
    images: [
      { src: "/achievements/Dokumentasi Juara 3 PMKC.jpg", caption: "Dokumentasi Juara 3 PMKC 2024" },
      { src: "/achievements/Sertifikat Apresiasi Manager PUBG Mobile E-Sports UAD.jpg", caption: "Sertifikat Apresiasi Manager PUBG Mobile E-Sports UAD 2024/2025" },
    ],
  },
];

export const socialLinks: SocialLink[] = [
  {
    platform: "Email",
    url: "mailto:ridhopakpahan@gmail.com",
    icon: "Mail",
  },
  {
    platform: "WhatsApp",
    url: "https://wa.me/6285229989866",
    icon: "Phone",
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/m-ridho-naufal-dwinanda-pakpahan-9296662a2/",
    icon: "Linkedin",
  },
  {
    platform: "GitHub",
    url: "https://github.com/ridhodp",
    icon: "Github",
  },
];
