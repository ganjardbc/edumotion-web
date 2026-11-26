import type React from "react";
import { Label } from "../../../dark-chalk/Label";
import { PetaBandung } from "../../../dark-chalk/objek/Lembang";
import { KAPUR } from "../../../dark-chalk/palette";
import { Sorot } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain2: peta sederhana; garis sesar tumbuh saat "sembilan"; titik barat Padalarang disorot; titik pusat Bandung di selatan.
export const Explain2: React.FC<SceneProps> = ({ at }) => (
  <>
    <Sorot
      judul="Sesar Lembang, 29 km"
      sorotJudul="29"
      gambar={({ x, y }) => <PetaBandung cx={x} cy={y} size={520} mulai={at("Sesar")} garis={at("sembilan") - 20} />}
      penanda={{ teks: "Padalarang", dari: { x: 320, y: 1225 }, ke: { x: 306, y: 808 }, at: at("Padalarang") }}
    />
    <Label teks="29 km" x={660} y={885} at={at("sembilan")} size={56} warna={KAPUR.orange} lebar={260} />
    <Label teks="Bandung" x={500} y={1050} at={at("Bandung")} size={50} lebar={260} />
  </>
);
