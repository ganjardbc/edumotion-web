import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "TangkubanParahuPerahu",
  title: "Kenapa gunung ini terbalik?",
  topic: "alam",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Dari mana asal Tangkuban Parahu?", dur: 3 }], sfx: [{ sfx: "pop", at: 0.1, volume: 0.45 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Menurut legenda, Sangkuriang menendang perahunya. Perahu itu jatuh tertelungkup dan menjadi gunung.", dur: 8 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Menurut sains, dulu ada Gunung Sunda Purba. Puluhan ribu tahun lalu, gunung itu meletus besar dan runtuh.", dur: 9 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Dari sisi kaldera yang runtuh itu, Tangkuban Parahu tumbuh. Gunung ini meletus sedikitnya tiga puluh kali dalam empat puluh ribu tahun.", dur: 11 }] },
  { id: "Explain4", segment: "explain", lines: [{ who: "narator", text: "Letusan Gunung Sunda diduga membendung Sungai Citarum. Airnya menggenang menjadi Danau Bandung Purba.", dur: 8 }] },
  { id: "Kunci", segment: "explain", lines: [{ who: "narator", text: "Letusan terakhirnya terjadi tahun dua ribu sembilan belas.", dur: 4 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Jadi gunung ini lahir dari letusan, dan masih hidup sampai sekarang.", dur: 5 }], sfx: [{ sfx: "tada", at: 0.1, volume: 0.45 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Menurutmu, legenda di daerahmu menyimpan peristiwa apa? Tulis di komentar.", dur: 6 }] },
];
