import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "TangkubanParahuLegenda",
  title: "Siapa yang menendang perahu sebesar gunung?",
  topic: "alam",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Siapa yang menendang perahu sebesar gunung?", dur: 3 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Konon, Sangkuriang diusir ibunya, Dayang Sumbi. Bertahun-tahun kemudian ia kembali dan jatuh cinta pada ibunya, tanpa mengenalinya. Dayang Sumbi memberi syarat mustahil. Bendung sungai dan buat perahu dalam semalam.", dur: 12 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Hampir berhasil, ia ditipu fajar palsu. Murka, ia menendang perahunya hingga terbalik, dan jadilah Gunung Tangkuban Parahu. Ini seri Legenda vs Sains. Follow, lalu lihat jawaban sainsnya.", dur: 11 }], sfx: [{ sfx: "boing", at: 4, volume: 0.45 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Tapi sains punya jawaban lain. Dulu ada Gunung Sunda purba. Gunung itu runtuh akibat letusan dahsyat. Dari kaldera itu, Tangkuban Parahu tumbuh dan masih aktif.", dur: 10 }] },
  { id: "Kunci", segment: "explain", lines: [{ who: "narator", text: "Letusan terakhirnya pada tahun 2019, berupa letusan uap.", tts: "Letusan terakhirnya pada tahun dua ribu sembilan belas, berupa letusan uap.", dur: 4 }] },
  { id: "Explain4", segment: "explain", lines: [{ who: "narator", text: "Endapan letusan Gunung Sunda diduga membendung Sungai Citarum. Airnya menggenang menjadi Danau Bandung purba.", dur: 6 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Menurut legenda, Sangkuriang. Menurut sains, letusan Gunung Sunda.", dur: 5 }], sfx: [{ sfx: "tada", at: 0.1, volume: 0.45 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Legenda itu dongeng, atau ingatan leluhur tentang alam? Tulis di komentar.", dur: 5 }] },
];
