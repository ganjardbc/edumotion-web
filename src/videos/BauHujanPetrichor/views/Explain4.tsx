import type React from "react";
import { Kanvas, Pop } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Judul } from "../../../dark-chalk/pola/Judul";
import type { SceneProps } from "../../_shared/types";
import { HidungKapur } from "../assets/kit";

export const Explain4: React.FC<SceneProps> = ({ at }) => {
  const pekaAt = at("peka");
  return (
    <>
      <Judul teks="Hidung sangat peka" sorot="peka" />
      <Kanvas>
        <HidungKapur x={590} y={880} size={1.75} mulai={0} />
        {[[-130, 35], [-165, 75], [-100, 82]].map(([dx, dy], i) => (
          <circle key={i} cx={540 + dx} cy={880 + dy} r={12} fill={KAPUR.gold} />
        ))}
        <Pop at={pekaAt} durasi={6}>
          <line x1={260} y1={590} x2={470} y2={880} stroke={KAPUR.gold} strokeWidth={6} strokeLinecap="round" />
          <circle cx={470} cy={880} r={10} fill={KAPUR.gold} />
        </Pop>
      </Kanvas>
      <Label teks="sangat peka" x={260} y={545} at={pekaAt} size={48} warna={KAPUR.gold} lebar={340} />
    </>
  );
};
