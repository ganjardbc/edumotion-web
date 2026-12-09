import type React from "react";
import { Kunci as KunciPola } from "../../../dark-chalk/pola";
import type { SceneProps } from "../../_shared/types";
import { TanahKering, TetesHujan } from "../assets/kit";

export const Kunci: React.FC<SceneProps> = ({ at }) => {
  const terlemparAt = at("terlempar");
  return (
    <KunciPola
      judul="Hujan melempar aroma tanah"
      sorotJudul="aroma"
      keterangan="aerosol petrichor"
      keteranganAt={terlemparAt}
      cepat
      gambar={
        <g>
          <TetesHujan x={440} y={730} size={0.95} mulai={0} />
          <TetesHujan x={640} y={710} size={0.85} mulai={3} />
          <TanahKering x={540} y={990} size={1.25} aerosol mulai={0} />
        </g>
      }
    />
  );
};
