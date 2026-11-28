import type React from "react";
import { Lapis, Nyala } from "./Kertas";
import { KOTAK } from "./palette";

const rad = (d: number) => (d * Math.PI) / 180;

// Pekerja siluet bersendi (kaki, lengan berputar di bahu/pinggul). Kaki di (x, y), tinggi ≈ 200. `arah` -1 = menghadap kiri.
// aksi: diam, jalan (ayun lengan-kaki), angkat (tangan ke depan membawa sesuatu), palu (mengayun palu). `t` = frame.
export const Pekerja: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly t: number;
  readonly warna: string;
  readonly rompi: string;
  readonly helm: string;
  readonly aksi?: "diam" | "jalan" | "angkat" | "palu";
  readonly arah?: 1 | -1;
}> = ({ x, y, t, warna, rompi, helm, aksi = "diam", arah = 1 }) => {
  const ayun = aksi === "jalan" || aksi === "angkat" ? Math.sin(t * 0.35) * 28 : 0;
  const palu = Math.max(0, Math.sin(t * 0.4));
  const lengan = aksi === "angkat" ? 100 : aksi === "palu" ? 25 + 110 * palu : -ayun * 0.9;
  const ujung = (sudut: number, panjang: number, ox: number, oy: number) => [ox + Math.sin(rad(sudut)) * panjang, oy + Math.cos(rad(sudut)) * panjang] as const;
  const [hx, hy] = ujung(lengan, 72, 0, -142);
  const sil = (w: string) => (
    <g stroke={w} strokeWidth={18} strokeLinecap="round" fill={w}>
      <line x1={0} y1={-88} x2={ujung(ayun, 86, 0, -88)[0]} y2={ujung(ayun, 86, 0, -88)[1]} />
      <line x1={0} y1={-88} x2={ujung(-ayun, 86, 0, -88)[0]} y2={ujung(-ayun, 86, 0, -88)[1]} />
      <line x1={0} y1={-142} x2={hx} y2={hy} />
      <rect x={-21} y={-158} width={42} height={76} rx={14} stroke="none" />
      <circle cx={0} cy={-182} r={21} stroke="none" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${arah} 1)`}>
      <Lapis warna={warna} isi={sil} />
      <rect x={-21} y={-146} width={42} height={24} rx={6} fill={rompi} />
      <path d={`M -26 -186 A 26 26 0 0 1 26 -186 Z`} fill={helm} />
      <rect x={-28} y={-188} width={56} height={7} rx={3} fill={helm} />
      {aksi === "palu" ? <rect x={hx - 4} y={hy - 4} width={26} height={16} rx={3} fill={KOTAK.teks} opacity={0.85} transform={`rotate(${lengan} ${hx} ${hy})`} /> : null}
    </g>
  );
};

// Kereta tampak samping menghadap kanan: lokomotif di depan, `gerbong` gerbong di belakang; jendela menyala.
export const LEBAR_GERBONG = 312;
export const Kereta: React.FC<{ readonly x: number; readonly y: number; readonly gerbong?: number; readonly warna: string; readonly cahaya: string; readonly aksen: string }> = ({ x, y, gerbong = 3, warna, cahaya, aksen }) => {
  const mobil = Array.from({ length: gerbong }, (_, i) => x + i * LEBAR_GERBONG);
  const xl = x + gerbong * LEBAR_GERBONG;
  const roda = (cx: number) => <circle key={cx} cx={cx} cy={y - 24} r={24} fill={warna} />;
  return (
    <g>
      {mobil.map((mx) => (
        <g key={mx}>
          <Lapis warna={warna} isi={(w) => <><rect x={mx} y={y - 190} width={300} height={140} rx={22} fill={w} />{[40, 220].map((rx) => roda(mx + rx))}</>} />
          {[0, 1, 2, 3, 4].map((i) => (
            <Nyala key={i} warna={cahaya} isi={(w) => <rect x={mx + 24 + i * 54} y={y - 160} width={38} height={44} rx={5} fill={w} />} />
          ))}
        </g>
      ))}
      <Lapis warna={warna} isi={(w) => <><path d={`M ${xl} ${y - 190} L ${xl + 250} ${y - 190} L ${xl + 330} ${y - 100} L ${xl + 330} ${y - 50} L ${xl} ${y - 50} Z`} fill={w} />{[50, 250].map((rx) => roda(xl + rx))}</>} />
      <rect x={xl} y={y - 140} width={330} height={14} fill={aksen} />
      <Nyala warna={cahaya} isi={(w) => <rect x={xl + 60} y={y - 170} width={70} height={44} rx={5} fill={w} />} />
      <Nyala warna={cahaya} isi={(w) => <circle cx={xl + 326} cy={y - 90} r={12} fill={w} />} />
    </g>
  );
};

// Ekskavator tampak samping menghadap kanan; lengan menggali mengikuti `t`.
export const Ekskavator: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly warna: string; readonly aksen: string }> = ({ x, y, t, warna, aksen }) => {
  const gali = Math.sin(t * 0.12);
  const [px, py] = [x + 150, y - 105];
  return (
    <g>
      <Lapis
        warna={warna}
        isi={(w) => (
          <g fill={w} stroke={w} strokeLinecap="round" strokeLinejoin="round">
            <rect x={x} y={y - 46} width={230} height={46} rx={23} stroke="none" />
            <rect x={x + 20} y={y - 120} width={150} height={78} rx={10} stroke="none" />
            <rect x={x + 30} y={y - 190} width={80} height={72} rx={10} stroke="none" />
            <g transform={`rotate(${-38 + gali * 8} ${px} ${py})`}>
              <line x1={px} y1={py} x2={px + 200} y2={py} strokeWidth={24} />
              <g transform={`translate(${px + 200} ${py}) rotate(${70 + gali * 25})`}>
                <line x1={0} y1={0} x2={140} y2={0} strokeWidth={18} />
                <g transform={`translate(140 0) rotate(${30 - gali * 20})`}>
                  <path d="M -10 -22 L 60 -10 L 50 40 L -14 30 Z" stroke="none" />
                </g>
              </g>
            </g>
          </g>
        )}
      />
      <rect x={x + 44} y={y - 176} width={52} height={40} rx={6} fill={aksen} opacity={0.8} />
    </g>
  );
};

// Tumpukan batang rel baja (besi) tampak samping.
export const TumpukanRel: React.FC<{ readonly x: number; readonly y: number; readonly warna: string }> = ({ x, y, warna }) => (
  <g>
    {[0, 1, 2, 3].map((i) => (
      <Lapis key={i} warna={warna} bayang={i === 3} isi={(w) => <rect x={x} y={y - 22 * (i + 1)} width={300} height={18} rx={5} fill={w} />} />
    ))}
  </g>
);
