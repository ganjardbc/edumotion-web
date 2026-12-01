import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "KapalBesiMengapung",
  title: "Kenapa besi tenggelam, tetapi kapal mengapung?",
  topic: "air",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", sfx: [{ sfx: "pop", at: 0.2 }], lines: [{ who: "narator", text: "Kenapa besi tenggelam, tetapi kapal mengapung?", dur: 5 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Massa jenis menunjukkan seberapa rapat massa dalam suatu ruang. Besi padat lebih rapat daripada air. Karena itu, keping besi tenggelam.", dur: 10 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Tapi lambung kapal berongga dan memuat udara. Udara membuat massa jenis rata-rata kapal lebih rendah daripada air. Artinya, besi dan udara dihitung sebagai satu kapal. Ikuti seri air berikutnya untuk tahu kenapa benda lain mengapung.", dur: 10 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Kapal menggeser air saat lambungnya masuk ke air. Air yang tergeser mendorong kapal ke atas. Dorongan ini disebut gaya apung.", dur: 8 }] },
  { id: "Payoff", segment: "payoff", sfx: [{ sfx: "tada", at: 0.3 }], lines: [{ who: "narator", text: "Jadi, lambung berongga membuat massa jenis rata-rata kapal lebih rendah daripada air. Air yang dipindahkan memberi gaya ke atas setara berat kapal.", dur: 10 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Kalau lambung kapal bocor, menurutmu apa yang terjadi? Tulis di komentar dan ikuti untuk penjelasan sains berikutnya.", dur: 7 }] },
];
