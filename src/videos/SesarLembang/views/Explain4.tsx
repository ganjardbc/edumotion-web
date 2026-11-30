import type React from "react";
import { useCurrentFrame } from "remotion";
import { Label } from "../../../dark-chalk/Label";
import { patah } from "../../../dark-chalk/gerak";
import { KalenderKapur, TasSiaga } from "../../../dark-chalk/objek/Lembang";
import { KAPUR } from "../../../dark-chalk/palette";
import { Bandingkan, PANEL } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain4 (tiga beat): kalender kosong "Kapan?" → tanda tanya bergetar (belum bisa diprediksi) → tas siaga (bersiap).
export const Explain4: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const belum = at("belum");
  const yang = at("Yang");
  const kiriX = PANEL.kiri.x + PANEL.kiri.w / 2;
  const getar = frame >= belum && frame < belum + 24 ? ((patah(frame - belum) / 3) % 2 === 0 ? 8 : -8) : 0;
  const judul = frame < belum ? { teks: "Kapan gempa terjadi?", sorot: "Kapan" } : frame < yang ? { teks: "Belum bisa diprediksi", sorot: "diprediksi" } : { teks: "Yang bisa: bersiap", sorot: "bersiap" };
  return (
    <>
      <Bandingkan
        judul={judul.teks}
        sorotJudul={judul.sorot}
        kiri={{ teks: "belum bisa", at: belum, gambar: (p) => <KalenderKapur cx={p.x} cy={p.y} size={300} mulai={at("Kapan")} /> }}
        kanan={{ teks: "bersiap", at: yang, gambar: (p) => <TasSiaga cx={p.x} cy={p.y + 20} size={300} mulai={yang} /> }}
      />
      <Label teks="?" x={kiriX + getar} y={PANEL.atas + 260} at={belum} size={260} warna={KAPUR.orange} lebar={220} />
    </>
  );
};
