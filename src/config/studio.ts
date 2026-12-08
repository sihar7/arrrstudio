// Fakta tetap studio. Teks yang bergantung bahasa ada di src/utils/languages/*.json.
export const Studio = {
  name: "ArrrStudio",
  // Logo resmi (navy · silver): mark "A" + orbit + bintang, dan lockup lengkap. Latar transparan, ukuran asli untuk rasio.
  mark: { src: "/brand/arrr-a.webp", width: 599, height: 422 },
  lockup: { src: "/brand/arrr-lockup.webp", width: 821, height: 591 },
  wordmark: { src: "/brand/arrr-wordmark.webp", width: 821, height: 120 },
  foundedYear: 2026,
  city: "Bandung",
  country: "ID",
  founder: {
    name: "Sigit Hardianto",
    initials: "SH",
    photo: { src: "/brand/founder.webp", width: 960, height: 1200 },
    stack: ["Next.js", "Vue.js", "React", "Laravel", ".NET", "Node.js", "MySQL", "SQL Server", "Luau"],
  },
} as const;

export type CatalogGroup = { key: "kits" | "tools"; items: string[] };

// Nama produk mengikuti katalog Arrveil.store; harga sengaja tidak ditulis di sini karena berubah di toko.
export const Catalog: CatalogGroup[] = [
  {
    key: "kits",
    items: [
      "Hangout Kit Cartoony",
      "Hangout Kit V2",
      "Club Kit Pro",
      "Club Kit Exclusive",
      "Summit Kit V1",
      "Summit Kit V2",
      "Pet System",
      "Inventory System",
    ],
  },
  {
    key: "tools",
    items: [
      "iPhone 18 Pro Tools",
      "Samsung Z Fold Tools",
      "Music System",
      "Overhead Custom Title",
      "Streamer Pro",
      "Efek Donasi",
      "Loading Screen",
      "Custom Backpack",
      "Gitar Kit",
      "Drone Show",
    ],
  },
];

// Tim inti. Avatar = render Roblox asli akun masing-masing (diproses jadi potret sinematik di public/nova).
export const Team = {
  arrr: { display: "MyNameIsArrr", username: "sihar777", userId: 8557389905, head: "/nova/head-arrr.webp", portrait: "/nova/hero-arrr.webp" },
  zeze: { display: "MyNameIsZeze", username: "zezzezeoo", userId: 9162728430, head: "/nova/head-zeze.webp", portrait: "/nova/team-zeze.webp" },
} as const;

export const robloxProfile = (userId: number) => `https://www.roblox.com/users/${userId}/profile`;

export type WorkId = "databridge" | "converter" | "store" | "license" | "malvor" | "portfolio";
export type Work = { id: WorkId; href: "databridge" | "converter" | "store" | "license" | "malvorFams" | "founderPortfolio"; image: string };

// Semua web buatan ARR (terbaru dulu). Visual = render sinematik di public/nova.
export const Works: Work[] = [
  { id: "databridge", href: "databridge", image: "/nova/work-databridge.webp" },
  { id: "converter", href: "converter", image: "/nova/work-bypass.webp" },
  { id: "store", href: "store", image: "/nova/work-store.webp" },
  { id: "malvor", href: "malvorFams", image: "/nova/work-malvor.webp" },
  { id: "license", href: "license", image: "/nova/work-license.webp" },
  { id: "portfolio", href: "founderPortfolio", image: "/nova/work-portfolio.webp" },
];

// Jumlah di panel "Yang dibangun" dihitung dari data nyata, bukan persen karangan.
export const Services = ["web", "webapp", "mobile"] as const;
export const WebTools = ["converter", "databridge", "store", "license", "malvor", "portfolio"] as const;
