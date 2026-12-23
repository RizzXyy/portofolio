export interface Project {
  title: string;
  category: "Full-Stack" | "UI/UX Design" | "IoT & Web";
  description: string;
  descriptionEn?: string;
  tech: string[];
  role: string;
  roleEn?: string;
  image?: string;
  highlight?: string;
  highlightEn?: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface Certificate {
  title: string;
  titleEn?: string;
  issuer: string;
  date: string;
  category: "Kompetisi" | "Sertifikasi" | "Organisasi";
  categoryEn?: string;
  image?: string;
  credentialUrl?: string;
}

export interface Organization {
  role: string;
  roleEn: string;
  organization: string;
  period: string;
  description: string;
  descriptionEn: string;
}

export const PROFILE = {
  name: "Rizki Isma Ramadhani",
  role: "Full-Stack Developer & UI/UX Designer",
  roleEn: "Full-Stack Developer & UI/UX Designer",
  tagline:
    "Membangun aplikasi web yang fungsional, terstruktur, dan berorientasi pada pengalaman pengguna—mulai dari perancangan antarmuka di Figma hingga arsitektur back-end.",
  taglineEn:
    "Building functional, well-structured web applications focused on user experience—from interface design in Figma to back-end architecture.",
  location: "Karawang, Jawa Barat",
  locationEn: "Karawang, West Java, Indonesia",
  email: "ismarizki987@gmail.com",
  github: "https://github.com/RizzXyy",
  linkedin: "https://linkedin.com/in/rizkiisma",
};

export const SKILLS = {
  frontendAndDesign: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "HTML/CSS",
    "Figma (UI/UX Prototyping)",
  ],
  backendAndDatabase: [
    "Node.js",
    "Laravel",
    "PHP",
    "MySQL",
    "REST API",
    "Git & GitHub",
  ],
};

export const ORGANIZATIONS = [
  {
    organization: "Himpunan Mahasiswa Informatika (HIMTIKA)",
    role: "Anggota Divisi Informasi dan Komunikasi",
    roleEn: "Information & Communication Division Member",
    period: "Jan 2025 - Nov 2025",
    description:
      "Mengelola publikasi, konten kreatif, dan alur komunikasi kegiatan akademik/non-akademik kampus.",
    descriptionEn:
      "Managed publications, creative content, and communication flows for academic and campus events.",
  },
  {
    organization: "Saka Wira Kartika Koramil 0401/Kota",
    role: "Bendahara Umum",
    roleEn: "General Treasurer",
    period: "2022 - 2024",
    description:
      "Menyusun RAB, mencatat arus kas, mengarsipkan bukti transaksi, dan menyusun LPJ keuangan organisasi.",
    descriptionEn:
      "Prepared budgets (RAB), tracked cash flow, archived transaction records, and compiled financial reports.",
  },
  {
    organization: "Ambalan Prabu Siliwangi - Martha Tiahahu",
    role: "Pemangku Adat",
    roleEn: "Customary Council Lead",
    period: "2023 - 2024",
    description:
      "Menjaga kode etik organisasi, memimpin sidang adat, dan menjadi mediator internal anggota.",
    descriptionEn:
      "Upheld organizational ethics, presided over council sessions, and mediated internal member disputes.",
  },
];

export const COMMITTEE_EXPERIENCE = [
  { event: "SEMANTIK 9.0", role: "Koordinator PDD", roleEn: "PDD Coordinator", year: "2025" },
  { event: "Multimedia Study Club", role: "Koordinator", roleEn: "Coordinator", year: "2025" },
  { event: "Musyawarah Anggota", role: "Bendahara Pelaksana", roleEn: "Executive Treasurer", year: "2025" },
  { event: "HIMTIKA GROW UP", role: "Anggota PDD", roleEn: "PDD Member", year: "2025" },
  { event: "IT Bootcamp", role: "Anggota PDD", roleEn: "PDD Member", year: "2025" },
  { event: "Inaugurasi", role: "Anggota PDD", roleEn: "PDD Member", year: "2025" },
];


export const PROJECTS: Project[] = [
  {
    title: "Supervisi Digital",
    category: "Full-Stack",
    role: "Full-Stack Developer & UI/UX Designer",
    roleEn: "Full-Stack Developer & UI/UX Designer",
    description:
      "Platform manajemen supervisi akademik dan portofolio guru berbasis web dengan pemisahan hak akses Kepala Sekolah dan Guru untuk digitalisasi administrasi yayasan sekolah.",
    descriptionEn:
      "Web-based academic supervision and teacher portfolio management platform with Principal and Teacher access roles for school foundation administration.",
    tech: ["TypeScript", "Next.js", "Tailwind CSS", "Figma"],
    highlight: "Siap Implementasi Sekolah",
    highlightEn: "School-Ready Platform",
    demoUrl: "https://supervisi-digital-inky.vercel.app/login",
    image: "/images/projects/supervisi-digital.jpg",
    repoUrl: "https://github.com/RizzXyy/supervisi-digital",
  },
  {
    title: "AKSARA (Aksi Saham Rasional)",
    category: "Full-Stack",
    role: "Software Developer",
    roleEn: "Software Developer",
    description:
      "Aplikasi web edukasi pasar modal dan penyaring saham berbasis AI untuk membantu analisis serta pengambilan keputusan investasi yang lebih terukur.",
    descriptionEn:
      "Capital market education web app and AI-assisted stock screener to support structured investment analysis and decision-making.",
    tech: ["Web App", "AI Screener", "Full-Stack"],
    highlight: "Kompetisi Software Development",
    highlightEn: "Software Development Competition",
    image: "/images/projects/aksara.jpg",
    demoUrl: "https://aksara.techsoft.my.id/",
    repoUrl: "https://github.com/AbdulHalim26/project_ihsg.git",
  },
  {
    title: "AgriGuard",
    category: "Full-Stack",
    role: "Software Developer",
    roleEn: "Software Developer",
    description:
      "Aplikasi web sistem peringatan dini pertanian padi, pelacakan rantai pasok, dan validasi klaim asuransi usaha tani (AUTP).",
    descriptionEn:
      "Web application for rice farming early warning, supply chain tracking, and farming insurance (AUTP) claim validation.",
    tech: ["JavaScript", "Next.js", "Node.js", "REST API"],
    highlight: "Kompetisi Software Development",
    highlightEn: "Software Development Competition",
    demoUrl: "https://agriguard-five.vercel.app/",
    image: "/images/projects/agriguard.jpg",
    repoUrl: "https://github.com/AbdulHalim26/agriguard.git",
  },
  {
    title: "FOORE (Food for Reuse & Ecosystem)",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    roleEn: "UI/UX Designer",
    description:
      "Perancangan antarmuka dan alur pengalaman pengguna untuk platform pengelolaan surplus pangan dan budidaya maggot berbasis ekonomi sirkular.",
    descriptionEn:
      "Interface design and user experience flow for a circular-economy surplus food management and maggot farming platform.",
    tech: ["Figma", "UI/UX Design", "Prototyping"],
    highlight: "Kompetisi UI/UX",
    highlightEn: "UI/UX Competition",
    demoUrl: "https://www.figma.com/design/aEGTRGJW2SUTvbHO6esAyp/Tim-Cukurukuk---FOORE?node-id=0-1&t=bDqPlN5EgXkTog7X-1",
    image: "/images/projects/foore.jpg",
    repoUrl: "#",
  },
  {
    title: "Kelana",
    category: "UI/UX Design",
    role: "UI/UX Designer",
    roleEn: "UI/UX Designer",
    description:
      "Desain UI/UX dan prototype interaktif dengan fokus pada alur navigasi yang intuitif dan konsistensi sistem desain.",
    descriptionEn:
      "UI/UX design and interactive prototype focused on intuitive navigation flows and design system consistency.",
    tech: ["Figma", "UI/UX Design", "User Flow"],
    highlight: "Kompetisi UI/UX",
    highlightEn: "UI/UX Competition",
    demoUrl: "https://www.figma.com/design/rlz41wIUXXiQujSgSQGmW3/KELANA-APP?node-id=117-1811&t=GbsMTkK6i7AjhGzV-1",
    image: "/images/projects/kelana.jpg",
    repoUrl: "#",
  },
  {
    title: "Kelola.in",
    category: "Full-Stack",
    role: "Back-End & Inventory Module Dev",
    roleEn: "Back-End & Inventory Module Developer",
    description:
      "Sistem manajemen operasional toko multi-role (Admin, Pemilik Toko, Karyawan) dengan fokus pada modul inventaris barang, satuan produk, dan pelacakan stok.",
    descriptionEn:
      "Multi-role store operations management system (Admin, Store Owner, Staff) focusing on item inventory, product units, and stock tracking.",
    tech: ["Laravel", "PHP", "MySQL", "Git"],
    demoUrl: "https://kelolarejeki.my.id/login",
    image: "/images/projects/kelola.jpg",
    repoUrl: "https://github.com/ursystempass/Kelola.in.git",
  },
  {
      title: "Kala Temu",
      category: "UI/UX & Web" as Project["category"],
      role: "Product Designer & Web Developer",
      roleEn: "Product Designer & Web Developer",
      description:
        "Layanan undangan pernikahan dan acara digital (kalatemu.id) dengan estetika sage green dan champagne gold, katalog WhatsApp Business, serta alur pembayaran QRIS.",
      descriptionEn:
        "Digital wedding and event invitation service (kalatemu.id) styled in sage green and champagne gold with a WhatsApp Business catalog and QRIS payment flow.",
      tech: ["Next.js", "Tailwind CSS", "WhatsApp Business"],
      highlight: "Sage & Gold Wedding Invites",
      highlightEn: "Sage & Gold Wedding Invites",
      demoUrl: "https://kalatemu-smoky.vercel.app/",
      image: "/images/projects/kalatemu.jpg",
      repoUrl: "https://github.com/RizzXyy/kalatemu.git",
    },
];

export const CERTIFICATES: Certificate[] = [
  {
    title: "Kompetisi UI/UX Design (Kelana)",
    titleEn: "UI/UX Design Competition (Kelana)",
    issuer: "Top 5 Finalist — UI/UX Design Competition, Pekan IT (Universitas Singaperbangsa Karawang)",
    date: "2025",
    category: "Kompetisi",
    categoryEn: "Competition",
    image: "/images/certificates/kelana.jpg",
    credentialUrl: "#",
  },
  {
    title: "Kompetisi UI/UX Design (FOORE)",
    titleEn: "UI/UX Design Competition (FOORE)",
    issuer: "Top 10 Finalist — Prog{r}amming 8.2 UI/UX National Competition (Universitas Prasetiya Mulya)",
    date: "2026",
    category: "Kompetisi",
    categoryEn: "Competition",
    image: "/images/certificates/foore.png",
    credentialUrl: "#",
    
  },
  {
    title: "Kompetisi Software Development (AgriGuard)",
    titleEn: "Software Development Competition (AgriGuard)",
    issuer: "Juara Harapan 1 — ICONFEST 2026 (Universitas Siliwangi)",
    date: "2026",
    category: "Kompetisi",
    categoryEn: "Competition",
    image: "/images/certificates/agriguard.jpg",
    credentialUrl: "#",
  },
    {
    title: "Kompetisi Software Development (AKSARA)",
    titleEn: "Software Development Competition (AKSARA)",
    issuer: "Peserta – Techsoft (Politeknik Negeri Indramayu)",
    date: "2026",
    category: "Kompetisi",
    categoryEn: "Competition",
    image: "/images/certificates/aksara.jpg",
    credentialUrl: "#",
  },
  {
  title: "Akselerasi Karier dan Produktivitas dengan Gemini",
  titleEn: "Career Acceleration and Productivity with Gemini",
  category: "Sertifikasi",
  categoryEn: "AI & Productivity",
  issuer: "Dicoding",
  date: "2026",
  image: "/images/certificates/gemini-produktivitas.jpg",
},
{
  title: "Memulai Pemrograman Dengan Java",
  titleEn: "Getting Started with Java Programming",
  category: "Sertifikasi",
  categoryEn: "Programming & OOP",
  issuer: "Dicoding",
  date: "2026",
  image: "/images/certificates/memulai-java.jpg",
},
];
export const WORK_EXPERIENCE = [
  {
    company: "Persatuan Sepak Bola Seluruh Indonesia (PSSI) Karawang",
    role: "Freelance - Graphic Design",
    roleEn: "Freelance - Graphic Design",
    period: "Jun 2025 - Agu 2025",
    description:
      "Merancang aset visual promosi lomba, dokumentasi foto/video kegiatan resmi, dan menjaga konsistensi branding.",
    descriptionEn:
      "Designed promotional assets, documented official events via photo/video, and maintained brand consistency.",
  },
  {
    company: "Virexa Futsal Academy Karawang",
    role: "Freelance - Media Kreatif",
    roleEn: "Freelance - Creative Media",
    period: "Feb 2026 - Mei 2026",
    description:
      "Membuat poster digital latihan/turnamen, dokumentasi langsung, dan konten kreatif untuk identitas akademi.",
    descriptionEn:
      "Created training/tournament posters, on-site coverage, and creative content for academy branding.",
  },
];