import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "GaramEs",
  title: "Kenapa garam bisa mencairkan es?",
  topic: "air",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Kenapa garam bisa mencairkan es?", dur: 2 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Garam sebenarnya tidak memanaskan es. Ia membuat air lebih sulit membeku.", dur: 4 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Di permukaan es selalu ada selapis tipis air. Garam larut di lapisan itu.", dur: 5 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Air asin baru membeku di suhu di bawah nol derajat.", dur: 4 }] },
  { id: "Kunci", segment: "explain", lines: [{ who: "narator", text: "Jadi es yang menyentuh air asin tidak bisa bertahan, lalu mencair.", dur: 4 }] },
  { id: "Explain4", segment: "explain", lines: [{ who: "narator", text: "Es yang mencair menjadi air baru. Air itu melarutkan garam lagi, sehingga lebih banyak es mencair.", dur: 6 }] },
  { id: "Explain5", segment: "explain", lines: [{ who: "narator", text: "Tapi ada batasnya. Kalau terlalu dingin, garam tidak mampu lagi mencairkan es.", dur: 5 }] },
  { id: "Explain6", segment: "explain", lines: [{ who: "narator", text: "Campuran es dan garam bisa jauh lebih dingin daripada es biasa.", dur: 4 }] },
  { id: "Explain7", segment: "explain", lines: [{ who: "narator", text: "Karena itu trik ini juga dipakai untuk membuat es krim buatan sendiri.", dur: 5 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Jadi garam tidak mencairkan es dengan panas. Ia menurunkan suhu beku air.", dur: 5 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Pernah membuat es krim sendiri? Tulis di komentar.", dur: 3 }] },
];
