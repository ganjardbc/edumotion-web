import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { Label } from "../../../dark-chalk/Label";
import { GelasAir } from "../../../dark-chalk/objek/Gelas";
import { KubusEs } from "../../../dark-chalk/objek/KubusEs";
import { KAPUR } from "../../../dark-chalk/palette";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain3: percobaan lain tidak selalu sama; ikon panas/dingin + centang emas memperjelas gelas mana yang kristal es-nya mulai dulu.
export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const variasi = at("tidak selalu");
  const kristal = at("kristal es");
  const follow = at("Follow");

  return (
    <>
      <Bandingkan
        judul="Hasilnya tidak selalu sama"
        sorotJudul="selalu"
        kiri={{
          teks: "percobaan A",
          at: 4,
          gambar: ({ x, y }) => (
            <>
              <Ikon nama="flame" cx={x - 75} cy={y - 98} size={40} mulai={4} warna={KAPUR.orange} tebal={5} />
              <Ikon nama="droplet" cx={x + 75} cy={y - 98} size={38} mulai={8} warna={KAPUR.es} tebal={5} />
              {frame >= kristal ? (
                <Garis kasar={1} d={`M${x - 95} ${y - 148} L${x - 78} ${y - 130} L${x - 50} ${y - 162}`} mulai={kristal} lama={8} warna={KAPUR.gold} tebal={7} />
              ) : null}
              <GelasAir x={x - 75} y={y + 135} lebar={125} tinggi={200} isi={0.7} mulai={4} warnaAir={frame >= kristal ? KAPUR.esBeku : KAPUR.orange}>
                {frame >= kristal ? <KubusEs cx={x - 75} cy={y + 70} size={60} mulai={kristal} /> : null}
              </GelasAir>
              <GelasAir x={x + 75} y={y + 135} lebar={125} tinggi={200} isi={0.7} mulai={8} warnaAir={KAPUR.airIsi} />
            </>
          ),
        }}
        kanan={{
          teks: "percobaan B",
          at: variasi,
          gambar: ({ x, y }) => (
            <>
              <Ikon nama="flame" cx={x - 75} cy={y - 98} size={40} mulai={variasi} warna={KAPUR.orange} tebal={5} />
              <Ikon nama="droplet" cx={x + 75} cy={y - 98} size={38} mulai={variasi + 4} warna={KAPUR.es} tebal={5} />
              {frame >= kristal ? (
                <Garis kasar={1} d={`M${x + 55} ${y - 148} L${x + 72} ${y - 130} L${x + 100} ${y - 162}`} mulai={kristal + 6} lama={8} warna={KAPUR.gold} tebal={7} />
              ) : null}
              <GelasAir x={x - 75} y={y + 135} lebar={125} tinggi={200} isi={0.7} mulai={variasi} warnaAir={KAPUR.orange} />
              <GelasAir x={x + 75} y={y + 135} lebar={125} tinggi={200} isi={0.7} mulai={variasi + 4} warnaAir={frame >= kristal ? KAPUR.esBeku : KAPUR.airIsi}>
                {frame >= kristal ? <KubusEs cx={x + 75} cy={y + 70} size={60} mulai={kristal + 6} /> : null}
              </GelasAir>
            </>
          ),
        }}
      />
      <Label teks="@dipapantulis" x={540} y={1210} at={follow} size={40} warna={KAPUR.gold} />
    </>
  );
};
