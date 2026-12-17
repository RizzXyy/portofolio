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

export const ORGANIZATIONS: Organization[] = [
  {
    role: "Staff Media Kreatif — Divisi Infokom",
    roleEn: "Creative Media Staff — Infokom Division",
    organization: "Himpunan Mahasiswa Informatika (HIMTIKA) UNSIKA",
    period: "2025 – Sekarang",
    description:
      "Memproduksi konten edukatif, mengelola publikasi serta dokumentasi kegiatan himpunan, dan menjaga konsistensi branding media sosial.",
    descriptionEn:
      "Produced educational content, managed event publication and documentation, and maintained consistent social media branding.",
  },
  {
    role: " Juru Adat Ambalan Prabu Siliwangi",
    roleEn: "General Treasurer (2 Terms) & Customary Officer (Juru Adat)",
    organization: "Pramuka SMAN 1 Majalaya",
    period: "Masa SMA",
    description:
      "Mengelola administrasi selama dua periode serta memimpin tata adat dan koordinasi kegiatan kepramukaan.",
    descriptionEn:
      "Managed organizational financial administration across two terms and led traditional protocols and scouting activity coordination.",
  },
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
    //image: "/images/projects/supervisi-digital.png",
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
    demoUrl: "#",
    repoUrl: "#",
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
    demoUrl: "#",
    repoUrl: "https://github.com/RizzXyy/chaintrack-agro",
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
    demoUrl: "#",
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
    demoUrl: "#",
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
    demoUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Promo Jajan Murce",
    category: "UI/UX & Web" as Project["category"],
    role: "Product Designer & Web Developer",
    roleEn: "Product Designer & Web Developer",
    description:
      "Storefront web mobile-first untuk produk F&B dan layanan digital dengan alur pemesanan cepat serta integrasi pembayaran QRIS.",
    descriptionEn:
      "Mobile-first web storefront for F&B items and digital services featuring fast ordering flow and QRIS payment integration.",
    tech: ["Next.js", "Tailwind CSS", "QRIS Integration"],
    highlight: "Mobile-First Storefront",
    highlightEn: "Mobile-First Storefront",
    demoUrl: "#",
    repoUrl: "#",
  },
];

export const CERTIFICATES: Certificate[] = [
  {
    title: "Kompetisi UI/UX Design (Kelana)",
    titleEn: "UI/UX Design Competition (Kelana)",
    issuer: "Top 5 Finalist — UI/UX Design Competition, Pekan IT (Universitas Singaperbangsa Karawang)",
    date: "2026",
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
];