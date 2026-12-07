import type React from "react";
import { Garis } from "../../../dark-chalk/Garis";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import type { SceneProps } from "../../_shared/types";
import { BalokEs, Garam, TermometerBeku } from "../assets/kit";

export const Payoff: React.FC<SceneProps> = ({ at }) => {
  const menurunkanAt = at("menurunkan");
  const suhuBekuAt = at("suhu beku");

  return (
    <>
      <Label teks="suhu beku turun" x={540} y={535} at={menurunkanAt} size={60} warna={KAPUR.gold} lebar={760} />
      <Kanvas>
        <Garis kasar={1} d="M260 582 Q540 596 820 578" mulai={menurunkanAt + 4} lama={14} warna={KAPUR.gold} tebal={8} />
        <BalokEs x={390} y={930} size={0.95} melt={0.3} mulai={0} puddle />
        <Garam x={340} y={710} size={0.8} sprinkle={1} mulai={0} />
        <TermometerBeku x={720} y={880} level={0.22} awal={0.55} mulai={0} gerakMulai={menurunkanAt} size={1.1} />
        {/* Panah turun di samping termometer */}
        <Garis d="M810 780 L810 950 M788 924 L810 952 L832 924" mulai={menurunkanAt} lama={12} warna={KAPUR.gold} tebal={8} />
      </Kanvas>
      <Label teks="bukan dengan panas" x={540} y={1175} at={suhuBekuAt} size={46} warna={KAPUR.chalk} lebar={620} />
    </>
  );
};
