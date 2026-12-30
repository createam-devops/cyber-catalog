import { useId } from "react";

// Piezas en 3D del sitio: proyección isométrica dibujada en SVG. No usa
// librerías ni imágenes: el servidor entrega el dibujo listo y el movimiento es
// CSS (ver «Piezas en 3D» en globals.css), así que no suma peso a la página.
//
// Ejes: x baja hacia la derecha, y baja hacia la izquierda, z sube. Se ven tres
// caras: la de arriba, la izquierda (y máxima) y la derecha (x máxima).

const COS = Math.sqrt(3) / 2;

export const iso = (x: number, y: number, z = 0): [number, number] => [(x - y) * COS, (x + y) / 2 - z];
const n = (v: number) => Math.round(v * 100) / 100;
const pt = ([x, y]: [number, number]) => `${n(x)} ${n(y)}`;
const poly = (points: [number, number][]) => `M${points.map(pt).join("L")}Z`;

export type Material = "teal" | "deep" | "cream" | "sun" | "white";

/** Tono de cada cara (arriba, izquierda, derecha) y filo de luz del borde. */
export const MATERIALS: Record<Material, { top: string; left: string; right: string; edge: string }> = {
  teal: { top: "#2F8A91", left: "#1C6871", right: "#11505A", edge: "#7FC4C4" },
  deep: { top: "#17616B", left: "#0F4A53", right: "#0A373E", edge: "#4F9AA0" },
  cream: { top: "#FBF3E4", left: "#E8D7B7", right: "#D2BC92", edge: "#FFFFFF" },
  sun: { top: "#FFD34F", left: "#F5B90F", right: "#D99C00", edge: "#FFF0BE" },
  white: { top: "#FFFFFF", left: "#E4EBE8", right: "#C9D6D3", edge: "#FFFFFF" },
};

type Plane = "top" | "left" | "right";

/** Dibuja en plano sobre una cara. El origen es la esquina de arriba a la izquierda de esa cara. */
export function Face({ plane, x = 0, y = 0, z = 0, children }: { plane: Plane; x?: number; y?: number; z?: number; children: React.ReactNode }) {
  const [ox, oy] = iso(x, y, z);
  const m = { top: [COS, 0.5, -COS, 0.5], left: [COS, 0.5, 0, 1], right: [COS, -0.5, 0, 1] }[plane];
  return <g transform={`matrix(${m.map((v) => v.toFixed(4)).join(" ")} ${n(ox)} ${n(oy)})`}>{children}</g>;
}

interface SlabProps {
  /** Centro de la pieza en el piso */
  x?: number;
  y?: number;
  /** Altura de su base */
  z?: number;
  w: number;
  d: number;
  h: number;
  /** Radio de las esquinas */
  r?: number;
  mat?: Material;
}

/** Bloque de esquinas redondeadas. */
export function Slab({ x = 0, y = 0, z = 0, w, d, h, r = 0, mat = "teal" }: SlabProps) {
  const id = `s${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const c = MATERIALS[mat];
  const [x0, x1, y0, y1] = [x - w / 2, x + w / 2, y - d / 2, y + d / 2];
  const R = Math.min(r, w / 2, d / 2);
  const top = z + h;
  const arc = (cx: number, cy: number, from: number, to: number) =>
    Array.from({ length: 9 }, (_, i) => {
      const a = ((from + ((to - from) * i) / 8) * Math.PI) / 180;
      return [cx + R * Math.cos(a), cy + R * Math.sin(a)] as [number, number];
    });
  // El borde que se ve de frente, de la esquina izquierda a la derecha.
  const front = [...arc(x0 + R, y1 - R, 135, 90), ...arc(x1 - R, y1 - R, 90, 0), ...arc(x1 - R, y0 + R, 0, -45)];
  const back = [...arc(x1 - R, y0 + R, -45, -90), ...arc(x0 + R, y0 + R, 270, 180), ...arc(x0 + R, y1 - R, 180, 135)];
  const at = (list: [number, number][], height: number) => list.map(([px, py]) => iso(px, py, height));
  const side = poly([...at(front, z), ...at([...front].reverse(), top)]);
  const cornerX = iso(x1 - R, y1 - R)[0];
  const soft = Math.max(R * 0.62, 0.01);
  return (
    <g>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={n(cornerX - soft)} x2={n(cornerX + soft)} y1="0" y2="0">
          <stop offset="0" stopColor={c.left} />
          <stop offset="1" stopColor={c.right} />
        </linearGradient>
      </defs>
      <path d={side} fill={`url(#${id})`} />
      <path d={poly(at([...front, ...back], top))} fill={c.top} />
      <path d={`M${at(front, top).map(pt).join("L")}`} fill="none" stroke={c.edge} strokeOpacity="0.55" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );
}

/** Cilindro: monedas, mesas, sellos. */
export function Cyl({ x = 0, y = 0, z = 0, r, h, mat = "sun", children }: { x?: number; y?: number; z?: number; r: number; h: number; mat?: Material; children?: React.ReactNode }) {
  const id = `c${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const c = MATERIALS[mat];
  const [cx, cy] = iso(x, y, z + h);
  const [rx, ry] = [r * 1.2247, r * 0.7071];
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0.1" stopColor={c.left} />
          <stop offset="0.9" stopColor={c.right} />
        </linearGradient>
      </defs>
      <path d={`M${n(cx - rx)} ${n(cy)}v${h}a${n(rx)} ${n(ry)} 0 0 0 ${n(rx * 2)} 0v${-h}Z`} fill={`url(#${id})`} />
      <ellipse cx={n(cx)} cy={n(cy)} rx={n(rx)} ry={n(ry)} fill={c.top} stroke={c.edge} strokeOpacity="0.5" strokeWidth="1" />
      {children && (
        <Face plane="top" x={x} y={y} z={z + h}>
          {children}
        </Face>
      )}
    </g>
  );
}

/** Esfera con luz arriba a la izquierda. */
export function Ball({ x = 0, y = 0, z = 0, r, mat = "sun" }: { x?: number; y?: number; z?: number; r: number; mat?: Material }) {
  const id = `b${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const c = MATERIALS[mat];
  const [cx, cy] = iso(x, y, z);
  return (
    <g>
      <defs>
        <radialGradient id={id} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor={c.edge} />
          <stop offset="0.35" stopColor={c.top} />
          <stop offset="1" stopColor={c.right} />
        </radialGradient>
      </defs>
      <circle cx={n(cx)} cy={n(cy)} r={r} fill={`url(#${id})`} />
    </g>
  );
}

/** Una figura con grosor que mira de frente a quien visita, sin inclinarse (la nube del logo). */
export function Front({ d, x, y, scale = 1, depth = 16, mat = "cream", children }: { d: string; x: number; y: number; scale?: number; depth?: number; mat?: Material; children?: React.ReactNode }) {
  const c = MATERIALS[mat];
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: depth }, (_, i) => (
        <path key={i} d={d} fill={c.right} transform={`translate(${n((depth - i) * 0.75)} ${n((i - depth) * 0.5)}) scale(${scale})`} />
      ))}
      <path d={d} fill={c.top} stroke={c.edge} strokeOpacity="0.7" strokeWidth="1" transform={`scale(${scale})`} />
      {children}
    </g>
  );
}

/** Una figura plana con grosor (nube, globo de chat, engranaje), parada o echada. */
export function Extrude({ d, plane = "left", x = 0, y = 0, z = 0, depth = 12, step = 1, mat = "cream", spin, children }: { d: string; plane?: Plane; x?: number; y?: number; z?: number; depth?: number; step?: number; mat?: Material; /** Gira en su plano: segundos por vuelta (negativo, al revés) */ spin?: number; children?: React.ReactNode }) {
  const c = MATERIALS[mat];
  const steps = Math.ceil(depth / step);
  const turn = spin ? { className: "iso-spin", style: { animationDuration: `${Math.abs(spin)}s`, animationDirection: spin < 0 ? ("reverse" as const) : undefined } } : {};
  return (
    <g>
      {Array.from({ length: steps }, (_, i) => {
        const back = depth - (i * depth) / steps;
        const at = plane === "left" ? { x, y: y - back, z } : plane === "right" ? { x: x - back, y, z } : { x, y, z: z - back };
        return (
          <Face key={i} plane={plane} {...at}>
            <path d={d} fill={c.right} stroke={step > 1 ? c.right : undefined} strokeWidth={step > 1 ? 1.5 : undefined} {...turn} />
          </Face>
        );
      })}
      <Face plane={plane} x={x} y={y} z={z}>
        <path d={d} fill={plane === "right" ? c.left : c.top} stroke={c.edge} strokeOpacity="0.6" strokeWidth="1" {...turn} />
        {children}
      </Face>
    </g>
  );
}

/**
 * Una capa del objeto: flota apenas y, con el cursor encima, se separa.
 * - `lift`: cuánto sube. `move`: cuánto se corre en el piso (x, y).
 * - `order`: turno al desarmar. 0 es la de más arriba: sale primero y vuelve
 *   última, así una capa nunca atraviesa a la que tiene encima.
 * - `delay`: desfase para piezas que no comparten columna con otra.
 * - `guides`: esquinas de donde bajan las líneas punteadas del despiece.
 */
export function Layer({ lift, move = [0, 0], order = 0, delay = 0, guides = [], children }: { lift: number; move?: [number, number]; order?: 0 | 1 | 2 | 3; delay?: number; guides?: [number, number, number][]; children: React.ReactNode }) {
  const [mx, my] = iso(move[0], move[1], lift);
  return (
    <g className={`iso-layer iso-o${order}`} style={{ "--mx": `${n(mx)}px`, "--my": `${n(my)}px`, "--iso-delay": `${delay}s` } as React.CSSProperties}>
      <g className="iso-breathe">
        {guides.map(([gx, gy, gz]) => {
          const [px, py] = iso(gx, gy, gz);
          return <path key={`${gx},${gy}`} d={`M${n(px)} ${n(py)}v${lift}`} className="iso-guide" stroke="var(--c-accent)" strokeWidth="1.8" strokeDasharray="3 5" strokeLinecap="round" />;
        })}
        {children}
      </g>
    </g>
  );
}

/** Una pieza que, con el cursor encima, viaja por tres puntos (x, y, z desde su lugar) y reaparece donde empezó: el producto que entra a la bolsa. */
export function Travel({ path, children }: { path: [[number, number, number], [number, number, number], [number, number, number]]; children: React.ReactNode }) {
  const vars = Object.fromEntries(
    path.flatMap((stop, i) => {
      const [tx, ty] = iso(...stop);
      return [[`--t${i}x`, `${n(tx)}px`], [`--t${i}y`, `${n(ty)}px`]];
    }),
  );
  return (
    <g className="iso-travel" style={vars as React.CSSProperties}>
      {children}
    </g>
  );
}

/** Media esfera: la campana que cubre el plato. */
export function Dome({ x = 0, y = 0, z = 0, r, h, mat = "teal" }: { x?: number; y?: number; z?: number; r: number; h: number; mat?: Material }) {
  const id = `d${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const c = MATERIALS[mat];
  const [cx, cy] = iso(x, y, z);
  const [rx, ry] = [r * 1.2247, r * 0.7071];
  return (
    <g>
      <defs>
        <radialGradient id={id} cx="0.34" cy="0.28" r="0.85">
          <stop offset="0" stopColor={c.edge} />
          <stop offset="0.35" stopColor={c.top} />
          <stop offset="1" stopColor={c.right} />
        </radialGradient>
      </defs>
      <path d={`M${n(cx - rx)} ${n(cy)}C${n(cx - rx)} ${n(cy - h * 1.33)} ${n(cx + rx)} ${n(cy - h * 1.33)} ${n(cx + rx)} ${n(cy)}A${n(rx)} ${n(ry)} 0 0 1 ${n(cx - rx)} ${n(cy)}Z`} fill={`url(#${id})`} />
    </g>
  );
}

/** Sombra de la capa de encima; se aclara cuando esa capa sube. */
export function Shade({ x = 0, y = 0, z = 0, w, d, r = 10, order = 0, delay = 0 }: { x?: number; y?: number; z?: number; w: number; d: number; r?: number; order?: 0 | 1 | 2 | 3; delay?: number }) {
  return (
    <Face plane="top" x={x - w / 2} y={y - d / 2} z={z}>
      <rect width={w} height={d} rx={r} fill="#052A30" className={`iso-shade iso-o${order}`} style={{ "--iso-delay": `${delay}s` } as React.CSSProperties} />
    </Face>
  );
}
