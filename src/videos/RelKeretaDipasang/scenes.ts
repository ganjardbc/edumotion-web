import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "RelKeretaDipasang",
  title: "Bagaimana Rel Kereta Dipasang?",
  topic: "teknologi",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Bagaimana rel kereta dipasang?", dur: 2.6 }] },
  {
    id: "Explain1",
    segment: "explain",
    lines: [
      { who: "narator", text: "Pertama, tanah diratakan lalu ditimbun kerikil.", dur: 3.6 },
      { who: "narator", text: "Kerikil ini menahan berat kereta.", dur: 2.6 },
    ],
  },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Lalu pekerja menata bantalan di atas kerikil.", dur: 4 }] },
  {
    id: "Explain3",
    segment: "explain",
    lines: [
      { who: "narator", text: "Rel baja diletakkan di atas bantalan.", dur: 3.2 },
      { who: "narator", text: "Baut dan penambat mengunci rel ke bantalan.", dur: 3.8 },
    ],
  },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Setelah rel disambung dan diuji, kereta pun lewat.", dur: 4.2 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Rute kereta mana yang paling kamu suka? Tulis di komentar.", dur: 4.6 }] },
];
