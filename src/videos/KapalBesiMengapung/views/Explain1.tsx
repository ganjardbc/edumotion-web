import type React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { CLAMP, KepingBesi, KubusAir } from "../assets/kit";

// Explain1: membandingkan kerapatan partikel keping besi padat dan volume air; besi tenggelam saat disebut lebih rapat.
export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const massa = at("massa jenis");
  const tenggelam = at("tenggelam");
  const jatuh = interpolate(frame, [tenggelam, tenggelam + 30], [0, 145], { ...CLAMP, easing: Easing.in(Easing.quad) });

  return (
    <Bandingkan
      judul="Massa jenis: besi vs air"
      sorotJudul="besi"
      kiri={{
        teks: "besi padat",
        at: massa,
        gambar: ({ x, y }) => <KepingBesi x={x} y={y - 30 + jatuh} w={160} h={160} miring={jatuh * 0.08} mulai={massa} partikel />,
      }}
      kanan={{
        teks: "air",
        at: massa + 10,
        gambar: ({ x, y }) => <KubusAir x={x} y={y - 30} w={160} h={160} mulai={massa + 10} partikel />,
      }}
    />
  );
};
