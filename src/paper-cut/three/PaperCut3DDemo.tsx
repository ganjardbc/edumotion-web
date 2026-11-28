// Lembar tinjauan tema Paper-cut 3D (Three.js/WebGL): langit → bulan → gunung jauh → gunung tengah → lapis depan berjendela + judul.
import type React from "react";
import { useCurrentFrame } from "remotion";
import { TANGGA } from "../palette";
import { RONGGA } from "./bahan";
import { Kotak3D } from "./Kotak3D";
import { Bulan3D, gunung, Judul3D, Lembar, Pijar, potong } from "./objek3d";

export const PAPER_CUT_3D_DEMO = { id: "PaperCut3D-Demo", width: 1080, height: 1920, fps: 30, durationInFrames: 150 } as const;
const T = TANGGA.malam;
const hw = RONGGA.w / 2 + 0.05;
const jendela = [-0.12, -0.03, 0.06];

export const PaperCut3DDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const nyala = Math.min(1, frame / 40);
  return (
    <Kotak3D tangga="malam" nyala={nyala} dolly={frame / 150}>
      <Lembar z={-0.14} trans={0.9} w={RONGGA.w * 1.5} h={RONGGA.h * 1.5} tanpaBayangan gambar={(x) => { x.fillStyle = T.langit; x.fillRect(-RONGGA.w, -RONGGA.h, RONGGA.w * 2, RONGGA.h * 2); }} />
      <Bulan3D x={0.085} y={0.07} nyala={nyala} />
      <Lembar z={-0.1} trans={0.75} gambar={(x) => gunung(x, [[-hw, -0.02], [-0.1, 0.1], [-0.02, -0.01], [0.06, 0.14], [0.14, 0], [hw, 0.08]], T.jauh)} />
      <Lembar z={-0.065} trans={0.45} gambar={(x) => gunung(x, [[-hw, -0.1], [-0.08, 0], [0, -0.12], [0.09, 0.03], [0.17, -0.1], [hw, -0.05]], T.tengah)} />
      <Pijar z={-0.034} nyala={nyala} bentuk={(x) => jendela.forEach((j) => x.fillRect(j, -0.245, 0.04, 0.032))} />
      <Lembar
        z={-0.03}
        trans={0.06}
        gambar={(x) => {
          gunung(x, [[-hw, -0.2], [-0.1, -0.18], [0.1, -0.21], [hw, -0.19]], T.depan);
          potong(x, () => jendela.forEach((j) => x.fillRect(j, -0.245, 0.04, 0.032)));
        }}
      />
      <Judul3D teks="Bulan Bersinar" muncul={(frame - 40) / 30} />
    </Kotak3D>
  );
};
