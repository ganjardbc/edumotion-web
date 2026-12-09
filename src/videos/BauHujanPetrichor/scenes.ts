import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "BauHujanPetrichor",
  title: "Kenapa bau hujan bikin tenang?",
  topic: "alam",
  cast: [],
  fps: 30,
};

export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Kenapa bau hujan bikin tenang?", dur: 2 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Air hujan murni sebenarnya tidak punya bau sama sekali.", dur: 4 }] },
  {
    id: "Explain2",
    segment: "explain",
    lines: [
      {
        who: "narator",
        text: "Aroma khas itu disebut petrichor, dan berasal dari tanah yang kering.",
        tts: "Aroma khas itu disebut petrikor, dan berasal dari tanah yang kering.",
        dur: 5,
      },
    ],
  },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Di dalam tanah ada bakteri penghasil senyawa geosmin, serta minyak alami dari tumbuhan.", dur: 6 }] },
  { id: "Kunci", segment: "explain", lines: [{ who: "narator", text: "Saat tetes hujan menghantam tanah, senyawa itu terlempar ke udara sebagai butiran halus.", dur: 6 }] },
  { id: "Explain4", segment: "explain", lines: [{ who: "narator", text: "Hidung kita sangat peka mencium bau ini, bahkan dalam jumlah sangat kecil.", dur: 5 }] },
  { id: "Explain5", segment: "explain", lines: [{ who: "narator", text: "Di otak, bau langsung terhubung ke pusat memori, sehingga memicu rasa tenang dan nostalgia.", dur: 6 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Jadi bau hujan itu campuran senyawa tanah dan tumbuhan yang terbang terbawa udara.", dur: 6 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Memori apa yang langsung muncul saat hujan turun? Tulis di komentar.", dur: 4 }] },
];
