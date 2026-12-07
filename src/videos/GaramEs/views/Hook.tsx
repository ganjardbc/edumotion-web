import type React from "react";
import { useCurrentFrame } from "remotion";
import { Kanvas } from "../../../dark-chalk/Kanvas";
import { Label } from "../../../dark-chalk/Label";
import { KAPUR } from "../../../dark-chalk/palette";
import { Teks } from "../../../dark-chalk/Teks";
import type { SceneProps } from "../../_shared/types";
import { BalokEs, Garam } from "../assets/kit";

export const Hook: React.FC<SceneProps> = ({ at }) => {
  const frame = useCurrentFrame();
  const garamAt = at("garam");
  const cairAt = at("mencairkan");
  return (
    <>
      <Teks text="Kenapa garam bisa mencairkan es?" sorot="mencairkan" size={84} top={240} mulai={-12} />
      <Kanvas>
        <BalokEs x={540} y={990} size={1.2} melt={frame >= cairAt ? 0.25 : 0} mulai={0} puddle={frame >= cairAt} />
        <Garam x={470} y={710} size={1.1} sprinkle={frame >= garamAt ? 1 : 0.4} mulai={0} />
      </Kanvas>
      <Label teks="garam" x={330} y={690} at={garamAt} size={46} warna={KAPUR.gold} lebar={180} />
      <Label teks="es" x={730} y={1020} at={cairAt} size={46} warna={KAPUR.es} lebar={120} />
    </>
  );
};
