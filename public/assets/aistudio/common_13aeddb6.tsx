import type { ReactNode } from "react";

export const FONT = "Arial, Helvetica, sans-serif";

export const C = {
  ink: "#1a1a1a",
  grey: "#6b6b6b",
  mid: "#9a9a9a",
  light: "#d9d9d9",
  pale: "#f0f0f0",
  red: "#c0392b",
  redL: "#f3c9c4",
  green: "#2e8b57",
  greenL: "#c3e5d0",
  blue: "#1f5fa8",
  blueL: "#c5daf1",
  orange: "#d9822b",
  orangeL: "#f8dcbd",
  field: "#1f3a5f",
  copper: "#c98a52",
  copperL: "#e2b88f",
  skin: "#f3d9c2",
  skinS: "#8c6a4f",
};

export function Svg({
  w,
  h,
  label,
  children,
}: {
  w: number;
  h: number;
  label: string;
  children: ReactNode;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      fontFamily={FONT}
      fontSize={12}
      role="img"
      aria-label={label}
      style={{ maxWidth: "100%", height: "auto", display: "block", margin: "0 auto" }}
    >
      <rect x={0} y={0} width={w} height={h} fill="#ffffff" />
      {children}
    </svg>
  );
}

type TProps = {
  x: number;
  y: number;
  children: ReactNode;
  s?: number;
  a?: "start" | "middle" | "end";
  c?: string;
  b?: boolean;
  i?: boolean;
  r?: number;
};

export function T({ x, y, children, s = 12, a = "middle", c = C.ink, b = false, i = false, r }: TProps) {
  return (
    <text
      x={x}
      y={y}
      fontSize={s}
      textAnchor={a}
      fill={c}
      fontWeight={b ? 700 : 400}
      fontStyle={i ? "italic" : "normal"}
      transform={r ? `rotate(${r} ${x} ${y})` : undefined}
    >
      {children}
    </text>
  );
}

/** Index (tiefgestellt) innerhalb eines <text>/<T> */
export function Sub({ children }: { children: ReactNode }) {
  return (
    <>
      <tspan dy={3} fontSize="75%">
        {children}
      </tspan>
      <tspan dy={-3}>{"\u200b"}</tspan>
    </>
  );
}

/** Hochgestellt innerhalb eines <text>/<T> */
export function Sup({ children }: { children: ReactNode }) {
  return (
    <>
      <tspan dy={-5} fontSize="75%">
        {children}
      </tspan>
      <tspan dy={5}>{"\u200b"}</tspan>
    </>
  );
}

export function Head({
  x,
  y,
  dx,
  dy,
  size = 9,
  color = C.ink,
}: {
  x: number;
  y: number;
  dx: number;
  dy: number;
  size?: number;
  color?: string;
}) {
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L;
  const uy = dy / L;
  const bx = x - ux * size;
  const by = y - uy * size;
  const w = size * 0.36;
  const p = `${x.toFixed(2)},${y.toFixed(2)} ${(bx - uy * w).toFixed(2)},${(by + ux * w).toFixed(2)} ${(bx + uy * w).toFixed(2)},${(by - ux * w).toFixed(2)}`;
  return <polygon points={p} fill={color} />;
}

export function Arrow({
  x1,
  y1,
  x2,
  y2,
  color = C.ink,
  w = 1.6,
  head = 9,
  dash,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color?: string;
  w?: number;
  head?: number;
  dash?: string;
}) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const L = Math.hypot(dx, dy) || 1;
  const ex = x2 - (dx / L) * head * 0.7;
  const ey = y2 - (dy / L) * head * 0.7;
  return (
    <g>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeDasharray={dash} />
      <Head x={x2} y={y2} dx={dx} dy={dy} size={head} color={color} />
    </g>
  );
}

export type Pt = { x: number; y: number };

export function pathD(pts: Pt[]): string {
  return pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
}

/** Polylinie mit Pfeilspitze am Ende */
export function PolyArrow({
  pts,
  color = C.ink,
  w = 1.6,
  head = 9,
}: {
  pts: Pt[];
  color?: string;
  w?: number;
  head?: number;
}) {
  const n = pts.length;
  const a = pts[n - 1];
  let k = n - 2;
  while (k > 0 && Math.hypot(a.x - pts[k].x, a.y - pts[k].y) < head * 0.8) k--;
  const b = pts[k];
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const L = Math.hypot(dx, dy) || 1;
  const cut = [...pts.slice(0, k + 1), { x: a.x - (dx / L) * head * 0.7, y: a.y - (dy / L) * head * 0.7 }];
  return (
    <g>
      <path d={pathD(cut)} fill="none" stroke={color} strokeWidth={w} strokeLinejoin="round" />
      <Head x={a.x} y={a.y} dx={dx} dy={dy} size={head} color={color} />
    </g>
  );
}

/** Kreisbogen als Punktliste; Winkel in Grad (SVG-Richtung: positiv = im Uhrzeigersinn) */
export function arcPts(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, step = 3): Pt[] {
  const out: Pt[] = [];
  const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / step));
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    out.push({ x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) });
  }
  return out;
}

/** Strom aus der Zeichenebene heraus (Punkt) */
export function DotSym({ x, y, r = 9, stroke = C.ink, fill = "#fff" }: { x: number; y: number; r?: number; stroke?: string; fill?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={1.6} />
      <circle cx={x} cy={y} r={r * 0.28} fill={stroke} />
    </g>
  );
}

/** Strom in die Zeichenebene hinein (Kreuz) */
export function CrossSym({ x, y, r = 9, stroke = C.ink, fill = "#fff" }: { x: number; y: number; r?: number; stroke?: string; fill?: string }) {
  const d = r * 0.62;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={1.6} />
      <line x1={x - d} y1={y - d} x2={x + d} y2={y + d} stroke={stroke} strokeWidth={1.6} />
      <line x1={x - d} y1={y + d} x2={x + d} y2={y - d} stroke={stroke} strokeWidth={1.6} />
    </g>
  );
}

/** Stabmagnet-Körper (Nord links oder rechts) */
export function MagnetBody({
  x,
  y,
  w,
  h,
  nLeft = true,
  fs = 18,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  nLeft?: boolean;
  fs?: number;
}) {
  const left = nLeft ? "N" : "S";
  const right = nLeft ? "S" : "N";
  const lc = nLeft ? C.redL : C.greenL;
  const rc = nLeft ? C.greenL : C.redL;
  const lt = nLeft ? C.red : C.green;
  const rt = nLeft ? C.green : C.red;
  return (
    <g>
      <rect x={x} y={y} width={w / 2} height={h} fill={lc} stroke={C.ink} strokeWidth={1.6} />
      <rect x={x + w / 2} y={y} width={w / 2} height={h} fill={rc} stroke={C.ink} strokeWidth={1.6} />
      <text x={x + w / 4} y={y + h / 2 + fs * 0.35} fontSize={fs} fontWeight={700} textAnchor="middle" fill={lt}>
        {left}
      </text>
      <text x={x + (3 * w) / 4} y={y + h / 2 + fs * 0.35} fontSize={fs} fontWeight={700} textAnchor="middle" fill={rt}>
        {right}
      </text>
    </g>
  );
}

/** Batteriesymbol: lange Platte = Pluspol. Liegt waagerecht, Plus links oder rechts. */
export function Battery({ cx, cy, plusLeft = true, label }: { cx: number; cy: number; plusLeft?: boolean; label?: string }) {
  const lx = plusLeft ? cx - 9 : cx + 9;
  const sx = plusLeft ? cx + 9 : cx - 9;
  return (
    <g>
      <line x1={lx} y1={cy - 16} x2={lx} y2={cy + 16} stroke={C.ink} strokeWidth={2.2} />
      <line x1={sx} y1={cy - 9} x2={sx} y2={cy + 9} stroke={C.ink} strokeWidth={4} />
      <text x={lx + (plusLeft ? -8 : 8)} y={cy - 20} fontSize={15} fontWeight={700} textAnchor="middle" fill={C.red}>
        +
      </text>
      <text x={sx + (plusLeft ? 8 : -8)} y={cy - 20} fontSize={17} fontWeight={700} textAnchor="middle" fill={C.blue}>
        {"\u2212"}
      </text>
      {label && (
        <text x={cx} y={cy + 34} fontSize={12} textAnchor="middle" fill={C.grey}>
          {label}
        </text>
      )}
    </g>
  );
}

/** Beschriftungsbuchstabe (a), (b) ... */
export function PanelTag({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return (
    <text x={x} y={y} fontSize={13} fontWeight={700} fill={C.ink}>
      {children}
    </text>
  );
}
