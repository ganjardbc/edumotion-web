import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Lapis, Nyala } from "../../../paper-cut/Kertas";
import type { SceneProps } from "../../_shared/types";
import { Beat, BukitDepan, Bulan, KOTAK, Langit, T, pakaiBeat } from "../assets/kit";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Beat 1 "Menurutmu": Bulan purnama sendirian. Beat 2 "berubah-ubah": empat fase muncul berurutan di dalam pil.
// `dx` = geser lingkaran penutup (satuan jari-jari); makin kecil makin tipis sabitnya.
export const Cta: React.FC<SceneProps> = ({ at, frames }) => {
  const frame = useCurrentFrame();
  const { i, f, t } = pakaiBeat(frame, [0, at("berubah-ubah")], frames);
  const dx = [undefined, 1.5, 1, 0.45] as const;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Langit />
      <Beat f={f} t={t} pertama={i === 0}>
        {i === 0 ? (
          <Nyala warna={KOTAK.teks} nyala={interpolate(f, [0, 14], [0, 1], CLAMP)} isi={(w) => <Bulan id="ca" x={540} y={820} r={230} warna={w} />} />
        ) : (
          <>
            <Lapis warna={T.tengah} isi={(w) => <rect x={60} y={620} width={960} height={300} rx={150} fill={w} />} />
            {dx.map((d, k) => (
              <Nyala key={k} warna={KOTAK.teks} nyala={interpolate(f, [4 + k * 12, 16 + k * 12], [0, 1], CLAMP)} isi={(w) => <Bulan id={`cb${k}`} x={210 + k * 220} y={770} r={90} warna={w} tutup={T.tengah} dx={d} />} />
            ))}
          </>
        )}
      </Beat>
      <BukitDepan />
    </svg>
  );
};
