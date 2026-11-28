import type React from "react";
import { useCurrentFrame } from "remotion";
import { Lapis, lereng } from "../../../paper-cut/Kertas";
import { KOTAK, TANGGA, WARNA } from "../../../paper-cut/palette";

export const T = TANGGA.malam;
export { KOTAK, WARNA };

// Beat: bagian scene 1,5–3 dtk. `mulai` = frame awal tiap beat (urut naik); f = frame sejak beat mulai; t = 0..1 di dalam beat.
export const pakaiBeat = (frame: number, mulai: ReadonlyArray<number>, frames: number): { readonly i: number; readonly f: number; readonly t: number } => {
  let i = 0;
  mulai.forEach((m, k) => { if (frame >= m) i = k; });
  const a = mulai[i];
  const b = mulai[i + 1] ?? frames;
  return { i, f: frame - a, t: Math.min(1, (frame - a) / Math.max(1, b - a)) };
};

// Isi satu beat: kamera mendorong dari awal lagi, lampu padam sebentar di awal beat (rasa potongan gambar).
export const Beat: React.FC<{ readonly f: number; readonly t: number; readonly pertama?: boolean; readonly dorong?: number; readonly children: React.ReactNode }> = ({ f, t, pertama = false, dorong = 0.07, children }) => {
  const s = 1 + dorong * t;
  const gelap = !pertama && f < 6 ? 0.7 * (1 - f / 6) : 0;
  return (
    <>
      <g transform={`translate(540 960) scale(${s}) translate(-540 -960)`}>{children}</g>
      {gelap > 0 ? <rect width={1080} height={1920} fill={T.depan} opacity={gelap} /> : null}
    </>
  );
};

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

// Bulan: lingkaran terang; `dx` (dalam jari-jari) menggeser lingkaran penutup ke kanan, jadi sisa terang berupa sabit kiri.
// Penutup dipotong dengan clipPath supaya tidak meluber keluar bulan. `id` harus unik per bulan di satu layar.
export const Bulan: React.FC<{ readonly id: string; readonly x: number; readonly y: number; readonly r: number; readonly warna: string; readonly tutup?: string; readonly dx?: number }> = ({ id, x, y, r, warna, tutup = T.langit, dx }) => (
  <g>
    {dx !== undefined ? <clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath> : null}
    <circle cx={x} cy={y} r={r} fill={warna} />
    {dx !== undefined ? <circle cx={x + r * dx} cy={y} r={r} fill={tutup} clipPath={`url(#${id})`} /> : null}
  </g>
);

// Kawah: bercak gelap di permukaan Bulan (posisi relatif terhadap pusat, satuan jari-jari).
const KAWAH: ReadonlyArray<readonly [number, number, number]> = [[-0.35, -0.3, 0.2], [0.3, -0.45, 0.13], [0.15, 0.1, 0.24], [-0.4, 0.35, 0.15], [0.5, 0.45, 0.1]];
export const Kawah: React.FC<{ readonly x: number; readonly y: number; readonly r: number }> = ({ x, y, r }) => (
  <g>
    {KAWAH.map(([a, b, c], i) => <circle key={i} cx={x + a * r} cy={y + b * r} r={c * r} fill={T.langit} opacity={0.35} />)}
  </g>
);

// Bumi sederhana: piringan dengan dua daratan, supaya terbaca sebagai planet.
export const Bumi: React.FC<{ readonly x: number; readonly y: number; readonly r: number }> = ({ x, y, r }) => (
  <g>
    <Lapis warna={T.tengah} isi={(w) => <circle cx={x} cy={y} r={r} fill={w} />} />
    <path d={`M ${x - r * 0.5} ${y - r * 0.3} L ${x - r * 0.1} ${y - r * 0.55} L ${x + r * 0.1} ${y - r * 0.2} L ${x - r * 0.2} ${y + r * 0.1} Z`} fill={T.jauh} />
    <path d={`M ${x + r * 0.2} ${y + r * 0.2} L ${x + r * 0.6} ${y + r * 0.05} L ${x + r * 0.5} ${y + r * 0.55} L ${x + r * 0.15} ${y + r * 0.6} Z`} fill={T.jauh} />
  </g>
);

// Penanda akun di sudut atas kiri (di dalam safe zone), untuk alasan follow.
export const Tag: React.FC<{ readonly muncul: number }> = ({ muncul }) => (
  <g opacity={muncul} transform={`translate(64 ${300 - 30 * (1 - muncul)})`}>
    <rect x={0} y={-44} width={420} height={72} rx={36} fill={T.depan} opacity={0.85} />
    <text x={36} y={4} fontFamily="Nunito, sans-serif" fontWeight={800} fontSize={40} fill={KOTAK.teks}>@dipapantulis</text>
  </g>
);
