import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "GelasBerembun",
  title: "Kenapa gelas dingin bisa berkeringat?",
  topic: "air",
  cast: [],
  fps: 30,
};

// Urutan scene = urutan tayang. `dur` adalah perkiraan detik dari naskah sampai audio asli dibuat.
// who: kunci suara di voiceover.ts ("narator"). Tokoh di layar tidak berbicara; semua kalimat dibawakan narator.
// SFX hemat: paling banyak satu cue per scene dan empat per video (dicek scripts/check-videos.mjs).
export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Kenapa gelas dingin bisa berkeringat?", dur: 2 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Air itu tidak bocor dari dalam gelas. Ia datang dari udara di sekitarnya.", dur: 5 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Udara selalu mengandung uap air, yaitu air berbentuk gas yang tidak terlihat.", dur: 5 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Gelas berisi es membuat dinding luarnya jauh lebih dingin daripada udara ruangan. Kalau diukur dengan termometer, bedanya terlihat jelas.", dur: 7 }] },
  { id: "Explain4", segment: "explain", lines: [{ who: "narator", text: "Udara yang menyentuh dinding itu ikut didinginkan.", dur: 3 }] },
  { id: "Kunci", segment: "explain", lines: [{ who: "narator", text: "Suhu batasnya disebut titik embun. Di bawah suhu itu, uap air berubah menjadi tetes cair.", dur: 5 }] },
  { id: "Explain5", segment: "explain", lines: [{ who: "narator", text: "Proses uap menjadi cair ini namanya kondensasi. Embun di rumput pagi hari terbentuk dengan cara yang sama.", dur: 7 }] },
  { id: "Explain6", segment: "explain", lines: [{ who: "narator", text: "Makin lembap udaranya, makin banyak tetes yang muncul di gelas.", dur: 4 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Jadi gelasnya tidak berkeringat. Ia menangkap uap air dari udara.", dur: 4 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Benda apa lagi di rumahmu yang bisa berembun? Tulis di komentar.", dur: 4 }] },
];
