import type React from "react";
import { Label } from "../../../dark-chalk/Label";
import { Kaldera } from "../../../dark-chalk/objek/Lembang";
import { KAPUR } from "../../../dark-chalk/palette";
import { Sorot } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain3: gunung kecil tumbuh di dalam kaldera saat "tumbuh"; hitungan letusan saat "tiga".
export const Explain3: React.FC<SceneProps> = ({ at }) => (
  <>
    <Sorot
      judul="Gunung baru di kaldera"
      sorotJudul="kaldera"
      gambar={({ x, y }) => <Kaldera cx={x} cy={y} size={520} mulai={at("kaldera")} baru={at("tumbuh")} />}
      penanda={{ teks: "Tangkuban Parahu", dari: { x: 540, y: 1225 }, ke: { x: 540, y: 850 }, at: at("Tangkuban") }}
    />
    <Label teks="30+ letusan" x={540} y={525} at={at("tiga")} size={52} warna={KAPUR.orange} lebar={560} />
  </>
);
