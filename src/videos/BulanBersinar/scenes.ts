import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "BulanBersinar",
  title: "Kenapa Bulan Bersinar?",
  topic: "planet",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// Kerangka ABT: Explain1 = And (Bulan tampak seperti lampu), Explain2 = But (ternyata memantulkan), Payoff = Therefore.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Kenapa Bulan bersinar?", dur: 2.5 }] },
  {
    id: "Explain1",
    segment: "explain",
    lines: [{ who: "narator", text: "Tiap malam, Bulan tampak seperti lampu raksasa di langit.", dur: 4.4 }],
  },
  {
    id: "Explain2",
    segment: "explain",
    lines: [
      { who: "narator", text: "Tapi sebenarnya, Bulan tidak punya cahaya sendiri.", dur: 3.6 },
      { who: "narator", text: "Ia hanya memantulkan cahaya Matahari.", dur: 3 },
    ],
  },
  {
    id: "Explain3",
    segment: "explain",
    lines: [
      { who: "narator", text: "Permukaannya abu-abu gelap.", dur: 2.1 },
      { who: "narator", text: "Dari seratus bagian cahaya, hanya sekitar sebelas yang dipantulkan.", dur: 5 },
      { who: "narator", text: "Follow untuk fakta langit berikutnya.", dur: 2.8 },
    ],
  },
  {
    id: "Payoff",
    segment: "payoff",
    lines: [
      { who: "narator", text: "Karena langit malam gelap, sedikit cahaya itu terlihat terang.", dur: 4.6 },
      { who: "narator", text: "Dari Bulan, cahayanya sampai ke matamu dalam sedikit lebih dari satu detik.", dur: 5.4 },
    ],
  },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Menurutmu, kenapa bentuk Bulan berubah-ubah? Tulis di komentar.", dur: 5 }] },
];
