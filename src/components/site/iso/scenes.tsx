import { Ball, Cyl, Dome, Extrude, Face, Front, Layer, MATERIALS, Shade, Slab, Travel, iso, type Material } from "./geometry";

// Los objetos en 3D del sitio, uno por producto, módulo y rubro. Cada uno se
// desarma en capas: la idea de la marca es un sistema que se arma por piezas.
// El orden importa: lo de atrás y lo de abajo se dibuja primero.

const INK = "#0E4A52";
const SUN = "#FFC61A";
const SAND = "#D9C7A3";
const MINT = "#8CC9C7";

/** La plataforma sobre la que descansa cada objeto, con el punto amarillo del logo. */
function Base({ mat = "teal" }: { mat?: Material }) {
  return (
    <>
      <Slab w={230} d={230} h={20} r={34} mat={mat} />
      <Face plane="top" x={-115} y={-115} z={20}>
        <rect x="12" y="12" width="206" height="206" rx="24" fill="none" stroke={MATERIALS[mat].edge} strokeOpacity="0.35" strokeWidth="1.5" />
      </Face>
      <Cyl x={100} y={100} z={20} r={4} h={3} />
    </>
  );
}

const corners = (w: number, d: number, z: number, r = 10): [number, number, number][] => [
  [-w / 2 + r * 0.3, d / 2 - r * 0.3, z],
  [w / 2 - r * 0.3, d / 2 - r * 0.3, z],
  [w / 2 - r * 0.3, -d / 2 + r * 0.3, z],
];

const CLOUD = "M20 62a20 20 0 0 1 0-40 30 30 0 0 1 56-9 23 23 0 0 1 20 49Z";

/** Texto de renglones para papeles y pantallas. */
function Lines({ x, y, widths, gap = 11, color = SAND, h = 4 }: { x: number; y: number; widths: number[]; gap?: number; color?: string; h?: number }) {
  return (
    <>
      {widths.map((w, i) => (
        <rect key={i} x={x} y={y + i * gap} width={w} height={h} rx={h / 2} fill={color} />
      ))}
    </>
  );
}

function Qr({ x, y, s = 5 }: { x: number; y: number; s?: number }) {
  const rows = ["1110111", "1010101", "1110011", "0001100", "1101011", "0100110", "1011101"];
  return (
    <g transform={`translate(${x} ${y})`} fill={INK}>
      {rows.flatMap((row, j) => [...row].map((c, i) => (c === "1" ? <rect key={`${i}-${j}`} x={i * s} y={j * s} width={s} height={s} /> : null)))}
    </g>
  );
}

/** Caja de cartón con su cinta. */
function Box({ x, y, z, s = 52, h = 40, mat = "cream" }: { x: number; y: number; z: number; s?: number; h?: number; mat?: Material }) {
  const tape = mat === "sun" ? "#FFF3CC" : SUN;
  return (
    <>
      <Slab x={x} y={y} z={z} w={s} d={s} h={h} r={3} mat={mat} />
      <Face plane="top" x={x - s / 2} y={y - s / 2} z={z + h}>
        <rect x={s / 2 - 4} width="8" height={s} fill={tape} />
      </Face>
      <Face plane="left" x={x - s / 2} y={y + s / 2} z={z + h}>
        <rect x={s / 2 - 4} width="8" height={h * 0.35} fill={tape} />
      </Face>
    </>
  );
}

/** Pantalla parada: `children` dibuja sobre su frente (ancho × alto). */
function Screen({ x = 0, y = 0, z, w, h, mat = "deep", children }: { x?: number; y?: number; z: number; w: number; h: number; mat?: Material; children: React.ReactNode }) {
  return (
    <>
      <Slab x={x} y={y} z={z} w={w} d={14} h={h} r={4} mat={mat} />
      <Face plane="left" x={x - w / 2} y={y + 7} z={z + h}>
        <rect x="6" y="6" width={w - 12} height={h - 12} rx="5" fill="#FBF3E4" />
        {children}
      </Face>
    </>
  );
}

const Check = ({ x = 0, y = 0, s = 1, color = INK }: { x?: number; y?: number; s?: number; color?: string }) => (
  <path d="M-9 0 -3 7 9 -7" transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
);

/** Nombre de una capa: se mueve con ella. */
function Pill({ x, y, children }: { x: number; y: number; children: string }) {
  const w = children.length * 8.6 + 26;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y="-15" width={w} height="30" rx="15" fill="#0A363C" stroke="#4F9AA0" strokeOpacity="0.7" />
      <text y="5.5" textAnchor="middle" fontSize="15.5" fontWeight="700" fill="#F3E6CF" fontFamily="inherit">
        {children}
      </text>
    </g>
  );
}

/** El ERP: ventas abajo, existencias al medio, comprobantes arriba y la nube que los une. */
function Erp({ labels = false }: { labels?: boolean }) {
  return (
    <>
      <Base />
      <Shade w={186} d={186} z={20} r={24} order={2} />
      <Layer lift={34} order={2} guides={corners(186, 186, 20)}>
        <Slab z={20} w={186} d={186} h={14} r={24} mat="cream" />
        <Face plane="top" x={-93} y={-93} z={34}>
          {[0, 1, 2].flatMap((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={14 + i * 38} y={16 + j * 44} width="32" height="38" rx="6" fill={i === 1 && j === 0 ? SUN : "#EADBBD"} />))}
          <rect x="132" y="16" width="40" height="82" rx="6" fill="#EADBBD" />
          <rect x="14" y="110" width="158" height="26" rx="8" fill={INK} />
          <Lines x={24} y={121} widths={[60]} color="#F3E6CF" />
          <rect x="14" y="146" width="100" height="22" rx="8" fill="#EADBBD" />
          <rect x="122" y="146" width="50" height="22" rx="8" fill={SUN} />
        </Face>
        <Shade w={150} d={150} z={34} r={20} order={1} />
        {labels && <Pill x={150} y={2}>Ventas y caja</Pill>}
      </Layer>
      <Layer lift={92} order={1} guides={corners(150, 150, 34)}>
        <Slab z={34} w={150} d={150} h={12} r={20} mat="teal" />
        <Box x={-34} y={-34} z={46} s={46} h={36} />
        <Box x={28} y={-38} z={46} s={36} h={26} mat="sun" />
        <Slab x={-44} y={38} z={46} w={18} d={18} h={18} r={3} mat="cream" />
        <Slab x={-16} y={38} z={46} w={18} d={18} h={32} r={3} mat="cream" />
        <Slab x={12} y={38} z={46} w={18} d={18} h={48} r={3} mat="sun" />
        {labels && <Pill x={-158} y={-46}>Inventario</Pill>}
      </Layer>
      <Layer lift={138}>
        <Front d={CLOUD} x={-62} y={-150} scale={1.12} depth={20} mat="cream" />
        <Ball x={92} y={6} z={214} r={11} />
        {labels && <Pill x={136} y={-118}>Boletas SUNAT</Pill>}
      </Layer>
    </>
  );
}

export const ErpHero = () => <Erp labels />;

function PuntoDeVenta() {
  // El ticket sale por la ranura de la impresora: solo se ve lo que está por encima de ella.
  const slot = [iso(40, 48, 62), iso(80, 48, 62)];
  return (
    <>
      <Base />
      <Shade w={176} d={150} z={20} order={1} />
      <Layer lift={20} order={1} guides={corners(176, 150, 20)}>
        <Slab z={20} w={176} d={150} h={26} r={16} mat="cream" />
        <Face plane="left" x={-88} y={75} z={46}>
          <rect x="58" y="7" width="60" height="12" rx="6" fill={SAND} />
        </Face>
        <Slab x={-6} y={-30} z={46} w={54} d={26} h={6} r={6} mat="teal" />
        <Slab x={-6} y={-32} z={52} w={22} d={12} h={12} r={3} mat="teal" />
        <Face plane="top" x={-74} y={14} z={46}>
          {[0, 1, 2, 3].flatMap((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={i * 23} y={j * 24} width="18" height="18" rx="5" fill={i === 3 ? SUN : "#E2D0AB"} />))}
        </Face>
        <Slab x={60} y={46} z={46} w={48} d={40} h={16} r={5} mat="deep" />
        <Face plane="top" x={40} y={43} z={62}>
          <rect width="40" height="6" rx="2" fill="#052A30" />
        </Face>
        <clipPath id="iso-ticket">
          <path d={`M${slot[0]}L${slot[1]}v-160L${slot[0][0]} ${slot[0][1] - 160}Z`} />
        </clipPath>
        <g clipPath="url(#iso-ticket)" data-iso-clip="">
          <Layer lift={56} delay={0.9}>
            <Slab x={60} y={46} z={6} w={34} d={3} h={62} r={0} mat="white" />
            <Face plane="left" x={43} y={47.5} z={68}>
              <Lines x={7} y={9} widths={[20, 14, 18, 11]} gap={8} h={3} />
              <rect x="7" y="42" width="20" height="7" rx="2" fill={SUN} />
            </Face>
          </Layer>
        </g>
      </Layer>
      <Layer lift={46}>
        <Screen x={-6} y={-30} z={64} w={144} h={98}>
          {[0, 1, 2].flatMap((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={14 + i * 27} y={14 + j * 36} width="23" height="30" rx="4" fill={i === 1 && j === 1 ? SUN : "#E3EDE9"} />))}
          <Lines x={100} y={18} widths={[28, 22, 26]} gap={10} />
          <rect x="98" y="66" width="32" height="15" rx="5" fill={SUN} />
        </Screen>
      </Layer>
    </>
  );
}

function Facturacion() {
  const sheet = (z: number, mat: Material) => <Slab z={z} w={136} d={176} h={5} r={10} mat={mat} />;
  return (
    <>
      <Base />
      <Shade w={136} d={176} z={20} order={3} />
      <Layer lift={26} order={3} guides={corners(136, 176, 20)}>
        {sheet(20, "deep")}
        <Shade w={136} d={176} z={25} order={2} />
      </Layer>
      <Layer lift={62} order={2} guides={corners(136, 176, 25)}>
        {sheet(25, "sun")}
        <Shade w={136} d={176} z={30} order={1} />
      </Layer>
      <Layer lift={104} order={1} guides={corners(136, 176, 30)}>
        {sheet(30, "white")}
        <Face plane="top" x={-68} y={-88} z={35}>
          <rect x="14" y="14" width="44" height="16" rx="5" fill={INK} />
          <Lines x={14} y={42} widths={[106, 84, 98]} gap={13} />
          <rect x="14" y="86" width="108" height="2" fill={SAND} />
          <Qr x={16} y={118} s={6} />
          <rect x="76" y="100" width="46" height="16" rx="5" fill={SUN} />
        </Face>
      </Layer>
      <Layer lift={146}>
        <Cyl x={32} y={52} z={35} r={25} h={9} mat="sun">
          <Check s={1.3} />
        </Cyl>
      </Layer>
    </>
  );
}

const Wheel = ({ x, y, z }: { x: number; y: number; z: number }) => (
  <Face plane="left" x={x} y={y} z={z}>
    <circle r="15" cx="2.5" cy="0" fill="#072E34" />
    <circle r="15" fill="#0A3A41" />
    <circle r="6.5" fill="#F3E6CF" />
  </Face>
);

function Guias() {
  return (
    <>
      <Base />
      <Face plane="top" x={-115} y={-115} z={20}>
        <rect x="3" y="62" width="224" height="108" fill="#0F4A53" opacity="0.55" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={18 + i * 42} y="155" width="24" height="5" rx="2.5" fill={SUN} />
        ))}
      </Face>
      <Slab x={0} y={-6} z={34} w={196} d={66} h={10} r={4} mat="deep" />
      <Box x={-66} y={-6} z={44} s={46} h={38} />
      <Box x={-14} y={-6} z={44} s={46} h={30} mat="sun" />
      {/* La caja del camión sube derecha y deja ver la carga; va detrás de la cabina */}
      <Layer lift={66} guides={corners(132, 66, 44).map(([x, y, z]) => [x - 29, y - 6, z] as [number, number, number])}>
        <Slab x={-29} y={-6} z={44} w={132} d={66} h={64} r={4} mat="teal" />
        <Face plane="left" x={-95} y={27} z={108}>
          <rect x="14" y="13" width="66" height="38" rx="6" fill="#F3E6CF" />
          <Lines x={22} y={21} widths={[40, 28, 34]} gap={9} h={4} color="#1C6871" />
          <circle cx="104" cy="32" r="13" fill={SUN} />
          <Check x={104} y={32} s={0.75} />
        </Face>
      </Layer>
      <Slab x={71} y={-6} z={44} w={50} d={64} h={50} r={8} mat="sun" />
      <Face plane="right" x={96} y={26} z={94}>
        <rect x="9" y="8" width="46" height="21" rx="5" fill="#0E4A52" />
        <rect x="9" y="37" width="11" height="7" rx="3" fill="#FFF7DF" />
        <rect x="44" y="37" width="11" height="7" rx="3" fill="#FFF7DF" />
      </Face>
      <Face plane="left" x={46} y={26} z={94}>
        <rect x="14" y="8" width="25" height="19" rx="4" fill="#0E4A52" />
      </Face>
      <Wheel x={-62} y={28} z={35} />
      <Wheel x={66} y={28} z={35} />
    </>
  );
}

function Inventario() {
  return (
    <>
      <Base />
      {[-52, 0, 52].map((y) => (
        <Slab key={y} y={y} z={20} w={176} d={24} h={10} r={2} mat="cream" />
      ))}
      <Shade w={146} d={146} z={30} order={2} />
      <Layer lift={16} order={2} guides={corners(146, 146, 30)}>
        <Box x={-38} y={-38} z={30} s={70} h={48} />
        <Box x={38} y={-38} z={30} s={70} h={48} mat="teal" />
        <Box x={-38} y={38} z={30} s={70} h={48} mat="teal" />
        <Box x={38} y={38} z={30} s={70} h={48} />
      </Layer>
      <Layer lift={58} order={1}>
        <Box x={-32} y={-6} z={78} s={64} h={44} mat="sun" />
        <Box x={40} y={-10} z={78} s={56} h={44} />
      </Layer>
      <Layer lift={104}>
        <Box x={-4} y={-6} z={122} s={52} h={38} mat="teal" />
        <Face plane="left" x={-24} y={20} z={150}>
          <rect width="26" height="18" rx="4" fill="#FBF3E4" />
          {[4, 8, 11, 16, 20].map((x, i) => (
            <rect key={x} x={x} y="4" width={i % 2 ? 1.6 : 2.6} height="10" fill={INK} />
          ))}
        </Face>
      </Layer>
    </>
  );
}

function Contabilidad() {
  const stack = (x: number, y: number, count: number, z = 20) =>
    Array.from({ length: count }, (_, i) => <Cyl key={i} x={x} y={y} z={z + i * 9} r={21} h={8} />);
  return (
    <>
      <Base />
      <Shade x={-20} w={150} d={172} z={20} order={2} />
      <Layer lift={12} order={2}>
        <Slab x={-20} z={20} w={150} d={172} h={8} r={10} mat="deep" />
      </Layer>
      <Layer lift={44} order={1} guides={[[-90, 81, 28], [50, 81, 28], [50, -81, 28]]}>
        <Slab x={-20} z={28} w={142} d={164} h={22} r={6} mat="white" />
        <Face plane="left" x={-91} y={82} z={50}>
          {[5, 10, 15].map((y) => (
            <rect key={y} x="4" y={y} width="134" height="1.2" fill="#B9C9C5" />
          ))}
        </Face>
        <Face plane="top" x={-91} y={-82} z={50}>
          <rect x="12" y="14" width="118" height="18" rx="5" fill={INK} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i}>
              <Lines x={12} y={44 + i * 19} widths={[58 - (i % 3) * 9]} />
              <Lines x={84} y={44 + i * 19} widths={[18]} color={MINT} />
              <Lines x={112} y={44 + i * 19} widths={[18]} color={i === 5 ? SUN : MINT} />
            </g>
          ))}
        </Face>
        
      </Layer>
      <Layer lift={98} guides={[[-90, 81, 50], [50, 81, 50], [50, -81, 50]]}>
        <Slab x={-20} z={50} w={150} d={172} h={8} r={10} mat="teal" />
        <Face plane="top" x={-95} y={-86} z={58}>
          <rect x="20" y="22" width="110" height="60" rx="10" fill="#F3E6CF" />
          <Lines x={34} y={38} widths={[80, 56]} gap={16} color="#1C6871" h={6} />
          <rect x="112" y="0" width="14" height="120" fill={SUN} />
        </Face>
      </Layer>
      {/* La moneda cae sobre la pila */}
      {stack(84, 20, 4)}
      <Layer lift={46} delay={0.5}>
        <Cyl x={84} y={20} z={56} r={21} h={8} />
      </Layer>
    </>
  );
}

const BUBBLE = "M14 0h84a14 14 0 0 1 14 14v36a14 14 0 0 1-14 14H40L20 82V64h-6A14 14 0 0 1 0 50V14A14 14 0 0 1 14 0Z";

function Crm() {
  return (
    <>
      <Base />
      <Shade w={124} d={196} z={20} r={22} order={1} />
      <Layer lift={14} order={1} guides={corners(124, 196, 20, 16)}>
        <Slab z={20} w={124} d={196} h={14} r={22} mat="deep" />
        <Face plane="top" x={-62} y={-98} z={34}>
          <rect x="8" y="8" width="108" height="180" rx="15" fill="#FBF3E4" />
          <rect x="16" y="18" width="92" height="20" rx="7" fill={INK} />
          <rect x="16" y="50" width="58" height="20" rx="8" fill="#E3EDE9" />
          <rect x="44" y="78" width="64" height="20" rx="8" fill={SUN} />
          <rect x="16" y="106" width="70" height="20" rx="8" fill="#E3EDE9" />
          <rect x="52" y="134" width="56" height="20" rx="8" fill={SUN} />
          <rect x="16" y="164" width="92" height="14" rx="7" fill="#EADBBD" />
        </Face>
      </Layer>
      {/* Llega el mensaje del cliente y, después, la respuesta: salen de la pantalla */}
      <Layer lift={50}>
        <Extrude d={BUBBLE} x={-56} y={-34} z={118} depth={16} mat="teal">
          <Lines x={18} y={20} widths={[76, 52]} gap={16} h={7} color="#F3E6CF" />
        </Extrude>
      </Layer>
      <Layer lift={44} delay={0.8}>
        <Extrude d={BUBBLE} x={-52} y={58} z={118} depth={16} mat="sun">
          {[34, 56, 78].map((x) => (
            <circle key={x} cx={x} cy="32" r="7" fill={INK} />
          ))}
        </Extrude>
      </Layer>
    </>
  );
}

function gear(teeth: number, outer: number, inner: number, hole: number, phase = 0) {
  const step = (Math.PI * 2) / teeth;
  const at = (r: number, a: number) => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  const body = Array.from({ length: teeth }, (_, i) => {
    const a = (i + phase) * step;
    return `${at(inner, a - step * 0.27)}L${at(outer, a - step * 0.14)}L${at(outer, a + step * 0.14)}L${at(inner, a + step * 0.27)}`;
  }).join("L");
  return `M${body}Z M${hole} 0A${hole} ${hole} 0 1 0 ${-hole} 0A${hole} ${hole} 0 1 0 ${hole} 0Z`;
}

function Servicio() {
  // Dos engranajes que encajan: 12 y 8 dientes, así el chico gira 1,5 veces más rápido y al revés.
  return (
    <>
      <Base />
      <Slab x={-10} y={-84} z={20} w={96} d={24} h={8} r={8} mat="deep" />
      <Layer lift={26} guides={[[-66, -76, 28], [46, -76, 28]]}>
        <Screen x={-10} y={-84} z={28} w={132} h={128} mat="cream">
          <rect x="6" y="6" width="120" height="116" rx="5" fill="#FFFFFF" />
          <rect x="40" y="-6" width="52" height="20" rx="7" fill={INK} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="18" y={30 + i * 29} width="18" height="18" rx="5" fill={i < 2 ? SUN : "#E3EDE9"} />
              {i < 2 && <Check x={27} y={39 + i * 29} s={0.6} />}
              <Lines x={46} y={36 + i * 29} widths={[66 - i * 10]} h={6} />
            </g>
          ))}
        </Screen>
      </Layer>
      <Slab x={6} y={32} z={20} w={176} d={118} h={8} r={20} mat="cream" />
      <Extrude d={gear(12, 49, 36, 13)} plane="top" x={-28} y={32} z={46} depth={18} step={2} mat="teal" spin={18} />
      <Cyl x={-28} y={32} z={46} r={11} h={8} mat="cream" />
      <g>
        <Extrude d={gear(8, 35, 22, 10, 0.5)} plane="top" x={44} y={32} z={46} depth={18} step={2} mat="sun" spin={-12} />
        <Cyl x={44} y={32} z={46} r={8} h={8} mat="cream" />
      </g>
    </>
  );
}

/** Toldo a rayas sobre la cara de una tienda. */
function Awning({ x, y, z, w }: { x: number; y: number; z: number; w: number }) {
  const k = 7;
  const s = w / k;
  const drop = 26;
  const out = 34;
  return (
    <g>
      {Array.from({ length: k }, (_, i) => {
        const a = iso(x + i * s, y, z);
        const b = iso(x + (i + 1) * s, y, z);
        const c = iso(x + (i + 1) * s, y + out, z - drop);
        const e = iso(x + i * s, y + out, z - drop);
        const fill = i % 2 ? "#FBF3E4" : SUN;
        const dark = i % 2 ? "#E8D7B7" : "#F0B20A";
        return (
          <g key={i}>
            <path d={`M${a}L${b}L${c}L${e}Z`} fill={fill} />
            <path d={`M${e}L${c}v9a${(s * 0.43).toFixed(1)} ${(s * 0.43).toFixed(1)} 0 0 1 ${(e[0] - c[0]).toFixed(1)} ${(e[1] - c[1]).toFixed(1)}Z`} fill={dark} />
          </g>
        );
      })}
      <path d={`M${iso(x + w, y, z)}L${iso(x + w, y + out, z - drop)}L${iso(x + w, y, z - drop)}Z`} fill="#C98F00" />
    </g>
  );
}

function Catalogo() {
  const bag = { x0: 14, x1: 84, y0: 40, y1: 76, z0: 20, z1: 104 };
  const face = (points: [number, number, number][]) => `M${points.map((p) => iso(...p)).join("L")}Z`;
  return (
    <>
      <Base />
      <Slab x={-14} y={-52} z={20} w={86} d={30} h={8} r={8} mat="deep" />
      <Slab x={-14} y={-52} z={28} w={124} d={16} h={170} r={6} mat="deep" />
      <Face plane="left" x={-76} y={-44} z={198}>
        <rect x="7" y="7" width="110" height="156" rx="9" fill="#FBF3E4" />
        <rect x="16" y="40" width="60" height="8" rx="4" fill={INK} />
        {[0, 1].flatMap((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={16 + i * 48} y={57 + j * 50} width="44" height="44" rx="7" fill={(i + j) % 2 ? "#E3EDE9" : "#EADBBD"} />))}
      </Face>
      <Awning x={-82} y={-44} z={202} w={136} />
      {/* La bolsa: primero la boca, después el producto que entra y al final las caras de adelante */}
      <path d={face([[bag.x0, bag.y0, bag.z1], [bag.x1, bag.y0, bag.z1], [bag.x1, bag.y1, bag.z1], [bag.x0, bag.y1, bag.z1]])} fill="#A48D61" />
      <Travel path={[[0, 40, 57], [87, 98, 72], [87, 98, -22]]}>
        <Slab x={-38} y={-40} z={47} w={42} d={8} h={42} r={3} mat="sun" />
        <Face plane="left" x={-59} y={-36} z={89}>
          <path d="M15 9l-9 5 3 8 5-2v13h14V20l5 2 3-8-9-5c-1.5 3-10.5 3-12 0Z" fill={INK} />
        </Face>
      </Travel>
      <path d={face([[bag.x1, bag.y1, bag.z1], [bag.x1, bag.y0, bag.z1], [bag.x1, bag.y0, bag.z0], [bag.x1, bag.y1, bag.z0]])} fill="#D2BC92" />
      <path d={face([[bag.x0, bag.y1, bag.z1], [bag.x1, bag.y1, bag.z1], [bag.x1, bag.y1, bag.z0], [bag.x0, bag.y1, bag.z0]])} fill="#FBF3E4" />
      <Face plane="left" x={bag.x0} y={bag.y1} z={bag.z1}>
        <path d="M20 10v14a15 15 0 0 0 30 0V10" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="35" cy="58" r="12" fill={SUN} />
        <Check x={35} y={58} s={0.7} />
      </Face>
    </>
  );
}

function Agenda() {
  const cellX = (i: number) => i * 40 - 60;
  const cellY = (j: number) => j * 42 - 22;
  // Las reservas caen una por una en su casilla.
  const booking = (i: number, j: number, lift: number, delay: number, mat: Material) => (
    <Layer lift={lift} delay={delay} guides={[[cellX(i) - 15, cellY(j) + 15, 36], [cellX(i) + 15, cellY(j) + 15, 36], [cellX(i) + 15, cellY(j) - 15, 36]]}>
      <Slab x={cellX(i)} y={cellY(j)} z={36} w={34} d={34} h={12} r={8} mat={mat} />
      <Face plane="top" x={cellX(i)} y={cellY(j)} z={48}>
        <Check s={0.95} color={mat === "teal" ? "#F3E6CF" : INK} />
      </Face>
    </Layer>
  );
  return (
    <>
      <Base />
      <Slab z={20} w={186} d={186} h={16} r={20} mat="cream" />
      <Face plane="top" x={-93} y={-93} z={36}>
        <path d="M0 20a20 20 0 0 1 20-20h146a20 20 0 0 1 20 20v22H0Z" fill={INK} />
        <Lines x={52} y={24} widths={[82]} h={8} color="#F3E6CF" />
        {[0, 1, 2, 3].flatMap((i) => [0, 1, 2].map((j) => <rect key={`${i}${j}`} x={16 + i * 40} y={54 + j * 42} width="34" height="34" rx="8" fill="#EADBBD" />))}
      </Face>
      {[-58, 58].map((x) => (
        <Cyl key={x} x={x} y={-82} z={36} r={7} h={16} mat="sun" />
      ))}
      {booking(0, 0, 46, 0, "teal")}
      {booking(3, 0, 62, 0.5, "sun")}
      {booking(2, 1, 78, 1, "sun")}
      {booking(1, 2, 54, 1.5, "teal")}
    </>
  );
}

function Restaurante() {
  return (
    <>
      <Base />
      {/* Atrás, la pantalla de cocina; adelante, la mesa servida */}
      <Slab x={-26} y={-90} z={20} w={84} d={26} h={8} r={8} mat="deep" />
      <Slab x={-26} y={-92} z={28} w={16} d={8} h={36} r={2} mat="deep" />
      <Screen x={-26} y={-92} z={64} w={140} h={88} mat="teal">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={14 + i * 38} y="14" width="34" height="60" rx="5" fill={i === 1 ? SUN : "#E3EDE9"} />
            <Lines x={20 + i * 38} y={23} widths={[21, 15, 18]} gap={11} h={4} color="#1C6871" />
          </g>
        ))}
      </Screen>
      <Cyl x={24} y={26} z={20} r={34} h={7} mat="deep" />
      <Cyl x={24} y={26} z={27} r={10} h={35} mat="deep" />
      <Cyl x={24} y={26} z={62} r={76} h={10} mat="cream">
        <circle r="67" fill="none" stroke={SAND} strokeWidth="1.8" />
        <circle cx="-10" cy="-8" r="46" fill="#052A30" opacity="0.12" />
      </Cyl>
      <Cyl x={14} y={18} z={72} r={44} h={5} mat="white">
        <circle r="34" fill="#E4EBE8" />
      </Cyl>
      <Cyl x={14} y={18} z={77} r={22} h={7} mat="sun">
        <circle cx="-7" cy="-7" r="4.5" fill="#1C6871" />
        <circle cx="8" cy="-3" r="4.5" fill="#1C6871" />
        <circle cx="-2" cy="9" r="4.5" fill="#1C6871" />
      </Cyl>
      {/* La campana se levanta y deja ver el plato */}
      <Layer lift={64}>
        <Dome x={14} y={18} z={77} r={35} h={36} mat="teal" />
        <Ball x={14} y={18} z={119} r={6} />
      </Layer>
      <Slab x={52} y={76} z={72} w={34} d={4} h={42} r={0} mat="white" />
      <Face plane="left" x={35} y={78} z={114}>
        <Qr x={6.5} y={6} s={3} />
        <rect x="6.5" y="31" width="21" height="5" rx="2.5" fill={SUN} />
      </Face>
    </>
  );
}

function Bodega() {
  // El local se ve por dentro cuando sube el techo: piso, paredes y estantes con mercadería.
  const inner = { x0: -75, x1: 75, y0: -63, y1: 23, top: 122, floor: 70 };
  const quad = (points: [number, number, number][]) => `M${points.map((p) => iso(...p)).join("L")}Z`;
  return (
    <>
      <Base />
      <Slab x={0} y={-14} z={20} w={184} d={124} h={10} r={6} mat="cream" />
      <Slab x={0} y={-20} z={30} w={164} d={100} h={92} r={3} mat="cream" />
      <clipPath id="iso-bodega">
        <path d={quad([[inner.x0, inner.y0, inner.top], [inner.x1, inner.y0, inner.top], [inner.x1, inner.y1, inner.top], [inner.x0, inner.y1, inner.top]])} />
      </clipPath>
      <g clipPath="url(#iso-bodega)" data-iso-clip="">
        <path d={quad([[inner.x0, inner.y0, inner.floor], [inner.x1, inner.y0, inner.floor], [inner.x1, inner.y1, inner.floor], [inner.x0, inner.y1, inner.floor]])} fill="#C9B68F" />
        <path d={quad([[inner.x0, inner.y0, inner.top], [inner.x1, inner.y0, inner.top], [inner.x1, inner.y0, inner.floor], [inner.x0, inner.y0, inner.floor]])} fill="#17616B" />
        <path d={quad([[inner.x0, inner.y1, inner.top], [inner.x0, inner.y0, inner.top], [inner.x0, inner.y0, inner.floor], [inner.x0, inner.y1, inner.floor]])} fill="#0F4A53" />
        {[-58, -30, -2, 26, 54].map((x, i) => (
          <Box key={x} x={x} y={-50} z={70} s={24} h={i % 2 ? 30 : 40} mat={i % 2 ? "sun" : "cream"} />
        ))}
        {[-46, -10, 26].map((x, i) => (
          <Box key={x} x={x} y={-10} z={70} s={26} h={i === 1 ? 34 : 24} mat={i === 1 ? "teal" : "cream"} />
        ))}
      </g>
      <Face plane="left" x={-82} y={30} z={122}>
        <rect x="10" y="34" width="84" height="46" rx="4" fill="#0F4A53" />
        {[0, 1].map((r) => (
          <g key={r}>
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={16 + i * 15.5} y={39 + r * 21} width="10" height="14" rx="2.5" fill={[SUN, "#F3E6CF", MINT][(i + r) % 3]} />
            ))}
            <rect x="12" y={54 + r * 21} width="80" height="3" fill="#D9C7A3" />
          </g>
        ))}
        <rect x="106" y="32" width="42" height="60" rx="4" fill="#1C6871" />
        <circle cx="140" cy="64" r="3" fill={SUN} />
      </Face>
      <Face plane="right" x={82} y={30} z={122}>
        <rect x="20" y="28" width="58" height="36" rx="4" fill="#0F4A53" />
        <path d="M20 46h58M49 28v36" stroke="#D2BC92" strokeWidth="3" />
      </Face>
      <Awning x={-82} y={30} z={118} w={164} />
      <Layer lift={70} guides={[[-86, 34, 122], [86, 34, 122], [86, -74, 122]]}>
        <Slab x={0} y={-20} z={122} w={176} d={112} h={12} r={6} mat="teal" />
        <Slab x={0} y={12} z={134} w={122} d={12} h={36} r={4} mat="sun" />
        <Face plane="left" x={-61} y={18} z={170}>
          <path d="M24 11h8l5 14h18l5-11H35" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="40" cy="30" r="3" fill={INK} />
          <circle cx="52" cy="30" r="3" fill={INK} />
          <Lines x={70} y={13} widths={[34, 24]} gap={11} h={5} color={INK} />
        </Face>
      </Layer>
    </>
  );
}

function Fabricacion() {
  const piece = (x: number, y: number, w: number, d: number, mat: Material, label: string) => (
    <>
      <Slab x={x + w / 2 - 95} y={y + d / 2 - 95} z={34} w={w - 3} d={d - 3} h={12} r={3} mat={mat} />
      <Face plane="top" x={x - 95} y={y - 95} z={46}>
        <path d={`M12 ${d - 14}h${w - 27}M12 ${d - 18}v8M${w - 15} ${d - 18}v8`} stroke={INK} strokeWidth="2" fill="none" opacity="0.55" />
        <text x={(w - 3) / 2} y={d - 21} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK} opacity="0.75" fontFamily="inherit">
          {label}
        </text>
      </Face>
    </>
  );
  return (
    <>
      <Base />
      <Slab z={20} w={190} d={190} h={14} r={6} mat="deep" />
      <Face plane="top" x={-95} y={-95} z={34}>
        <path d="M112 0v190M0 82h190M52 82v108" stroke={SUN} strokeWidth="2" strokeDasharray="6 5" fill="none" />
      </Face>
      {/* La plancha ya cortada: cada pieza se aparta hacia su lado y vuelve a encajar */}
      <Layer lift={24} move={[-12, -12]} order={1}>{piece(0, 0, 112, 82, "cream", "110 × 80")}</Layer>
      <Layer lift={24} move={[14, -12]} order={1}>{piece(112, 0, 78, 82, "sun", "78 × 80")}</Layer>
      <Layer lift={24} move={[-16, 12]} order={1}>{piece(0, 82, 52, 108, "teal", "52")}</Layer>
      <Layer lift={24} move={[-1, 14]} order={1}>{piece(52, 82, 60, 108, "white", "60")}</Layer>
      <Layer lift={24} move={[16, 14]} order={1}>{piece(112, 82, 78, 108, "cream", "78 × 105")}</Layer>
      <Layer lift={86}>
        <Slab x={0} y={-13} z={46} w={190} d={22} h={5} r={3} mat="sun" />
        <Face plane="top" x={-95} y={-24} z={51}>
          {Array.from({ length: 18 }, (_, i) => (
            <rect key={i} x={4 + i * 10.6} width="1.8" height={i % 5 === 0 ? 13 : 8} fill={INK} />
          ))}
        </Face>
      </Layer>
    </>
  );
}

function Barberia() {
  const [cx, cy] = iso(-48, -34, 146);
  return (
    <>
      <Base />
      <Cyl x={-48} y={-34} z={20} r={34} h={14} mat="deep" />
      <Cyl x={-48} y={-34} z={34} r={25} h={112} mat="cream" />
      <clipPath id="iso-poste">
        <path d={`M${cx - 30.6} ${cy}v112a30.6 17.7 0 0 0 61.2 0v-112a30.6 17.7 0 0 1-61.2 0Z`} />
      </clipPath>
      {/* Las franjas suben sin parar, como en un poste de barbería */}
      <g clipPath="url(#iso-poste)">
        <g className="iso-stripes">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${cx - 34} ${cy - 50 + i * 30}l68 34v13l-68-34Z`} fill={i % 2 ? SUN : "#1C6871"} />
          ))}
        </g>
        <rect x={cx + 10} y={cy} width="22" height="140" fill="#052A30" opacity="0.14" />
      </g>
      <Cyl x={-48} y={-34} z={146} r={32} h={12} mat="deep" />
      <Ball x={-48} y={-34} z={176} r={20} />
      <Shade x={46} y={30} w={104} d={126} z={20} order={1} />
      <Layer lift={18} order={1} guides={[[-3, 90, 20], [95, 90, 20], [95, -30, 20]]}>
        <Slab x={46} y={30} z={20} w={104} d={126} h={12} r={14} mat="white" />
        <Face plane="top" x={-6} y={-33} z={32}>
          <path d="M0 14A14 14 0 0 1 14 0h76a14 14 0 0 1 14 14v14H0Z" fill={INK} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="9" y={37 + i * 29} width="86" height="23" rx="7" fill={i === 1 ? "#FFF0BE" : "#E7F0EE"} />
              <Lines x={36} y={47 + i * 29} widths={[48 - i * 7]} h={4} color="#1C6871" />
              <circle cx="22" cy={48.5 + i * 29} r="7" fill={i === 1 ? "#F5DB8E" : MINT} />
            </g>
          ))}
        </Face>
      </Layer>
      {/* La cita queda confirmada en su fila */}
      <Layer lift={78} guides={[[16, 44.5, 32]]}>
        <Cyl x={16} y={44.5} z={32} r={12} h={7}>
          <Check s={0.65} />
        </Cyl>
      </Layer>
    </>
  );
}

const Pawn = ({ x, y, z, mat }: { x: number; y: number; z: number; mat: Material }) => (
  <>
    <Cyl x={x} y={y} z={z} r={17} h={7} mat={mat} />
    <Cyl x={x} y={y} z={z + 7} r={11} h={24} mat={mat} />
    <Ball x={x} y={y} z={z + 46} r={16} mat={mat} />
  </>
);

function Aliados() {
  const spot = (x: number, y: number, delay: number, who: Material) => (
    <Layer lift={22} delay={delay} guides={[[x - 25, y + 25, 20], [x + 25, y + 25, 20], [x + 25, y - 25, 20]]}>
      <Slab x={x} y={y} z={20} w={54} d={54} h={12} r={14} mat="cream" />
      <Pawn x={x} y={y} z={32} mat={who} />
    </Layer>
  );
  return (
    <>
      <Base />
      {/* Lo que paga cada cliente fluye hacia el aliado, que está al centro */}
      <Face plane="top" x={0} y={0} z={20}>
        {["M-72-72 0 0", "M72-72 0 0", "M-72 72 0 0"].map((d) => (
          <path key={d} d={d} fill="none" stroke={SUN} strokeWidth="5" strokeLinecap="round" strokeDasharray="1 11" className="iso-flow" />
        ))}
      </Face>
      {spot(-74, -74, 0, "teal")}
      {spot(74, -74, 0.4, "deep")}
      {spot(-74, 74, 0.8, "deep")}
      <Slab z={20} w={84} d={84} h={26} r={18} mat="sun" />
      <Pawn x={0} y={0} z={46} mat="cream" />
    </>
  );
}

function Precios() {
  // Cada columna crece y su moneda cae encima; se dibujan de atrás hacia adelante.
  const step = (x: number, h: number, lift: number, coins: number, delay: number, mat: Material) => (
    <>
      <Layer lift={lift} order={1} delay={delay} guides={[[x - 26, 40, 20], [x + 26, 40, 20], [x + 26, -40, 20]]}>
        <Slab x={x} z={20} w={56} d={84} h={h} r={10} mat={mat} />
      </Layer>
      <Layer lift={lift + 34} delay={delay}>
        {Array.from({ length: coins }, (_, i) => (
          <Cyl key={i} x={x} y={0} z={20 + h + i * 9} r={19} h={8} />
        ))}
      </Layer>
    </>
  );
  return (
    <>
      <Base />
      {step(-66, 34, 8, 1, 0, "cream")}
      {step(0, 64, 14, 2, 0.35, "teal")}
      {step(66, 96, 20, 3, 0.7, "cream")}
    </>
  );
}

/** Un plan a la medida: piezas distintas que encajan sobre la misma base. */
function Medida() {
  const tile = (x: number, y: number, lift: number, delay: number, mat: Material, h: number) => (
    <Layer lift={lift} delay={delay} guides={[[x - 39, y + 39, 20], [x + 39, y + 39, 20], [x + 39, y - 39, 20]]}>
      <Slab x={x} y={y} z={20} w={82} d={82} h={h} r={16} mat={mat} />
      <Cyl x={x} y={y} z={20 + h} r={17} h={9} mat={mat} />
    </Layer>
  );
  return (
    <>
      <Base />
      {tile(-46, -46, 84, 0, "teal", 34)}
      {tile(46, -46, 60, 0.35, "sun", 34)}
      {tile(-46, 46, 42, 0.7, "cream", 34)}
      {tile(46, 46, 24, 1.05, "deep", 34)}
    </>
  );
}

/** `top`: hasta dónde llega el dibujo hacia arriba, con sus capas separadas. */
export const SCENES = {
  erp: { draw: Erp, top: -318, alt: "Un sistema en capas que se separan y se acoplan: ventas, inventario con reportes y la nube de Createam" },
  "punto-de-venta": { draw: PuntoDeVenta, top: -245, alt: "Caja registradora con pantalla de ventas y un ticket" },
  "facturacion-electronica": { draw: Facturacion, top: -205, alt: "Comprobantes electrónicos con código QR y sello de aceptado" },
  "guias-de-remision": { draw: Guias, top: -245, alt: "Camión de reparto con cajas y su guía de remisión" },
  inventario: { draw: Inventario, top: -280, alt: "Cajas apiladas sobre una paleta de almacén" },
  contabilidad: { draw: Contabilidad, top: -225, alt: "Libro contable en capas y una pila de monedas" },
  crm: { draw: Crm, top: -235, alt: "Celular con una conversación y globos de chat" },
  "ordenes-de-servicio": { draw: Servicio, top: -245, alt: "Orden de servicio con su lista de tareas y dos engranajes que giran" },
  catalogo: { draw: Catalogo, top: -275, alt: "Tienda online en un celular con toldo y una bolsa de compra" },
  onturn: { draw: Agenda, top: -170, alt: "Calendario con reservas que caen en su casilla" },
  restaurantes: { draw: Restaurante, top: -235, alt: "Mesa servida con carta QR y, atrás, la pantalla de cocina" },
  "bodegas-y-minimarkets": { draw: Bodega, top: -255, alt: "Bodega con toldo y letrero: el techo sube y se ven los estantes" },
  "fabricacion-a-medida": { draw: Fabricacion, top: -205, alt: "Plancha cortada en piezas a medida con una regla" },
  "barberias-salones-y-spas": { draw: Barberia, top: -245, alt: "Poste de barbería y una agenda con citas" },
  aliados: { draw: Aliados, top: -190, alt: "Una persona al centro conectada con sus clientes" },
  precios: { draw: Precios, top: -205, alt: "Tres niveles de plan con monedas" },
  medida: { draw: Medida, top: -205, alt: "Piezas que encajan sobre una misma base" },
} as const;

export type SceneName = keyof typeof SCENES;

export function hasScene(name: string): name is SceneName {
  return name in SCENES;
}
