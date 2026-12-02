import { useRef, useState } from "react";
import { Part1 } from "./content/Part1";
import { Part2 } from "./content/Part2";
import { Part3 } from "./content/Part3";
import { Part4 } from "./content/Part4";
import { Solutions, TaskList } from "./content/tasks";
import { exportWord } from "./lib/exportWord";

const TOC: { id: string; label: string; l: 1 | 2 }[] = [
  { id: "teil1", label: "Teil 1: Elektromagnetismus & Lorentzkraft", l: 1 },
  { id: "s11", label: "1.1 Grundlagen magnetischer Felder", l: 2 },
  { id: "s12", label: "1.2 Das Magnetfeld stromdurchflossener Leiter", l: 2 },
  { id: "s13", label: "1.3 Die Lorentzkraft", l: 2 },
  { id: "auf1", label: "Aufgaben zu Teil 1", l: 2 },
  { id: "teil2", label: "Teil 2: Der Elektromotor", l: 1 },
  { id: "s21", label: "2.1 Das Grundprinzip (Leiterschleife im Magnetfeld)", l: 2 },
  { id: "s22", label: "2.2 Das Problem und die Lösung (Der Kommutator)", l: 2 },
  { id: "auf2", label: "Aufgaben zu Teil 2", l: 2 },
  { id: "teil3", label: "Teil 3: Halbleiter & Dotierung", l: 1 },
  { id: "s31", label: "3.1 Eigenleitung (Reines Silizium)", l: 2 },
  { id: "s32", label: "3.2 Dotierung (Fremdatome einbringen)", l: 2 },
  { id: "auf3", label: "Aufgaben zu Teil 3", l: 2 },
  { id: "teil4", label: "Teil 4: Der p-n-Übergang (Die Diode)", l: 1 },
  { id: "s41", label: "4.1 Entstehung der Raumladungszone", l: 2 },
  { id: "s42", label: "4.2 Die Diode in Betrieb", l: 2 },
  { id: "auf4", label: "Aufgaben zu Teil 4", l: 2 },
  { id: "loesungen", label: "Lösungen zu den Aufgaben", l: 1 },
];

export default function App() {
  const ref = useRef<HTMLDivElement>(null);
  const [sol, setSol] = useState(true);
  const [busy, setBusy] = useState(false);

  const doExport = async () => {
    if (!ref.current) return;
    setBusy(true);
    try {
      await exportWord(ref.current, sol, "Physik_Lernskript.doc");
    } catch (e) {
      alert("Der Export ist fehlgeschlagen: " + (e instanceof Error ? e.message : String(e)));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={sol ? "" : "solutions-hidden"}>
      <div className="toolbar">
        <div className="toolbar-inner">
          <span className="name">Physik Lernskript</span>
          <label className="tb-check">
            <input type="checkbox" checked={sol} onChange={(e) => setSol(e.target.checked)} />
            Lösungen anzeigen und exportieren
          </label>
          <button className="tb-btn" onClick={doExport} disabled={busy}>
            {busy ? "Wird erstellt ..." : "Als Word-Datei speichern (.doc)"}
          </button>
          <button className="tb-btn secondary" onClick={() => window.print()}>
            Drucken / PDF
          </button>
        </div>
      </div>

      <div className="page">
        <div className="doc" ref={ref}>
          <p className="title">Elektromagnetismus, Elektromotor und Halbleiter</p>
          <p className="subtitle">Lernskript mit Abbildungen, Zeichenanleitungen und Aufgaben</p>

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
              Die Abbildungen entsprechen den Zeichenanleitungen im Text. Zu jedem Teil gibt es Aufgaben, die Lösungen stehen am Ende. Mit den Schaltflächen oben kann das
              Skript als Word-Datei gespeichert oder gedruckt werden.
            </p>
          </div>

          <Part1 />
          <TaskList part={1} />
          <Part2 />
          <TaskList part={2} />
          <Part3 />
          <TaskList part={3} />
          <Part4 />
          <TaskList part={4} />
          <Solutions />

          <p className="footer-note">
            Konvention in diesem Skript: Es wird die technische Stromrichtung (von Plus nach Minus) verwendet. Die Elektronen bewegen sich entgegengesetzt dazu.
          </p>
        </div>
      </div>
    </div>
  );
}
