import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { GelasAir } from "../../../dark-chalk/objek/Gelas";
import { KubusEs } from "../../../dark-chalk/objek/KubusEs";
import { KAPUR } from "../../../dark-chalk/palette";
import { SebabAkibat } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain2: dalam kondisi tertentu, air panas membeku lebih dulu dibanding air dingin (urutan terbalik / efek Mpemba).
export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const balik = at("kadang membeku lebih dulu");

  return (
    <SebabAkibat
      judul="Kondisi tertentu: urutan terbalik"
      sorotJudul="terbalik"
      sebab={{
        teks: "kondisi tertentu",
        at: 4,
        gambar: ({ x, y }) => (
          <>
            <GelasAir x={x - 55} y={y + 95} lebar={155} tinggi={185} isi={0.72} mulai={4} warnaAir={KAPUR.orange} />
            <Ikon nama="snowflake" cx={x + 85} cy={y + 10} size={86} mulai={10} warna={KAPUR.es} tebal={6} />
          </>
        ),
      }}
      akibat={{
        teks: "efek Mpemba",
        at: balik,
        gambar: ({ x, y }) => (
          <>
            {/* Gelas panas membeku lebih dulu + centang emas */}
            <Garis kasar={1} d={`M${x - 95} ${y - 102} L${x - 78} ${y - 84} L${x - 48} ${y - 118}`} mulai={balik + 8} lama={8} warna={KAPUR.gold} tebal={7} />
            <GelasAir x={x - 75} y={y + 95} lebar={135} tinggi={175} isi={0.72} mulai={balik} warnaAir={KAPUR.esBeku}>
              <KubusEs cx={x - 75} cy={y + 35} size={64} mulai={balik + 6} />
            </GelasAir>
            {/* Gelas dingin masih cair */}
            <GelasAir x={x + 75} y={y + 95} lebar={135} tinggi={175} isi={0.72} mulai={balik + 4} warnaAir={KAPUR.airIsi} />
          </>
        ),
      }}
    />
  );
};
