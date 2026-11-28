import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "BulanBersinar3D",
  title: "Kenapa Bulan Bersinar? (3D)",
  topic: "planet",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Kenapa Bulan bersinar?", dur: 2.5 }] },
  {
    id: "Explain1",
    segment: "explain",
    lines: [
      { who: "narator", text: "Sebenarnya, Bulan tidak punya cahaya sendiri.", dur: 3.2 },
      { who: "narator", text: "Ia hanya memantulkan cahaya Matahari.", dur: 3 },
    ],
  },
  {
    id: "Explain2",
    segment: "explain",
    lines: [
      { who: "narator", text: "Permukaannya abu-abu gelap.", dur: 2.4 },
      { who: "narator", text: "Dari seratus bagian cahaya, hanya dua belas yang dipantulkan.", dur: 4.6 },
    ],
  },
  {
    id: "Payoff",
    segment: "payoff",
    lines: [
      { who: "narator", text: "Tapi langit malam gelap, jadi sedikit cahaya itu terlihat terang.", dur: 4.2 },
      { who: "narator", text: "Dari Bulan, cahayanya sampai ke matamu dalam sekitar satu detik.", dur: 4.4 },
    ],
  },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Menurutmu, kenapa bentuk Bulan berubah-ubah? Tulis di komentar.", dur: 5 }] },
];
