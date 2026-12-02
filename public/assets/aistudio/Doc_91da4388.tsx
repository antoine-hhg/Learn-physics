import type { ReactNode } from "react";

export const FIG_ORDER = [
  "stab",
  "hufeisen",
  "superpos",
  "leiter",
  "spule",
  "hand",
  "lorentz",
  "motor",
  "ohne",
  "mit",
  "silizium",
  "dotierung",
  "pn",
  "betrieb",
  "diode",
  "aufgleiter",
  "aauglorentz",
  "aufgdiode",
] as const;

export type FigId = (typeof FIG_ORDER)[number];

export const figNo = (id: FigId) => FIG_ORDER.indexOf(id) + 1;

export function Ref({ id }: { id: FigId }) {
  return <span>Abbildung {figNo(id)}</span>;
}

export function Figure({ id, caption, children }: { id: FigId; caption: ReactNode; children: ReactNode }) {
  return (
    <div className="fig" id={`fig-${id}`}>
      <div>{children}</div>
      <p className="cap">
        <b>Abbildung {figNo(id)}:</b> {caption}
      </p>
    </div>
  );
}

export function Merke({ title = "Merke", children }: { title?: string; children: ReactNode }) {
  return (
    <div className="box">
      <p className="box-title">{title}</p>
      {children}
    </div>
  );
}

export function Extra({ title = "Zusatzerklärung", children }: { title?: string; children: ReactNode }) {
  return (
    <div className="box extra">
      <p className="box-title">{title}</p>
      {children}
    </div>
  );
}

export function Draw({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <div className="box draw">
      <p className="box-title">
        Zeichenanleitung {n}: {title}
      </p>
      {children}
    </div>
  );
}

export function H1({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h1 id={id} className="part">
      {children}
    </h1>
  );
}

export function H2({ id, children }: { id: string; children: ReactNode }) {
  return <h2 id={id}>{children}</h2>;
}
