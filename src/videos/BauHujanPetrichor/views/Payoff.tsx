import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { TanahKering, TetesHujan } from "../assets/kit";

export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const bauAt = at("bau hujan");
  const terbangAt = at("terbang");
  return (
    <>
      <Label teks="petrichor" x={540} y={535} at={bauAt} size={60} warna={KAPUR.gold} lebar={760} />
      <Kanvas>
        <Garis kasar={1} d="M320 582 Q540 596 760 578" mulai={bauAt + 4} lama={14} warna={KAPUR.gold} tebal={8} />
        <TetesHujan x={445} y={760} size={0.85} mulai={0} />
        <TetesHujan x={635} y={735} size={0.75} mulai={3} />
        <TanahKering x={540} y={1000} size={1.1} aerosol mulai={0} />
      </Kanvas>
      <Label teks="senyawa tanah di udara" x={540} y={1185} at={terbangAt} size={46} warna={KAPUR.chalk} lebar={640} />
    </>
  );
};
