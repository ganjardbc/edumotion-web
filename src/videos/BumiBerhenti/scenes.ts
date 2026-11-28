import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "BumiBerhenti",
  title: "Kalau Bumi Berhenti Berputar?",
  topic: "planet",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Apa yang terjadi jika Bumi berhenti?", dur: 3 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Bayangkan permukaan Bumi berhenti mendadak selama satu detik.", dur: 5 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Kamu ikut bergerak bersama Bumi, meski tidak merasakannya.", dur: 5 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Di khatulistiwa, gerak itu sekitar seribu enam ratus tujuh puluh kilometer per jam.", dur: 7 }] },
  { id: "Explain4", segment: "explain", lines: [
    { who: "narator", text: "Saat tanah berhenti, udara, laut, dan benda masih membawa gerak itu.", dur: 5 },
    { who: "narator", text: "Follow untuk eksperimen pikiran berikutnya.", dur: 3 },
  ] },
  { id: "Explain5", segment: "explain", lines: [{ who: "narator", text: "Inersia adalah kecenderungan benda mempertahankan geraknya.", dur: 6 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Jadi, semuanya tidak ikut berhenti bersama permukaan Bumi.", dur: 5 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Menurutmu, bagian mana yang paling dulu terasa? Tulis di komentar.", dur: 5.5 }] },
];
