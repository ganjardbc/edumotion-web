import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "IndonesiaTidakSalju",
  title: "Kenapa Indonesia tidak pernah turun salju?",
  topic: "cuaca",
  cast: [],
  fps: 30,
};

export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Kenapa Indonesia tidak pernah turun salju?", dur: 2 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Salju hanya turun kalau uap air di awan membeku di bawah nol derajat.", dur: 5 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Indonesia berada tepat di garis khatulistiwa, yaitu garis tengah Bumi, sehingga mendapat sinar matahari sepanjang tahun.", dur: 6 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Ditambah lagi, Indonesia dikelilingi laut hangat yang menjaga udara tetap lembap dan panas.", dur: 6 }] },
  { id: "Kunci", segment: "explain", lines: [{ who: "narator", text: "Jadi udara di awan kita terlalu hangat untuk membentuk kristal salju.", dur: 5 }] },
  { id: "Explain4", segment: "explain", lines: [{ who: "narator", text: "Pengecualiannya ada di puncak Jayawijaya di Papua yang sangat tinggi dan dingin.", dur: 5 }] },
  { id: "Explain5", segment: "explain", lines: [{ who: "narator", text: "Sedangkan es pagi di Dieng itu embun yang membeku di tanah, bukan salju dari awan.", dur: 6 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Jadi udara kita terlalu hangat untuk salju. Kabar salju turun di kota Indonesia itu tidak benar.", dur: 6 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Pernah melihat embun es di pegunungan Indonesia? Tulis di komentar.", dur: 4 }] },
];
