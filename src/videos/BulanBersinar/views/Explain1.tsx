import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Cahaya, Lapis, Nyala, lereng } from "../../../paper-cut/Kertas";
import type { SceneProps } from "../../_shared/types";
import { Beat, BukitDepan, Bulan, Kawah, KOTAK, Langit, T, pakaiBeat } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// And (ABT): Bulan tampak seperti lampu. Beat 1 "Tiap malam": desa kecil berjendela terang di bawah Bulan kecil.
// Beat 2 "lampu": Bulan membesar di samping lampu jalan; keduanya berpijar.
export const Explain1: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const { i, f, t } = pakaiBeat(frame, [0, at("lampu")], frames);
  const rumah = [[90, 1040], [330, 1090], [600, 1030], [850, 1080]] as const;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Langit />
      <Beat f={f} t={t} pertama={i === 0}>
        {i === 0 ? (
          <>
            <Nyala warna={KOTAK.teks} nyala={interpolate(f, [0, 15], [0, 1], CLAMP)} isi={(w) => <Bulan id="e1a" x={760} y={620 - 40 * t} r={110} warna={w} />} />
            <Lapis warna={T.tengah} isi={(w) => <path d={lereng([[-80, 1140], [260, 980], [640, 1110], [900, 960], [1160, 1100]])} fill={w} />} />
            {rumah.map(([x, y], k) => (
              <g key={k}>
                <Lapis warna={T.bukit} isi={(w) => <path d={`M ${x} ${y + 120} L ${x} ${y} L ${x + 80} ${y - 60} L ${x + 160} ${y} L ${x + 160} ${y + 120} Z`} fill={w} />} />
                <Nyala warna={T.cahaya} nyala={interpolate(f, [10 + k * 8, 22 + k * 8], [0, 1], CLAMP)} isi={(w) => <rect x={x + 55} y={y + 30} width={50} height={50} rx={6} fill={w} />} />
              </g>
            ))}
          </>
        ) : (
          <>
            <Nyala warna={KOTAK.teks} isi={(w) => <Bulan id="e1b" x={360} y={760} r={220} warna={w} />} />
            <Kawah x={360} y={760} r={220} />
            <Lapis warna={T.bukit} isi={(w) => <rect x={800} y={880} width={26} height={380} rx={8} fill={w} />} />
            <Nyala warna={T.cahaya} nyala={interpolate(f, [4, 16], [0, 1], CLAMP)} isi={(w) => <circle cx={813} cy={860} r={70} fill={w} />} />
            <Cahaya x={360} y={760} jari={1000} warna={KOTAK.teks} kuat={0.35} />
            <Cahaya x={813} y={860} jari={700} warna={T.cahaya} kuat={0.35 * interpolate(f, [4, 16], [0, 1], CLAMP)} />
          </>
        )}
      </Beat>
      <BukitDepan />
    </svg>
  );
};
