import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "TeropongBintangLembang",
  title: "Kenapa teropong bintang di Lembang?",
  topic: "planet",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Kenapa teropong bintang ada di Lembang?", dur: 3 }], sfx: [{ sfx: "pop", at: 0.1, volume: 0.45 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Tahun seribu sembilan ratus dua puluh, Bosscha dan Kerkhoven mengusulkan perkumpulan astronomi.", dur: 7 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Bosscha, pemilik kebun teh, menyumbang sebagian lahannya di perbukitan utara Bandung.", dur: 7 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Dari sana, pandangan ke langit tidak terhalang. Letaknya juga dekat kota.", dur: 6 }] },
  { id: "Explain4", segment: "explain", lines: [{ who: "narator", text: "Teleskop Zeiss-nya punya dua lensa berdiameter enam puluh sentimeter. Sampai sekarang masih berfungsi.", dur: 8 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Jadi teropong itu berdiri di Lembang karena lahan Bosscha, langit terbuka, dan dekat kota.", dur: 7 }], sfx: [{ sfx: "tada", at: 0.1, volume: 0.45 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Kapan terakhir kali kamu melihat bintang? Tulis di komentar.", dur: 5 }] },
];
