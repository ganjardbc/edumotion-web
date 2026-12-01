import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "AirPanasBekuCepat",
  title: "Kenapa air panas bisa membeku lebih cepat?",
  topic: "air",
  cast: [],
  fps: 30,
};

// Teks dan durasi mengikuti naskah yang sudah disetujui Ganjar.
export const BASE_SCENES: ReadonlyArray<Scene> = [
  {
    id: "Hook",
    segment: "hook",
    lines: [{ who: "narator", text: "Dua gelas air masuk ke freezer. Ada yang melaporkan, gelas yang panas membeku lebih dulu. Kenapa?", dur: 6 }],
    sfx: [{ sfx: "pop", at: 0.2 }],
  },
  {
    id: "Explain1",
    segment: "explain",
    lines: [{ who: "narator", text: "Logikanya, air panas harus turun suhu dulu. Jadi seharusnya ia lebih lambat membeku.", dur: 7 }],
  },
  {
    id: "Explain2",
    segment: "explain",
    lines: [{ who: "narator", text: "Tapi dalam kondisi tertentu, air panas kadang membeku lebih dulu. Ini disebut efek Mpemba.", dur: 7 }],
  },
  {
    id: "Explain3",
    segment: "explain",
    lines: [{ who: "narator", text: "Percobaan lain tidak selalu menemukannya. Awal terbentuknya kristal es bisa mengubah hasil. Follow untuk seri air berikutnya.", dur: 8 }],
  },
  {
    id: "Payoff",
    segment: "payoff",
    lines: [{ who: "narator", text: "Jadi, efek Mpemba bisa muncul pada kondisi tertentu, tetapi tidak selalu.", dur: 5 }],
    sfx: [{ sfx: "tada", at: 0.3 }],
  },
  {
    id: "Cta",
    segment: "cta",
    lines: [{ who: "narator", text: "Menurutmu, kenapa hasil percobaannya bisa berbeda?", dur: 5 }],
  },
];
