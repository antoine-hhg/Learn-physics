import { Arrow, Battery, C, CrossSym, DotSym, Svg, T } from "./common";

/* Aufgabenfigur: Feldrichtung um Leiter */
export function FigAufgLeiter() {
  const W = 640;
  const H = 250;
  const panel = (cx: number, dot: boolean, name: string, who: string) => (
    <g>
      <circle cx={cx} cy={118} r={64} fill="none" stroke={C.mid} strokeWidth={1.4} strokeDasharray="5 4" />
      <circle cx={cx} cy={118} r={36} fill="none" stroke={C.mid} strokeWidth={1.4} strokeDasharray="5 4" />
      {dot ? <DotSym x={cx} y={118} r={11} fill="#d6d6d6" /> : <CrossSym x={cx} y={118} r={11} fill="#d6d6d6" />}
      <circle cx={cx} cy={54} r={4} fill={C.ink} />
      <T x={cx + 10} y={50} a="start" s={13} b>
        P
      </T>
      <circle cx={cx + 36} cy={118} r={4} fill={C.ink} />
      <T x={cx + 46} y={114} a="start" s={13} b>
        Q
      </T>
      <T x={cx} y={H - 36} s={13} b>
        {name}
      </T>
      <T x={cx} y={H - 20} s={12} c={C.grey}>
        {who}
      </T>
    </g>
  );
  return (
    <Svg w={W} h={H} label="Aufgabe: Feldrichtung um zwei Leiter bestimmen">
      {panel(170, true, "Leiter 1", "Strom kommt aus der Ebene heraus")}
      {panel(470, false, "Leiter 2", "Strom fließt in die Ebene hinein")}
    </Svg>
  );
}

/* Aufgabenfigur: Kraftrichtung */
export function FigAufgLorentz() {
  const W = 720;
  const H = 250;
  const panel = (px: number, vertical: boolean, kind: "dot" | "cross" | "electron", cap: string, cap2: string) => (
    <g>
      {vertical ? (
        <g>
          <rect x={px + 40} y={14} width={160} height={30} fill={C.redL} stroke={C.ink} strokeWidth={1.4} />
          <rect x={px + 40} y={146} width={160} height={30} fill={C.greenL} stroke={C.ink} strokeWidth={1.4} />
          <T x={px + 120} y={36} s={16} c={C.red} b>
            N
          </T>
          <T x={px + 120} y={168} s={16} c={C.green} b>
            S
          </T>
          {[px + 70, px + 170].map((x) => (
            <Arrow key={x} x1={x} y1={50} x2={x} y2={140} color={C.field} w={1.3} head={8} />
          ))}
        </g>
      ) : (
        <g>
          <rect x={px + 10} y={30} width={30} height={130} fill={C.redL} stroke={C.ink} strokeWidth={1.4} />
          <rect x={px + 200} y={30} width={30} height={130} fill={C.greenL} stroke={C.ink} strokeWidth={1.4} />
          <T x={px + 25} y={101} s={16} c={C.red} b>
            N
          </T>
          <T x={px + 215} y={101} s={16} c={C.green} b>
            S
          </T>
          {[56, 134].map((y) => (
            <Arrow key={y} x1={px + 46} y1={y} x2={px + 194} y2={y} color={C.field} w={1.3} head={8} />
          ))}
        </g>
      )}
      {kind === "dot" && <DotSym x={px + 120} y={95} r={12} />}
      {kind === "cross" && <CrossSym x={px + 120} y={95} r={12} />}
      {kind === "electron" && (
        <g>
          <circle cx={px + 120} cy={95} r={12} fill="#fff" stroke={C.ink} strokeWidth={1.6} />
          <T x={px + 120} y={101} s={16} b>
            {"\u2212"}
          </T>
          <DotSym x={px + 152} y={95} r={7} stroke={C.blue} />
          <T x={px + 152} y={80} s={12} c={C.blue} b i>
            v
          </T>
        </g>
      )}
      <T x={px + 120} y={198} s={13} b>
        {cap}
      </T>
      <T x={px + 120} y={215} s={12} c={C.grey}>
        {cap2}
      </T>
      <T x={px + 120} y={232} s={12} c={C.grey}>
        Kraftrichtung: ?
      </T>
    </g>
  );
  return (
    <Svg w={W} h={H} label="Aufgabe: Richtung der Lorentzkraft bestimmen">
      {panel(0, false, "dot", "(a) Strom aus der Ebene", "B nach rechts")}
      {panel(240, true, "cross", "(b) Strom in die Ebene", "B nach unten")}
      {panel(480, false, "electron", "(c) Elektron, v heraus", "B nach rechts")}
    </Svg>
  );
}

/* Aufgabenfigur: Dioden in Schaltungen */
export function FigAufgDiode() {
  const W = 720;
  const H = 240;
  const panel = (px: number, plusLeft: boolean, u: string, cap: string) => {
    const x0 = px + 30;
    const x1 = px + 210;
    const yt = 56;
    const yb = 156;
    return (
      <g>
        <g stroke={C.ink} strokeWidth={2.2} fill="none" strokeLinejoin="round">
          <path d={`M${x0} ${yt} V${yb} H${px + 111}`} />
          <path d={`M${px + 129} ${yb} H${x1} V${yt}`} />
          <line x1={x0} y1={yt} x2={px + 98} y2={yt} />
          <line x1={px + 134} y1={yt} x2={x1} y2={yt} />
          <polygon points={`${px + 98},${yt - 15} ${px + 98},${yt + 15} ${px + 132},${yt}`} fill="#e8e8e8" />
          <line x1={px + 132} y1={yt - 16} x2={px + 132} y2={yt + 16} strokeWidth={3} />
        </g>
        <rect x={px + 109} y={yb - 18} width={22} height={36} fill="#fff" />
        <Battery cx={px + 120} cy={yb} plusLeft={plusLeft} label={u} />
        <T x={px + 115} y={yt - 24} s={11} c={C.grey}>
          A
        </T>
        <T x={px + 140} y={yt - 24} s={11} c={C.grey}>
          K
        </T>
        <T x={px + 120} y={218} s={13} b>
          {cap}
        </T>
      </g>
    );
  };
  return (
    <Svg w={W} h={H} label="Aufgabe: Dioden in drei Schaltungen beurteilen">
      {panel(0, true, "4,5 V", "(a)")}
      {panel(240, false, "4,5 V", "(b)")}
      {panel(480, true, "0,5 V", "(c)")}
    </Svg>
  );
}
