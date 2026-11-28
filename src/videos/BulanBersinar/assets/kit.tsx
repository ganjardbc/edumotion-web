import type React from "react";
import { useCurrentFrame } from "remotion";
import { Lapis, lereng } from "../../../paper-cut/Kertas";
import { KOTAK, TANGGA } from "../../../paper-cut/palette";

export const T = TANGGA.malam;
export { KOTAK };

// Langit malam bertabur bintang kecil (posisi tetap, bukan acak).
const BINTANG: ReadonlyArray<readonly [number, number]> = [[90, 300], [260, 520], [420, 260], [610, 410], [760, 280], [980, 470], [140, 760], [900, 760], [500, 640]];
export const Langit: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      <rect width={1080} height={1920} fill={T.langit} />
      {BINTANG.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill={KOTAK.teks} opacity={0.5 + 0.4 * Math.sin(frame / 12 + i * 2)} />
      ))}
    </>
  );
};

// Bukit depan gelap di dasar layar; juga latar gelap untuk caption.
export const BukitDepan: React.FC<{ readonly geser?: number }> = ({ geser = 0 }) => (
  <Lapis warna={T.depan} geser={geser} isi={(w) => <path d={lereng([[-80, 1500], [300, 1440], [720, 1520], [1160, 1450]])} fill={w} />} />
);

// Bulan sabit/penuh: lingkaran terang, `fase` 0 (penuh) .. 1 (hampir hilang) dengan lingkaran gelap bergeser menutupinya.
export const Bulan: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly warna: string; readonly tutup?: string; readonly fase?: number }> = ({ x, y, r, warna, tutup = T.langit, fase = 0 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={warna} />
    {fase > 0 ? <circle cx={x + r * 1.1 * fase} cy={y} r={r * 0.98} fill={tutup} /> : null}
  </g>
);
