// Pola penjelas versi paper-cut-3d dan penanda papan tulis (overlay 2D di atas <Kotak3D>, dibungkus <AbsoluteFill>).
// Overlay: JudulKapur (judul kapur, satu kata emas lewat <Sorot>), Plakat (kayu berpapan tulis), TagAkun, Anotasi (label kapur + garis penunjuk), Vinyet.
// KUNCI: layar penuh tanpa tokoh untuk poin terpenting (judul ≤ 6 kata, satu gambar besar, keterangan pendek); gambar dan latar dipasang sebagai anak Kotak3D.
import type React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT_KAPUR } from "../../dark-chalk/font";
import { KAPUR } from "../../dark-chalk/palette";
import type { NamaTangga } from "../palette";
import { Kotak3D } from "./Kotak3D";

// Bayangan gelap berlapis supaya teks kapur putih tetap terbaca di atas langit terang.
const SIAR = "0 0 3px rgba(24,8,20,0.95), 0 0 10px rgba(24,8,20,0.8), 0 3px 6px rgba(24,8,20,0.6)";

const ease = (f: number, mulai: number, dur: number): number => Math.min(1, Math.max(0, (f - mulai) / dur));

export const Sorot: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => <span style={{ color: KAPUR.gold }}>{children}</span>;

export const JudulKapur: React.FC<{ readonly baris: ReadonlyArray<React.ReactNode>; readonly muncul: number; readonly atas?: number; readonly ukuran?: number }> = ({ baris, muncul, atas = 330, ukuran = 112 }) => (
  <div style={{ position: "absolute", top: atas, left: 0, right: 0, textAlign: "center", fontFamily: FONT_KAPUR, fontSize: ukuran, lineHeight: 1.1, color: KAPUR.chalk, opacity: muncul, transform: `translateY(${(1 - muncul) * 24}px)`, textShadow: SIAR }}>
    {baris.map((b, i) => <div key={i}>{b}</div>)}
  </div>
);

export const Plakat: React.FC<{ readonly teks: string; readonly muncul: number; readonly atas?: number }> = ({ teks, muncul, atas = 650 }) => (
  <div style={{ position: "absolute", top: atas, left: 290, width: 500, height: 84, boxSizing: "border-box", border: `7px solid ${KAPUR.coklatTua}`, borderRadius: 8, background: KAPUR.hijauTua, color: KAPUR.chalk, fontFamily: FONT_KAPUR, fontSize: 44, textAlign: "center", lineHeight: "70px", opacity: muncul, transform: `scale(${0.9 + 0.1 * muncul})` }}>{teks}</div>
);

export const TagAkun: React.FC<{ readonly muncul: number; readonly atas?: number }> = ({ muncul, atas = 1520 }) => (
  <div style={{ position: "absolute", top: atas, left: 0, right: 0, textAlign: "center", fontFamily: FONT_KAPUR, fontSize: 40, color: KAPUR.chalk, opacity: 0.8 * muncul }}>@dipapantulis</div>
);

export type ItemAnotasi = { readonly teks: string; readonly x: number; readonly y: number; readonly muncul: number; readonly garis?: readonly [number, number, number, number]; readonly ukuran?: number };
// Label kapur kecil dengan garis penunjuk (x, y = pusat teks dalam piksel layar; garis = [x1, y1, x2, y2]).
export const Anotasi: React.FC<{ readonly item: ReadonlyArray<ItemAnotasi> }> = ({ item }) => (
  <>
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
      {item.map((a) => a.garis && a.muncul > 0 ? <line key={a.teks} x1={a.garis[0]} y1={a.garis[1]} x2={a.garis[0] + (a.garis[2] - a.garis[0]) * a.muncul} y2={a.garis[1] + (a.garis[3] - a.garis[1]) * a.muncul} stroke={KAPUR.chalk} strokeWidth={5} strokeLinecap="round" opacity={0.9} /> : null)}
    </svg>
    {item.map((a) => <div key={a.teks} style={{ position: "absolute", left: a.x - 320, width: 640, top: a.y - 30, textAlign: "center", fontFamily: FONT_KAPUR, fontSize: a.ukuran ?? 44, color: KAPUR.chalk, opacity: a.muncul, textShadow: SIAR }}>{a.teks}</div>)}
  </>
);

export const Vinyet: React.FC = () => <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)", pointerEvents: "none" }} />;

// KUNCI (kertas): Kotak3D dunia `kunci` + judul kapur + angka emas besar + keterangan kapur. `gambar` = latar dan benda 3D (anak Kotak3D).
export const Kunci: React.FC<{
  readonly judul: string;
  readonly angka?: string;
  readonly keterangan: string;
  readonly keteranganAt: number;
  readonly frames: number;
  readonly gambar: React.ReactNode;
  readonly tangga?: NamaTangga;
}> = ({ judul, angka, keterangan, keteranganAt, frames, gambar, tangga = "kunci" }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Kotak3D tangga={tangga} nyala={ease(frame, 0, 20)} dolly={(frame / frames) * 0.35} sumber={[0, -0.1]} bloom={0.2}>{gambar}</Kotak3D>
      <Vinyet />
      {judul ? <JudulKapur baris={[judul]} muncul={ease(frame, 4, 16)} atas={280} /> : null}
      {angka ? <div style={{ position: "absolute", top: 400, left: 0, right: 0, textAlign: "center", fontFamily: FONT_KAPUR, fontSize: 210, lineHeight: 1, color: KAPUR.gold, opacity: ease(frame, 14, 14), transform: `scale(${0.85 + 0.15 * ease(frame, 14, 14)})`, textShadow: SIAR }}>{angka}</div> : null}
      <div style={{ position: "absolute", top: 1460, left: 0, right: 0, textAlign: "center", fontFamily: FONT_KAPUR, fontSize: 54, color: KAPUR.chalk, opacity: ease(frame, keteranganAt, 12), textShadow: SIAR }}>{keterangan}</div>
    </AbsoluteFill>
  );
};
