import { Arrow, Battery, C, Head, Svg, Sub, T, pathD } from "./common";
import type { Pt } from "./common";
import type { ReactNode } from "react";

const MINUS = "\u2212";

function Hole({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={5.2} fill="#fff" stroke={C.blue} strokeWidth={1.6} />;
}
function Elec({ x, y }: { x: number; y: number }) {
  return <circle cx={x} cy={y} r={4.6} fill={C.red} stroke={C.ink} strokeWidth={0.8} />;
}

/* ---------------------------------------------------------------- p-n-Übergang */
export function FigPN() {
  const W = 720;
  const H = 610;
  const y0 = 60;
  const y1 = 210;
  const rows = [74, 100, 160, 186];
  const holes: ReactNode[] = [];
  const els: ReactNode[] = [];
  rows.forEach((y, r) => {
    for (let x = 82 + (r % 2) * 14; x < 305; x += 38) if (!(x < 215 && (y === 74 || y === 100))) holes.push(<Hole key={`h${x}_${y}`} x={x} y={y} />);
    for (let x = 418 + (r % 2) * 14; x < 650; x += 38) if (!(x > 500 && (y === 160 || y === 186))) els.push(<Elec key={`e${x}_${y}`} x={x} y={y} />);
  });
  const base = 330;
  const eBase = 410;
  return (
    <Svg w={W} h={H} label="p-n-Übergang mit Raumladungszone, Raumladungsdichte, Feld und Potenzial">
      {/* Blöcke */}
      <rect x={60} y={y0} width={260} height={y1 - y0} fill={C.blueL} stroke={C.ink} strokeWidth={1.6} />
      <rect x={400} y={y0} width={260} height={y1 - y0} fill={C.redL} stroke={C.ink} strokeWidth={1.6} />
      <rect x={320} y={y0} width={80} height={y1 - y0} fill="#d2d2d2" stroke={C.ink} strokeWidth={1.6} />
      <T x={190} y={48} s={14} b c={C.blue}>
        p-Schicht
      </T>
      <T x={530} y={48} s={14} b c={C.red}>
        n-Schicht
      </T>
      <T x={360} y={48} s={12} b c={C.grey}>
        Grenzschicht
      </T>
      {holes}
      {els}
      {rows.map((y) => (
        <g key={`s${y}`}>
          <T x={331} y={y + 6} s={17} b>
            {MINUS}
          </T>
          <T x={350} y={y + 6} s={17} b>
            {MINUS}
          </T>
          <T x={370} y={y + 6} s={17} b>
            +
          </T>
          <T x={389} y={y + 6} s={17} b>
            +
          </T>
        </g>
      ))}
      {/* Diffusion */}
      <Arrow x1={250} y1={87} x2={452} y2={87} color={C.blue} w={2.2} head={11} />
      <Arrow x1={470} y1={173} x2={268} y2={173} color={C.red} w={2.2} head={11} />
      <T x={68} y={91} a="start" s={12} c={C.blue} b>
        Löcher diffundieren
      </T>
      <T x={652} y={177} a="end" s={12} c={C.red} b>
        Elektronen diffundieren
      </T>
      {/* inneres Feld */}
      <Arrow x1={392} y1={130} x2={328} y2={130} color={C.ink} w={2.4} head={11} />
      <T x={360} y={122} s={14} b i>
        E
      </T>
      {/* Klammer RLZ */}
      <path d="M320 222 V230 H400 V222" fill="none" stroke={C.ink} strokeWidth={1.2} />
      <T x={360} y={247} s={12} b>
        Raumladungszone
      </T>
      <T x={190} y={228} s={12} c={C.grey}>
        neutral
      </T>
      <T x={530} y={228} s={12} c={C.grey}>
        neutral
      </T>

      {/* Hilfslinien */}
      <line x1={320} y1={262} x2={320} y2={H - 30} stroke={C.mid} strokeDasharray="4 3" />
      <line x1={400} y1={262} x2={400} y2={H - 30} stroke={C.mid} strokeDasharray="4 3" />
      <line x1={360} y1={262} x2={360} y2={H - 30} stroke={C.light} strokeDasharray="2 3" />

      {/* Raumladungsdichte */}
      <T x={14} y={base - 40} a="start" s={13} b i>
        Raumladung ρ(x)
      </T>
      <Arrow x1={50} y1={base} x2={686} y2={base} color={C.grey} w={1.2} head={8} />
      <T x={690} y={base + 14} a="end" s={11} c={C.grey} i>
        x
      </T>
      <rect x={320} y={base} width={40} height={30} fill={C.blueL} stroke={C.ink} strokeWidth={1.2} />
      <rect x={360} y={base - 30} width={40} height={30} fill={C.redL} stroke={C.ink} strokeWidth={1.2} />
      <T x={300} y={base + 22} a="end" s={12} c={C.ink}>
        negativ (Akzeptor-Ionen)
      </T>
      <T x={420} y={base - 12} a="start" s={12} c={C.ink}>
        positiv (Donator-Ionen)
      </T>

      {/* Feldstärke */}
      <T x={14} y={eBase - 30} a="start" s={13} b i>
        Feldstärke E(x)
      </T>
      <Arrow x1={50} y1={eBase} x2={686} y2={eBase} color={C.grey} w={1.2} head={8} />
      <polygon points={`320,${eBase} 360,${eBase + 44} 400,${eBase}`} fill="#dcdcdc" stroke={C.ink} strokeWidth={1.2} />
      <T x={420} y={eBase + 34} a="start" s={12}>
        E zeigt von n nach p
      </T>

      {/* Potenzial */}
      <T x={14} y={510} a="start" s={13} b i>
        Potenzial φ(x)
      </T>
      <Arrow x1={50} y1={540} x2={686} y2={540} color={C.grey} w={1.2} head={8} />
      <path d={`M60 540 H320 Q340 540 360 520 Q380 500 400 500 H660`} fill="none" stroke={C.ink} strokeWidth={1.8} />
      <line x1={632} y1={540} x2={632} y2={500} stroke={C.red} strokeWidth={1.2} />
      <Arrow x1={632} y1={520} x2={632} y2={501} color={C.red} w={1.6} head={8} />
      <Arrow x1={632} y1={520} x2={632} y2={539} color={C.red} w={1.6} head={8} />
      <T x={622} y={524} a="end" s={12} c={C.red} b>
        U<Sub>D</Sub> ≈ 0,7 V (Diffusionsspannung)
      </T>
      <T x={W / 2} y={H - 8} s={12} c={C.grey}>
        Ein Gleichgewicht stellt sich ein, wenn die Feldkraft der Diffusion genau entgegenwirkt.
      </T>
    </Svg>
  );
}

/* ---------------------------------------------------------------- Betrieb */
function Panel({ oy, forward }: { oy: number; forward: boolean }) {
  const zw = forward ? 30 : 124;
  const pEnd = 360 - zw / 2;
  const nStart = 360 + zw / 2;
  const by0 = oy + 120;
  const by1 = oy + 190;
  const yw = oy + 70;
  const ym = oy + 155;
  const holes: ReactNode[] = [];
  const els: ReactNode[] = [];
  [oy + 140, oy + 170].forEach((y, r) => {
    for (let x = 166 + (r % 2) * 14; x < pEnd - 8; x += 30) holes.push(<Hole key={`h${x}_${y}`} x={x} y={y} />);
    for (let x = 554 - (r % 2) * 14; x > nStart + 8; x -= 30) els.push(<Elec key={`e${x}_${y}`} x={x} y={y} />);
  });
  const nCol = Math.max(1, Math.floor(zw / 2 / 20));
  const signs: ReactNode[] = [];
  [oy + 142, oy + 160, oy + 178].forEach((y) => {
    for (let k = 0; k < nCol; k++) {
      const wHalf = zw / 2;
      const xm = (k + 0.5) * (wHalf / nCol);
      signs.push(
        <g key={`s${y}_${k}`}>
          <T x={360 - xm} y={y + 5} s={15} b>
            {MINUS}
          </T>
          <T x={360 + xm} y={y + 5} s={15} b>
            +
          </T>
        </g>
      );
    }
  });
  return (
    <g>
      {/* Halbleiter */}
      <rect x={150} y={by0} width={pEnd - 150} height={by1 - by0} fill={C.blueL} stroke={C.ink} strokeWidth={1.6} />
      <rect x={nStart} y={by0} width={570 - nStart} height={by1 - by0} fill={C.redL} stroke={C.ink} strokeWidth={1.6} />
      <rect x={pEnd} y={by0} width={zw} height={by1 - by0} fill="#d2d2d2" stroke={C.ink} strokeWidth={1.6} />
      {holes}
      {els}
      {signs}
      {/* Leitungen */}
      <path d={`M150 ${ym} H100 V${yw} H351`} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <path d={`M369 ${yw} H620 V${ym} H570`} fill="none" stroke={C.ink} strokeWidth={2.2} />
      <rect x={349} y={yw - 18} width={22} height={36} fill="#fff" />
      <Battery cx={360} cy={yw} plusLeft={forward} label={forward ? "U > 0,7 V" : "U"} />
      {/* Bewegungspfeile der Ladungsträger */}
      <Arrow x1={forward ? 190 : 290} y1={oy + 108} x2={forward ? 290 : 190} y2={oy + 108} color={C.blue} w={2} head={10} />
      <Arrow x1={forward ? 530 : 430} y1={oy + 108} x2={forward ? 430 : 530} y2={oy + 108} color={C.red} w={2} head={10} />
      <T x={240} y={oy + 98} s={12} c={C.blue} b>
        Löcher
      </T>
      <T x={480} y={oy + 98} s={12} c={C.red} b>
        Elektronen
      </T>
      <T x={250} y={oy + 212} s={12} b>
        p-Schicht
      </T>
      <T x={480} y={oy + 212} s={12} b>
        n-Schicht
      </T>
      {/* Breite der RLZ */}
      <Arrow x1={pEnd + zw / 2} y1={oy + 206} x2={pEnd} y2={oy + 206} color={C.ink} w={1.2} head={6} />
      <Arrow x1={pEnd + zw / 2} y1={oy + 206} x2={pEnd + zw} y2={oy + 206} color={C.ink} w={1.2} head={6} />
      <T x={360} y={oy + 224} s={12} c={C.ink} b>
        {forward ? "RLZ schmal" : "RLZ breit"}
      </T>
      {/* Strom */}
      {forward ? (
        <g>
          <Head x={220} y={yw} dx={-1} dy={0} size={11} color={C.red} />
          <Head x={100} y={oy + 112} dx={0} dy={1} size={11} color={C.red} />
          <Head x={124} y={ym} dx={1} dy={0} size={11} color={C.red} />
          <Head x={596} y={ym} dx={1} dy={0} size={11} color={C.red} />
          <Head x={620} y={oy + 112} dx={0} dy={-1} size={11} color={C.red} />
          <Head x={500} y={yw} dx={-1} dy={0} size={11} color={C.red} />
          <T x={84} y={oy + 118} a="end" s={15} c={C.red} b i>
            I
          </T>
        </g>
      ) : (
        <T x={84} y={oy + 118} a="end" s={14} c={C.grey} b>
          I ≈ 0
        </T>
      )}
    </g>
  );
}

export function FigBetrieb() {
  const W = 720;
  const H = 600;
  return (
    <Svg w={W} h={H} label="Diode in Durchlassrichtung und in Sperrrichtung">
      <T x={14} y={24} a="start" s={13} b>
        (a) Durchlassrichtung: Pluspol an p, Minuspol an n
      </T>
      <Panel oy={10} forward />
      <T x={W / 2} y={262} s={12} c={C.grey}>
        Die Ladungsträger werden in die Raumladungszone gedrückt, rekombinieren und es fließt Strom.
      </T>
      <line x1={14} y1={284} x2={W - 14} y2={284} stroke={C.light} />
      <T x={14} y={314} a="start" s={13} b>
        (b) Sperrrichtung: Minuspol an p, Pluspol an n
      </T>
      <Panel oy={300} forward={false} />
      <T x={W / 2} y={552} s={12} c={C.grey}>
        Die Ladungsträger werden von der Grenzschicht weggezogen, die Zone wird breiter. Es fließt kein Strom.
      </T>
    </Svg>
  );
}

/* ---------------------------------------------------------------- Schaltzeichen und Kennlinie */
export function FigDiode() {
  const W = 720;
  const H = 340;
  const ux = (u: number) => 360 + ((u + 3) / 4.2) * 330;
  const uy = (i: number) => 292 - ((i + 5) / 35) * 250;
  const fwd: Pt[] = [];
  for (let u = 0; u <= 0.8; u += 0.005) {
    const i = 8 * (Math.exp((u - 0.7) / 0.07) - Math.exp(-10));
    if (i > 30) break;
    fwd.push({ x: ux(u), y: uy(i) });
  }
  const rev: Pt[] = [];
  for (let u = -3; u <= 0; u += 0.05) rev.push({ x: ux(u), y: uy(-0.4 * (1 - Math.exp(u / 0.12))) });
  const x0 = ux(0);
  const y0 = uy(0);
  return (
    <Svg w={W} h={H} label="Schaltzeichen und Kennlinie einer Diode">
      <T x={150} y={24} s={13} b>
        Schaltzeichen
      </T>
      <g stroke={C.ink} strokeWidth={3} fill="none" strokeLinejoin="round">
        <line x1={30} y1={120} x2={110} y2={120} />
        <polygon points="110,76 110,164 182,120" fill="#e8e8e8" />
        <line x1={182} y1={72} x2={182} y2={168} />
        <line x1={182} y1={120} x2={270} y2={120} />
      </g>
      <T x={155} y={44} s={12} c={C.red} b>
        technische Stromrichtung
      </T>
      <Arrow x1={80} y1={54} x2={230} y2={54} color={C.red} w={2.4} head={12} />
      <T x={155} y={70} s={11} c={C.red}>
        (Durchlassrichtung)
      </T>
      <T x={70} y={196} s={13} b c={C.blue}>
        Anode
      </T>
      <T x={70} y={212} s={12} c={C.blue}>
        (p-Seite)
      </T>
      <T x={232} y={196} s={13} b c={C.red}>
        Kathode
      </T>
      <T x={232} y={212} s={12} c={C.red}>
        (n-Seite)
      </T>

      {/* zugehöriger p-n-Block */}
      <rect x={40} y={252} width={110} height={42} fill={C.blueL} stroke={C.ink} strokeWidth={1.4} />
      <rect x={150} y={252} width={20} height={42} fill="#d2d2d2" stroke={C.ink} strokeWidth={1.4} />
      <rect x={170} y={252} width={110} height={42} fill={C.redL} stroke={C.ink} strokeWidth={1.4} />
      <T x={95} y={279} s={15} b c={C.blue}>
        p
      </T>
      <T x={225} y={279} s={15} b c={C.red}>
        n
      </T>
      <T x={160} y={316} s={12} c={C.grey}>
        entsprechender Aufbau
      </T>

      <line x1={310} y1={14} x2={310} y2={H - 14} stroke={C.light} />

      {/* Kennlinie */}
      <T x={510} y={24} s={13} b>
        Kennlinie einer Silizium-Diode (schematisch)
      </T>
      <Arrow x1={350} y1={y0} x2={698} y2={y0} color={C.ink} w={1.4} head={9} />
      <Arrow x1={x0} y1={296} x2={x0} y2={34} color={C.ink} w={1.4} head={9} />
      <T x={x0 + 8} y={44} a="start" s={12} i>
        I in mA
      </T>
      <T x={696} y={y0 - 8} a="end" s={12} i>
        U in V
      </T>
      {[-3, -2, -1, 1].map((u) => (
        <g key={u}>
          <line x1={ux(u)} y1={y0 - 3} x2={ux(u)} y2={y0 + 3} stroke={C.ink} />
          <T x={ux(u)} y={y0 + 16} s={11} c={C.grey}>
            {u < 0 ? MINUS + Math.abs(u) : String(u)}
          </T>
        </g>
      ))}
      {[10, 20, 30].map((i) => (
        <g key={i}>
          <line x1={x0 - 3} y1={uy(i)} x2={x0 + 3} y2={uy(i)} stroke={C.ink} />
          <T x={x0 - 7} y={uy(i) + 4} a="end" s={11} c={C.grey}>
            {i}
          </T>
        </g>
      ))}
      <line x1={ux(0.7)} y1={y0} x2={ux(0.7)} y2={uy(8) } stroke={C.red} strokeDasharray="4 3" />
      <T x={ux(0.7)} y={y0 + 32} s={12} c={C.red} b>
        U<Sub>S</Sub> ≈ 0,7 V
      </T>
      <path d={pathD(rev)} fill="none" stroke={C.field} strokeWidth={2.4} />
      <path d={pathD(fwd)} fill="none" stroke={C.field} strokeWidth={2.4} />
      <T x={ux(-1.5)} y={y0 - 28} s={12} c={C.grey} b>
        Sperrbereich
      </T>
      <T x={ux(-1.5)} y={y0 - 12} s={11} c={C.grey}>
        nur minimaler Sperrstrom
      </T>
      <T x={ux(0.55)} y={64} a="end" s={12} c={C.grey} b>
        Durchlassbereich
      </T>
    </Svg>
  );
}
