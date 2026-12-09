import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "NabiAdamTinggi",
  title: "Berapa tinggi Nabi Adam sebenarnya?",
  topic: "sejarah",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` perkiraan detik sebelum audio dibuat.
// Semua baris dibawakan narator; hanya Hook yang menampilkan perbandingan siluet manusia (permintaan Ganjar).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Berapa tinggi Nabi Adam sebenarnya?", dur: 3 }], sfx: [{ sfx: "pop", at: 0, volume: 0.4 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Di hadis Bukhari dan Muslim, tinggi Nabi Adam disebut enam puluh hasta. Satu hasta adalah jarak dari siku sampai ujung jari.", dur: 8 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Tapi ukuran hasta berbeda-beda, sekitar empat puluh enam sampai enam puluh lima senti. Jadi enam puluh hasta kira-kira dua puluh delapan sampai tiga puluh sembilan meter.", dur: 8 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Di sisi lain, catatan fosil belum menemukan manusia puluhan meter. Ulama seperti Ibnu Hajar menafsirkan tinggi itu menyusut bertahap, atau terjadi di surga. Suka bahas sejarah dan sains seperti ini? Follow dulu, ya.", dur: 8 }] },
  { id: "Kunci", segment: "explain", lines: [{ who: "narator", text: "Jadi, yang pasti disebut hadis adalah enam puluh hasta, bukan angka meter.", dur: 5 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Perkiraannya sekitar dua puluh delapan sampai tiga puluh sembilan meter. Tinggi itu setara gedung sembilan sampai dua belas lantai.", dur: 7 }], sfx: [{ sfx: "tada", at: 0.1, volume: 0.4 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Menurutmu, benda apa yang tingginya mendekati itu? Tulis di komentar.", dur: 4 }] },
];
