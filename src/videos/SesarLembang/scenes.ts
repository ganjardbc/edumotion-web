import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "SesarLembang",
  title: "Apa yang ada di bawah Lembang?",
  topic: "planet",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Apa yang ada di bawah Lembang?", dur: 3 }], sfx: [{ sfx: "pop", at: 0.1, volume: 0.45 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Bayangkan kamu berdiri di Lembang. Di bawahmu ada sesar, retakan panjang di kerak bumi. Dua sisinya bisa saling bergeser.", dur: 8 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Sesar Lembang panjangnya sekitar dua puluh sembilan kilometer. Ujung baratnya di Padalarang. Pusat Bandung kurang dari sepuluh kilometer di selatannya. Follow untuk fakta bumi berikutnya.", dur: 12 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Penelitian menemukan jejak sedikitnya tiga gempa besar di masa lalu. Salah satunya sekitar abad kelima belas.", dur: 9 }] },
  { id: "Explain4", segment: "explain", lines: [{ who: "narator", text: "Kapan gempa terjadi belum bisa diprediksi oleh siapa pun. Yang bisa dilakukan adalah bersiap.", dur: 8 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Jadi sesar itu ada, aktif, dan layak diwaspadai.", dur: 5 }], sfx: [{ sfx: "tada", at: 0.1, volume: 0.45 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Kamu tahu apa yang harus dilakukan saat gempa? Tulis di komentar.", dur: 5 }] },
];
