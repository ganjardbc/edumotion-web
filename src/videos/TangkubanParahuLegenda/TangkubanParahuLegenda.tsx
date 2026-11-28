import type React from "react";
import { ShortEdu, type VideoProps } from "../_shared/ShortEdu";
import { BASE_SCENES, META } from "./scenes";
import { RENDERERS } from "./views";
import { VO } from "./voiceover";

// Komposisi TangkubanParahuLegenda (tema paper-cut-3d). Alur, audio, dan caption ditangani ShortEdu; isi visual ada di views/.
// Props `safeZone` dan `animatic` bisa diubah di panel props Remotion Studio.
export const TangkubanParahuLegenda: React.FC<VideoProps> = (props) => <ShortEdu scenes={BASE_SCENES} renderers={RENDERERS} vo={VO} topic={META.topic} tema="paper-cut-3d" {...props} />;
