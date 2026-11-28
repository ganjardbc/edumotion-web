import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Cahaya, Lapis, Nyala } from "../../../paper-cut/Kertas";
import type { SceneProps } from "../../_shared/types";
import { Beat, BukitDepan, Bulan, Kawah, KOTAK, Langit, T, pakaiBeat } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// But (ABT): ternyata Bulan tidak berpijar sendiri.
// Beat 1 "Tapi": pijar Bulan meredup. Beat 2 "tidak": Bulan gelap, cincin cahaya dicoret. Beat 3 "Ia": Matahari masuk dari kiri.
// Beat 4 "memantulkan": sinar sampai dan sisi Bulan yang menghadap Matahari menyala.
export const Explain2: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const { i, f, t } = pakaiBeat(frame, [0, at("tidak"), at("Ia"), at("memantulkan")], frames);
  const [bx, by] = i >= 2 ? [790, 1020] : [540, 880];
  const r = i >= 2 ? 190 : 250;
  const sx = interpolate(i === 2 ? f : 99, [0, 20], [-120, 330], CLAMP);
  const [sy] = [580];
  const sinar = i === 3 ? interpolate(f, [4, 30], [0, 1], CLAMP) : 0;
  const pantul = i === 3 ? interpolate(f, [28, 46], [0, 1], CLAMP) : 0;
  const rays = Array.from({ length: 12 }, (_, k) => k * 30);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Langit />
      <Beat f={f} t={t} pertama={i === 0}>
        {i === 0 ? (
          <>
            <Nyala warna={KOTAK.teks} nyala={interpolate(f, [0, 40], [1, 0.35], CLAMP)} isi={(w) => <Bulan id="e2a" x={bx} y={by} r={r} warna={w} />} />
            <Cahaya x={bx} y={by} jari={900} warna={KOTAK.teks} kuat={0.4 * interpolate(f, [0, 40], [1, 0.1], CLAMP)} />
          </>
        ) : null}
        {i === 1 ? (
          <>
            <Lapis warna={T.jauh} isi={(w) => <circle cx={bx} cy={by} r={r} fill={w} />} />
            <Kawah x={bx} y={by} r={r} />
            <circle cx={bx} cy={by} r={r + 70} fill="none" stroke={KOTAK.teks} strokeWidth={10} strokeDasharray="6 26" strokeLinecap="round" opacity={0.6} />
            <line x1={bx - 260} y1={by - 260} x2={bx - 260 + 520 * interpolate(f, [8, 22], [0, 1], CLAMP)} y2={by - 260 + 520 * interpolate(f, [8, 22], [0, 1], CLAMP)} stroke={KOTAK.aksen} strokeWidth={22} strokeLinecap="round" />
          </>
        ) : null}
        {i >= 2 ? (
          <>
            <Lapis warna={T.jauh} isi={(w) => <circle cx={bx} cy={by} r={r} fill={w} />} />
            <Kawah x={bx} y={by} r={r} />
            <g opacity={pantul}>
              <Nyala warna={KOTAK.teks} nyala={pantul} isi={(w) => <Bulan id="e2c" x={bx} y={by} r={r} warna={w} tutup={T.jauh} dx={1.1} />} />
            </g>
            <g transform={`rotate(${frame * 0.5} ${sx} ${sy})`}>
              {rays.map((a) => (
                <polygon key={a} points={`${sx - 26},${sy - 190} ${sx + 26},${sy - 190} ${sx},${sy - 300}`} fill={T.cahaya} transform={`rotate(${a} ${sx} ${sy})`} />
              ))}
            </g>
            <Nyala warna={T.cahaya} isi={(w) => <circle cx={sx} cy={sy} r={150} fill={w} />} />
            <g opacity={sinar > 0 ? 1 : 0}>
              {[-70, 0, 70].map((d) => (
                <line key={d} x1={sx + 150} y1={sy + 60 + d} x2={sx + 150 + (bx - sx - 340) * sinar} y2={sy + 60 + d + (by - sy - 60) * 0.8 * sinar} stroke={T.cahaya} strokeWidth={16} strokeLinecap="round" opacity={0.85} />
              ))}
            </g>
            <Cahaya x={sx} y={sy} jari={900} warna={T.cahaya} kuat={0.35} />
          </>
        ) : null}
      </Beat>
      <BukitDepan />
    </svg>
  );
};
