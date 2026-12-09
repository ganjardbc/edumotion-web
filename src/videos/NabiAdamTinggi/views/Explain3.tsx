import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Ikon } from "../../../dark-chalk/ikon/Ikon";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Langkah } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const fosilAt = at("fosil");
  const tafsirAt = at("Ibnu Hajar");
  const followAt = at("Follow");

  return (
    <>
      <Langkah
        judul="Catatan fosil dan tafsir"
        sorotJudul="tafsir"
        butir={[
          {
            teks: "belum ditemukan",
            at: fosilAt,
            gambar: ({ x, y }) => (
              <>
                {/* Tulang sederhana + tanda silang oranye */}
                <Garis d={`M${x - 52} ${y} L${x + 52} ${y}`} mulai={fosilAt} lama={10} tebal={9} />
                <Garis d={`M${x - 62} ${y - 12} a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M${x - 62} ${y + 12} a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0`} mulai={fosilAt + 4} lama={8} tebal={6} />
                <Garis d={`M${x + 42} ${y - 12} a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M${x + 42} ${y + 12} a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0`} mulai={fosilAt + 4} lama={8} tebal={6} />
                <Garis d={`M${x - 36} ${y - 34} L${x + 36} ${y + 34} M${x + 36} ${y - 34} L${x - 36} ${y + 34}`} mulai={fosilAt + 8} lama={10} warna={KAPUR.orange} tebal={8} />
              </>
            ),
          },
          {
            teks: "tafsir ulama",
            at: tafsirAt,
            gambar: ({ x, y }) => (
              <>
                <Ikon nama="book" cx={x - 16} cy={y} size={115} mulai={tafsirAt} warna={KAPUR.gold} tebal={7} />
                <Garis d={`M${x + 48} ${y - 34} L${x + 48} ${y + 34} M${x + 34} ${y + 18} L${x + 48} ${y + 34} L${x + 62} ${y + 18}`} mulai={tafsirAt + 8} lama={10} warna={KAPUR.chalk} tebal={6} />
              </>
            ),
          },
          {
            teks: "@dipapantulis",
            at: followAt,
            gambar: ({ x, y }) => (
              <Garis
                d={`M${x} ${y - 46} L${x + 13} ${y - 15} L${x + 46} ${y - 12} L${x + 21} ${y + 10} L${x + 28} ${y + 44} L${x} ${y + 26} L${x - 28} ${y + 44} L${x - 21} ${y + 10} L${x - 46} ${y - 12} L${x - 13} ${y - 15} Z`}
                mulai={followAt}
                lama={12}
                warna={KAPUR.gold}
                tebal={7}
                isi="rgba(245, 200, 90, 0.14)"
              />
            ),
          },
        ]}
      />
      {/* Tag kecil @dipapantulis di sudut kanan atas pada detik 20–25 */}
      <Label teks="@dipapantulis" x={850} y={145} at={followAt} size={34} warna={KAPUR.gold} lebar={260} />
    </>
  );
};
