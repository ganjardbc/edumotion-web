import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "KenapaLembangDingin",
  title: "Kenapa Lembang dingin?",
  topic: "alam",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Kenapa Lembang dingin?", dur: 3 }], sfx: [{ sfx: "pop", at: 0.1, volume: 0.45 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Lembang berada lebih dari seribu tiga ratus meter di atas laut. Pusat Bandung kurang dari delapan ratus meter.", dur: 8 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Makin tinggi, tekanan udara makin kecil. Udara pun mengembang, lalu suhunya turun.", dur: 7 }] },
  { id: "Kunci", segment: "explain", lines: [{ who: "narator", text: "Naik seribu meter, suhu turun sekitar enam derajat.", dur: 4 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Jadi Lembang lebih sejuk karena tempatnya jauh lebih tinggi dari Bandung.", dur: 5 }], sfx: [{ sfx: "tada", at: 0.1, volume: 0.45 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Menurutmu, kota mana lagi yang dingin karena tinggi? Tulis di komentar.", dur: 5 }] },
];
