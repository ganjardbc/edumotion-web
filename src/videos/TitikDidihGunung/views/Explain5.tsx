import type React from "react";
import { Label } from "../../../dark-chalk/Label";
import { Langkah } from "../../../dark-chalk/pola";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { CerekAir, TermometerAir } from "../assets/kit";

export const Explain5: React.FC<SceneProps> = ({ at }) => {
  const direbusAt = at("direbus");
  const kurangAt = at("kurang matang");

  return (
    <>
      <Langkah
        judul="Akibatnya saat merebus"
        sorotJudul="merebus"
        butir={[
          {
            teks: "suhu lebih rendah",
            at: 0,
            gambar: ({ x, y }) => <TermometerAir x={x} y={y + 10} level={0.72} awal={0.72} size={0.55} />,
          },
          {
            teks: "air tetap mendidih",
            at: direbusAt,
            gambar: ({ x, y }) => <CerekAir x={x} y={y + 10} size={0.62} boil={1} mulai={direbusAt} />,
          },
          {
            teks: "kurang matang",
            at: kurangAt,
            gambar: ({ x, y }) => <CerekAir x={x} y={y + 14} size={0.58} boil={1} mulai={kurangAt} />,
          },
        ]}
      />
      <Label teks="?" x={505} y={1095} at={kurangAt + 6} size={74} warna={KAPUR.gold} lebar={80} />
    </>
  );
};
