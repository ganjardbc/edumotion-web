// Palet tema Paper-cut Lightbox (kotak lampu berisi lembar kertas potong, disinari dari belakang).
// Aturan: lapis belakang terang dan tembus cahaya, lapis depan gelap dan pekat; tangga nilai itulah kedalamannya.
// Satu tangga warna per tumpukan (satu suhu); ganti tangga = pindah tempat. Cahaya hangat, satu aksen.
export const TANGGA = {
  malam: { langit: "#0a1330", jauh: "#6a86c2", tengah: "#3f5a92", depan: "#0e1532", cahaya: "#ffb862" },
  senja: { langit: "#f0c890", jauh: "#c07850", tengah: "#6a3020", depan: "#1e0e08", cahaya: "#ffd080" },
  salju: { langit: "#dfe6ee", jauh: "#9aaec4", tengah: "#4a6078", depan: "#101820", cahaya: "#ffc870" },
} as const;

export type NamaTangga = keyof typeof TANGGA;

export const KOTAK = {
  gelap: "#05070f",
  teks: "#fff1d6",
  aksen: "#e0463c",
} as const;
