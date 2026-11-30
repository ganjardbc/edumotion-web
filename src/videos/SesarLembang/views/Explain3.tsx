import type React from "react";
import { useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { patah } from "../../../dark-chalk/gerak";
import { PenampangTanah } from "../../../dark-chalk/objek/Gempa";
import { AngkaTeks } from "../../../dark-chalk/objek/Angka";
import { TandaGempa } from "../../../dark-chalk/objek/Lembang";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

const Y = 1030;

// Explain3 (tiga beat): jejak di tanah → angka 3 besar (bergetar patah-patah) → garis waktu dari "dulu sekali" ke "sekarang":
// dua tanda gempa lama (tanpa angka tahun) dan satu tanda jingga besar berlabel "abad ke-15". Jarak antar tanda tidak sesuai skala.
export const Explain3: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const b2 = at("tiga");
  const b3 = at("Salah");
  const abad = at("abad");
  const getar = frame >= b2 && frame < b2 + 15 ? ((patah(frame - b2) / 3) % 2 === 0 ? 10 : -10) : 0;
  return (
    <>
      {frame < b2 ? <Judul teks="Jejak gempa di tanah" sorot="jejak" /> : frame < b3 ? <Judul teks="Tiga gempa besar" sorot="Tiga" at={b2} /> : <Judul teks="Salah satunya: abad ke-15" sorot="abad" at={b3} />}
      <Kanvas>
        {frame < b2 ? <PenampangTanah cx={540} cy={880} size={560} rumah={false} geser={false} mulai={2} retak={at("jejak")} /> : null}
        {frame >= b2 ? (
          <Pop at={b2}>
            <AngkaTeks cx={540 + getar} cy={frame >= b3 ? 700 : 880} teks="3" size={frame >= b3 ? 240 : 380} warna={KAPUR.gold} />
          </Pop>
        ) : null}
        {frame >= b3 ? (
          <>
            <Garis kasar={0.6} d={`M150 ${Y + 60} L900 ${Y + 60} M876 ${Y + 42} L902 ${Y + 60} L876 ${Y + 78}`} mulai={b3} lama={24} tebal={8} warna={KAPUR.abu} />
            <Pop at={b3 + 8}>
              <TandaGempa cx={260} cy={Y} size={110} mulai={b3 + 8} />
            </Pop>
            <Pop at={b3 + 16}>
              <TandaGempa cx={480} cy={Y} size={110} mulai={b3 + 16} />
            </Pop>
            <Pop at={abad}>
              <TandaGempa cx={740} cy={Y - 10} size={170} mulai={abad} warna={KAPUR.orange} getar={abad + 6} />
            </Pop>
          </>
        ) : null}
      </Kanvas>
      {frame < b2 ? <Label teks="jejak" x={540} y={1130} at={at("jejak")} size={56} warna={KAPUR.orange} lebar={300} /> : null}
      {frame >= b3 ? <Label teks="dulu sekali" x={300} y={1140} at={b3 + 12} size={46} warna={KAPUR.abu} lebar={320} /> : null}
      {frame >= b3 ? <Label teks="abad ke-15" x={730} y={1140} at={abad} size={56} warna={KAPUR.orange} lebar={320} /> : null}
      {frame >= b3 ? <Label teks="sekarang" x={800} y={1210} at={at("belas")} size={46} warna={KAPUR.abu} lebar={200} /> : null}
    </>
  );
};
