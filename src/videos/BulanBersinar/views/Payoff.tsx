import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Cahaya, Lapis, Nyala } from "../../../paper-cut/Kertas";
import type { SceneProps } from "../../_shared/types";
import { Beat, BukitDepan, Bulan, Bumi, Kawah, KOTAK, Langit, T, pakaiBeat } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Therefore (ABT): langit gelap membuat sedikit cahaya terlihat terang.
// Beat: "Karena" langit gelap dan Bulan padam, "sedikit" bulan menyala redup, "terang" Bulan berpijar penuh,
// "Dari" Bumi muncul dan cahaya berjalan, "matamu" cahaya tiba dan jendela menyala.
export const Payoff: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const { i, f, t } = pakaiBeat(frame, [0, at("sedikit"), at("terang"), at("Dari"), at("matamu")], frames);
  const [bx, by, ex, ey] = [250, 640, 830, 1080];
  const jalan = interpolate(frame, [at("Dari"), at("matamu") + 20], [0, 1], CLAMP);
  const terang = i >= 2 ? interpolate(i === 2 ? f : 99, [0, 20], [0.35, 1], CLAMP) : i === 1 ? interpolate(f, [0, 20], [0, 0.35], CLAMP) : 0;
  const ukuran = i === 0 ? 120 : 150;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Langit />
      <Beat f={f} t={t} pertama={i === 0}>
        <Lapis warna={T.jauh} isi={(w) => <circle cx={bx} cy={by} r={ukuran} fill={w} />} />
        <Kawah x={bx} y={by} r={ukuran} />
        <Nyala warna={KOTAK.teks} nyala={terang} isi={(w) => <Bulan id="pf" x={bx} y={by} r={ukuran} warna={w} />} />
        <Cahaya x={bx} y={by} jari={800} warna={KOTAK.teks} kuat={0.3 * terang} />
        {i >= 3 ? (
          <>
            <Bumi x={ex} y={ey} r={190} />
            <line x1={bx + 150} y1={by + 60} x2={ex - 170} y2={ey - 50} stroke={KOTAK.teks} strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" opacity={0.6} />
            <Nyala warna={KOTAK.teks} nyala={jalan > 0 && jalan < 1 ? 1 : 0} isi={(w) => <circle cx={bx + 150 + (ex - 170 - bx - 150) * jalan} cy={by + 60 + (ey - 50 - by - 60) * jalan} r={26} fill={w} />} />
            <Nyala warna={T.cahaya} nyala={interpolate(jalan, [0.9, 1], [0, 1], CLAMP)} isi={(w) => <rect x={ex - 90} y={ey + 20} width={70} height={56} fill={w} />} />
          </>
        ) : null}
      </Beat>
      <BukitDepan />
    </svg>
  );
};
