import { useMemo } from "react";
import { Arrow, Battery, C, CrossSym, DotSym, Head, Svg, T, arcPts, pathD } from "./common";
import type { Pt } from "./common";
import { makeLoops, pointAtFraction, traceLine } from "../lib/field";
import type { Bounds, P } from "../lib/field";

/* ---------------------------------------------------------------- Gerader Leiter */
function Ellipses({ cx, cy, radii }: { cx: number; cy: number; radii: [number, number][] }) {
  const tan = (rx: number, ry: number, a: number) => {
    const r = (a * Math.PI) / 180;
    return { dx: rx * Math.sin(r), dy: -ry * Math.cos(r) };
  };
  return (
    <g>
      {/* hintere Hälften */}
      {radii.map(([rx, ry], i) => (
        <path key={`b${i}`} d={pathD(arcPts(cx, cy, rx, ry, 180, 360, 4))} fill="none" stroke={C.field} strokeWidth={1.6} />
      ))}
      {/* Leiter */}
      <rect x={cx - 4} y={cy - 120} width={8} height={215} fill="#8f8f8f" stroke={C.ink} strokeWidth={1} />
      {/* vordere Hälften */}
      {radii.map(([rx, ry], i) => (
        <path key={`f${i}`} d={pathD(arcPts(cx, cy, rx, ry, 0, 180, 4))} fill="none" stroke={C.field} strokeWidth={1.6} />
      ))}
      {radii.map(([rx, ry], i) => {
        const af = 52;
        const ab = 232;
        const pf = { x: cx + rx * Math.cos((af * Math.PI) / 180), y: cy + ry * Math.sin((af * Math.PI) / 180) };
        const pb = { x: cx + rx * Math.cos((ab * Math.PI) / 180), y: cy + ry * Math.sin((ab * Math.PI) / 180) };
        const tf = tan(rx, ry, af);
        const tb = tan(rx, ry, ab);
        return (
          <g key={`h${i}`}>
            <Head x={pf.x} y={pf.y} dx={tf.dx} dy={tf.dy} size={10} color={C.field} />
            <Head x={pb.x} y={pb.y} dx={tb.dx} dy={tb.dy} size={10} color={C.field} />
          </g>
        );
      })}
    </g>
  );
}

function TopView({ cx, cy, ccw }: { cx: number; cy: number; ccw: boolean }) {
  const radii = [30, 52, 74];
  const a = -42;
  const r = (a * Math.PI) / 180;
  // Tangente: gegen den Uhrzeigersinn = abnehmender SVG-Winkel
  const sgn = ccw ? 1 : -1;
  const tx = sgn * Math.sin(r);
  const ty = -sgn * Math.cos(r);
  return (
    <g>
      {radii.map((R) => (
        <g key={R}>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={C.field} strokeWidth={1.6} />
          <Head x={cx + R * Math.cos(r)} y={cy + R * Math.sin(r)} dx={tx} dy={ty} size={10} color={C.field} />
        </g>
      ))}
      {ccw ? <DotSym x={cx} y={cy} r={10} stroke={C.ink} fill="#d6d6d6" /> : <CrossSym x={cx} y={cy} r={10} stroke={C.ink} fill="#d6d6d6" />}
    </g>
  );
}

export function FigLeiter() {
  const W = 720;
  const H = 360;
  return (
    <Svg w={W} h={H} label="Magnetfeld um einen geraden stromdurchflossenen Leiter">
      <T x={14} y={22} a="start" s={13} b>
        (a) Seitenansicht
      </T>
      <Ellipses
        cx={125}
        cy={200}
        radii={[
          [36, 12],
          [60, 20],
          [86, 28],
        ]}
      />
      <Arrow x1={125} y1={150} x2={125} y2={92} color={C.red} w={2.6} head={12} />
      <T x={140} y={106} a="start" s={15} c={C.red} b i>
        I
      </T>
      <T x={125} y={H - 36} s={12} c={C.grey}>
        Daumen: Stromrichtung
      </T>
      <T x={125} y={H - 20} s={12} c={C.grey}>
        Finger: Richtung der Feldlinien
      </T>

      <line x1={252} y1={14} x2={252} y2={H - 14} stroke={C.light} />
      <T x={266} y={22} a="start" s={13} b>
        (b) Draufsicht, Strom heraus
      </T>
      <TopView cx={380} cy={190} ccw />
      <T x={380} y={H - 52} s={12} c={C.ink}>
        Strom kommt aus der Ebene heraus
      </T>
      <T x={380} y={H - 36} s={12} c={C.ink}>
        (Punkt, Pfeilspitze)
      </T>
      <T x={380} y={H - 20} s={12} c={C.grey}>
        Feldlinien gegen den Uhrzeigersinn
      </T>

      <line x1={492} y1={14} x2={492} y2={H - 14} stroke={C.light} />
      <T x={506} y={22} a="start" s={13} b>
        (c) Draufsicht, Strom hinein
      </T>
      <TopView cx={606} cy={190} ccw={false} />
      <T x={606} y={H - 52} s={12} c={C.ink}>
        Strom fließt in die Ebene hinein
      </T>
      <T x={606} y={H - 36} s={12} c={C.ink}>
        (Kreuz, Pfeilende)
      </T>
      <T x={606} y={H - 20} s={12} c={C.grey}>
        Feldlinien im Uhrzeigersinn
      </T>
    </Svg>
  );
}

/* ---------------------------------------------------------------- Spule */
export function FigSpule() {
  const W = 720;
  const H = 440;
  const ox = 360;
  const oy = 175;
  const R = 34;
  const half = 100;
  const turns = 7;
  const loops = useMemo(() => makeLoops(-half, half, R, 10, -1), []);
  const seeds = useMemo(() => [-0.85, -0.6, -0.35, -0.1, 0.1, 0.35, 0.6, 0.85].map((k) => ({ x: 0, y: k * R })), []);
  const bounds: Bounds = { x0: -330, x1: 330, y0: -150, y1: 150 };
  const lines = useMemo(() => seeds.map((s) => traceLine(loops, s.x, s.y, bounds)), []); // eslint-disable-line react-hooks/exhaustive-deps
  const bad = (p: P) => Math.abs(p.x) < half + 8 && Math.abs(p.y) < R + 10;

  // Schraubenlinie: vorne Strom aufwärts
  const front: Pt[][] = [];
  const back: Pt[][] = [];
  let run: Pt[] = [];
  let curFront: boolean | null = null;
  const n = turns * 72;
  const t0 = -Math.PI / 2;
  for (let i = 0; i <= n; i++) {
    const th = t0 + (i / n) * 2 * Math.PI * turns;
    const x = ox - half + (i / n) * 2 * half;
    const y = oy - R * Math.sin(th);
    const isFront = Math.cos(th) >= 0;
    const p = { x, y };
    if (curFront === null) curFront = isFront;
    if (isFront !== curFront) {
      run.push(p);
      (curFront ? front : back).push(run);
      run = [p];
      curFront = isFront;
    } else run.push(p);
  }
  if (run.length) (curFront ? front : back).push(run);

  const yb = oy + R;
  const yBat = 392;
  const winding = (k: number) => {
    const th = 2 * Math.PI * k; // vorne Mitte (cos = 1)
    const i = ((th - t0) / (2 * Math.PI * turns)) * n;
    const x = ox - half + (i / n) * 2 * half;
    return { x, y: oy - R * Math.sin(th) };
  };

  return (
    <Svg w={W} h={H} label="Feld einer Zylinderspule mit Stromrichtung und Polen">
      {/* Feldlinien */}
      {lines.map((l, i) => {
        const scr = l.pts.map((p) => ({ x: ox + p.x, y: oy - p.y }));
        const a1 = pointAtFraction(l.pts, 0.5, bad);
        const a0 = pointAtFraction(l.pts, 0.0, undefined);
        return (
          <g key={i}>
            <path d={pathD(scr)} fill="none" stroke={C.field} strokeWidth={1.3} />
            {a1 && <Head x={ox + a1.p.x} y={oy - a1.p.y} dx={a1.dx} dy={-a1.dy} size={9} color={C.field} />}
            {a0 && Math.abs(a0.p.y) < R && <Head x={ox + a0.p.x} y={oy - a0.p.y} dx={a0.dx} dy={-a0.dy} size={9} color={C.field} />}
          </g>
        );
      })}

      {/* hintere Windungsteile */}
      {back.map((r, i) => (
        <path key={`b${i}`} d={pathD(r)} fill="none" stroke="#a9a9a9" strokeWidth={2.2} />
      ))}
      {/* vordere Windungsteile */}
      {front.map((r, i) => (
        <path key={`f${i}`} d={pathD(r)} fill="none" stroke={C.ink} strokeWidth={3.2} strokeLinecap="round" />
      ))}
      {/* Stromrichtung vorne: aufwärts */}
      {[2, 5].map((k) => {
        const p = winding(k);
        return <Head key={k} x={p.x + 2} y={p.y - 9} dx={4.5} dy={-34} size={11} color={C.red} />;
      })}

      {/* Zuleitungen */}
      <path d={`M${ox - half} ${yb} V${yBat} H${ox - 9}`} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <path d={`M${ox + half} ${yb} V${yBat} H${ox + 9}`} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <Head x={ox - half} y={yb + 60} dx={0} dy={-1} size={11} color={C.red} />
      <Head x={ox + half} y={yb + 74} dx={0} dy={1} size={11} color={C.red} />
      <Head x={ox - 56} y={yBat} dx={-1} dy={0} size={11} color={C.red} />
      <Head x={ox + 56} y={yBat} dx={-1} dy={0} size={11} color={C.red} />
      <rect x={ox - 9 - 1} y={yBat - 17} width={20} height={34} fill="#fff" />
      <Battery cx={ox} cy={yBat} plusLeft />
      <T x={ox - half - 12} y={yBat - 14} a="end" s={13} c={C.red} b i>
        I
      </T>

      {/* Pole */}
      <circle cx={ox - half - 30} cy={oy - R - 28} r={13} fill="#fff" stroke={C.red} strokeWidth={1.6} />
      <T x={ox - half - 30} y={oy - R - 22} s={16} c={C.red} b>
        N
      </T>
      <circle cx={ox + half + 30} cy={oy - R - 28} r={13} fill="#fff" stroke={C.green} strokeWidth={1.6} />
      <T x={ox + half + 30} y={oy - R - 22} s={16} c={C.green} b>
        S
      </T>

      <T x={14} y={24} a="start" s={12} c={C.grey}>
        Innen: gerade, parallele Linien (homogenes Feld)
      </T>
      <T x={14} y={40} a="start" s={12} c={C.grey}>
        Außen: gebogen wie beim Stabmagneten
      </T>
      <T x={W - 14} y={24} a="end" s={12} c={C.grey}>
        Finger = Stromrichtung
      </T>
      <T x={W - 14} y={40} a="end" s={12} c={C.grey}>
        abgespreizter Daumen = Nordpol
      </T>
      <T x={ox} y={H - 8} s={12} c={C.grey}>
        Stromquelle (lange Platte = Pluspol)
      </T>
    </Svg>
  );
}

export { Arrow };
