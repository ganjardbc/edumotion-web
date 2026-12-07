import type { Scene, VideoMeta } from "../_shared/types";

export const META: VideoMeta = {
  id: "AirMicrowaveMeledak",
  title: "Kenapa air di microwave bisa meledak?",
  topic: "air",
  cast: [],
  fps: 30,
};

export const BASE_SCENES: ReadonlyArray<Scene> = [
  { id: "Hook", segment: "hook", lines: [{ who: "narator", text: "Kenapa air di microwave bisa meledak?", dur: 2 }] },
  { id: "Explain1", segment: "explain", lines: [{ who: "narator", text: "Di kompor, panas datang dari dasar panci, sehingga gelembung mudah terbentuk di sana.", dur: 5 }] },
  { id: "Explain2", segment: "explain", lines: [{ who: "narator", text: "Di microwave, gelombang mikro memanaskan seluruh air sekaligus dari dalam.", dur: 5 }] },
  { id: "Explain3", segment: "explain", lines: [{ who: "narator", text: "Gelembung butuh titik awal, seperti goresan kecil, yang nyaris tak ada di gelas mulus.", dur: 5 }] },
  { id: "Kunci", segment: "explain", lines: [{ who: "narator", text: "Di gelas yang sangat mulus, suhu air bisa lewat seratus derajat tanpa bergelembung.", dur: 6 }] },
  {
    id: "Explain4",
    segment: "explain",
    lines: [
      {
        who: "narator",
        text: "Kondisi ini disebut superheating, yaitu cairan yang terlalu panas tapi tampak tenang.",
        tts: "Kondisi ini disebut superhiting, yaitu cairan yang terlalu panas tapi tampak tenang.",
        dur: 5,
      },
    ],
  },
  { id: "Explain5", segment: "explain", lines: [{ who: "narator", text: "Begitu kamu masukkan sendok, ribuan gelembung langsung pecah dan menyemburkan air panas.", dur: 6 }] },
  { id: "Payoff", segment: "payoff", lines: [{ who: "narator", text: "Jadi air microwave bisa meledak karena panasnya tertahan, bukan karena gelasnya pecah.", dur: 5 }] },
  { id: "Cta", segment: "cta", lines: [{ who: "narator", text: "Pernah memanaskan air di microwave? Tulis di komentar.", dur: 3 }] },
];
