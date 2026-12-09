import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Kunci as KunciPola } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

export const Kunci: React.FC<SceneProps> = ({ at }) => {
  const mulaiAwal = 4;
  const angkaAt = at("enam puluh");
  const hastaAt = at("hasta");
  const ketAt = at("bukan angka");

  return (
    <>
      <KunciPola
        judul="Enam puluh hasta"
        sorotJudul="hasta"
        mulai={mulaiAwal}
        keterangan="satuan dalam hadis"
        keteranganAt={ketAt}
        gambar={
          <>
            <Garis d="M320 1125 L760 1125" mulai={mulaiAwal} lama={14} warna={KAPUR.chalk} tebal={7} />
            <Garis d="M390 1125 L390 610" mulai={mulaiAwal} lama={22} warna={KAPUR.gold} tebal={10} />
            {[610, 713, 816, 919, 1022].map((y, i) => (
              <Garis
                key={y}
                d={`M${i % 2 === 0 ? 356 : 368} ${y} L390 ${y}`}
                mulai={mulaiAwal + 6 + i * 3}
                lama={6}
                warna={KAPUR.gold}
                tebal={7}
              />
            ))}
          </>
        }
      />
      <Label teks="60" x={630} y={810} at={angkaAt} size={190} warna={KAPUR.chalk} lebar={360} />
      <Label teks="hasta" x={630} y={960} at={hastaAt} size={64} warna={KAPUR.gold} lebar={320} />
    </>
  );
};
