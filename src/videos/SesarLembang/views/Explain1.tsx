import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { BlokSesar, SesarAtas } from "../../../dark-chalk/objek/Lembang";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CY = 900;

// Explain1 (pengandaian, empat beat): "kamu" berdiri di atas penampang tanah → sesar → retakan → dua sisi bergeser (patah-patah).
// Tiap beat ganti judul dan kamera mendorong dari awal lagi.
export const Explain1: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const b2 = at("Di bawahmu");
  const b3 = at("retakan");
  const b4 = at("Dua");
  const awal = frame >= b4 ? b4 : frame >= b3 ? b3 : frame >= b2 ? b2 : 0;
  const akhir = frame >= b4 ? b4 + 70 : frame >= b3 ? b4 : frame >= b2 ? b3 : b2;
  const zoom = 1 + 0.07 * interpolate(frame, [awal, akhir], [0, 1], CLAMP);
  const sesar = at("sesar");
  const geser = at("saling");
  return (
    <>
      {frame < b2 ? <Judul teks="Bayangkan kamu di Lembang" sorot="kamu" /> : frame < b4 ? <Judul teks="Di bawahmu ada sesar" sorot="sesar" at={b2} /> : <Judul teks="Dua sisinya bergeser" sorot="bergeser" at={b4} />}
      <Kanvas>
        <g transform={`translate(540 ${CY + 60}) scale(${zoom}) translate(-540 ${-(CY + 60)})`}>
          {frame < b4 ? <BlokSesar cx={540} cy={CY} size={760} mulai={at("Bayangkan") + 2} retak={sesar} /> : <SesarAtas cx={540} cy={900} size={760} mulai={b4} geser={geser} />}
        </g>
        {frame < b4 ? <Garis kasar={0.8} d="M300 770 L300 872 M270 842 L300 874 L330 842" mulai={at("kamu")} lama={14} warna={KAPUR.gold} tebal={9} /> : null}
      </Kanvas>
      {frame < b4 ? <Label teks="kamu" x={300} y={722} at={at("kamu")} size={56} warna={KAPUR.gold} lebar={240} /> : <Label teks="dilihat dari atas" x={540} y={560} at={b4} size={44} warna={KAPUR.abu} lebar={420} />}
      {frame >= b4 ? <Label teks="jalan terputus" x={540} y={1250} at={geser + 20} size={52} warna={KAPUR.gold} lebar={520} /> : null}
      {frame < b3 ? <Label teks="sesar" x={540} y={1215} at={sesar} size={56} warna={KAPUR.orange} lebar={300} /> : frame < b4 ? <Label teks="retakan panjang" x={540} y={1215} at={b3} size={56} warna={KAPUR.orange} lebar={560} /> : null}
    </>
  );
};
