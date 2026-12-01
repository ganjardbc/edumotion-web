import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { usePatah } from "../../../dark-chalk/gerak";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { GelasAir } from "../../../dark-chalk/objek/Gelas";
import { KubusEs } from "../../../dark-chalk/objek/KubusEs";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";

// Cta: dua gelas (panas & dingin) dengan panah tukar lengkap dan tanda tanya emas di tengah.
export const Cta: React.FC<SceneProps> = ({ at }) => {
  const fPatah = usePatah();
  const beda = at("berbeda");
  const goyang = Math.sin(fPatah / 5) * 6;

  return (
    <>
      <Teks text="Kenapa hasilnya berbeda?" sorot="berbeda" size={92} top={250} />
      <Kanvas>
        <GelasAir x={320} y={1080} lebar={260} tinggi={340} isi={0.72} mulai={4} warnaAir={KAPUR.orange} />
        <g transform={`translate(0 ${goyang})`}>
          <Garis kasar={1} d="M285 710 Q275 670 295 635" mulai={8} lama={14} warna={KAPUR.orange} tebal={6} />
          <Garis kasar={1} d="M345 710 Q355 670 335 635" mulai={10} lama={14} warna={KAPUR.orange} tebal={6} />
        </g>
        <GelasAir x={760} y={1080} lebar={260} tinggi={340} isi={0.72} mulai={8} warnaAir={KAPUR.esBeku}>
          <KubusEs cx={760} cy={970} size={96} mulai={beda} />
        </GelasAir>
        {/* Panah melengkung atas (kiri → kanan) + ujung panah */}
        <Garis kasar={1} d="M450 755 Q540 685 630 755" mulai={beda} lama={14} warna={KAPUR.gold} tebal={7} />
        <Garis kasar={1} d="M606 756 L632 757 L624 732" mulai={beda + 10} lama={6} warna={KAPUR.gold} tebal={7} />
        {/* Panah melengkung bawah (kanan → kiri) + ujung panah */}
        <Garis kasar={1} d="M630 1025 Q540 1095 450 1025" mulai={beda + 4} lama={14} warna={KAPUR.gold} tebal={7} />
        <Garis kasar={1} d="M474 1024 L448 1023 L456 1048" mulai={beda + 14} lama={6} warna={KAPUR.gold} tebal={7} />
      </Kanvas>
      <Label teks="?" x={540} y={890} at={beda} size={120} warna={KAPUR.gold} />
      <Label teks="panas" x={320} y={1165} at={6} size={52} warna={KAPUR.orange} />
      <Label teks="dingin" x={760} y={1165} at={10} size={52} warna={KAPUR.es} />
    </>
  );
};
