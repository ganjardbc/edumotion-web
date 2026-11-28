import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Cahaya, Lapis, Nyala } from "../../../paper-cut/Kertas";
import type { SceneProps } from "../../_shared/types";
import { Beat, BukitDepan, Bulan, Kawah, KOTAK, Langit, T, Tag, pakaiBeat } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Bulan abu-abu gelap, lalu kisi 100 kotak: 11 menyala (pantulan sekitar 11% menurut NASA, albedo Bond 0,11).
// Beat: "Permukaannya" Bulan gelap, "seratus" kisi muncul, "sebelas" 11 kotak menyala, "dipantulkan" kisi berpijar,
// "Follow" Bulan sabit dan tag akun (alasan follow, sekitar detik 20–25).
export const Explain3: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const { i, f, t } = pakaiBeat(frame, [0, at("seratus"), at("sebelas"), at("dipantulkan"), at("Follow")], frames);
  const kotak = Array.from({ length: 100 }, (_, k) => k);
  const nyalaKisi = i === 2 ? 1 : i === 3 ? 1 : 0;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Langit />
      <Beat f={f} t={t} pertama={i === 0}>
        {i === 0 ? (
          <>
            <Lapis warna={T.jauh} isi={(w) => <circle cx={540} cy={860} r={310} fill={w} />} />
            <Kawah x={540} y={860} r={310} />
          </>
        ) : null}
        {i >= 1 && i <= 3 ? (
          <>
            <Lapis warna={T.tengah} isi={(w) => <rect x={129} y={450} width={822} height={822} rx={24} fill={w} />} />
            {kotak.map((k) => {
              const x = 169 + (k % 10) * 76;
              const y = 490 + Math.floor(k / 10) * 76;
              const muncul = i === 1 ? interpolate(f, [(k % 10) + Math.floor(k / 10), (k % 10) + Math.floor(k / 10) + 8], [0, 1], CLAMP) : 1;
              const nyala = k < 11 && nyalaKisi ? interpolate(i === 2 ? f : 99, [k * 3, k * 3 + 8], [0, 1], CLAMP) : 0;
              return (
                <g key={k}>
                  <rect x={x} y={y} width={58} height={58} rx={8} fill={T.langit} opacity={0.75 * muncul} />
                  {k < 11 ? <Nyala warna={KOTAK.teks} nyala={nyala} isi={(w) => <rect x={x} y={y} width={58} height={58} rx={8} fill={w} />} /> : null}
                </g>
              );
            })}
            {i === 3 ? <Cahaya x={540} y={490} jari={700} warna={KOTAK.teks} kuat={0.35 * interpolate(f, [0, 12], [0, 1], CLAMP)} /> : null}
          </>
        ) : null}
        {i === 4 ? (
          <>
            <Lapis warna={T.jauh} isi={(w) => <circle cx={540} cy={900} r={260} fill={w} />} />
            <Kawah x={540} y={900} r={260} />
            <Nyala warna={KOTAK.teks} nyala={interpolate(f, [0, 16], [0, 1], CLAMP)} isi={(w) => <Bulan id="e3" x={540} y={900} r={260} warna={w} tutup={T.jauh} dx={1.2} />} />
          </>
        ) : null}
      </Beat>
      {i === 4 ? <Tag muncul={interpolate(f, [6, 20], [0, 1], CLAMP)} /> : null}
      <BukitDepan />
    </svg>
  );
};
