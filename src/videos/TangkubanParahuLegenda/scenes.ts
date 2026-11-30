import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "TangkubanParahuLegenda",
  title: "Apa benar Sangkuriang membuat gunung ini?",
  topic: "alam",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Apa benar Sangkuriang membuat gunung ini?", dur: 3 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Kata legenda, Sangkuriang marah dan menendang perahunya. Perahu itu terbalik dan menjadi gunung. Karena itu namanya Tangkuban Parahu, perahu terbalik.", dur: 9 }], sfx: [{ sfx: "boing", at: 3.0, volume: 0.45 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Tapi sains punya cerita lain. Dulu ada Gunung Sunda purba. Gunung itu runtuh akibat letusan dahsyat. Dari kaldera itu, Tangkuban Parahu tumbuh dan masih aktif.", dur: 11 }] },
  { id: "Kunci", segment: "explain", lines: [{ who: "narator", text: "Letusan terakhirnya pada tahun 2019, berupa letusan uap.", tts: "Letusan terakhirnya pada tahun dua ribu sembilan belas, berupa letusan uap.", dur: 4 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Endapan letusan Gunung Sunda diduga membendung Sungai Citarum. Airnya menggenang menjadi Danau Bandung purba.", dur: 6 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Menurut legenda, Sangkuriang. Menurut sains, letusan Gunung Sunda.", dur: 5 }], sfx: [{ sfx: "tada", at: 0.1, volume: 0.45 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Legenda itu dongeng, atau ingatan leluhur tentang alam? Tulis di komentar.", dur: 5 }] },
];
