import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { CLAMP, GelombangAir, KapalKapur, WY } from "../assets/kit";

// Explain2: potongan lintang lambung menunjukkan rongga udara; saat "rata-rata", kapal menutup sebagai satu kesatuan.
export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const berongga = at("berongga");
  const udara = at("udara");
  const rata = at("rata-rata");
  const ikuti = at("Ikuti");
  const potongan = frame < rata;
  const nyala = interpolate(frame, [udara, udara + 18], [0, 1], CLAMP);

  return (
    <>
      <Judul teks="Lambung berongga memuat udara" sorot="udara" />
      <Kanvas>
        <GelombangAir y={WY + 20} bawah={1210} mulai={2} />
        <KapalKapur x={540} y={WY - 10} s={1.32} mulai={4} potongan={potongan} nyala={nyala} />
      </Kanvas>
      {potongan ? (
        <>
          <Label teks="besi" x={300} y={845} at={berongga} size={46} warna={KAPUR.abu} lebar={200} />
          <Label teks="udara" x={540} y={1020} at={udara} size={48} warna={KAPUR.gold} lebar={240} />
        </>
      ) : null}
      <Label teks="1 kapal" x={540} y={715} at={rata} size={50} warna={KAPUR.chalk} lebar={280} />
      <Label teks="@dipapantulis" x={540} y={1245} at={ikuti} size={40} warna={KAPUR.gold} lebar={420} />
    </>
  );
};
