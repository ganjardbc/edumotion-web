import type React from "react";
import { KOTAK, TANGGA } from "../../../paper-cut/palette";
import { RONGGA } from "../../../paper-cut/three/bahan";
import { gunung, Lembar } from "../../../paper-cut/three/objek3d";

export const T = TANGGA.malam;
export const HW = RONGGA.w / 2 + 0.05;
export const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Langit malam (lapis paling belakang) bertabur bintang kecil (posisi tetap, bukan acak).
const BINTANG: ReadonlyArray<readonly [number, number]> = [[-0.12, 0.22], [-0.06, 0.15], [0, 0.24], [0.06, 0.18], [0.11, 0.23], [0.13, 0.12], [-0.13, 0.05], [0.1, 0.02], [-0.02, 0.1]];
export const Langit: React.FC = () => (
  <Lembar
    z={-0.14}
    trans={0.9}
    w={RONGGA.w * 1.5}
    h={RONGGA.h * 1.5}
    tanpaBayangan
    gambar={(x) => {
      x.fillStyle = T.langit; x.fillRect(-RONGGA.w, -RONGGA.h, RONGGA.w * 2, RONGGA.h * 2);
      x.fillStyle = KOTAK.teks;
      BINTANG.forEach(([bx, by], i) => { x.globalAlpha = 0.55; x.beginPath(); x.arc(bx, by, 0.0009 + (i % 3) * 0.0004, 0, 6.283); x.fill(); });
      x.globalAlpha = 1;
    }}
  />
);

// Bukit depan gelap di dasar layar; juga latar gelap untuk caption. `lubang`: jendela dipotong, mis. [[0.07, -0.245]].
export const BukitDepan: React.FC<{ readonly geser?: number; readonly lubang?: ReadonlyArray<readonly [number, number]> }> = ({ geser = 0, lubang = [] }) => (
  <Lembar
    z={-0.03}
    trans={0.06}
    geser={geser}
    gambar={(x) => {
      gunung(x, [[-HW, -0.2], [-0.1, -0.18], [0.1, -0.21], [HW, -0.19]], T.depan);
      x.save(); x.globalCompositeOperation = "destination-out"; x.fillStyle = "#000";
      lubang.forEach(([lx, ly]) => x.fillRect(lx - 0.02, ly - 0.016, 0.04, 0.032));
      x.restore();
    }}
  />
);
