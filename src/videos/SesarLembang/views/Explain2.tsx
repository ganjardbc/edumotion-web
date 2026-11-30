import type React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { PetaSesar } from "../../../dark-chalk/objek/Lembang";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Explain2 (empat beat, peta tampak dari atas): 29 km (garis sesar + bingkai ukuran) → Padalarang (ujung barat, ring berdenyut) →
// Bandung < 10 km di selatan → ajakan follow + tag akun (jatuh di detik ~21 video). Judul diganti tiap beat; kamera mendorong dari awal lagi.
export const Explain2: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const b2 = at("Ujung");
  const b3 = at("Pusat");
  const b4 = at("Follow");
  const awal = frame >= b4 ? b4 : frame >= b3 ? b3 : frame >= b2 ? b2 : 0;
  const akhir = frame >= b4 ? b4 + 60 : frame >= b3 ? b4 : frame >= b2 ? b3 : b2;
  const zoom = 1 + 0.05 * interpolate(frame, [awal, akhir], [0, 1], CLAMP);
  const judul = frame < b2 ? { teks: "Sesar Lembang, 29 km", sorot: "29" } : frame < b3 ? { teks: "Ujung barat: Padalarang", sorot: "Padalarang" } : frame < b4 ? { teks: "Bandung kurang dari 10 km", sorot: "10" } : { teks: "Fakta bumi berikutnya", sorot: "berikutnya" };
  const sembilan = at("sembilan");
  return (
    <>
      <Judul teks={judul.teks} sorot={judul.sorot} at={frame < b2 ? 0 : frame < b3 ? b2 : frame < b4 ? b3 : b4} />
      <Kanvas>
        <g transform={`translate(540 870) scale(${zoom}) translate(-540 -870)`}>
          <PetaSesar mulai={at("Sesar")} ukur={sembilan} barat={at("Padalarang")} jarak={at("kurang")} />
        </g>
      </Kanvas>
      <Label teks="Sesar Lembang" x={640} y={850} at={at("Lembang")} size={50} warna={KAPUR.orange} lebar={380} />
      <Label teks="29 km" x={565} y={622} at={sembilan} size={56} warna={KAPUR.gold} lebar={260} />
      <Label teks="U" x={880} y={1000} at={at("Sesar") + 24} size={48} lebar={80} />
      {frame >= b2 ? <Label teks="Padalarang" x={260} y={868} at={at("Padalarang")} size={46} warna={KAPUR.gold} lebar={240} /> : null}
      {frame >= b3 ? <Label teks="Bandung" x={470} y={1070} at={at("Bandung")} size={50} lebar={260} /> : null}
      {frame >= b3 && frame < b4 ? <Label teks="< 10 km" x={620} y={925} at={at("sepuluh")} size={52} warna={KAPUR.gold} lebar={240} /> : null}
      {frame >= b4 ? <Label teks="Follow" x={540} y={1235} at={b4} size={64} warna={KAPUR.gold} lebar={360} /> : null}
      {frame >= b4 ? <Label teks="@dipapantulis" x={540} y={1288} at={at("bumi")} size={46} warna={KAPUR.gold} lebar={420} /> : null}
    </>
  );
};
