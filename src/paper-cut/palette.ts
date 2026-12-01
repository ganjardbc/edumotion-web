// Palet tema Paper-cut Lightbox (kotak lampu berisi lembar kertas potong, disinari dari belakang).
// Aturan: lapis belakang terang dan tembus cahaya, lapis depan gelap dan pekat; tangga nilai itulah kedalamannya.
// Satu tangga warna per tumpukan (satu suhu); ganti tangga = pindah tempat. Cahaya hangat, satu aksen.
export const TANGGA = {
  malam: { langit: "#0a1330", jauh: "#6a86c2", tengah: "#3f5a92", bukit: "#2c3f70", depan: "#0e1532", cahaya: "#ffb862" },
  senja: { langit: "#f0c890", jauh: "#c07850", tengah: "#6a3020", bukit: "#5a2a1c", depan: "#1e0e08", cahaya: "#ffd080" },
  salju: { langit: "#dfe6ee", jauh: "#9aaec4", tengah: "#4a6078", bukit: "#3c5068", depan: "#101820", cahaya: "#ffc870" },
  // hutan: dunia legenda (poster hijau-emas). langitSusun = gradien langit dari atas ke cakrawala.
  hutan: { langit: "#0f4a36", jauh: "#e0a860", tengah: "#6c9f6c", bukit: "#1f6a4a", bukitGelap: "#12432f", depan: "#0b2a1e", pohon: "#123f2d", cahaya: "#ffd890", langitSusun: ["#0a2e22", "#1d5c42", "#5f9266", "#d4c283", "#f0d89a"] },
  // sains: dunia sains (plum ke oranye).
  sains: { langit: "#2a1838", jauh: "#f2b070", tengah: "#c4694f", bukit: "#9a4552", bukitGelap: "#4a1f3a", depan: "#4a1f38", pohon: "#34172e", cahaya: "#ffd08a", langitSusun: ["#2a1838", "#6e3550", "#c9644a", "#f09a52", "#ffd08a"] },
  // kunci: layar penuh panas/letusan (merah tua).
  kunci: { langit: "#2e0806", jauh: "#8a2a14", tengah: "#b83a1c", bukit: "#3c0e0a", bukitGelap: "#240806", depan: "#1a0504", pohon: "#1a0504", cahaya: "#ffb070", langitSusun: ["#2e0806", "#5a120c", "#a52c18", "#d4522a", "#e8743a"] },
} as const;

export type NamaTangga = keyof typeof TANGGA;

export const KOTAK = {
  gelap: "#05070f",
  teks: "#fff1d6",
  aksen: "#e0463c",
  air: "#3a9fd0",
  merahTua: "#4a1210", // latar scene Kunci bertema panas/letusan
} as const;

// Warna benda (bukan latar) yang dipakai lintas scene.
export const WARNA = {
  matahari: "#f0e4c4",
  awan: "#e6ecd8",
  awanSains: "#e8b6a4",
  awanGelap: "#4a2540",
  kayu: "#a8744a",
  kayuGelap: "#6a4428",
  layar: "#f2e6cc",
  hati: "#e0436e",
  air: "#3a9fd0",
  airTua: "#2477a8",
  anggur: "#7a1f3a",
  ikat: "#c8321e",
  tanah: "#8a5a3c",
  uap: "#ece6e2",
  emas: "#f4b942",
  pijar: "#ff6a3a",
} as const;
