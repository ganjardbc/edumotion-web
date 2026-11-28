import type React from "react";
import { Cahaya, Lapis, Nyala, lereng } from "../../../paper-cut/Kertas";
import { KOTAK, TANGGA } from "../../../paper-cut/palette";

export const T = TANGGA.senja;
export { KOTAK };
export const RY = 1150; // permukaan atas rel
export const JARAK = 88; // jarak antar bantalan
export const N_BANTALAN = 13;
export const bantalanX = (i: number): number => 20 + i * JARAK;

// Perbesar adegan ×1,45 di sekitar jalur dan geser ke atas, supaya objek besar dan caption jatuh di pita gelap bawah.
// Area terlihat dalam koordinat adegan: x 168..912.
export const Zoom: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <g transform="translate(0 -330) translate(540 1215) scale(1.45) translate(-540 -1215)">{children}</g>
);

// Senja: langit hangat, matahari rendah, dua lapis bukit (jauh dan tengah), cahaya belakang.
export const Latar: React.FC<{ readonly matahariY?: number }> = ({ matahariY = 1000 }) => (
  <>
    <rect x={-800} y={-1200} width={2700} height={4200} fill={T.langit} />
    <Nyala warna={KOTAK.teks} isi={(w) => <circle cx={680} cy={matahariY} r={110} fill={w} />} />
    <Lapis warna={T.jauh} isi={(w) => <path d={lereng([[-80, 1080], [180, 900], [440, 1060], [700, 860], [960, 1040], [1160, 920]])} fill={w} />} />
    <Cahaya x={680} y={matahariY} jari={1100} warna={T.cahaya} kuat={0.45} />
  </>
);

// Tanah depan (tempat pekerja berdiri) dan pita gelap di dasar layar untuk caption.
export const Tanah: React.FC = () => (
  <>
    <Lapis warna={T.tengah} isi={(w) => <rect x={-20} y={1215} width={1120} height={1400} fill={w} />} />
    <Lapis warna={T.depan} isi={(w) => <path d={lereng([[-80, 1500], [360, 1450], [760, 1510], [1160, 1460]], 2600)} fill={w} />} />
  </>
);

// Jalur: kerikil (balas) sampai x = `kerikil`, `bantalan` buah bantalan, rel baja sampai x = `rel`, `baut` penambat menyala.
export const Jalur: React.FC<{ readonly kerikil?: number; readonly bantalan?: number; readonly rel?: number; readonly baut?: number }> = ({ kerikil = 1100, bantalan = N_BANTALAN, rel = 1100, baut = N_BANTALAN }) => {
  const titik: Array<readonly [number, number]> = [];
  for (let x = -20; x < kerikil; x += 22) titik.push([x, RY + 24 + ((Math.round(x / 22) * 7) % 3) * 5]);
  titik.push([kerikil, RY + 28]);
  return (
    <>
      {titik.length > 1 ? <Lapis warna={T.jauh} isi={(w) => <path d={lereng(titik, 1215)} fill={w} />} /> : null}
      {Array.from({ length: Math.min(N_BANTALAN, Math.floor(bantalan)) }, (_, i) => (
        <Lapis key={i} warna={T.depan} bayang={false} isi={(w) => <rect x={bantalanX(i) - 28} y={RY} width={56} height={24} rx={4} fill={w} />} />
      ))}
      {rel > 0 ? <rect x={-20} y={RY - 14} width={rel + 20} height={14} rx={3} fill={KOTAK.teks} opacity={0.92} /> : null}
      {Array.from({ length: Math.min(N_BANTALAN, Math.floor(baut)) }, (_, i) => (
        <Nyala key={i} warna={T.cahaya} isi={(w) => <circle cx={bantalanX(i)} cy={RY - 7} r={6} fill={w} />} />
      ))}
    </>
  );
};
