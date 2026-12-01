import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { usePatah } from "../../../dark-chalk/gerak";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { GelasAir } from "../../../dark-chalk/objek/Gelas";
import { KubusEs } from "../../../dark-chalk/objek/KubusEs";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";

// Payoff: neraca kapur dengan dua gelas (panas & dingin berikon) dan tanda tanya emas.
export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const fPatah = usePatah();
  const kondisi = at("kondisi tertentu");
  const ayun = Math.sin(fPatah / 7) * 5;

  return (
    <>
      <Teks text="Bisa muncul, tidak selalu" sorot="selalu" size={88} top={250} />
      <Kanvas>
        <g transform={`rotate(${ayun} 540 1120)`}>
          <Garis kasar={1} d="M210 1090 L870 1090" mulai={4} lama={16} warna={KAPUR.gold} tebal={8} />
          <Ikon nama="flame" cx={320} cy={710} size={64} mulai={6} warna={KAPUR.orange} tebal={6} />
          <GelasAir x={320} y={1080} lebar={250} tinggi={320} isi={0.72} mulai={6} warnaAir={fPatah >= kondisi ? KAPUR.esBeku : KAPUR.orange}>
            {fPatah >= kondisi ? <KubusEs cx={320} cy={975} size={96} mulai={kondisi} /> : null}
          </GelasAir>
          <Ikon nama="snowflake" cx={760} cy={710} size={64} mulai={10} warna={KAPUR.es} tebal={6} />
          <GelasAir x={760} y={1080} lebar={250} tinggi={320} isi={0.72} mulai={10} warnaAir={KAPUR.airIsi} />
        </g>
        <Garis kasar={1} d="M490 1190 L540 1100 L590 1190 Z" mulai={6} lama={14} warna={KAPUR.chalk} tebal={7} />
      </Kanvas>
      <Label teks="?" x={540} y={620} at={kondisi} size={130} warna={KAPUR.gold} />
      <Label teks="kondisi tertentu" x={540} y={1255} at={kondisi} size={52} warna={KAPUR.gold} />
    </>
  );
};
