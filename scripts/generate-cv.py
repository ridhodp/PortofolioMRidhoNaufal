"""Builds the CV PDF in the same layout as the original, filled from the portfolio data."""
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT, TA_RIGHT
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable, KeepTogether,
)
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.fonts import addMapping

OUT = sys.argv[1]
F = "C:/Windows/Fonts/"
pdfmetrics.registerFont(TTFont("Arial", F + "arial.ttf"))
pdfmetrics.registerFont(TTFont("Arial-Bold", F + "arialbd.ttf"))
pdfmetrics.registerFont(TTFont("Arial-Italic", F + "ariali.ttf"))
pdfmetrics.registerFont(TTFont("Arial-BoldItalic", F + "arialbi.ttf"))
addMapping("Arial", 0, 0, "Arial")
addMapping("Arial", 1, 0, "Arial-Bold")
addMapping("Arial", 0, 1, "Arial-Italic")
addMapping("Arial", 1, 1, "Arial-BoldItalic")

BODY = 8.6
name_s = ParagraphStyle("name", fontName="Arial-Bold", fontSize=14.5, leading=18, alignment=TA_CENTER)
contact_s = ParagraphStyle("contact", fontName="Arial", fontSize=8.2, leading=11.5, alignment=TA_CENTER)
summary_s = ParagraphStyle("summary", fontName="Arial", fontSize=BODY, leading=13.2, alignment=TA_JUSTIFY)
section_s = ParagraphStyle("section", fontName="Arial-Bold", fontSize=10.5, leading=13)
left_s = ParagraphStyle("left", fontName="Arial-Bold", fontSize=BODY, leading=12)
right_s = ParagraphStyle("right", fontName="Arial-Bold", fontSize=BODY, leading=12, alignment=TA_RIGHT)
sub_s = ParagraphStyle("sub", fontName="Arial-Italic", fontSize=BODY, leading=12)
desc_s = ParagraphStyle("desc", fontName="Arial", fontSize=BODY, leading=12.6, alignment=TA_JUSTIFY, leftIndent=8 * mm)
# The thesis under Pendidikan lines up with the IPK and Predikat lines above it.
thesis_s = ParagraphStyle("thesis", parent=desc_s, leftIndent=0)
# Its title line is left-aligned: justifying a two-line title spreads the words too far apart.
thesis_title_s = ParagraphStyle("thesis_title", parent=thesis_s, alignment=TA_LEFT)
bullet_s = ParagraphStyle(
    "bullet", parent=desc_s, leftIndent=11 * mm, bulletIndent=7.5 * mm, bulletFontName="Arial", spaceAfter=1.5,
)
tech_s = ParagraphStyle("tech", fontName="Arial", fontSize=BODY, leading=12.6, leftIndent=8 * mm, spaceBefore=1, spaceAfter=2)
skills_s = ParagraphStyle("skills", fontName="Arial", fontSize=BODY, leading=12.6, alignment=TA_JUSTIFY)

W = letter[0] - 2 * 25 * mm - 12  # frame has 6pt padding on each side

story = []
# Section heading waiting for its first entry, so a heading never ends a page on its own.
pending = []


def section(title):
    pending[:] = [
        Spacer(1, 9),
        Paragraph(title, section_s),
        HRFlowable(width="100%", thickness=0.7, color="black", spaceBefore=2, spaceAfter=8),
    ]


def with_heading(flowables):
    """Prefix the pending section heading (if any) to the first block of a section."""
    head = pending[:]
    pending.clear()
    return head + flowables


def row(left, right, sub=None, desc=None, tech=None, desc_style=desc_s, note=None):
    t = Table([[Paragraph(left, left_s), Paragraph(right, right_s)]], colWidths=[W * 0.70, W * 0.30] if right else [W, 0])
    t.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    head = with_heading([t])
    if sub:
        head.append(Paragraph(sub, sub_s))
    if note:
        head.append(Paragraph(note, thesis_title_s))
    if tech:
        head.append(Paragraph(f"<b>Tech Stack:</b> {', '.join(tech)}", tech_s))
    if isinstance(desc, list):
        # One "-" line per duty; the heading stays with the first line, the rest may run onto the next page.
        bullets = [Paragraph(item, bullet_s, bulletText="-") for item in desc]
        story.append(KeepTogether(head + bullets[:1]))
        story.extend(bullets[1:])
    elif desc:
        story.append(KeepTogether(head + [Paragraph(desc, desc_style)]))
    else:
        story.append(KeepTogether(head))
    story.append(Spacer(1, 7))


def joined(items):
    """Duties as a "-" list, each item ending with a period."""
    return [i.rstrip(".") + "." for i in items]


# ---- Header -----------------------------------------------------------------
story.append(Paragraph("M.RIDHO NAUFAL DWINANDA PAKPAHAN", name_s))
story.append(Paragraph(
    "Jl. Tanah Abang 5 No.54F, RT.14/RW.2, Petojo Selatan, Kecamatan Gambir, Kota Jakarta Pusat<br/>"
    "ridhopakpahan@gmail.com | 085229989866 | Portofolio: portofoliomridhonaufal.vercel.app<br/>"
    "LinkedIn: linkedin.com/in/m-ridho-naufal-dwinanda-pakpahan-9296662a2 | GitHub: github.com/ridhodp",
    contact_s,
))
story.append(HRFlowable(width="100%", thickness=0.7, color="black", spaceBefore=4, spaceAfter=0))

# ---- Profile ------------------------------------------------------------------
section("PROFIL")
story.extend(with_heading([Paragraph(
    "Lulusan S1 Teknik Informatika Universitas Ahmad Dahlan yang meraih predikat Cumlaude dengan IPK 3.54/4.00, "
    "memiliki pengalaman sebagai Junior Web Developer Intern dibidang TIK Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Karimun "
    "serta pernah menjadi peserta Maganghub Batch 2 sebagai Penelaah Teknis Kebijakan (Digitalisasi Perencanaan dan "
    "Kemitraan) di Biro Perencanaan, Kementerian Komunikasi dan Digital Republik Indonesia. Memiliki kompetensi dalam "
    "pengembangan aplikasi berbasis website, pengelolaan database, analisis keamanan website, cloud computing "
    "menggunakan Google Cloud Platform (GCP), serta Artificial Intelligence (AI). Dalam peran sebagai Penelaah Teknis "
    "Kebijakan, terlibat dalam pengembangan project website berbasis AI untuk membantu proses review dokumen TOR dan "
    "RAB. Berpengalaman membangun Sistem Informasi Buku Tamu Digital berbasis website dengan penerapan CRUD, "
    "pengolahan data, pengelolaan database, dan integrasi fitur digital. Memiliki pemahaman dalam Web Developer, "
    "Database Management, Cloud Computing, Cyber Security, Security Research, dan Artificial Intelligence. "
    "Berpengalaman melakukan penelitian tugas akhir di bidang Keamanan Informasi, khususnya Penetration Testing untuk "
    "menganalisis keamanan website. Selain itu, berpengalaman sebagai Asisten Laboratorium Praktikum Sistem "
    "Terdistribusi dalam membantu pelaksanaan praktikum dan mendampingi mahasiswa memahami konsep serta implementasi "
    "sistem terdistribusi. Memiliki kemampuan problem solving, analytical thinking, komunikasi, serta adaptasi yang "
    "baik terhadap lingkungan kerja dan teknologi baru.",
    summary_s,
)]))

# ---- Education ----------------------------------------------------------------
section("PENDIDIKAN")
row(
    "S1 - UNIVERSITAS AHMAD DAHLAN, Kab. Bantul, Daerah Istimewa Yogyakarta, Indonesia",
    "2022 - 2026",
    "Teknik Informatika, Fakultas Teknologi Industri<br/>IPK 3.54/4.00<br/>Predikat: Cumlaude",
    "Melakukan penelitian tugas akhir di bidang Keamanan Informasi, khususnya Penetration Testing dengan metode PTES "
    "(Penetration Testing Execution Standard) untuk menganalisis keamanan aplikasi website SMAN 1 Pundong, menguji "
    "postur pertahanan terhadap eksploitasi celah, dan merancang skema mitigasi proteksi data. Fokus: Penetration "
    "Testing, Web Application Security, Vulnerability Assessment, serta Security Analysis &amp; Hardening.",
    desc_style=thesis_s,
    note="<b>Tugas Akhir:</b> Analisis Keamanan Website SMAN 1 Pundong Menggunakan Metode PTES "
    "(Keamanan Informasi / Information Security)",
)

# ---- Organization -------------------------------------------------------------
section("PENGALAMAN ORGANISASI")
row(
    "Esport Universitas Ahmad Dahlan - D.I. Yogyakarta, Indonesia",
    "April 2024 - Agustus 2025",
    "Manager Esport Divisi Game PUBG Mobile",
    joined([
        "Memimpin operasional dan manajemen roster divisi PUBG Mobile UAD",
        "Menyusun jadwal latihan, strategi kompetisi, dan evaluasi performa pemain",
        "Membawa tim Esport UAD meraih Juara 3 Turnamen PMKC (Pubg Mobile Kalijaga Championship) 2024",
    ]),
)

# ---- Experience ---------------------------------------------------------------
section("PENGALAMAN KERJA")
row(
    "Biro Perencanaan Kementerian Komunikasi dan Digital Republik Indonesia - Kota Adm. Jakarta Pusat, DKI Jakarta, Indonesia",
    "September 2026 - Sekarang",
    "Maganghub Batch 2 Penelaah Teknis Kebijakan (Digitalisasi Perencanaan dan Kemitraan)",
    joined([
        "Membantu team AITF UGM Batch 2 membangun AI untuk me-review dokumen TOR dan RAB yang hasilnya sama dengan reviewer manusia pada 87,7% butir checklist, menemukan 85,7% temuan manual, dan memproses setiap pengajuan dalam rata-rata ±31 detik",
        "Membangun pipeline RAG (Docling, embedding E5, Qdrant hybrid dense + BM25) dan mengintegrasikan model bahasa melalui vLLM untuk menilai substansi dokumen terhadap RPJMN, Renstra, dan PMK",
        "Melakukan fine-tuning (SFT) model dan menyusun dataset sintetis TOR untuk pelatihan dan evaluasi",
        "Mengotomatiskan ekstraksi dokumen (PDF, DOCX, XLSX, scan), pemeriksaan kelengkapan format berbasis aturan PMK, dan pencocokan kode akun serta harga satuan dengan tabel BAS dan SBM",
        "Merancang alur human-in-the-loop dengan jejak audit dan kontrol akses berbasis peran, sehingga setiap temuan disertai bukti halaman dan kutipan",
        "Membangun dan men-deploy aplikasi full-stack (FastAPI, Celery, Redis, PostgreSQL, React, TypeScript) ke VPS dengan Docker Compose, Caddy, dan GitHub Actions",
    ]),
)
row(
    "Laboratorium Informatika UAD - Kab. Bantul, Daerah Istimewa Yogyakarta, Indonesia",
    "Maret 2026 - Juli 2026",
    "Asisten Laboratorium Praktikum Sistem Terdistribusi",
    joined([
        "Membantu dosen mengawasi jalannya praktikum",
        "Mendampingi praktikan atau mahasiswa praktikum",
        "Memandu praktikan menyelesaikan kursus, hands-on lab, dan skill badge pada alur pembelajaran Google Cloud Computing Foundations",
        "Menjelaskan dasar-dasar Google Cloud seperti Compute Engine, Cloud Storage, jaringan (VPC), serta pengelolaan resource dan IAM kepada praktikan",
        "Membantu praktikan mengatasi kendala teknis saat mengerjakan lab di Google Cloud Console dan Cloud Shell",
        "Memantau progres penyelesaian lab dan perolehan sertifikat Google Cloud Computing Foundations oleh praktikan",
    ]),
)
row(
    "Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Karimun - Kab. Karimun, Kepulauan Riau, Indonesia",
    "Agustus 2025 - November 2025",
    "Junior Web Developer Intern",
    joined([
        "Membangun buku tamu digital berbasis website dengan arsitektur CRUD yang menggantikan pencatatan kunjungan manual",
        "Merancang database MySQL untuk mengelola data kunjungan tamu, akun pengguna, dan konten website",
        "Membuat laporan kunjungan dengan filter waktu dan bidang, yang bisa diekspor ke PDF",
        "Mengembangkan panel admin untuk mengubah isi website tanpa mengubah kode",
        "Menerapkan login dengan dua tingkat pengguna (Admin dan User)",
    ]),
)

# ---- Projects (repository and live preview links live on the portfolio only) --
section("PROYEK")
for title, sub, tech, points in [
    (
        "Website Review Dokumen TOR &amp; RAB Berbasis AI vLLM (Jeli)",
        "Biro Perencanaan Komdigi RI",
        ["React", "TypeScript", "FastAPI", "PostgreSQL", "Celery", "Redis", "Qdrant", "vLLM", "Docker"],
        [
            "Platform web untuk me-review dokumen TOR dan RAB secara otomatis dengan AI, lengkap dengan alur pengajuan Satker dan verifikasi ROCAN",
            "Pipeline RAG dan pemeriksaan checklist berbasis aturan PMK, dengan bukti halaman dan kutipan pada setiap temuan",
        ],
    ),
    (
        "Sistem Informasi Buku Tamu Digital",
        "Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Karimun",
        ["PHP", "MySQL", "Bootstrap", "DataTables", "Dompdf"],
        [
            "Buku tamu digital berbasis CRUD untuk pencatatan, pengarsipan, dan pelaporan kunjungan dinas secara paperless",
            "Laporan kunjungan dengan filter waktu dan bidang, ekspor PDF, panel admin konten, serta login Admin dan User",
        ],
    ),
    (
        "AyatulQuran: Web App Baca Al-Qur'an dengan Asisten AI",
        "Proyek Pribadi",
        ["React", "TypeScript", "Vite", "Tailwind CSS", "Google Gemini", "TanStack Query", "Zustand", "Vitest", "Vercel"],
        [
            "Web app baca Al-Qur'an dengan teks Arab, transliterasi, terjemahan Kemenag, dan murottal imam Masjidil Haram per ayat",
            "Asisten AI berbasis Google Gemini yang menjawab dari terjemahan dan tafsir dengan rujukan ayat yang diverifikasi",
            "Dilengkapi Tahlil, kumpulan Doa, Jadwal Sholat, tema terang/gelap, dan tampilan responsif di semua device",
        ],
    ),
]:
    row(title, "", sub, joined(points), tech=tech)

# ---- Skills -------------------------------------------------------------------
section("KEAHLIAN")
skills = [
    ("Web &amp; Software Developer",
     "Web Developer, PHP Developer, Building Website, CRUD Developer, Database Management, MySQL, PostgreSQL, "
     "Frontend Developer, Backend Developer, Fullstack Developer, Software Engineer, Laravel Framework, React Framework, "
     "TypeScript, FastAPI, Celery &amp; Redis, Docker, Docker Compose, Caddy, GitHub Actions, DevOps Engineer, MobaXterm"),
    ("Cyber Security &amp; Pentesting",
     "Cyber Security Analyst, Network Security Analyst, Pentester, Web Application Security, Mobile Application "
     "Security, Security Research, Network Analyst"),
    ("AI &amp; Cloud Computing",
     "Artificial Intelligence (AI), AI Engineer, Large Language Model (LLM), vLLM (AI Model Serving), Natural Language "
     "Processing (NLP), Retrieval-Augmented Generation (RAG), Fine-tuning (SFT) LLM, Qdrant (Vector Database), Docling "
     "(Document Parsing), Python, Google Cloud Platform (GCP), Cloud Computing, Machine Learning, Deep Learning, "
     "Sistem Terdistribusi"),
    ("Data &amp; Analytics",
     "Python, Analisis Data, Data Analyst, Data Visualisasi, Pemrosesan Data, Big Data, Data Entry, Data Preparation"),
    ("Core Competencies",
     "Problem Solving, Analytical Thinking, Communication, Adaptability, Team Leadership, Policy Technical Review"),
    ("Language Skills", "English, Indonesia"),
]
for label, items in skills:
    story.append(KeepTogether(with_heading([Paragraph(f"<b>{label}:</b> {items}.", skills_s)])))
    story.append(Spacer(1, 3))

# ---- Certifications -----------------------------------------------------------
section("SERTIFIKAT")
for left, right, sub in [
    ("Sertifikat Praktek Magang", "November 2025", "Dinas Komunikasi, Informatika, Statistik dan Persandian Kabupaten Karimun"),
    ("Sertifikat TOEFL", "Juni 2026 - Juni 2027", "Ahmad Dahlan Language Center (ADLC)"),
    ("Sertifikat Asisten Praktikum", "Juli 2026", "Laboratorium Komputer S1 Informatika Universitas Ahmad Dahlan"),
    ("Certified Cybersecurity Educator Professional (CCEP)", "Oktober 2026", "Red Team Leaders Cybersecurity Training"),
    ("Data Science Essentials with Python", "Oktober 2026", "CISCO Networking Academy"),
    ("Data Analytics Essentials", "Oktober 2026", "CISCO Networking Academy"),
    ("Sertifikat Lulus Tepat Waktu", "29 Oktober 2026", "Fakultas Teknologi Industri, Universitas Ahmad Dahlan"),
]:
    row(left, right, sub)

# ---- Training -----------------------------------------------------------------
section("PELATIHAN")
row("Metodologi Pelatihan - Awareness Dasar K3 (Keselamatan dan Kesehatan Kerja)", "Agustus 2026", "Ahmad Dahlan Training Center (adtc)")
row("Metodologi Pelatihan - Awareness QHSE (Quality, Health, Safety, and Environment)", "Agustus 2026", "Ahmad Dahlan Training Center (adtc)")

# ---- Achievements -------------------------------------------------------------
section("PENCAPAIAN")
row(
    "Sebagai Manager Esport Divisi Game PUBGM Pernah Berhasil Membawa Tim Esport UAD Menjuarai Turnament PMKC Pada "
    "Posisi Juara 3 (Pubg Mobile Kalijaga Championship)",
    "2024",
)
row("Lulus Kuliah Tepat Waktu (3 Tahun 8 Bulan)", "2026")

doc = SimpleDocTemplate(
    OUT, pagesize=letter,
    leftMargin=25 * mm, rightMargin=25 * mm, topMargin=18 * mm, bottomMargin=18 * mm,
    title="CV - M.Ridho Naufal Dwinanda Pakpahan, S.Kom",
    author="M.Ridho Naufal Dwinanda Pakpahan",
)
doc.build(story)
print("ok", OUT)
