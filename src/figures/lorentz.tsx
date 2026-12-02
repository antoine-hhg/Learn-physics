import { Arrow, C, CrossSym, DotSym, Svg, T } from "./common";

function Poles({ px, hOffset = 0 }: { px: number; hOffset?: number }) {
  return (
    <g transform={`translate(0 ${hOffset})`}>
      <rect x={px + 12} y={50} width={38} height={200} fill={C.redL} stroke={C.ink} strokeWidth={1.6} />
      <rect x={px + 190} y={50} width={38} height={200} fill={C.greenL} stroke={C.ink} strokeWidth={1.6} />
      <T x={px + 31} y={157} s={20} c={C.red} b>
        N
      </T>
      <T x={px + 209} y={157} s={20} c={C.green} b>
        S
      </T>
      {[62, 86, 214, 238].map((y) => (
        <Arrow key={y} x1={px + 54} y1={y} x2={px + 186} y2={y} color={C.field} w={1.4} head={9} />
      ))}
      <T x={px + 120} y={44} s={14} c={C.field} b i>
        B
      </T>
    </g>
  );
}

export function FigLorentz() {
  const W = 720;
  const H = 360;
  return (
    <Svg w={W} h={H} label="Lorentzkraft auf einen stromdurchflossenen Leiter im Magnetfeld">
      {/* (a) Strom in die Ebene */}
      <Poles px={0} />
      <CrossSym x={120} y={150} r={14} />
      <Arrow x1={120} y1={168} x2={120} y2={206} color={C.red} w={3} head={12} />
      <T x={140} y={192} a="start" s={15} c={C.red} b i>
        F
      </T>
      <T x={142} y={146} a="start" s={14} c={C.ink} b i>
        I
      </T>
      <T x={120} y={282} s={13} b>
        (a) Strom hinein (Kreuz)
      </T>
      <T x={120} y={300} s={12} c={C.grey}>
        Kraft nach unten
      </T>

      {/* (b) Strom aus der Ebene */}
      <Poles px={240} />
      <DotSym x={360} y={150} r={14} />
      <Arrow x1={360} y1={132} x2={360} y2={94} color={C.red} w={3} head={12} />
      <T x={380} y={116} a="start" s={15} c={C.red} b i>
        F
      </T>
      <T x={382} y={146} a="start" s={14} c={C.ink} b i>
        I
      </T>
      <T x={360} y={282} s={13} b>
        (b) Strom heraus (Punkt)
      </T>
      <T x={360} y={300} s={12} c={C.grey}>
        Kraft nach oben
      </T>

      {/* (c) Elektron */}
      <Poles px={480} />
      <circle cx={600} cy={150} r={14} fill="#fff" stroke={C.ink} strokeWidth={1.6} />
      <T x={600} y={156} s={18} b>
        {"\u2212"}
      </T>
      <CrossSym x={640} y={150} r={8} stroke={C.blue} />
      <T x={640} y={133} s={13} c={C.blue} b i>
        v
      </T>
      <Arrow x1={600} y1={132} x2={600} y2={94} color={C.red} w={3} head={12} />
      <T x={620} y={116} a="start" s={15} c={C.red} b i>
        F
      </T>
      <T x={600} y={282} s={13} b>
        (c) Elektron, v hinein
      </T>
      <T x={600} y={300} s={12} c={C.grey}>
        technische Stromrichtung: heraus
      </T>
      <T x={600} y={316} s={12} c={C.grey}>
        Kraft nach oben
      </T>
      <T x={360} y={H - 14} s={12} c={C.grey}>
        Das Magnetfeld B verläuft in allen Teilbildern von N nach S (nach rechts).
      </T>
    </Svg>
  );
}

/* ---------------------------------------------------------------- Drei-Finger-Regel */
function Finger({ x1, y1, x2, y2, w }: { x1: number; y1: number; x2: number; y2: number; w: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={w} strokeLinecap="round" />;
}

export function FigHand() {
  const W = 720;
  const H = 400;
  const fingers = [
    { x1: 142, y1: 208, x2: 134, y2: 100, w: 28 }, // Daumen
    { x1: 196, y1: 218, x2: 322, y2: 208, w: 26 }, // Mittelfinger
    { x1: 152, y1: 248, x2: 98, y2: 304, w: 26 }, // Zeigefinger
    { x1: 200, y1: 256, x2: 240, y2: 264, w: 22 }, // Ringfinger (eingeklappt)
    { x1: 196, y1: 280, x2: 224, y2: 287, w: 19 }, // kleiner Finger (eingeklappt)
  ];
  return (
    <Svg w={W} h={H} label="Drei-Finger-Regel der rechten Hand">
      <T x={14} y={22} a="start" s={13} b>
        (a) Rechte Hand (schematisch)
      </T>
      {/* Umriss */}
      <g stroke={C.skinS} fill={C.skinS}>
        {fingers.map((f, i) => (
          <Finger key={i} {...f} w={f.w + 4} />
        ))}
        <rect x={116} y={186} width={102} height={118} rx={28} strokeWidth={4} />
      </g>
      {/* Füllung */}
      <g stroke={C.skin} fill={C.skin}>
        {fingers.map((f, i) => (
          <Finger key={i} {...f} />
        ))}
        <rect x={116} y={186} width={102} height={118} rx={28} strokeWidth={0} />
      </g>
      {/* Details */}
      <g fill="#fbefe4" stroke={C.skinS} strokeWidth={1.2}>
        <ellipse cx={134} cy={106} rx={8} ry={10} />
        <ellipse cx={316} cy={208.5} rx={10} ry={8} />
        <ellipse cx={104} cy={298} rx={8} ry={8} />
      </g>
      <g fill="none" stroke={C.skinS} strokeWidth={1.2} strokeLinecap="round">
        <path d="M146 150 Q148 156 146 162" />
        <path d="M230 214 Q233 208 236 214" />
        <path d="M128 262 Q165 276 208 258" />
        <path d="M200 254 Q226 252 242 258" />
        <path d="M122 232 Q138 246 154 236" />
      </g>

      {/* Richtungspfeile an den Fingern */}
      <Arrow x1={134} y1={84} x2={134} y2={34} color={C.blue} w={3} head={13} />
      <T x={152} y={50} a="start" s={14} c={C.blue} b>
        Daumen
      </T>
      <T x={152} y={66} a="start" s={12} c={C.blue}>
        I (Strom)
      </T>
      <Arrow x1={338} y1={207} x2={392} y2={206} color={C.red} w={3} head={13} />
      <T x={362} y={254} s={14} c={C.red} b>
        Mittelfinger
      </T>
      <T x={362} y={270} s={12} c={C.red}>
        F (Kraft)
      </T>
      <Arrow x1={88} y1={316} x2={54} y2={352} color={C.orange} w={3} head={13} />
      <T x={20} y={372} a="start" s={14} c={C.orange} b>
        Zeigefinger
      </T>
      <T x={20} y={388} a="start" s={12} c={C.orange}>
        B (Magnetfeld), zeigt nach vorn
      </T>

      <line x1={420} y1={14} x2={420} y2={H - 14} stroke={C.light} />
      <T x={434} y={22} a="start" s={13} b>
        (b) Die drei Richtungen im Raum
      </T>
      {/* Winkelmarken */}
      <g fill="none" stroke={C.grey} strokeWidth={1.2}>
        <path d="M580 226 H594 V240" />
      </g>
      <Arrow x1={580} y1={240} x2={580} y2={92} color={C.blue} w={3} head={13} />
      <Arrow x1={580} y1={240} x2={706} y2={240} color={C.red} w={3} head={13} />
      <Arrow x1={580} y1={240} x2={500} y2={309} color={C.orange} w={3} head={13} />
      <T x={594} y={104} a="start" s={14} c={C.blue} b>
        I (Daumen)
      </T>
      <T x={706} y={262} a="end" s={14} c={C.red} b>
        F (Mittelfinger)
      </T>
      <T x={490} y={330} a="middle" s={14} c={C.orange} b>
        B (Zeigefinger)
      </T>
      <T x={434} y={368} a="start" s={12} c={C.grey}>
        Alle drei Richtungen stehen senkrecht aufeinander.
      </T>
      <T x={434} y={384} a="start" s={12} c={C.grey}>
        Für Elektronen: Kraft in die Gegenrichtung.
      </T>
    </Svg>
  );
}
