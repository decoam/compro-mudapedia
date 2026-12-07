export type NetworkId = "SOLANA" | "SUI" | "ETH" | "BNB" | "TRON";

export interface PackageTier {
  id: string;
  tierName: string;
  price: string;
  period: string;
  summary: string;
  features: string[];
  highlighted?: boolean;
}

export interface NetworkPricing {
  id: NetworkId;
  label: string;
  standard: string;
  description: string;
  tiers: PackageTier[];
}

export interface TeamMember {
  id: string;
  name: string;
  initial: string;
  role: string;
  category: "TEAM" | "MAGANG";
  instagram: string;
  linkedin: string;
}

export interface AlumniMember {
  id: string;
  name: string;
  initials: string;
  cohort: "Angkatan 2025" | "Angkatan 2026";
  formerRole: string;
  currentRole: string;
  instagram: string;
  linkedin: string;
}

export interface GalleryItem {
  id: string;
  category: "KEGIATAN" | "INSTAGRAM";
  title: string;
  summary: string;
  detail: string;
  tag: string;
  mediaLabel: string;
}

export const WHATSAPP_NUMBER = "6285119836002";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const COMPANY_INFO = {
  brand: "MUDAPEDIA",
  legalName: "PT Mudapedia Digital Indonesia",
  tagline: "Membangun infrastruktur Web3 dan solusi digital yang terukur untuk pertumbuhan bisnis Anda.",
  hoursDays: "Senin - Jum'at",
  hoursTime: "08.00 - 16.00 WIB",
  phoneDisplay: "0851-1983-6002",
  phoneHref: "tel:085119836002",
  email: "mudapediadigitalindonesia@gmail.com",
  addressLines: [
    "Perum Gedong Blok. D No.5",
    "Kertosari, Kec. Banyuwangi, Kabupaten Banyuwangi, Jawa Timur 68418",
  ],
};

export const HERO_STATS = [
  { value: "150+", label: "Total Proyek" },
  { value: "99%", label: "Rate Kepuasan" },
  { value: "48M+", label: "Volume Transaksi" },
];

export const PARTNERS = [
  { id: "blockchain", name: "Digital Blockchain Indonesia", code: "DBI" },
  { id: "pavo", name: "Official Pavo", code: "PAVO" },
  { id: "nagapara", name: "Nagapara", code: "NGP" },
  { id: "gaswin", name: "Gaswin Artha Suar", code: "GAS" },
];

export const ABOUT_VISION_MISSION = {
  vision:
    "Kami menjadi Perusahaan Digital Agency yang terdepan dalam membantu para pebisnis mengembangkan usahanya.",
  mission:
    "Memahami bahwa era digital telah membuka pintu menuju peluang yang tak terbatas, dan kami hadir sebagai solusi yang cerdas dan terpercaya untuk membantu Anda mengembangkan bisnis dalam dunia yang terus berubah. Sebagai perusahaan inovatif, kami menawarkan rangkaian layanan yang dirancang khusus untuk memenuhi kebutuhan bisnis modern.",
};

export const WHY_CHOOSE_US = [
  {
    index: "01",
    title: "Teknologi Terdepan",
    description: "Arsitektur Blockchain & Web3 mutakhir.",
  },
  {
    index: "02",
    title: "Aman & Terpercaya",
    description: "Sistem keamanan berlapis smart contract.",
  },
  {
    index: "03",
    title: "Performa Optimal",
    description: "Infrastruktur server berkecepatan tinggi.",
  },
  {
    index: "04",
    title: "Solusi Kustom",
    description: "Disesuaikan dengan skala spesifik proyek.",
  },
];

export const ECOSYSTEM_PACKAGES = [
  {
    id: "starter-web3",
    title: "Paket Starter Web3",
    accent: "cyan" as const,
    description:
      "Cocok untuk peluncuran awal token dan MVP dengan alur deployment yang jelas serta terverifikasi.",
    points: [
      "Smart contract token (Solana/EVM) + uji testnet & verifikasi explorer",
      "Setup pool likuiditas awal & struktur dasar tokenomics",
      "Landing page proyek + handover penuh source code & dokumentasi",
    ],
  },
  {
    id: "enterprise-full",
    title: "Paket Enterprise Full-Suite",
    accent: "indigo" as const,
    description:
      "Untuk proyek berskala penuh yang membutuhkan kesiapan dokumen teknis, keamanan kontrak, dan ekspansi komunitas.",
    points: [
      "Penyusunan whitepaper teknis & arsitektur tokenomics/vesting",
      "Koordinasi security review / audit smart contract & kesiapan launch",
      "Kampanye media komunitas global + post-launch technical support",
    ],
  },
];

export const ENGINEERING_FOUNDATIONS = [
  {
    index: "STD-01",
    title: "Sistem Terdistribusi",
    description:
      "Arsitektur modular yang dirancang agar tetap stabil saat beban trafik meningkat.",
  },
  {
    index: "STD-02",
    title: "Keamanan & Audit",
    description:
      "Evaluasi celah dan pengendalian akses berlapis sebelum sistem digunakan produksi.",
  },
  {
    index: "STD-03",
    title: "Kesiapan Skalabilitas",
    description:
      "Struktur siap dikembangkan mengikuti pertumbuhan fitur dan kebutuhan bisnis.",
  },
];

export const SERVICES_ASSISTANCE = [
  {
    index: "01",
    title: "Pengembangan Produk & Web3",
    description:
      "Pembuatan aplikasi web, platform digital, dan solusi Web3 yang fungsional sesuai kebutuhan operasional klien.",
  },
  {
    index: "02",
    title: "Integrasi & Smart Contract",
    description:
      "Implementasi kontrak pintar, koneksi dompet digital, serta integrasi sistem agar alur transaksi berjalan lancar.",
  },
  {
    index: "03",
    title: "Konsultasi & Pendampingan Proyek",
    description:
      "Diskusi teknis, penyusunan alur rilis, dan dukungan lanjutan mulai dari tahap perancangan hingga peluncuran.",
  },
];

export const NETWORK_PRICING: NetworkPricing[] = [
  {
    id: "SOLANA",
    label: "SOLANA",
    standard: "SPL Token",
    description:
      "Peluncuran token berkecepatan tinggi di ekosistem Solana dengan biaya transaksi rendah dan listing bursa mitra.",
    tiers: [
      {
        id: "solana-dasar",
        tierName: "Paket Dasar",
        price: "Rp 35.500.000",
        period: "/proyek",
        summary:
          "Pembuatan token Solana (1 juta supply), likuiditas awal, web + domain 1 thn, & listing.",
        features: [
          "Pembuatan token di jaringan SOLANA",
          "Supply Koin 1 Juta",
          "Tambahkan Likuiditas Rp 900.000",
          "Media Sosial (X/Twitter)",
          "Telegram (5 anggota)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
        ],
      },
      {
        id: "solana-standar",
        tierName: "Paket Standar",
        price: "Rp 70.000.000",
        period: "/proyek",
        highlighted: true,
        summary:
          "Pembuatan token Solana (5 juta supply), likuiditas Rp 1.500.000, Telegram 50 anggota, web + domain 1 thn, & 2 postingan promosi.",
        features: [
          "Pembuatan token di jaringan SOLANA",
          "Supply Koin 5 Juta",
          "Tambahkan Likuiditas Rp 1.500.000",
          "Media Sosial (X/Twitter)",
          "Telegram (50 anggota)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
          "2 postingan pertama untuk promosi",
        ],
      },
      {
        id: "solana-lanjutan",
        tierName: "Paket Lanjutan",
        price: "Rp 120.000.000",
        period: "/proyek",
        summary:
          "Pembuatan token Solana (10 juta supply), likuiditas Rp 5.000.000, Telegram 100 anggota, web + domain 1 thn, & pencatatan eksklusif.",
        features: [
          "Pembuatan token di jaringan SOLANA",
          "Supply Koin 10 Juta",
          "Tambahkan Likuiditas Rp 5.000.000",
          "Media Sosial (X/Twitter, Telegram 100 anggota)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
          "10 postingan pertama untuk promosi",
          "Pencatatan eksklusif di Garuda Exchanger dan Bursa lainnya",
        ],
      },
    ],
  },
  {
    id: "SUI",
    label: "SUI",
    standard: "Move Object",
    description:
      "Implementasi token di jaringan SUI berbasis Move dengan kesiapan situs web, media sosial, dan listing NusaDex.",
    tiers: [
      {
        id: "sui-dasar",
        tierName: "Paket Dasar",
        price: "Rp 26.000.000",
        period: "/proyek",
        summary:
          "Token SUI (1 juta supply), likuiditas, X/Telegram/IG, web + domain, & buku manual.",
        features: [
          "Pembuatan token di jaringan SUI",
          "Supply Koin 1 Juta",
          "Tambahkan Likuiditas Awal",
          "Media Sosial (X/Twitter, Telegram, Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual & Dokumentasi",
        ],
      },
      {
        id: "sui-standar",
        tierName: "Paket Standar",
        price: "Rp 35.000.000",
        period: "/proyek",
        highlighted: true,
        summary:
          "Token SUI (5 juta supply), paket medsos lengkap, web + domain, & 3 postingan promosi.",
        features: [
          "Pembuatan token di jaringan SUI",
          "Supply Koin 5 Juta",
          "Tambahkan Likuiditas Awal",
          "Paket Media Sosial Lengkap (X/Twitter, Telegram, Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Putih & Buku Manual",
          "3 postingan promosi awal",
        ],
      },
      {
        id: "sui-lanjutan",
        tierName: "Paket Lanjutan",
        price: "Rp 80.000.000",
        period: "/proyek",
        summary:
          "Token SUI (10 juta supply), NusaDex, X terverifikasi, supply khusus, & 50 pemegang dompet.",
        features: [
          "Pembuatan token di jaringan SUI",
          "Supply Koin 10 Juta (opsi supply khusus)",
          "Integrasi & Listing NusaDex",
          "Akun X/Twitter Terverifikasi & Paket Medsos Lengkap",
          "Situs Web + Domain Gratis 1 Tahun",
          "Distribusi awal 50 pemegang dompet",
        ],
      },
    ],
  },
  {
    id: "ETH",
    label: "ETH",
    standard: "ERC-20",
    description:
      "Solusi peluncuran token Ethereum standar ERC-20 untuk proyek dengan kebutuhan likuiditas dan jangkauan ekosistem luas.",
    tiers: [
      {
        id: "eth-dasar",
        tierName: "Paket Dasar",
        price: "Rp 222.000.000",
        period: "/proyek",
        summary:
          "Token Ethereum (1 juta supply), likuiditas awal, medsos lengkap, web + domain, & listing.",
        features: [
          "Pembuatan token di jaringan ETH (ERC-20)",
          "Supply Koin 1 Juta",
          "Tambahkan Likuiditas Awal",
          "Paket Media Sosial Lengkap",
          "Situs Web + Domain Gratis 1 Tahun",
          "Listing Bursa Mitra",
        ],
      },
      {
        id: "eth-standar",
        tierName: "Paket Standar",
        price: "Rp 650.000.000",
        period: "/proyek",
        highlighted: true,
        summary:
          "Token Ethereum (5 juta supply), likuiditas Rp 10 juta, medsos lengkap, & 3 postingan promosi.",
        features: [
          "Pembuatan token di jaringan ETH (ERC-20)",
          "Supply Koin 5 Juta",
          "Tambahkan Likuiditas Rp 10.000.000",
          "Paket Media Sosial Lengkap",
          "Situs Web + Domain Gratis 1 Tahun",
          "3 postingan promosi awal",
        ],
      },
      {
        id: "eth-lanjutan",
        tierName: "Paket Lanjutan",
        price: "Rp 1.300.000.000",
        period: "/proyek",
        summary:
          "Token Ethereum (10 juta supply), NusaDex, X terverifikasi, supply khusus, & 50 pemegang dompet.",
        features: [
          "Pembuatan token di jaringan ETH (ERC-20)",
          "Supply Koin 10 Juta (opsi supply khusus)",
          "Integrasi & Listing NusaDex",
          "Akun X/Twitter Terverifikasi",
          "Situs Web + Domain Gratis 1 Tahun",
          "Distribusi awal 50 pemegang dompet",
        ],
      },
    ],
  },
  {
    id: "BNB",
    label: "BNB",
    standard: "BEP-20",
    description:
      "Pengembangan token BNB Chain (BEP-20) dengan dukungan likuiditas terukur, dokumentasi teknis, dan kesiapan komunitas.",
    tiers: [
      {
        id: "bnb-dasar",
        tierName: "Paket Dasar",
        price: "Rp 80.000.000",
        period: "/proyek",
        summary:
          "Token BNB (1 juta supply), medsos lengkap, web + domain 1 thn, buku manual & putih.",
        features: [
          "Pembuatan token di jaringan BNB (BEP-20)",
          "Supply Koin 1 Juta",
          "Paket Media Sosial Lengkap",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual & Buku Putih",
        ],
      },
      {
        id: "bnb-standar",
        tierName: "Paket Standar",
        price: "Rp 160.000.000",
        period: "/proyek",
        highlighted: true,
        summary:
          "Token BNB (5 juta supply), likuiditas Rp 5 juta, web + domain, & 3 postingan promosi.",
        features: [
          "Pembuatan token di jaringan BNB (BEP-20)",
          "Supply Koin 5 Juta",
          "Tambahkan Likuiditas Rp 5.000.000",
          "Paket Media Sosial Lengkap",
          "Situs Web + Domain Gratis 1 Tahun",
          "3 postingan promosi awal",
        ],
      },
      {
        id: "bnb-lanjutan",
        tierName: "Paket Lanjutan",
        price: "Rp 222.000.000",
        period: "/proyek",
        summary:
          "Token BNB (10 juta supply), likuiditas Rp 100 juta, NusaDex, X terverifikasi, & 50 holder.",
        features: [
          "Pembuatan token di jaringan BNB (BEP-20)",
          "Supply Koin 10 Juta",
          "Tambahkan Likuiditas Rp 100.000.000",
          "Integrasi & Listing NusaDex",
          "Akun X/Twitter Terverifikasi",
          "Distribusi awal 50 holder",
        ],
      },
    ],
  },
  {
    id: "TRON",
    label: "TRON",
    standard: "TRC-20",
    description:
      "Peluncuran token TRON (TRC-20) dengan efisiensi biaya transfer, setup likuiditas awal, dan kampanye promosi terintegrasi.",
    tiers: [
      {
        id: "tron-dasar",
        tierName: "Paket Dasar",
        price: "Rp 71.000.000",
        period: "/proyek",
        summary:
          "Token TRON (1 juta supply), likuiditas Rp 3 juta, medsos lengkap, web + domain, & listing.",
        features: [
          "Pembuatan token di jaringan TRON (TRC-20)",
          "Supply Koin 1 Juta",
          "Tambahkan Likuiditas Rp 3.000.000",
          "Paket Media Sosial Lengkap",
          "Situs Web + Domain Gratis 1 Tahun",
          "Listing Bursa Mitra",
        ],
      },
      {
        id: "tron-standar",
        tierName: "Paket Standar",
        price: "Rp 125.000.000",
        period: "/proyek",
        highlighted: true,
        summary:
          "Token TRON (5 juta supply), likuiditas Rp 5 juta, web + domain, & 3 postingan promosi.",
        features: [
          "Pembuatan token di jaringan TRON (TRC-20)",
          "Supply Koin 5 Juta",
          "Tambahkan Likuiditas Rp 5.000.000",
          "Paket Media Sosial Lengkap",
          "Situs Web + Domain Gratis 1 Tahun",
          "3 postingan promosi awal",
        ],
      },
      {
        id: "tron-lanjutan",
        tierName: "Paket Lanjutan",
        price: "Rp 169.000.000",
        period: "/proyek",
        summary:
          "Token TRON (10 juta supply), likuiditas Rp 11 juta, NusaDex, 10 promo, & X terverifikasi.",
        features: [
          "Pembuatan token di jaringan TRON (TRC-20)",
          "Supply Koin 10 Juta",
          "Tambahkan Likuiditas Rp 11.000.000",
          "Integrasi & Listing NusaDex",
          "10 postingan promosi awal",
          "Akun X/Twitter Terverifikasi",
        ],
      },
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "iqbal",
    name: "Iqbal",
    initial: "I",
    role: "Backend Developer",
    category: "TEAM",
    instagram: "https://instagram.com/iqbal",
    linkedin: "https://linkedin.com/in/iqbal",
  },
  {
    id: "theo",
    name: "Theo",
    initial: "T",
    role: "Frontend Developer",
    category: "TEAM",
    instagram: "https://instagram.com/theo",
    linkedin: "https://linkedin.com/in/theo",
  },
  {
    id: "joko",
    name: "Joko",
    initial: "J",
    role: "Internship",
    category: "MAGANG",
    instagram: "https://instagram.com/joko",
    linkedin: "https://linkedin.com/in/joko",
  },
  {
    id: "izza",
    name: "Izza",
    initial: "I",
    role: "Internship",
    category: "MAGANG",
    instagram: "https://instagram.com/izza",
    linkedin: "https://linkedin.com/in/izza",
  },
  {
    id: "rafi",
    name: "Rafi",
    initial: "R",
    role: "Internship",
    category: "MAGANG",
    instagram: "https://instagram.com/rafi",
    linkedin: "https://linkedin.com/in/rafi",
  },
];

export const ALUMNI_MEMBERS: AlumniMember[] = [
  {
    id: "raka-pratama",
    name: "Raka Pratama",
    initials: "RP",
    cohort: "Angkatan 2025",
    formerRole: "Ex-Frontend Developer",
    currentRole: "Product Engineer",
    instagram: "https://instagram.com/rakapratama",
    linkedin: "https://linkedin.com/in/rakapratama",
  },
  {
    id: "dimas-saputra",
    name: "Dimas Saputra",
    initials: "DS",
    cohort: "Angkatan 2025",
    formerRole: "Ex-UI/UX & Web Intern",
    currentRole: "Frontend Developer",
    instagram: "https://instagram.com/dimassaputra",
    linkedin: "https://linkedin.com/in/dimassaputra",
  },
  {
    id: "fajar-nugroho",
    name: "Fajar Nugroho",
    initials: "FN",
    cohort: "Angkatan 2026",
    formerRole: "Ex-Backend & QA Intern",
    currentRole: "Junior Backend Engineer",
    instagram: "https://instagram.com/fajarnugroho",
    linkedin: "https://linkedin.com/in/fajarnugroho",
  },
  {
    id: "naufal-hakim",
    name: "Naufal Hakim",
    initials: "NH",
    cohort: "Angkatan 2026",
    formerRole: "Ex-Ecosystem Support Intern",
    currentRole: "Web3 Operations Specialist",
    instagram: "https://instagram.com/naufalhakim",
    linkedin: "https://linkedin.com/in/naufalhakim",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "koordinasi-proyek",
    category: "KEGIATAN",
    title: "Sesi Koordinasi & Arsitektur Proyek Token",
    summary:
      "Diskusi teknis dan perancangan struktur peluncuran proyek digital bersama tim.",
    detail:
      "Dokumentasi sesi koordinasi internal antara tim engineering dan product lead dalam memetakan spesifikasi smart contract, struktur tokenomics, serta jadwal deployment jaringan.",
    tag: "#MudapediaActivity",
    mediaLabel: "Slot Foto Dokumentasi Kegiatan Internal",
  },
  {
    id: "update-instagram",
    category: "INSTAGRAM",
    title: "Update Ekosistem Multi-Jaringan di Instagram",
    summary:
      "Sorotan informasi layanan, pembaruan jaringan, dan publikasi resmi di kanal Instagram.",
    detail:
      "Publikasi berkala mengenai ketersediaan layanan jaringan Solana, SUI, Ethereum, BNB Chain, dan TRON serta informasi ekosistem mitra Mudapedia di kanal resmi Instagram.",
    tag: "@mudapediadigital",
    mediaLabel: "Slot Visual Publikasi Instagram",
  },
  {
    id: "review-keamanan",
    category: "KEGIATAN",
    title: "Review Sistem, Keamanan & Kesiapan Rilis",
    summary:
      "Evaluasi kelengkapan aset proyek, dokumentasi, dan kesiapan operasional sebelum publikasi.",
    detail:
      "Proses pemeriksaan menyeluruh terhadap pengujian testnet, verifikasi explorer, kesiapan halaman web proyek, serta kelengkapan whitepaper sebelum serah terima kepada klien.",
    tag: "#TechReview",
    mediaLabel: "Slot Foto Sesi Tech Review",
  },
  {
    id: "program-magang",
    category: "INSTAGRAM",
    title: "Dokumentasi Program Tim, Magang & Komunitas",
    summary:
      "Rangkuman aktivitas pembelajaran, kolaborasi tim/magang, dan agenda kegiatan perusahaan.",
    detail:
      "Sorotan program pembinaan talenta muda dan magang di PT Mudapedia Digital Indonesia, mencakup kolaborasi proyek Web3 dan pengembangan talenta digital di Banyuwangi.",
    tag: "#MudapediaTeam",
    mediaLabel: "Slot Foto Kolaborasi Tim & Magang",
  },
];

export function buildPackageWhatsAppUrl(network: NetworkId, tier: PackageTier): string {
  const message = `Halo PT Mudapedia Digital Indonesia, saya tertarik konsultasi untuk ${tier.tierName} di jaringan ${network} (${tier.price} ${tier.period}).`;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
