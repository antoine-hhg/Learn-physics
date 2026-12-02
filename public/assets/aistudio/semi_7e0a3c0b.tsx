import { Arrow, C, Svg, Sup, T } from "./common";
import type { ReactNode } from "react";

type Spec = { label: string; fill: string; stroke: string; tag?: "+" | "-" };
type BondSpec = { slots: [boolean, boolean]; hole?: boolean };

const OFF = 6;

function Strokes({ x1, y1, x2, y2, spec }: { x1: number; y1: number; x2: number; y2: number; spec: BondSpec }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L;
  const ny = dx / L;
  return (
    <g>
      {spec.slots.map((on, k) => {
        const o = k === 0 ? -OFF : OFF;
        if (!on) return null;
        return <line key={k} x1={x1 + nx * o} y1={y1 + ny * o} x2={x2 + nx * o} y2={y2 + ny * o} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />;
      })}
      {spec.hole &&
        spec.slots.map((on, k) => {
          if (on) return null;
          const o = k === 0 ? -OFF : OFF;
          const mx = (x1 + x2) / 2 + nx * o;
          const my = (y1 + y2) / 2 + ny * o;
          return (
            <g key={`h${k}`}>
              <circle cx={mx} cy={my} r={6.5} fill="#fff" stroke={C.red} strokeWidth={1.6} strokeDasharray="3 2" />
              <text x={mx} y={my + 3.4} fontSize={10} fontWeight={700} textAnchor="middle" fill={C.red}>
                +
              </text>
            </g>
          );
        })}
    </g>
  );
}

function Grid({
  ox,
  oy,
  cols,
  rows,
  sp,
  r,
  atom,
  bond,
}: {
  ox: number;
  oy: number;
  cols: number;
  rows: number;
  sp: number;
  r: number;
  atom: (i: number, j: number) => Spec;
  bond: (i: number, j: number, dir: "h" | "v") => BondSpec;
}) {
  const m = 5;
  const stub = 30;
  const px = (i: number) => ox + i * sp;
  const py = (j: number) => oy + j * sp;
  const items: ReactNode[] = [];
  // horizontale Bindungen
  for (let j = 0; j < rows; j++) {
    for (let i = -1; i < cols; i++) {
      const b = bond(i, j, "h");
      let x1 = px(i) + r + m;
      let x2 = px(i + 1) - r - m;
      if (i === -1) x1 = px(0) - r - m - stub, x2 = px(0) - r - m;
      if (i === cols - 1) x1 = px(cols - 1) + r + m, x2 = px(cols - 1) + r + m + stub;
      items.push(<Strokes key={`h${i}_${j}`} x1={x1} y1={py(j)} x2={x2} y2={py(j)} spec={b} />);
    }
  }
  for (let i = 0; i < cols; i++) {
    for (let j = -1; j < rows; j++) {
      const b = bond(i, j, "v");
      let y1 = py(j) + r + m;
      let y2 = py(j + 1) - r - m;
      if (j === -1) y1 = py(0) - r - m - stub, y2 = py(0) - r - m;
      if (j === rows - 1) y1 = py(rows - 1) + r + m, y2 = py(rows - 1) + r + m + stub;
      items.push(<Strokes key={`v${i}_${j}`} x1={px(i)} y1={y1} x2={px(i)} y2={y2} spec={b} />);
    }
  }
  const atoms: ReactNode[] = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const a = atom(i, j);
      atoms.push(
        <g key={`a${i}_${j}`}>
          <circle cx={px(i)} cy={py(j)} r={r} fill={a.fill} stroke={a.stroke} strokeWidth={1.8} />
          <text x={px(i)} y={py(j) + 5} fontSize={14} fontWeight={700} textAnchor="middle" fill={C.ink}>
            {a.label}
          </text>
          {a.tag && (
            <g>
              <circle cx={px(i) - r * 0.78} cy={py(j) - r * 0.78} r={7.5} fill="#fff" stroke={a.tag === "+" ? C.red : C.blue} strokeWidth={1.4} />
              <text x={px(i) - r * 0.78} y={py(j) - r * 0.78 + 4} fontSize={12} fontWeight={700} textAnchor="middle" fill={a.tag === "+" ? C.red : C.blue}>
                {a.tag === "+" ? "+" : "\u2212"}
              </text>
            </g>
          )}
        </g>
      );
    }
  return (
    <g>
      {items}
      {atoms}
    </g>
  );
}

const FULL: BondSpec = { slots: [true, true] };
const SI: Spec = { label: "Si", fill: "#e6e6e6", stroke: C.ink };

function Electron({ x, y, label = true }: { x: number; y: number; label?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r={7} fill={C.blue} stroke={C.ink} strokeWidth={1} />
      <text x={x} y={y + 3.5} fontSize={11} fontWeight={700} textAnchor="middle" fill="#fff">
        {"\u2212"}
      </text>
      {label && (
        <text x={x} y={y - 12} fontSize={12} fontWeight={700} textAnchor="middle" fill={C.blue}>
          e<Sup>{"\u2212"}</Sup>
        </text>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------- Siliziumgitter mit Loch */
export function FigSilizium() {
  const W = 720;
  const H = 430;
  const sp = 112;
  const ox = 92;
  const oy = 96;
  const hx = ox + 1.5 * sp;
  const hy = oy + 1 * sp;
  return (
    <Svg w={W} h={H} label="Siliziumkristall mit Loch und freiem Elektron">
      <Grid
        ox={ox}
        oy={oy}
        cols={4}
        rows={3}
        sp={sp}
        r={24}
        atom={() => SI}
        bond={(i, j, dir) => (dir === "h" && i === 1 && j === 1 ? { slots: [true, false], hole: true } : FULL)}
      />
      {/* freies Elektron */}
      <Electron x={hx + 4} y={hy - 52} />
      <Arrow x1={hx + 4} y1={hy - 16} x2={hx + 4} y2={hy - 38} color={C.grey} w={1.2} head={8} dash="3 2" />
      <Arrow x1={hx + 14} y1={hy - 52} x2={hx + 52} y2={hy - 52} color={C.blue} w={1.6} head={9} />

      {/* Wärme */}
      {[40, 62, 84].map((y) => (
        <Arrow key={y} x1={500} y1={y} x2={466} y2={y + 14} color={C.red} w={1.8} head={9} />
      ))}
      <T x={508} y={58} a="start" s={13} c={C.red} b>
        Wärmezufuhr
      </T>

      {/* Legende */}
      <g>
        <rect x={496} y={140} width={208} height={206} fill="none" stroke={C.light} />
        <T x={508} y={162} a="start" s={13} b>
          Legende
        </T>
        <circle cx={522} cy={184} r={11} fill="#e6e6e6" stroke={C.ink} strokeWidth={1.6} />
        <T x={542} y={188} a="start" s={12}>
          Si-Atom (4 Valenzel.)
        </T>
        <line x1={512} y1={211} x2={534} y2={211} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
        <T x={542} y={215} a="start" s={12}>
          1 Strich = 1 Elektron
        </T>
        <line x1={512} y1={235} x2={534} y2={235} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={512} y1={247} x2={534} y2={247} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
        <T x={542} y={238} a="start" s={12}>
          2 Striche = Elektro-
        </T>
        <T x={542} y={252} a="start" s={12}>
          nenpaarbindung
        </T>
        <circle cx={522} cy={278} r={6.5} fill="#fff" stroke={C.red} strokeWidth={1.6} strokeDasharray="3 2" />
        <T x={542} y={282} a="start" s={12}>
          Loch (Elektron fehlt)
        </T>
        <Electron x={522} y={314} label={false} />
        <T x={542} y={318} a="start" s={12}>
          freies Elektron
        </T>
      </g>

      <T x={hx} y={hy + 40} s={12} c={C.red} b>
        Loch
      </T>
      <T x={W / 2} y={H - 10} s={12} c={C.grey}>
        Bei Wärmezufuhr reißt eine Bindung auf: Es entstehen ein freies Elektron und ein Loch (Paarbildung).
      </T>
    </Svg>
  );
}

/* ---------------------------------------------------------------- Dotierung */
export function FigDotierung() {
  const W = 760;
  const H = 480;
  const sp = 100;
  const r = 21;
  const oyy = 140;
  const nOx = 100;
  const pOx = 480;
  const P: Spec = { label: "P", fill: C.redL, stroke: C.red, tag: "+" };
  const B: Spec = { label: "B", fill: C.blueL, stroke: C.blue, tag: "-" };
  const d = Math.SQRT1_2;
  return (
    <Svg w={W} h={H} label="n-Dotierung mit Phosphor und p-Dotierung mit Bor">
      <T x={14} y={24} a="start" s={13} b>
        (a) n-Typ: Phosphor (5 Valenzelektronen)
      </T>
      <Grid
        ox={nOx}
        oy={oyy}
        cols={3}
        rows={3}
        sp={sp}
        r={r}
        atom={(i, j) => (i === 1 && j === 1 ? P : SI)}
        bond={() => FULL}
      />
      {/* fünfter Valenzelektron-Strich */}
      <line x1={nOx + sp + (r + 4) * d} y1={oyy + sp - (r + 4) * d} x2={nOx + sp + (r + 20) * d} y2={oyy + sp - (r + 20) * d} stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
      <Electron x={nOx + sp + 50} y={oyy + sp - 50} />
      <Arrow x1={nOx + sp + 60} y1={oyy + sp - 50} x2={nOx + sp + 86} y2={oyy + sp - 50} color={C.blue} w={1.6} head={9} dash="3 2" />

      <T x={nOx + sp} y={H - 70} s={12} b>
        Donator (Elektronenspender)
      </T>
      <T x={nOx + sp} y={H - 54} s={12} c={C.grey}>
        4 Elektronen binden, 1 Elektron ist überschüssig
      </T>
      <T x={nOx + sp} y={H - 38} s={12} c={C.grey}>
        und frei beweglich. Ortsfestes P{"\u207a"}-Ion bleibt zurück.
      </T>
      <T x={nOx + sp} y={H - 18} s={12} c={C.blue} b>
        Hauptladungsträger: Elektronen
      </T>

      <line x1={W / 2} y1={14} x2={W / 2} y2={H - 14} stroke={C.light} />

      <T x={W / 2 + 14} y={24} a="start" s={13} b>
        (b) p-Typ: Bor (3 Valenzelektronen)
      </T>
      <Grid
        ox={pOx}
        oy={oyy}
        cols={3}
        rows={3}
        sp={sp}
        r={r}
        atom={(i, j) => (i === 1 && j === 1 ? B : SI)}
        bond={(i, j, dir) => (dir === "h" && i === 1 && j === 1 ? { slots: [true, false], hole: true } : FULL)}
      />
      <T x={pOx + sp} y={H - 70} s={12} b>
        Akzeptor (Elektronenaufnehmer)
      </T>
      <T x={pOx + sp} y={H - 54} s={12} c={C.grey}>
        Es fehlt 1 Elektron zur vierten Bindung: Loch.
      </T>
      <T x={pOx + sp} y={H - 38} s={12} c={C.grey}>
        Ortsfestes B{"\u207b"}-Ion nimmt ein Elektron auf.
      </T>
      <T x={pOx + sp} y={H - 18} s={12} c={C.red} b>
        Hauptladungsträger: Löcher
      </T>
    </Svg>
  );
}
