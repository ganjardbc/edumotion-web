import type React from "react";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { AngkaTeks } from "../../../dark-chalk/objek/Angka";
import { GarisWaktu } from "../../../dark-chalk/objek/Krakatau";
import { xWaktu } from "../../../dark-chalk/objek/Krakatau";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

const CX = 480;
const LEBAR = 700;
const AWAL = -19500;
const AKHIR = 2000;
const CY = 1020;

// Explain3: angka 3 besar; garis waktu dengan tiga tanda gempa (kira-kira 19.400 tahun lalu, 1200 SM, abad ke-15); tanda terakhir disorot jingga.
export const Explain3: React.FC<SceneProps> = ({ at }) => (
  <>
    <Judul teks="Tiga gempa besar" sorot="Tiga" />
    <Kanvas>
      <Pop at={at("tiga")}>
        <AngkaTeks cx={540} cy={720} teks="3" size={300} warna={KAPUR.gold} />
      </Pop>
      <GarisWaktu cx={CX} cy={CY} lebar={LEBAR} awal={AWAL} akhir={AKHIR} mulai={at("Penelitian")} isi={at("jejak")} lamaIsi={60} tanda={[{ tahun: -19400 }, { tahun: -1200 }, { tahun: 1450, warna: KAPUR.orange }]} />
    </Kanvas>
    <Label teks="abad ke-15" x={xWaktu(1450, CX, LEBAR, AWAL, AKHIR) - 20} y={CY + 80} at={at("abad")} size={48} warna={KAPUR.orange} lebar={240} />
  </>
);
