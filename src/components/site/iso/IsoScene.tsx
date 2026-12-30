import IsoStage from "./IsoStage";
import { ErpHero, SCENES, type SceneName } from "./scenes";

const svgClass = "block h-full w-full overflow-visible";

/**
 * Objeto en 3D de un producto, módulo o rubro. En los encabezados lleva su
 * descripción; en las tarjetas es decorativo (`decorative`), porque el texto de
 * al lado ya dice lo mismo.
 */
export default function IsoScene({ name, decorative = false, className = "" }: { name: SceneName; decorative?: boolean; className?: string }) {
  const scene = SCENES[name];
  const Draw = scene.draw;
  return (
    <IsoStage label={decorative ? undefined : scene.alt} className={className}>
      <svg viewBox={`-215 ${scene.top} 430 ${130 - scene.top}`} className={svgClass} aria-hidden="true">
        <Draw />
      </svg>
    </IsoStage>
  );
}

/** El ERP de la portada, con el nombre de cada capa. */
export function IsoHero({ className = "" }: { className?: string }) {
  return (
    <IsoStage label={SCENES.erp.alt} className={className}>
      <svg viewBox="-222 -318 446 442" className={svgClass} aria-hidden="true">
        <ErpHero />
      </svg>
    </IsoStage>
  );
}
