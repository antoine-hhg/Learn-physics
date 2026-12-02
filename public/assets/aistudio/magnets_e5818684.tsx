import { useMemo } from "react";
import { Arrow, C, Head, MagnetBody, PolyArrow, Svg, T, pathD } from "./common";
import type { Pt } from "./common";
import { makeLoops, pointAtFraction, traceLine } from "../lib/field";
import type { Bounds, Loop, P } from "../lib/field";

type Seed = { x: number; y: number };

function FieldLines({
  loops,
  ox,
  oy,
  seeds,
  bounds,
  bad,
  fractions = [0, 0.5],
  color = C.field,
  w = 1.4,
  keepOpen = true,
}: {
  loops: Loop[];
  ox: number;
  oy: number;
  seeds: Seed[];
  bounds: Bounds;
  bad?: (p: P) => boolean;
  fractions?: number[];
  color?: string;
  w?: number;
  keepOpen?: boolean;
}) {
  const lines = useMemo(() => seeds.map((s) => traceLine(loops, s.x, s.y, bounds)), []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <g>
      {lines.map((l, i) => {
        if (!keepOpen && !l.closed) return null;
        const scr: Pt[] = l.pts.map((p) => ({ x: ox + p.x, y: oy - p.y }));
        return (
          <g key={i}>
            <path d={pathD(scr)} fill="none" stroke={color} strokeWidth={w} strokeLinejoin="round" />
            {fractions.map((f, j) => {
              const a = pointAtFraction(l.pts, f, bad);
              if (!a) return null;
              return <Head key={j} x={ox + a.p.x} y={oy - a.p.y} dx={a.dx} dy={-a.dy} size={9} color={color} />;
            })}
          </g>
        );
      })}
    </g>
  );
}

/* ---------------------------------------------------------------- Abb.: Stabmagnet */
export function FigStabmagnet() {
  const W = 700;
  const H = 380;
  const ox = 350;
  const oy = 190;
  const L = 100; // halbe Länge
  const R = 27; // halbe Höhe
  const loops = useMemo(() => makeLoops(-L, L, R, 22, -1), []);
  const seeds = useMemo(() => [-0.97, -0.92, -0.86, -0.79, -0.7, -0.55, 0.55, 0.7, 0.79, 0.86, 0.92, 0.97].map((k) => ({ x: 0, y: k * R })), []);
  const bounds: Bounds = { x0: -345, x1: 345, y0: -186, y1: 186 };
  const inside = (p: P) => Math.abs(p.x) < L + 6 && Math.abs(p.y) < R + 6;
  return (
    <Svg w={W} h={H} label="Feldlinien eines Stabmagneten">
      <MagnetBody x={ox - L} y={oy - R} w={2 * L} h={2 * R} nLeft fs={22} />
      <FieldLines loops={loops} ox={ox} oy={oy} seeds={seeds} bounds={bounds} bad={inside} keepOpen={false} />
      <T x={ox - L / 2} y={H - 14} s={12} c={C.red} b>
        Nordpol
      </T>
      <T x={ox + L / 2} y={H - 14} s={12} c={C.green} b>
        Südpol
      </T>
      <T x={20} y={24} a="start" s={12} c={C.grey}>
        Außerhalb: von Nord nach Süd
      </T>
      <T x={20} y={40} a="start" s={12} c={C.grey}>
        Innerhalb: von Süd nach Nord
      </T>
      <T x={W - 20} y={24} a="end" s={12} c={C.grey}>
        Geschlossene Linien, die sich nie schneiden
      </T>
    </Svg>
  );
}

/* ---------------------------------------------------------------- Abb.: Hufeisenmagnet */
function bez(p0: Pt, p1: Pt, p2: Pt, p3: Pt, n = 24): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const u = 1 - t;
    out.push({
      x: u * u * u * p0.x + 3 * u * u * t * p1.x + 3 * u * t * t * p2.x + t * t * t * p3.x,
      y: u * u * u * p0.y + 3 * u * u * t * p1.y + 3 * u * t * t * p2.y + t * t * t * p3.y,
    });
  }
  return out;
}

export function FigHufeisen() {
  const W = 700;
  const H = 330;
  const xs = [190, 220, 250, 280, 310, 340, 370];
  const yTop = 121;
  const yBot = 199;
  return (
    <Svg w={W} h={H} label="Hufeisenmagnet mit homogenem Feld im Luftspalt">
      {/* Magnet: oberer Schenkel rot, unterer grün */}
      <path d="M420 70 H124 A24 24 0 0 0 100 94 V160 H150 V120 H420 Z" fill={C.redL} stroke={C.ink} strokeWidth={1.8} strokeLinejoin="round" />
      <path d="M420 250 H124 A24 24 0 0 1 100 226 V160 H150 V200 H420 Z" fill={C.greenL} stroke={C.ink} strokeWidth={1.8} strokeLinejoin="round" />
      <T x={300} y={103} s={22} c={C.red} b>
        N
      </T>
      <T x={300} y={233} s={22} c={C.green} b>
        S
      </T>

      {/* homogene Feldlinien */}
      {xs.map((x) => (
        <Arrow key={x} x1={x} y1={yTop} x2={x} y2={yBot - 1} color={C.field} w={1.5} head={9} />
      ))}
      {/* Streufeld am offenen Ende */}
      <PolyArrow pts={bez({ x: 386, y: yTop }, { x: 420, y: 130 }, { x: 420, y: 190 }, { x: 386, y: yBot - 1 })} color={C.field} w={1.4} head={9} />
      <PolyArrow pts={bez({ x: 406, y: yTop }, { x: 466, y: 128 }, { x: 466, y: 192 }, { x: 406, y: yBot - 1 })} color={C.field} w={1.4} head={9} />

      {/* Bemaßung gleicher Abstand */}
      <Arrow x1={265} y1={160} x2={251} y2={160} color={C.grey} w={1} head={6} />
      <Arrow x1={265} y1={160} x2={279} y2={160} color={C.grey} w={1} head={6} />
      <Arrow x1={295} y1={160} x2={281} y2={160} color={C.grey} w={1} head={6} />
      <Arrow x1={295} y1={160} x2={309} y2={160} color={C.grey} w={1} head={6} />
      <T x={265} y={152} s={11} c={C.grey} i>
        a
      </T>
      <T x={295} y={152} s={11} c={C.grey} i>
        a
      </T>
      <T x={205} y={153} s={14} c={C.field} b i>
        B
      </T>

      {/* Beschriftung */}
      <line x1={498} y1={160} x2={472} y2={160} stroke={C.grey} strokeWidth={1} />
      <T x={504} y={157} a="start" s={12} c={C.grey}>
        Streufeld
      </T>
      <T x={504} y={172} a="start" s={12} c={C.grey}>
        (nicht homogen)
      </T>
      <T x={280} y={282} s={12} c={C.ink} b>
        Homogenes Feld im Luftspalt
      </T>
      <T x={280} y={299} s={12} c={C.grey}>
        parallele Feldlinien, überall gleicher Abstand a, überall gleiche Kraftwirkung
      </T>
    </Svg>
  );
}

/* ---------------------------------------------------------------- Abb.: Superposition */
export function FigSuperposition() {
  const W = 720;
  const H = 600;
  const R = 20;
  const len = 130;
  const gap = 70;
  const ox = W / 2;
  const bounds: Bounds = { x0: -350, x1: 350, y0: -128, y1: 128 };
  const A = [-(gap / 2 + len), -gap / 2];
  const B = [gap / 2, gap / 2 + len];
  const attract = useMemo(() => [...makeLoops(A[0], A[1], R, 14, -1), ...makeLoops(B[0], B[1], R, 14, -1)], []); // eslint-disable-line react-hooks/exhaustive-deps
  const repel = useMemo(() => [...makeLoops(A[0], A[1], R, 14, +1), ...makeLoops(B[0], B[1], R, 14, -1)], []); // eslint-disable-line react-hooks/exhaustive-deps
  const seedsA = useMemo(() => [-0.9, -0.62, -0.32, 0, 0.32, 0.62, 0.9].map((k) => ({ x: (A[0] + A[1]) / 2, y: k * R })), []); // eslint-disable-line react-hooks/exhaustive-deps
  const seedsR = useMemo(
    () => [
      ...[-0.9, -0.62, -0.32, 0.32, 0.62, 0.9].map((k) => ({ x: (A[0] + A[1]) / 2, y: k * R })),
      ...[-0.9, -0.62, -0.32, 0.32, 0.62, 0.9].map((k) => ({ x: (B[0] + B[1]) / 2, y: k * R })),
    ],
    [] // eslint-disable-line react-hooks/exhaustive-deps
  );
  const inMag = (p: P) =>
    (p.x > A[0] - 6 && p.x < A[1] + 6 && Math.abs(p.y) < R + 8) || (p.x > B[0] - 6 && p.x < B[1] + 6 && Math.abs(p.y) < R + 8);
  const oy1 = 164;
  const oy2 = 466;
  return (
    <Svg w={W} h={H} label="Superposition: Anziehung und Abstoßung zweier Magnete">
      <rect x={ox - 350} y={oy1 - 128} width={700} height={256} fill="none" stroke={C.mid} strokeWidth={1} />
      <rect x={ox - 350} y={oy2 - 128} width={700} height={256} fill="none" stroke={C.mid} strokeWidth={1} />
      <T x={10} y={24} a="start" s={13} b>
        (a) Anziehung: ungleichnamige Pole gegenüber (S – N)
      </T>
      <FieldLines loops={attract} ox={ox} oy={oy1} seeds={seedsA} bounds={{ ...bounds }} bad={inMag} fractions={[0.5]} w={1.3} />
      <MagnetBody x={ox + A[0]} y={oy1 - R} w={len} h={2 * R} nLeft />
      <MagnetBody x={ox + B[0]} y={oy1 - R} w={len} h={2 * R} nLeft />
      <Arrow x1={ox - 70} y1={oy1 + 78} x2={ox - 6} y2={oy1 + 78} color={C.red} w={2.4} head={10} />
      <Arrow x1={ox + 70} y1={oy1 + 78} x2={ox + 6} y2={oy1 + 78} color={C.red} w={2.4} head={10} />
      <T x={ox} y={oy1 + 100} s={12} c={C.red} b>
        Kräfte aufeinander zu
      </T>

      <T x={10} y={326} a="start" s={13} b>
        (b) Abstoßung: gleichnamige Pole gegenüber (N – N)
      </T>
      <FieldLines loops={repel} ox={ox} oy={oy2} seeds={seedsR} bounds={{ ...bounds }} bad={inMag} fractions={[0.5]} w={1.3} />
      <MagnetBody x={ox + A[0]} y={oy2 - R} w={len} h={2 * R} nLeft={false} />
      <MagnetBody x={ox + B[0]} y={oy2 - R} w={len} h={2 * R} nLeft />
      <Arrow x1={ox - 6} y1={oy2 + 78} x2={ox - 70} y2={oy2 + 78} color={C.red} w={2.4} head={10} />
      <Arrow x1={ox + 6} y1={oy2 + 78} x2={ox + 70} y2={oy2 + 78} color={C.red} w={2.4} head={10} />
      <T x={ox} y={oy2 + 100} s={12} c={C.red} b>
        Kräfte voneinander weg
      </T>
    </Svg>
  );
}
