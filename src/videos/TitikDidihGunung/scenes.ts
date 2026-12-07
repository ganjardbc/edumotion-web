import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "TitikDidihGunung",
  title: "Kenapa air mendidih sebelum seratus derajat?",
  topic: "air",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Kenapa air mendidih sebelum seratus derajat?", dur: 2 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Di gunung, tekanan udara lebih kecil daripada di pantai, karena ada lebih sedikit udara di atasnya.", dur: 6 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Air mendidih saat dorongan uap dari dalam air menyamai tekanan udara di atasnya. Dorongan itu makin kuat saat air makin panas.", dur: 9 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Tekanan udara di gunung lebih kecil, jadi dorongan uap yang dibutuhkan juga lebih kecil.", dur: 5 }] },
  { id: "Explain4", segment: "explain", lines: [{ who: "narator", text: "Artinya air tidak perlu sepanas di pantai untuk mulai mendidih.", dur: 4 }] },
  { id: "Kunci", segment: "explain", lines: [{ who: "narator", text: "Di ketinggian sekitar 2.400 meter, air sudah mendidih di sekitar 92 derajat.", dur: 4 }] },
  { id: "Explain5", segment: "explain", lines: [{ who: "narator", text: "Karena airnya tidak sepanas itu, makanan yang direbus bisa kurang matang bila waktunya sama.", dur: 6 }] },
  { id: "Explain6", segment: "explain", lines: [{ who: "narator", text: "Panci presto dipakai untuk mengatasinya, karena menaikkan tekanan di dalam panci.", dur: 4 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Jadi mendidih tidak selalu seratus derajat. Suhunya bergantung pada tekanan udara.", dur: 4 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Pernah memasak di tempat yang tinggi? Tulis di komentar.", dur: 4 }] },
];
