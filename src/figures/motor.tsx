import { Arrow, Battery, C, CrossSym, DotSym, Head, Svg, T, arcPts, pathD } from "./common";
import type { Pt } from "./common";

/* ================================================================ 3D-Ansicht */
const OX = 372;
const OY = 212;
const KX = -0.5;
const KY = 0.5;
const P = (x: number, y: number, z: number): Pt => ({ x: OX + x + KX * z, y: OY - y + KY * z });
const poly = (pts: Pt[]) => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

function hull(points: Pt[]): Pt[] {
  const p = [...points].sort((a, b) => a.x - b.x || a.y - b.y);
  const cross = (o: Pt, a: Pt, b: Pt) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lower: Pt[] = [];
  for (const q of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
    lower.push(q);
  }
  const upper: Pt[] = [];
  for (const q of [...p].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
    upper.push(q);
  }
  lower.pop();
  upper.pop();
  return [...lower, ...upper];
}

function Box({
  x0,
  x1,
  y0,
  y1,
  z0,
  z1,
  front,
  top,
  right,
}: {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  z0: number;
  z1: number;
  front: string;
  top: string;
  right: string;
}) {
  return (
    <g stroke={C.ink} strokeWidth={1.4} strokeLinejoin="round">
      <polygon points={poly([P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1)])} fill={right} />
      <polygon points={poly([P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1)])} fill={top} />
      <polygon points={poly([P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1)])} fill={front} />
    </g>
  );
}

export function FigMotor3D() {
  const W = 720;
  const H = 550;
  const a = 82;
  const phi = (18 * Math.PI) / 180;
  const zb = -60;
  const zf = 44;
  const Lx = -a * Math.cos(phi);
  const Ly = a * Math.sin(phi);
  const Rx = a * Math.cos(phi);
  const Ry = -a * Math.sin(phi);
  const rc = 18;
  const zc0 = 92;
  const zc1 = 130;
  const thA = Math.PI - phi; // Winkel der linken Seite
  const g = (7 * Math.PI) / 180;

  const halfPts = (center: number, z: number) => {
    const out: Pt[] = [P(0, 0, z)];
    const a0 = center - Math.PI / 2 + g;
    const a1 = center + Math.PI / 2 - g;
    for (let i = 0; i <= 14; i++) {
      const t = a0 + ((a1 - a0) * i) / 14;
      out.push(P(rc * Math.cos(t), rc * Math.sin(t), z));
    }
    return out;
  };
  const halfA = hull([...halfPts(thA, zc0), ...halfPts(thA, zc1)]);
  const halfB = hull([...halfPts(thA + Math.PI, zc0), ...halfPts(thA + Math.PI, zc1)]);
  const faceA = halfPts(thA, zc1);
  const faceB = halfPts(thA + Math.PI, zc1);

  const cA = P(rc * Math.cos(thA), rc * Math.sin(thA), zc0);
  const cB = P(rc * Math.cos(thA + Math.PI), rc * Math.sin(thA + Math.PI), zc0);

  const pLb = P(Lx, Ly, zb);
  const pLf = P(Lx, Ly, zf);
  const pRb = P(Rx, Ry, zb);
  const pRf = P(Rx, Ry, zf);
  const pLm = P(Lx, Ly, 0);
  const pRm = P(Rx, Ry, 0);

  const brushZ = (zc0 + zc1) / 2;
  const bR = P(rc, 0, brushZ);
  const bL = P(-rc, 0, brushZ);
  const yBat = 505;
  const batX = P(0, 0, brushZ).x;

  const dirHead = (p0: Pt, p1: Pt, t: number, color: string, size = 11) => {
    const x = p0.x + (p1.x - p0.x) * t;
    const y = p0.y + (p1.y - p0.y) * t;
    return <Head x={x} y={y} dx={p1.x - p0.x} dy={p1.y - p0.y} size={size} color={color} />;
  };

  return (
    <Svg w={W} h={H} label="Elektromotor mit Leiterschleife, Kommutator und Kohlebürsten">
      {/* Pole */}
      <Box x0={-250} x1={-150} y0={-80} y1={80} z0={-70} z1={70} front="#e9a8a0" top="#f5d0cb" right="#d98a80" />
      <Box x0={150} x1={250} y0={-80} y1={80} z0={-70} z1={70} front="#a8d9bb" top="#cfeadb" right="#86c2a0" />
      <T x={P(-200, 0, 70).x} y={P(-200, 0, 70).y + 8} s={24} c={C.red} b>
        N
      </T>
      <T x={P(200, 0, 70).x} y={P(200, 0, 70).y + 8} s={24} c={C.green} b>
        S
      </T>
      <T x={P(-200, 80, 0).x} y={P(-200, 80, 0).y - 40} s={13} c={C.red} b>
        Nordpol
      </T>
      <T x={P(200, 80, 0).x} y={P(200, 80, 0).y - 40} s={13} c={C.green} b>
        Südpol
      </T>

      {/* Magnetfeld B */}
      <Arrow x1={P(-146, 75, -45).x} y1={P(-146, 75, -45).y} x2={P(146, 75, -45).x} y2={P(146, 75, -45).y} color={C.field} w={1.5} />
      <Arrow x1={P(-146, -75, 45).x} y1={P(-146, -75, 45).y} x2={P(146, -75, 45).x} y2={P(146, -75, 45).y} color={C.field} w={1.5} />
      <T x={P(0, 75, -45).x} y={P(0, 75, -45).y - 8} s={14} c={C.field} b i>
        B
      </T>

      {/* Drehachse */}
      <line x1={P(0, 0, -86).x} y1={P(0, 0, -86).y} x2={P(0, 0, zc0).x} y2={P(0, 0, zc0).y} stroke="#777" strokeWidth={5} strokeLinecap="round" />

      {/* Leiterschleife: Fläche */}
      <polygon points={poly([pLb, pLf, pRf, pRb])} fill={C.blueL} fillOpacity={0.45} />
      {/* Leiterschleife: Draht */}
      <g stroke={C.ink} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={`M${pLf.x} ${pLf.y} L${pLb.x} ${pLb.y} L${pRb.x} ${pRb.y} L${pRf.x} ${pRf.y}`} />
        <line x1={pLf.x} y1={pLf.y} x2={cA.x} y2={cA.y} />
        <line x1={pRf.x} y1={pRf.y} x2={cB.x} y2={cB.y} />
      </g>

      {/* Kommutator */}
      <g stroke={C.ink} strokeWidth={1.2} strokeLinejoin="round">
        <polygon points={poly(halfA)} fill={C.copper} />
        <polygon points={poly(halfB)} fill={C.copper} />
        <polygon points={poly(faceA)} fill={C.copperL} />
        <polygon points={poly(faceB)} fill={C.copperL} />
      </g>

      {/* Bürsten */}
      <rect x={bR.x - 1} y={bR.y - 8} width={32} height={16} fill="#4a4a4a" stroke={C.ink} strokeWidth={1.2} />
      <rect x={bL.x - 31} y={bL.y - 8} width={32} height={16} fill="#4a4a4a" stroke={C.ink} strokeWidth={1.2} />
      <path d={`M${bR.x + 31} ${bR.y} H${bR.x + 31} V${yBat} H${batX + 9}`} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <path d={`M${bL.x - 31} ${bL.y} V${yBat} H${batX - 9}`} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <rect x={batX - 11} y={yBat - 18} width={22} height={36} fill="#fff" />
      <Battery cx={batX} cy={yBat} plusLeft={false} />
      <Head x={bR.x + 31} y={(bR.y + yBat) / 2} dx={0} dy={-1} size={11} color={C.blue} />
      <Head x={bL.x - 31} y={(bL.y + yBat) / 2} dx={0} dy={1} size={11} color={C.blue} />

      {/* Stromrichtung in der Schleife */}
      {dirHead(pLb, pLf, 0.5, C.blue)}
      {dirHead(pRf, pRb, 0.5, C.blue)}
      {dirHead(pRb, pLb, 0.5, C.blue)}

      {/* Lorentzkräfte */}
      <Arrow x1={pLm.x} y1={pLm.y - 4} x2={pLm.x} y2={pLm.y - 56} color={C.red} w={3.4} head={13} />
      <Arrow x1={pRm.x} y1={pRm.y + 4} x2={pRm.x} y2={pRm.y + 56} color={C.red} w={3.4} head={13} />
      <T x={pLm.x - 14} y={pLm.y - 36} a="end" s={16} c={C.red} b i>
        F
      </T>
      <T x={pRm.x + 14} y={pRm.y + 40} a="start" s={16} c={C.red} b i>
        F
      </T>

      {/* Beschriftungen */}
      <T x={P(0, 0, -86).x - 6} y={P(0, 0, -86).y - 22} a="end" s={12} c={C.grey}>
        Drehachse
      </T>
      <T x={pRf.x + 40} y={pRf.y + 74} a="start" s={12} c={C.blue} b>
        Leiterschleife
      </T>
      <line x1={pRf.x + 38} y1={pRf.y + 68} x2={pRf.x + 6} y2={pRf.y + 6} stroke={C.blue} strokeWidth={1} />
      <T x={batX} y={bR.y + 52} s={12} c={C.ink} b>
        Kommutator
      </T>
      <line x1={batX} y1={bR.y + 20} x2={batX} y2={bR.y + 40} stroke={C.ink} strokeWidth={1} />
      <T x={bL.x - 40} y={bR.y + 76} a="end" s={12} c={C.ink}>
        Kohlebürste
      </T>
      <T x={bL.x - 40} y={bR.y + 94} a="end" s={15} c={C.blue} b>
        {"\u2212"}
      </T>
      <T x={bR.x + 44} y={bR.y + 76} a="start" s={12} c={C.ink}>
        Kohlebürste
      </T>
      <T x={bR.x + 44} y={bR.y + 94} a="start" s={15} c={C.red} b>
        +
      </T>

      <T x={20} y={H - 6} a="start" s={12} c={C.grey}>
        Linke Seite: Strom zum Betrachter hin, Kraft nach oben. Rechte Seite: Strom vom Betrachter weg, Kraft nach unten.
      </T>
      <T x={20} y={22} a="start" s={12} c={C.grey}>
        Blaue Pfeile: Stromrichtung (technisch)
      </T>
      <T x={20} y={38} a="start" s={12} c={C.grey}>
        Rote Pfeile: Lorentzkraft
      </T>
      <T x={W - 20} y={22} a="end" s={12} c={C.grey}>
        Drehrichtung: im Uhrzeigersinn (von vorn gesehen)
      </T>
    </Svg>
  );
}

/* ================================================================ Phasenbilder (Blick entlang der Achse) */
const R = 48;
const wirePos = (cx: number, cy: number, th: number) => ({ x: cx + R * Math.cos(th), y: cy - R * Math.sin(th) });

function Rotor({ cx, cy, phi, commutator }: { cx: number; cy: number; phi: number; commutator: boolean }) {
  const th = ((180 - phi) * Math.PI) / 180;
  const A = wirePos(cx, cy, th);
  const B = wirePos(cx, cy, th + Math.PI);
  const cosA = Math.cos(th);
  // Stromrichtung: 1 = zum Betrachter (Punkt), -1 = vom Betrachter weg (Kreuz), 0 = kein Strom
  let sA = 1;
  let sB = -1;
  if (commutator) {
    if (Math.abs(cosA) < 0.02) {
      sA = 0;
      sB = 0;
    } else if (cosA > 0) {
      sA = -1;
      sB = 1;
    } else {
      sA = 1;
      sB = -1;
    }
  }
  const tau = sA * (A.x - cx) + sB * (B.x - cx);
  let txt = "Drehmoment im Uhrzeigersinn";
  let tc = C.green;
  if (tau > 1) {
    txt = "Drehmoment entgegen der Drehrichtung";
    tc = C.red;
  } else if (Math.abs(tau) <= 1) {
    txt = "kein Drehmoment (Totpunkt)";
    tc = C.grey;
  }
  const wire = (p: { x: number; y: number }, s: number, col: string, name: string, th2: number) => {
    const lx = p.x + 25 * Math.cos(th2);
    const ly = p.y - 25 * Math.sin(th2);
    return (
      <g>
        {s === 1 && <DotSym x={p.x} y={p.y} r={9} stroke={col} />}
        {s === -1 && <CrossSym x={p.x} y={p.y} r={9} stroke={col} />}
        {s === 0 && <circle cx={p.x} cy={p.y} r={9} fill="#fff" stroke={col} strokeWidth={1.6} />}
        {s !== 0 && <Arrow x1={p.x} y1={p.y + (s === 1 ? -11 : 11)} x2={p.x} y2={p.y + (s === 1 ? -37 : 37)} color={C.red} w={2.6} head={10} />}
        <T x={lx} y={ly + 4} s={13} c={col} b>
          {name}
        </T>
      </g>
    );
  };
  return (
    <g>
      {/* Pole */}
      <rect x={cx - 120} y={cy - 102} width={26} height={204} fill={C.redL} stroke={C.ink} strokeWidth={1.4} />
      <rect x={cx + 94} y={cy - 102} width={26} height={204} fill={C.greenL} stroke={C.ink} strokeWidth={1.4} />
      <T x={cx - 107} y={cy + 6} s={16} c={C.red} b>
        N
      </T>
      <T x={cx + 107} y={cy + 6} s={16} c={C.green} b>
        S
      </T>
      <Arrow x1={cx - 90} y1={cy - 92} x2={cx + 90} y2={cy - 92} color={C.field} w={1.2} head={8} />
      <Arrow x1={cx - 90} y1={cy + 92} x2={cx + 90} y2={cy + 92} color={C.field} w={1.2} head={8} />
      <T x={cx} y={cy - 96} s={11} c={C.field} b i>
        B
      </T>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.light} strokeWidth={1.2} strokeDasharray="3 3" />
      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#777" strokeWidth={3} />
      <circle cx={cx} cy={cy} r={3.5} fill="#555" />
      {wire(A, sA, C.blue, "A", th)}
      {wire(B, sB, C.orange, "B", th + Math.PI)}
      <T x={cx} y={cy + 128} s={12} c={tc} b>
        {txt}
      </T>
    </g>
  );
}

function Ring({ cx, cy, phi }: { cx: number; cy: number; phi: number }) {
  const thA = (180 - phi) * (Math.PI / 180);
  const g = (6 * Math.PI) / 180;
  const rr = 24;
  const arc = (center: number) => {
    const a0 = -(center + Math.PI / 2 - g);
    const a1 = -(center - Math.PI / 2 + g);
    return pathD(arcPts(cx, cy, rr, rr, (a0 * 180) / Math.PI, (a1 * 180) / Math.PI, 3));
  };
  return (
    <g>
      <path d={arc(thA)} fill="none" stroke={C.blue} strokeWidth={10} />
      <path d={arc(thA + Math.PI)} fill="none" stroke={C.orange} strokeWidth={10} />
      <circle cx={cx} cy={cy} r={rr + 5.5} fill="none" stroke={C.ink} strokeWidth={1} />
      <circle cx={cx} cy={cy} r={rr - 5.5} fill="#fff" stroke={C.ink} strokeWidth={1} />
      <rect x={cx + rr + 6} y={cy - 8} width={26} height={16} fill="#4a4a4a" stroke={C.ink} strokeWidth={1.2} />
      <rect x={cx - rr - 32} y={cy - 8} width={26} height={16} fill="#4a4a4a" stroke={C.ink} strokeWidth={1.2} />
      <T x={cx + rr + 46} y={cy + 5} a="start" s={15} c={C.red} b>
        +
      </T>
      <T x={cx - rr - 46} y={cy + 5} a="end" s={17} c={C.blue} b>
        {"\u2212"}
      </T>
    </g>
  );
}

const XS = [127, 380, 633];
const PHASES = [45, 90, 135];
const PH_NAMES = ["vor dem Totpunkt", "Totpunkt", "nach dem Totpunkt"];

export function FigRotorOhne() {
  const W = 760;
  const H = 300;
  return (
    <Svg w={W} h={H} label="Leiterschleife ohne Kommutator in drei Drehstellungen">
      {PHASES.map((ph, i) => (
        <g key={ph}>
          <T x={XS[i]} y={20} s={13} b>
            {`Drehwinkel ${ph}\u00b0`}
          </T>
          <T x={XS[i]} y={36} s={12} c={C.grey}>
            {PH_NAMES[i]}
          </T>
          <Rotor cx={XS[i]} cy={150} phi={ph} commutator={false} />
        </g>
      ))}
      <T x={W / 2} y={H - 8} s={12} c={C.grey}>
        Ohne Kommutator bleibt die Stromrichtung gleich: Nach dem Totpunkt bremst das Drehmoment die Schleife.
      </T>
    </Svg>
  );
}

export function FigRotorMit() {
  const W = 760;
  const H = 440;
  return (
    <Svg w={W} h={H} label="Leiterschleife mit Kommutator in drei Drehstellungen">
      {PHASES.map((ph, i) => (
        <g key={ph}>
          <T x={XS[i]} y={20} s={13} b>
            {`Drehwinkel ${ph}\u00b0`}
          </T>
          <T x={XS[i]} y={36} s={12} c={C.grey}>
            {PH_NAMES[i]}
          </T>
          <Rotor cx={XS[i]} cy={150} phi={ph} commutator />
          <Ring cx={XS[i]} cy={336} phi={ph} />
          <T x={XS[i]} y={392} s={12} c={C.grey}>
            {ph === 90 ? "Bürsten liegen auf der Lücke: I = 0" : "Bürsten berühren je eine Hälfte"}
          </T>
        </g>
      ))}
      <T x={W / 2} y={H - 8} s={12} c={C.grey}>
        Blau = Hälfte und Leiterseite A, orange = Hälfte und Leiterseite B. Die Bürsten (+ rechts, − links) stehen fest.
      </T>
    </Svg>
  );
}
