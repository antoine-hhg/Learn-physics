import { useRef, useState } from "react";
import { Part1 } from "./content/Part1";
import { Part2 } from "./content/Part2";
import { Part3 } from "./content/Part3";
import { Part4 } from "./content/Part4";
import { exportSingleHtml } from "./lib/exportHtml";
import { exportWord } from "./lib/exportWord";

const TOC: { id: string; label: string; l: 1 | 2 }[] = [
  { id: "teil1", label: "Teil 1: Elektromagnetismus & Lorentzkraft", l: 1 },
  { id: "s11", label: "1.1 Grundlagen magnetischer Felder", l: 2 },
  { id: "s12", label: "1.2 Das Magnetfeld stromdurchflossener Leiter", l: 2 },
  { id: "s13", label: "1.3 Die Lorentzkraft", l: 2 },
  { id: "teil2", label: "Teil 2: Der Elektromotor", l: 1 },
  { id: "s21", label: "2.1 Das Grundprinzip (Leiterschleife im Magnetfeld)", l: 2 },
  { id: "s22", label: "2.2 Das Problem und die Lösung (Der Kommutator)", l: 2 },
  { id: "teil3", label: "Teil 3: Halbleiter & Dotierung", l: 1 },
  { id: "s31", label: "3.1 Eigenleitung (Reines Silizium)", l: 2 },
  { id: "s32", label: "3.2 Dotierung (Fremdatome einbringen)", l: 2 },
  { id: "teil4", label: "Teil 4: Der p-n-Übergang (Die Diode)", l: 1 },
  { id: "s41", label: "4.1 Entstehung der Raumladungszone", l: 2 },
  { id: "s42", label: "4.2 Die Diode in Betrieb", l: 2 },
];

export default function App() {
  const ref = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const doExport = async () => {
    if (!ref.current) return;
    setBusy(true);
    setExportError(null);
    try {
      await exportWord(ref.current, "Physik_Lernskript.doc");
    } catch (e) {
      setExportError("Der Export ist fehlgeschlagen: " + (e instanceof Error ? e.message : String(e)));
    } finally {
      setBusy(false);
    }
  };

  const doExportHtml = () => {
    if (!ref.current) return;
    setExportError(null);
    try {
      exportSingleHtml(ref.current, "index.html");
    } catch (e) {
      setExportError("Der HTML-Export ist fehlgeschlagen: " + (e instanceof Error ? e.message : String(e)));
    }
  };

  return (
    <div>
      <div className="toolbar">
        <div className="toolbar-inner">
          <span className="name">Physik Lernskript</span>
          <button className="tb-btn" onClick={doExportHtml}>
            Als HTML speichern (index.html)
          </button>
          <button className="tb-btn secondary" onClick={doExport} disabled={busy}>
            {busy ? "Wird erstellt ..." : "Als Word-Datei speichern (.doc)"}
          </button>
          <button className="tb-btn secondary" onClick={() => window.print()}>
            Drucken / PDF
          </button>
          {exportError && <div className="tb-error">{exportError}</div>}
        </div>
      </div>

      <div className="page">
        <div className="doc" ref={ref}>
          <p className="title">Elektromagnetismus, Elektromotor und Halbleiter</p>
          <p className="subtitle">Lernskript mit Abbildungen und Zeichenanleitungen</p>

          <table className="meta">
            <tbody>
              <tr>
                <td style={{ width: "50%" }}>Name:</td>
                <td>Datum:</td>
              </tr>
            </tbody>
          </table>

          <h2 style={{ marginTop: "16pt" }}>Inhaltsverzeichnis</h2>
          <div className="toc">
            {TOC.map((t) => (
              <p key={t.id} className={t.l === 1 ? "l1" : "l2"}>
                <a href={`#${t.id}`}>{t.label}</a>
              </p>
            ))}
          </div>

          <div className="box">
            <p className="box-title">Hinweis zur Benutzung</p>
            <p>
              Die Abbildungen entsprechen den Zeichenanleitungen im Text. Mit den Schaltflächen oben kann das Skript als eigenständige HTML-Datei (z. B. für GitHub Pages) oder als Word-Datei gespeichert sowie gedruckt werden.
            </p>
          </div>

          <Part1 />
          <Part2 />
          <Part3 />
          <Part4 />

          <p className="footer-note">
            Konvention in diesem Skript: Es wird die technische Stromrichtung (von Plus nach Minus) verwendet. Die Elektronen bewegen sich entgegengesetzt dazu.
          </p>
        </div>
      </div>
    </div>
  );
}
