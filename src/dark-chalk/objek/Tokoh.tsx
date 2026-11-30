import type React from "react";
import { interpolate } from "remotion";
import { KAPUR } from "../palette";

// Tokoh garis kapur bersendi (rig sederhana) dan benda yang bergerak: dipakai video TangkubanParahuLegenda.
// Semua digambar sebagai path mentah (bukan Garis), karena bentuknya berubah tiap frame; filter Kapur dari cangkang
// memberi tampilan kapur. Gerakkan lewat `pose` dan props, dengan nilai frame dari `patah()` (src/dark-chalk/gerak.ts).

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const rad = (d: number): number => (d * Math.PI) / 180;
type Titik = { readonly x: number; readonly y: number };
// Sudut 0 = lurus ke bawah, 90 = ke depan (+x), 180 = lurus ke atas.
const ujung = (a: Titik, sudut: number, panjang: number): Titik => ({ x: a.x + Math.sin(rad(sudut)) * panjang, y: a.y + Math.cos(rad(sudut)) * panjang });

export type Pose = {
  readonly naik?: number; // pinggul terangkat (px)
  readonly miring?: number; // badan condong ke depan (derajat)
  readonly lenganK?: number;
  readonly sikuK?: number;
  readonly lenganB?: number;
  readonly sikuB?: number;
  readonly pahaK?: number;
  readonly lututK?: number;
  readonly pahaB?: number;
  readonly lututB?: number;
};

export const POSE_DIAM: Pose = { lenganK: 6, sikuK: 10, lenganB: -6, sikuB: 10 };

// Siklus jalan 16 frame: kaki dan lengan berlawanan, badan naik-turun sedikit. `f` = frame (pakai nilai patah).
export const poseJalan = (f: number): Pose => {
  const p = (f / 16) * 2 * Math.PI;
  const s = Math.sin(p);
  const c = Math.cos(p);
  return { naik: Math.abs(c) * 6, miring: 5, pahaK: 30 * s, lututK: 40 * Math.max(0, c), pahaB: -30 * s, lututB: 40 * Math.max(0, -c), lenganK: -28 * s, sikuK: 25, lenganB: 28 * s, sikuB: 25 };
};

// Marah: kedua lengan terangkat dan bergetar, badan melonjak kecil. `f` = frame sejak mulai marah.
export const poseMarah = (f: number): Pose => {
  const g = Math.sin(f * 1.7);
  return { naik: 5 + Math.abs(g) * 6, miring: 3, lenganK: 150 + g * 12, sikuK: 35, lenganB: 160 - g * 12, sikuB: 35, pahaK: 6, pahaB: -6, lututK: 6, lututB: 6 };
};

// Tendang: ancang-ancang ke belakang (6 frame), ayunan cepat ke depan, tahan, lalu kembali berdiri. `t` = frame sejak mulai.
export const poseTendang = (t: number): Pose => {
  const K = [0, 6, 9, 18, 30];
  const v = (...n: number[]): number => interpolate(t, K, n, CLAMP);
  return { miring: v(0, -9, 13, 11, 0), pahaK: v(0, -42, 95, 95, 0), lututK: v(0, 58, 8, 8, 0), pahaB: v(0, 6, -8, -8, 0), lututB: v(0, 6, 14, 14, 0), lenganK: v(6, 40, 65, 65, 6), sikuK: v(10, 30, 20, 20, 10), lenganB: v(-6, -35, 45, 45, -6), sikuB: v(10, 30, 20, 20, 10), naik: v(0, 0, 4, 4, 0) };
};

// Sangkuriang (figur garis). (cx, cy) = telapak kaki; `tinggi` ≈ tinggi kepala-ke-kaki; `arah` -1 menghadap kiri.
export const SangkuriangGerak: React.FC<{ readonly cx: number; readonly cy: number; readonly pose?: Pose; readonly tinggi?: number; readonly warna?: string; readonly arah?: 1 | -1; readonly opacity?: number }> = ({ cx, cy, pose = POSE_DIAM, tinggi = 340, warna = KAPUR.gold, arah = 1, opacity = 1 }) => {
  const s = tinggi / 260;
  const tebal = 9 / s;
  const hip: Titik = { x: 0, y: -115 - (pose.naik ?? 0) };
  const m = pose.miring ?? 0;
  const leher: Titik = { x: hip.x + Math.sin(rad(m)) * 90, y: hip.y - Math.cos(rad(m)) * 90 };
  const kepala: Titik = { x: leher.x + Math.sin(rad(m)) * 34, y: leher.y - Math.cos(rad(m)) * 34 };
  const lengan = (a: number, k: number): string => {
    const siku = ujung(leher, a, 48);
    const tangan = ujung(siku, a + k, 44);
    return `M${leher.x} ${leher.y} L${siku.x} ${siku.y} L${tangan.x} ${tangan.y}`;
  };
  const kaki = (a: number, k: number): string => {
    const lutut = ujung(hip, a, 58);
    const tumit = ujung(lutut, a - k, 58);
    return `M${hip.x} ${hip.y} L${lutut.x} ${lutut.y} L${tumit.x} ${tumit.y} L${tumit.x + 16} ${tumit.y}`;
  };
  const garis = { stroke: warna, strokeWidth: tebal, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s * arah} ${s})`} opacity={opacity}>
      <path d={kaki(pose.pahaB ?? 0, pose.lututB ?? 0)} {...garis} />
      <path d={lengan(pose.lenganB ?? 0, pose.sikuB ?? 0)} {...garis} />
      <path d={`M${hip.x} ${hip.y} L${leher.x} ${leher.y}`} {...garis} />
      <circle cx={kepala.x} cy={kepala.y} r={25} {...garis} />
      <path d={kaki(pose.pahaK ?? 0, pose.lututK ?? 0)} {...garis} />
      <path d={lengan(pose.lenganK ?? 0, pose.sikuK ?? 0)} {...garis} />
    </g>
  );
};

const ISI = "rgba(242, 240, 232, 0.14)";

// Perahu kayu yang bisa diputar. (cx, cy) = pusat lokal; lambung y 0..70, tiang sampai y -140. `putar` derajat di sekitar (0, -10).
// `patah` true: tiang dan layar sudah patah (tidak digambar di perahu, hanya serpihan di tanah) untuk perahu yang sudah tertelungkup (putar 180).
export const PerahuGerak: React.FC<{ readonly cx: number; readonly cy: number; readonly size?: number; readonly putar?: number; readonly patah?: boolean; readonly warna?: string; readonly opacity?: number }> = ({ cx, cy, size = 200, putar = 0, patah = false, warna = KAPUR.gold, opacity = 1 }) => {
  const s = size / 300;
  const tebal = 7 / s;
  const garis = { stroke: warna, strokeWidth: tebal, strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`} opacity={opacity}>
      <g transform={`rotate(${putar} 0 -10)`}>
        <path d="M-150 0 L150 0 L100 70 L-100 70 Z" fill={ISI} {...garis} />
        {patah ? null : (
          <>
            <path d="M0 0 V-140" fill="none" {...garis} />
            <path d="M0 -140 L85 -30 L0 -30 Z" fill={ISI} {...garis} />
          </>
        )}
      </g>
      {patah ? (
        <>
          <path d="M-235 -24 L-150 -36" fill="none" {...garis} />
          <path d="M175 -22 L240 -22 L205 -52 Z" fill={ISI} {...garis} />
        </>
      ) : null}
    </g>
  );
};

// Kepulan debu kapur saat mendarat. `f` = frame sejak mendarat (nilai patah); tampil 24 frame.
export const DebuTanah: React.FC<{ readonly cx: number; readonly cy: number; readonly f: number }> = ({ cx, cy, f }) => {
  if (f < 0 || f > 24) return null;
  const t = f / 24;
  return (
    <g>
      {[-2, -1, 0, 1, 2].map((i) => (
        <circle key={i} cx={cx + i * (30 + t * 40)} cy={cy - 10 - t * 40 - Math.abs(i) * 4} r={14 + t * 36} fill={KAPUR.debuIsi} fillOpacity={0.5 * (1 - t)} stroke={KAPUR.abu} strokeWidth={6} opacity={1 - t} />
      ))}
    </g>
  );
};
