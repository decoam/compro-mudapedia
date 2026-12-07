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
  tiers: PackageTier[];
}

export interface TeamMember {
  id: string;
  name: string;
  initial: string;
  role: string;
  category: "TEAM" | "MAGANG";
  image: string;
  instagram: string;
  linkedin: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  href: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer?: string;
  points?: string[];
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
}

export const WHATSAPP_NUMBER = "6285119836002";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const COMPANY_INFO = {
  brand: "Mudapedia",
  legalName: "PT Mudapedia Digital Indonesia",
  tagline: "Mari ciptakan obsesi baru dengan diri kita!",
  hoursDays: "Senin - Jum'at",
  hoursTime: "08.00 - 16.00 WIB",
  phoneDisplay: "0851-1983-6002",
  phoneHref: "tel:+6285119836002",
  email: "mudapediadigitalindonesia@gmail.com",
  addressLines: [
    "Perum Gedong Blok. D No.5",
    "Kertosari, Kec. Banyuwangi, Kabupaten Banyuwangi, Jawa Timur 68418",
  ],
  instagramHandle: "@mudapedia_id",
  instagramUrl: "https://instagram.com/mudapedia_id",
  linkedinUrl: "https://linkedin.com/company/mudapedia-digital-indonesia",
};

export const HERO = {
  eyebrow: "PT Mudapedia Digital Indonesia / Banyuwangi",
  title: "Kecepatan dalam Industri Web3, Blockchain, dan Kripto.",
  description:
    "Kami adalah perusahaan rintisan yang berada di jantung Web3, blockchain, dan kripto, tempat teknologi dan kreativitas berpadu. Tim kami membangun solusi inovatif yang membantu bisnis berkembang di dunia desentralisasi.",
  image: "/site/hero-background.png",
};

export const PARTNERS: Partner[] = [
  { id: "blockchain", name: "Digital Blockchain Indonesia", logo: "/site/partners/blockchain.png" },
  { id: "pavo", name: "Official Pavo", logo: "/site/partners/pavo.png" },
  { id: "nagapara", name: "Nagapara", logo: "/site/partners/nagapara.png" },
  { id: "gaswin", name: "Gaswin Artha Suar", logo: "/site/partners/gaswin.png" },
];

export const ABOUT_VISION_MISSION = {
  image: "/site/building.png",
  vision:
    "Kami menjadi Perusahaan Digital Agency yang terdepan dalam membantu para pebisnis mengembangkan usahanya.",
  mission:
    "Memahami bahwa era digital telah membuka pintu menuju peluang yang tak terbatas, dan kami hadir sebagai solusi yang cerdas dan terpercaya untuk membantu Anda mengembangkan bisnis dalam dunia yang terus berubah. Sebagai perusahaan inovatif, kami menawarkan rangkaian layanan yang dirancang khusus untuk memenuhi kebutuhan bisnis modern.",
};

export const NETWORK_PRICING: NetworkPricing[] = [
  {
    id: "SOLANA",
    label: "SOLANA",
    tiers: [
      {
        id: "solana-dasar",
        tierName: "Paket Dasar",
        price: "Rp 35.500.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token dasar.",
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
        summary: "Fitur penting untuk membuat token standar.",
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
        summary: "Fitur penting untuk membuat token canggih.",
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
    tiers: [
      {
        id: "sui-dasar",
        tierName: "Paket Dasar",
        price: "Rp 26.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token dasar.",
        features: [
          "Pembuatan token di jaringan SUI",
          "Supply Koin 1 Juta",
          "Tambahkan Likuiditas Rp 500.000 USD",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
        ],
      },
      {
        id: "sui-standar",
        tierName: "Paket Standar",
        price: "Rp 35.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token standar.",
        features: [
          "Pembuatan token di jaringan SUI",
          "Supply Koin 5 Juta",
          "Tambahkan Likuiditas Rp 1.500.000 USD",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
          "3 postingan pertama untuk promosi",
        ],
      },
      {
        id: "sui-lanjutan",
        tierName: "Paket Lanjutan",
        price: "Rp 80.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token canggih.",
        features: [
          "Pembuatan token di jaringan SUI",
          "Supply Koin 10 Juta",
          "Tambahkan Likuiditas Rp 2.000.000",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
          "10 postingan pertama untuk promosi",
          "Pencatatan eksklusif di NusaDex dan Bursa lainnya",
          "Media Sosial X Terverifikasi",
          "Permintaan Supply khusus",
          "50 Pemegang Dompet",
        ],
      },
    ],
  },
  {
    id: "ETH",
    label: "ETH",
    tiers: [
      {
        id: "eth-dasar",
        tierName: "Paket Dasar",
        price: "Rp 222.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token dasar.",
        features: [
          "Pembuatan token di jaringan ETHEREUM",
          "Supply Koin 1 Juta",
          "Tambahkan Likuiditas Rp 3.000.000",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
        ],
      },
      {
        id: "eth-standar",
        tierName: "Paket Standar",
        price: "Rp 650.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token standar.",
        features: [
          "Pembuatan token di jaringan ETHEREUM",
          "Supply Koin 5 Juta",
          "Tambahkan Likuiditas Rp 10.000.000",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
          "3 postingan pertama untuk promosi",
        ],
      },
      {
        id: "eth-lanjutan",
        tierName: "Paket Lanjutan",
        price: "Rp 1.300.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token canggih.",
        features: [
          "Pembuatan token di jaringan ETHEREUM",
          "Supply Koin 10 Juta",
          "Tambahkan Likuiditas Rp 15.000.000 USD",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
          "10 postingan pertama untuk promosi",
          "Pencatatan eksklusif di NusaDex dan Bursa lainnya",
          "Media Sosial X Terverifikasi",
          "Permintaan Supply khusus",
          "50 Pemegang Dompet",
        ],
      },
    ],
  },
  {
    id: "BNB",
    label: "BNB",
    tiers: [
      {
        id: "bnb-dasar",
        tierName: "Paket Dasar",
        price: "Rp 80.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token dasar.",
        features: [
          "Pembuatan token di jaringan BNB",
          "Supply Koin 1 Juta",
          "Tambahkan Likuiditas Rp 2.000.000",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
        ],
      },
      {
        id: "bnb-standar",
        tierName: "Paket Standar",
        price: "Rp 160.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token standar.",
        features: [
          "Pembuatan token di jaringan BNB",
          "Supply Koin 5 Juta",
          "Tambahkan Likuiditas Rp 5.000.000",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
          "3 postingan pertama untuk promosi",
        ],
      },
      {
        id: "bnb-lanjutan",
        tierName: "Paket Lanjutan",
        price: "Rp 222.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token canggih.",
        features: [
          "Pembuatan token di jaringan BNB",
          "Supply Koin 10 Juta",
          "Tambahkan Likuiditas Rp 100.000.000",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
          "10 postingan pertama untuk promosi",
          "Pencatatan eksklusif di NusaDex dan Bursa lainnya",
          "Media Sosial X Terverifikasi",
          "Permintaan Supply khusus",
          "50 Pemegang Dompet",
        ],
      },
    ],
  },
  {
    id: "TRON",
    label: "TRON",
    tiers: [
      {
        id: "tron-dasar",
        tierName: "Paket Dasar",
        price: "Rp 71.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token dasar.",
        features: [
          "Pembuatan token di jaringan TRON",
          "Supply Koin 1 Juta",
          "Tambahkan Likuiditas Rp 3.000.000",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
        ],
      },
      {
        id: "tron-standar",
        tierName: "Paket Standar",
        price: "Rp 125.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token standar.",
        features: [
          "Pembuatan token di jaringan TRON",
          "Supply Koin 5 Juta",
          "Tambahkan Likuiditas Rp 5.000.000",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
          "3 postingan pertama untuk promosi",
        ],
      },
      {
        id: "tron-lanjutan",
        tierName: "Paket Lanjutan",
        price: "Rp 169.000.000",
        period: "/proyek",
        summary: "Fitur penting untuk membuat token canggih.",
        features: [
          "Pembuatan token di jaringan TRON",
          "Supply Koin 10 Juta",
          "Tambahkan Likuiditas Rp 11.000.000",
          "Media Sosial (X/Twitter, Telegram, dan Instagram)",
          "Situs Web + Domain Gratis 1 Tahun",
          "Buku Manual",
          "Buku Putih & Peta Jalan",
          "Daftar Garuda Exchanger & Bursa Lainnya",
          "10 postingan pertama untuk promosi",
          "Pencatatan eksklusif di NusaDex dan Bursa lainnya",
          "Media Sosial X Terverifikasi",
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
    image: "/site/team/iqbal.png",
    instagram: "https://www.instagram.com/iq_over",
    linkedin: "https://www.linkedin.com/in/muhammad-iqbal-12779934a",
  },
  {
    id: "theo",
    name: "Theo",
    initial: "T",
    role: "Frontend Developer",
    category: "TEAM",
    image: "/site/team/theo.png",
    instagram: "https://www.instagram.com/theofilluz",
    linkedin: "https://www.linkedin.com/in/theo-fillus-julianta-guritno-6a37b3298",
  },
  {
    id: "joko",
    name: "Joko",
    initial: "J",
    role: "Internship",
    category: "MAGANG",
    image: "/site/team/joko.png",
    instagram: "https://www.instagram.com/joko.kk/",
    linkedin: "https://www.linkedin.com/in/mohamadjoko",
  },
  {
    id: "izza",
    name: "Izza",
    initial: "I",
    role: "Internship",
    category: "MAGANG",
    image: "/site/team/izza.png",
    instagram: "https://www.instagram.com/zaa.fn_",
    linkedin: "https://www.linkedin.com/in/muhammad-izza-fakhrul-anam",
  },
  {
    id: "zulfa",
    name: "Zulfa",
    initial: "Z",
    role: "Internship",
    category: "MAGANG",
    image: "/site/team/zulfa.png",
    instagram: "https://www.instagram.com/rm.zlfa",
    linkedin: "https://www.linkedin.com/in/zulfa-ramadani-a47118276",
  },
  {
    id: "jenny",
    name: "Jenny",
    initial: "J",
    role: "Internship",
    category: "MAGANG",
    image: "/site/team/jenny.png",
    instagram: "https://www.instagram.com/jennynrl_",
    linkedin: "https://www.linkedin.com/in/jenny-nur-alfian-handayani-90ba1a290",
  },
  {
    id: "feni",
    name: "Feni",
    initial: "F",
    role: "Internship",
    category: "MAGANG",
    image: "/site/team/feni.png",
    instagram: "https://www.instagram.com/fenieldd",
    linkedin: "https://www.linkedin.com/in/feni-eldiana-59237b2b5/",
  },
  {
    id: "filfia",
    name: "Filfia",
    initial: "F",
    role: "Internship",
    category: "MAGANG",
    image: "/site/team/filfia.png",
    instagram: "https://www.instagram.com/filfia.an26_",
    linkedin: "https://www.linkedin.com/in/filfia-antika-andriana-86b4a1319/",
  },
  {
    id: "gita",
    name: "Gita",
    initial: "G",
    role: "Internship",
    category: "MAGANG",
    image: "/site/team/gita.png",
    instagram: "https://www.instagram.com/_gitakarisma/",
    linkedin: "https://www.linkedin.com/in/gita-karisma-596777236",
  },
  {
    id: "wulan",
    name: "Wulan",
    initial: "W",
    role: "Internship",
    category: "MAGANG",
    image: "/site/team/wulan.png",
    instagram: "https://www.instagram.com/putriwulannss",
    linkedin: "https://www.linkedin.com/in/putriwulann",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "keuntungan-investasi-crypto",
    title: "Keuntungan Investasi Crypto",
    image: "/site/gallery/keuntungan-investasi-crypto.webp",
    href: "https://www.instagram.com/p/DPoQwQbkvjB/",
  },
  {
    id: "redesign-catmoggy",
    title: "Re-Design Catmoggy",
    image: "/site/gallery/redesign-catmoggy.webp",
    href: "https://www.instagram.com/reel/DPdOKVRkRc7/",
  },
  {
    id: "dompet-crypto",
    title: "Dompet Crypto mirip sama apa ya?",
    image: "/site/gallery/dompet-crypto.webp",
    href: "https://www.instagram.com/p/DPWaPmJEgeC/",
  },
  {
    id: "hari-batik-nasional",
    title: "Memperingati Hari Batik Nasional",
    image: "/site/gallery/hari-batik-nasional.webp",
    href: "https://www.instagram.com/p/DPTCPQcEtPW/",
  },
  {
    id: "hari-kesaktian-pancasila",
    title: "Memperingati Hari Kesaktian Pancasila",
    image: "/site/gallery/hari-kesaktian-pancasila.webp",
    href: "https://www.instagram.com/p/DPQbfTcEtE9/",
  },
  {
    id: "melek-finansial-digital",
    title: "Melek Finansial Digital",
    image: "/site/gallery/melek-finansial-digital.webp",
    href: "https://www.instagram.com/p/DPLJFvaEhpf/",
  },
  {
    id: "tren-blockchain",
    title: "Tren Blockchain di Masa Depan",
    image: "/site/gallery/tren-blockchain.webp",
    href: "https://www.instagram.com/p/DPDhWvdEkMt/",
  },
  {
    id: "hindari-di-web3",
    title: "5 Hal yang Harus Kamu Hindari di Dunia Web3",
    image: "/site/gallery/hindari-di-web3.webp",
    href: "https://www.instagram.com/p/DOxSoiIEsc-/",
  },
  {
    id: "tips-aman-investasi-crypto",
    title: "5 Tips Aman Investasi Crypto",
    image: "/site/gallery/tips-aman-investasi-crypto.webp",
    href: "https://www.instagram.com/reel/DOnRIcaEtzq/",
  },
  {
    id: "design-to-code",
    title: "Proses Design To Code",
    image: "/site/gallery/design-to-code.webp",
    href: "https://www.instagram.com/reel/DOnRIcaEtzq/",
  },
  {
    id: "blockchain-supply-chain",
    title: "Blockchain di Supply Chain Bukan Cuma Crypto",
    image: "/site/gallery/blockchain-supply-chain.webp",
    href: "https://www.instagram.com/p/DOfCQhNEg7D/",
  },
  {
    id: "maulid-nabi",
    title: "Memperingati Maulid Nabi Muhammad SAW",
    image: "/site/gallery/maulid-nabi.webp",
    href: "https://www.instagram.com/p/DOM3w95EqXn/",
  },
  {
    id: "lomba-agustusan",
    title: "Dokumentasi Lomba Agustusan",
    image: "/site/gallery/lomba-agustusan.webp",
    href: "https://www.instagram.com/p/DODQS-qEl4K/",
  },
  {
    id: "apa-itu-seo",
    title: "Apa itu SEO (Search Engine Optimize)?",
    image: "/site/gallery/apa-itu-seo.webp",
    href: "https://www.instagram.com/p/DNxwj9A5Ltc/",
  },
  {
    id: "hari-kemerdekaan",
    title: "Hari Kemerdekaan Indonesia ke-80",
    image: "/site/gallery/hari-kemerdekaan.webp",
    href: "https://www.instagram.com/p/DNcPMtty0Jr/",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "apa-itu-mudapedia",
    question: "Apa itu PT Mudapedia Digital Indonesia?",
    answer:
      "PT Mudapedia Digital Indonesia adalah perusahaan yang bergerak di bidang pengembangan teknologi dan digitalisasi. Kami menyediakan solusi inovatif untuk bisnis maupun individu, mulai dari pengembangan aplikasi, website, hingga strategi digital marketing.",
  },
  {
    id: "layanan",
    question: "Layanan apa saja yang ditawarkan?",
    points: [
      "Pengembangan Aplikasi Mobile: Android & iOS (native atau cross-platform).",
      "Pengembangan Website: E-commerce, company profile, portofolio, dan lainnya.",
      "Digital Marketing: SEO, SEM, Social Media Management, hingga Content Creation.",
      "Konsultasi Digital: Analisis kebutuhan & strategi digitalisasi bisnis.",
    ],
  },
  {
    id: "cara-kerja",
    question: "Bagaimana cara kerja sama dengan PT Mudapedia?",
    answer:
      "Proses kerja sama dimulai dengan konsultasi awal untuk memahami kebutuhan Anda. Tim kami kemudian menyusun proposal solusi lengkap dengan estimasi biaya dan waktu pengerjaan. Setelah ada kesepakatan, pengembangan dimulai dengan komunikasi intensif dan transparansi di setiap tahap proyek.",
  },
  {
    id: "klien",
    question: "Siapa saja klien yang bisa menggunakan layanan Mudapedia?",
    answer:
      "Layanan kami terbuka untuk berbagai jenis klien, mulai dari UMKM, perusahaan menengah, hingga korporasi besar. Kami juga melayani kebutuhan individu yang ingin mengembangkan produk digital.",
  },
  {
    id: "kontak",
    question: "Bagaimana cara menghubungi PT Mudapedia Digital Indonesia?",
    answer:
      "Anda dapat menghubungi kami melalui email, telepon, atau formulir kontak di website resmi. Tim kami siap membantu Anda mendapatkan solusi terbaik sesuai kebutuhan bisnis.",
  },
];

export function buildPackageWhatsAppUrl(network: NetworkId, tier: PackageTier): string {
  const message = `Halo PT Mudapedia Digital Indonesia, saya tertarik konsultasi untuk ${tier.tierName} di jaringan ${network} (${tier.price} ${tier.period}).`;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
