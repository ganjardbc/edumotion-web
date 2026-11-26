import type React from "react";
import { KebunTeh } from "../../../dark-chalk/objek/Lembang";
import { Sorot } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

// Explain2: kebun teh tumbuh saat "kebun"; petak emas menyorot lahan saat "lahannya".
export const Explain2: React.FC<SceneProps> = ({ at }) => (
  <Sorot
    judul="Lahan milik Bosscha"
    sorotJudul="Bosscha"
    gambar={({ x, y }) => <KebunTeh cx={x} cy={y} size={480} mulai={at("kebun") - 6} tumbuh={at("kebun")} petak={at("lahannya")} />}
    penanda={{ teks: "Lahan Bosscha", dari: { x: 540, y: 1225 }, ke: { x: 540, y: 905 }, at: at("lahannya") }}
  />
);
