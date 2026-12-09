import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Bandingkan } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const kiriAt = at("berbeda-beda");
  const kananAt = at("enam puluh lima");
  const hasilAt = at("dua puluh delapan");

  return (
    <>
      <Bandingkan
        judul="Ukuran hasta berbeda-beda"
        sorotJudul="berbeda-beda"
        kiri={{
          teks: "46–50 cm",
          at: kiriAt,
          gambar: ({ x, y }) => (
            <>
              <Garis d={`M${x - 85} ${y} L${x + 85} ${y}`} mulai={kiriAt + 4} lama={14} tebal={10} />
              <Garis d={`M${x - 85} ${y - 26} L${x - 85} ${y + 26} M${x + 85} ${y - 26} L${x + 85} ${y + 26}`} mulai={kiriAt + 8} lama={10} warna={KAPUR.gold} tebal={7} />
              <Garis d={`M${x - 42} ${y - 14} L${x - 42} ${y + 14} M${x} ${y - 18} L${x} ${y + 18} M${x + 42} ${y - 14} L${x + 42} ${y + 14}`} mulai={kiriAt + 10} lama={10} tebal={5} />
            </>
          ),
        }}
        kanan={{
          teks: "61–65 cm",
          at: kananAt,
          gambar: ({ x, y }) => (
            <>
              <Garis d={`M${x - 130} ${y} L${x + 130} ${y}`} mulai={kananAt + 2} lama={14} warna={KAPUR.gold} tebal={10} />
              <Garis d={`M${x - 130} ${y - 26} L${x - 130} ${y + 26} M${x + 130} ${y - 26} L${x + 130} ${y + 26}`} mulai={kananAt + 6} lama={10} warna={KAPUR.gold} tebal={7} />
              <Garis d={`M${x - 65} ${y - 14} L${x - 65} ${y + 14} M${x} ${y - 18} L${x} ${y + 18} M${x + 65} ${y - 14} L${x + 65} ${y + 14}`} mulai={kananAt + 8} lama={10} tebal={5} />
            </>
          ),
        }}
      />
      <Label teks="60 hasta ≈ 28–39 meter" x={540} y={1215} at={hasilAt} size={56} warna={KAPUR.gold} lebar={820} />
    </>
  );
};
