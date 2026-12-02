/**
 * Magnetfeld einer Anordnung von Kreisströmen (Ringen) auf einer gemeinsamen Achse (x-Achse).
 * Berechnet wird das Feld in der Ebene z = 0 (Zeichenebene) nach Biot-Savart.
 * Ein Stabmagnet bzw. eine Spule wird als Folge dicht benachbarter Ringströme modelliert.
 * Koordinaten: lokal, x nach rechts, y nach OBEN.
 */
export type Loop = { x: number; r: number; s: number }; // s = Stromsinn (+1: B zeigt in +x)

export type P = { x: number; y: number };

const N_SEG = 36;
const SOFT = 16; // Glättung (px²), verhindert Singularität nahe am Draht
const COS: number[] = [];
const SIN: number[] = [];
for (let i = 0; i < N_SEG; i++) {
  const t = ((i + 0.5) / N_SEG) * 2 * Math.PI;
  COS.push(Math.cos(t));
  SIN.push(Math.sin(t));
}

export function makeLoops(x0: number, x1: number, r: number, n: number, sense: number): Loop[] {
  const out: Loop[] = [];
  for (let i = 0; i < n; i++) {
    out.push({ x: x0 + ((x1 - x0) * (i + 0.5)) / n, r, s: sense });
  }
  return out;
}

export function fieldAt(loops: Loop[], px: number, py: number): [number, number] {
  let bx = 0;
  let by = 0;
  for (const L of loops) {
    const dxp = px - L.x;
    let sx = 0;
    let sy = 0;
    for (let k = 0; k < N_SEG; k++) {
      const c = COS[k];
      const s = SIN[k];
      const ry = py - L.r * c;
      const rz = -L.r * s;
      const d2 = dxp * dxp + ry * ry + rz * rz + SOFT;
      const inv = 1 / (d2 * Math.sqrt(d2));
      sx += (L.r * L.r - L.r * py * c) * inv;
      sy += L.r * c * dxp * inv;
    }
    bx += sx * L.s;
    by += sy * L.s;
  }
  return [bx, by];
}

export type Bounds = { x0: number; y0: number; x1: number; y1: number };

function step(loops: Loop[], x: number, y: number, h: number, sign: number): P {
  const [b1x, b1y] = fieldAt(loops, x, y);
  const m1 = Math.hypot(b1x, b1y) || 1;
  const mx = x + ((sign * b1x) / m1) * h * 0.5;
  const my = y + ((sign * b1y) / m1) * h * 0.5;
  const [b2x, b2y] = fieldAt(loops, mx, my);
  const m2 = Math.hypot(b2x, b2y) || 1;
  return { x: x + ((sign * b2x) / m2) * h, y: y + ((sign * b2y) / m2) * h };
}

function inB(p: P, b: Bounds) {
  return p.x >= b.x0 && p.x <= b.x1 && p.y >= b.y0 && p.y <= b.y1;
}

/** Verfolgt eine Feldlinie vor- und rückwärts. closed = Linie hat sich geschlossen. */
export function traceLine(
  loops: Loop[],
  x0: number,
  y0: number,
  bounds: Bounds,
  h = 3,
  maxSteps = 1400
): { pts: P[]; closed: boolean } {
  const start: P = { x: x0, y: y0 };
  const fwd: P[] = [start];
  let cur = start;
  let closed = false;
  for (let i = 0; i < maxSteps; i++) {
    cur = step(loops, cur.x, cur.y, h, 1);
    if (!inB(cur, bounds)) break;
    if (i > 30 && Math.hypot(cur.x - x0, cur.y - y0) < h * 0.9) {
      fwd.push(start);
      closed = true;
      break;
    }
    fwd.push(cur);
  }
  if (closed) return { pts: fwd, closed };
  const back: P[] = [];
  cur = start;
  for (let i = 0; i < maxSteps; i++) {
    cur = step(loops, cur.x, cur.y, h, -1);
    if (!inB(cur, bounds)) break;
    back.push(cur);
  }
  return { pts: [...back.reverse(), ...fwd], closed: false };
}

/** Position und Richtung bei Anteil f der Bogenlänge; `bad` schließt Bereiche aus. */
export function pointAtFraction(pts: P[], f: number, bad?: (p: P) => boolean): { p: P; dx: number; dy: number } | null {
  const cum: number[] = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const total = cum[cum.length - 1];
  if (total < 10) return null;
  const target = total * f;
  let best = -1;
  let bd = Infinity;
  for (let i = 2; i < pts.length - 2; i++) {
    if (bad && bad(pts[i])) continue;
    const d = Math.abs(cum[i] - target);
    if (d < bd) {
      bd = d;
      best = i;
    }
  }
  if (best < 0) return null;
  const a = pts[best - 2];
  const b = pts[best + 2];
  return { p: pts[best], dx: b.x - a.x, dy: b.y - a.y };
}
