import type { ReactNode } from "react";
import { H1, H2, Ref } from "../components/Doc";
import { FigAufgDiode, FigAufgLeiter, FigAufgLorentz } from "../figures/tasks";
import { Figure } from "../components/Doc";

type Task = { q: ReactNode; a: ReactNode; fig?: ReactNode; lines?: number };
type PartTasks = { part: number; title: string; items: Task[] };

const TASKS: PartTasks[] = [
  {
    part: 1,
    title: "Elektromagnetismus und Lorentzkraft",
    items: [
      {
        q: <>Nenne drei Eigenschaften magnetischer Feldlinien.</>,
        a: (
          <>
            Außerhalb des Magneten verlaufen sie von Nord nach Süd; sie sind in sich geschlossen (innen von Süd nach Nord); sie schneiden sich nie; wo sie dichter liegen,
            ist das Feld stärker.
          </>
        ),
        lines: 2,
      },
      {
        q: <>Erkläre den Unterschied zwischen einem homogenen und einem inhomogenen Magnetfeld und nenne für jedes ein Beispiel.</>,
        a: (
          <>
            Im homogenen Feld verlaufen die Feldlinien parallel mit gleichem Abstand, die Kraft ist überall gleich groß und gleich gerichtet (Luftspalt eines
            Hufeisenmagneten, Inneres einer langen Spule). Im inhomogenen Feld ändern sich Richtung und Dichte der Linien von Ort zu Ort (Umgebung eines Stabmagneten, Feld
            um einen geraden Leiter).
          </>
        ),
        lines: 3,
      },
      {
        q: (
          <>
            Zwei Stabmagnete werden mit den Nordpolen aufeinander zu bewegt. Beschreibe, was geschieht, und begründe mit dem Verlauf der Feldlinien. Wie groß ist die
            Feldstärke genau in der Mitte zwischen den beiden Polen?
          </>
        ),
        a: (
          <>
            Die Magnete stoßen sich ab. Die Feldlinien beider Nordpole weichen einander aus und laufen seitlich weg (siehe <Ref id="superpos" />). In der Mitte
            heben sich die beiden gleich großen, entgegengesetzten Felder auf: Die Feldstärke ist dort null.
          </>
        ),
        lines: 3,
      },
      {
        q: <>Ein senkrechter Draht wird von oben nach unten vom Strom durchflossen. Wie verlaufen die Feldlinien, wenn man von oben auf den Draht schaut? Begründe mit der Rechte-Faust-Regel.</>,
        a: (
          <>
            Im Uhrzeigersinn. Der Strom fließt vom Betrachter weg (Kreuz). Der Daumen der rechten Hand zeigt nach unten, die Finger krümmen sich von oben gesehen im
            Uhrzeigersinn.
          </>
        ),
        lines: 2,
      },
      {
        q: (
          <>
            Bestimme für beide Leiter in der Abbildung die Richtung des Magnetfeldes im Punkt P (oben) und im Punkt Q (rechts). Gib die Richtung als &bdquo;nach oben&ldquo;,
            &bdquo;nach unten&ldquo;, &bdquo;nach links&ldquo; oder &bdquo;nach rechts&ldquo; an und zeichne die Feldlinien ein.
          </>
        ),
        fig: (
          <Figure id="aufgleiter" caption="Zwei Leiter in der Draufsicht (zu Aufgabe 1.5).">
            <FigAufgLeiter />
          </Figure>
        ),
        a: (
          <>
            <b>Leiter 1</b> (Punkt, Strom auf den Betrachter zu): Feldlinien gegen den Uhrzeigersinn. Bei P zeigt das Feld nach links, bei Q nach oben.
            <br />
            <b>Leiter 2</b> (Kreuz, Strom vom Betrachter weg): Feldlinien im Uhrzeigersinn. Bei P zeigt das Feld nach rechts, bei Q nach unten.
          </>
        ),
      },
      {
        q: (
          <>
            Eine waagerecht liegende Spule wird so durchflossen, dass der Strom auf der dem Betrachter zugewandten Seite der Windungen von unten nach oben fließt. Wo
            liegt der Nordpol? Nenne außerdem drei Möglichkeiten, das Magnetfeld der Spule zu verstärken.
          </>
        ),
        a: (
          <>
            Der Nordpol liegt links (Finger der rechten Hand folgen dem Strom, der Daumen zeigt nach links). Verstärkung: größere Stromstärke, mehr Windungen, Eisenkern
            im Inneren.
          </>
        ),
        lines: 2,
      },
      {
        q: (
          <>
            Bestimme in den drei Fällen der Abbildung die Richtung der Lorentzkraft mit der Drei-Finger-Regel. In (c) fliegt ein Elektron aus der Zeichenebene auf dich zu.
          </>
        ),
        fig: (
          <Figure id="aauglorentz" caption="Drei Fälle zur Bestimmung der Kraftrichtung (zu Aufgabe 1.7).">
            <FigAufgLorentz />
          </Figure>
        ),
        a: (
          <>
            (a) Strom auf den Betrachter zu, B nach rechts: Kraft <b>nach oben</b>.
            <br />
            (b) Strom in die Ebene, B nach unten: Kraft <b>nach links</b>.
            <br />
            (c) Das Elektron bewegt sich auf den Betrachter zu, die technische Stromrichtung zeigt also in die Ebene hinein. Mit B nach rechts ergibt die Regel: Kraft{" "}
            <b>nach unten</b>. (Gegenprobe: Ein Strom in die Ebene hinein erfährt dieselbe Kraft wie in <Ref id="lorentz" /> (a), also nach unten.)
          </>
        ),
      },
      {
        q: (
          <>
            (a) Ein Leiter der Länge 6 cm führt 4 A und steht senkrecht in einem Feld mit <i>B</i> = 0,5 T. Berechne die Kraft.
            <br />
            (b) Welche Stromstärke ist nötig, damit auf einen 10 cm langen Leiter in einem Feld von 0,25 T die Kraft 0,3 N wirkt?
          </>
        ),
        a: (
          <>
            (a) <i>F</i> = <i>B</i> · <i>I</i> · <i>l</i> = 0,5 T · 4 A · 0,06 m = <b>0,12 N</b>.
            <br />
            (b) <i>I</i> = <i>F</i> / (<i>B</i> · <i>l</i>) = 0,3 N / (0,25 T · 0,10 m) = <b>12 A</b>.
          </>
        ),
        lines: 3,
      },
      {
        q: <>Warum wirkt auf einen Leiter keine Lorentzkraft, wenn er parallel zu den Feldlinien liegt? Was gilt, wenn er senkrecht zu ihnen liegt?</>,
        a: (
          <>
            Die Kraft steht immer senkrecht auf Strom- und Feldrichtung. Sie hängt nur von dem Anteil des Feldes ab, der senkrecht zum Leiter steht. Bei parallelem
            Verlauf gibt es diesen Anteil nicht, die Kraft ist null. Bei senkrechtem Verlauf ist sie maximal (<i>F</i> = <i>B</i> · <i>I</i> · <i>l</i>).
          </>
        ),
        lines: 2,
      },
    ],
  },
  {
    part: 2,
    title: "Der Elektromotor",
    items: [
      {
        q: <>Nenne die wesentlichen Bauteile eines einfachen Gleichstrommotors und beschreibe kurz die Aufgabe jedes Bauteils.</>,
        a: (
          <>
            Dauermagnet (Pole N und S): erzeugt das Magnetfeld. Leiterschleife (Spule): trägt den Strom, auf sie wirkt die Lorentzkraft. Achse: Drehpunkt der Schleife.
            Kommutator (geteilter Schleifring): polt den Strom nach jeder halben Umdrehung um. Kohlebürsten: feststehende Kontakte, die den Strom zum drehenden Kommutator
            führen. Spannungsquelle: liefert den Strom.
          </>
        ),
        lines: 3,
      },
      {
        q: <>Erkläre mit der Drei-Finger-Regel, warum auf die linke Seite der Schleife die Kraft nach oben und auf die rechte Seite nach unten wirkt.</>,
        a: (
          <>
            Das Feld zeigt von N nach S (nach rechts). Links fließt der Strom auf den Betrachter zu (Daumen), der Zeigefinger zeigt nach rechts, der Mittelfinger nach
            oben. Rechts fließt der Strom vom Betrachter weg, dadurch zeigt der Mittelfinger nach unten. Die entgegengesetzten Kräfte an den beiden Seiten erzeugen ein
            Drehmoment.
          </>
        ),
        lines: 3,
      },
      {
        q: <>Was würde ohne Kommutator passieren? Beschreibe die Bewegung der Schleife und begründe sie.</>,
        a: (
          <>
            Die Schleife dreht sich zunächst bis zur senkrechten Stellung (Totpunkt). Danach wirkt die Kraft auf jede Seite weiterhin in dieselbe Richtung, weil sich die
            Stromrichtung nicht ändert. Weil die Seiten aber ihre Plätze getauscht haben, bremst das Drehmoment die Drehung und zieht die Schleife zurück. Sie pendelt um
            die senkrechte Stellung hin und her und kommt zur Ruhe.
          </>
        ),
        lines: 3,
      },
      {
        q: <>Was geschieht im Totpunkt (Schleifenebene senkrecht zum Magnetfeld)? Warum dreht sich der Motor trotzdem weiter?</>,
        a: (
          <>
            Die Kräfte zeigen entlang der Schleifenebene, der Hebelarm ist null, es gibt kein Drehmoment. Die Bürsten liegen auf der Lücke des Kommutators, der Strom ist
            kurz unterbrochen. Der Motor dreht sich durch seine Trägheit (Schwung) weiter. Danach berührt jede Bürste die andere Hälfte, der Strom kehrt sich um und das
            Drehmoment wirkt wieder in dieselbe Drehrichtung.
          </>
        ),
        lines: 3,
      },
      {
        q: <>Nenne vier Möglichkeiten, das Drehmoment eines Motors zu erhöhen, und eine Möglichkeit, die Drehrichtung umzukehren.</>,
        a: (
          <>
            Erhöhung: größere Stromstärke, stärkeres Magnetfeld (stärkere Magnete), mehr Windungen, Eisenkern. Umkehr der Drehrichtung: Batterie umpolen <i>oder</i> Magnet
            umdrehen (nicht beides gleichzeitig).
          </>
        ),
        lines: 2,
      },
      {
        q: (
          <>
            Ergänze den Lückentext: Der Kommutator besteht aus einem in zwei Hälften geteilten ____________. Auf ihm schleifen zwei ____________ aus Kohle. Nach jeder
            ____________ Umdrehung wird die ____________ in der Spule umgekehrt. Dadurch wirkt die Kraft immer in die ____________ Drehrichtung.
          </>
        ),
        a: <>Schleifring; Bürsten (Kontakte); halben; Stromrichtung; gleiche.</>,
      },
    ],
  },
  {
    part: 3,
    title: "Halbleiter und Dotierung",
    items: [
      {
        q: <>Wie viele Valenzelektronen haben Silizium, Phosphor, Arsen, Bor und Aluminium? Welche dieser Elemente führen zu n-Dotierung, welche zu p-Dotierung?</>,
        a: (
          <>
            Silizium 4, Phosphor 5, Arsen 5, Bor 3, Aluminium 3. n-Dotierung: Phosphor und Arsen (Donatoren). p-Dotierung: Bor und Aluminium (Akzeptoren).
          </>
        ),
        lines: 2,
      },
      {
        q: (
          <>
            Fülle die Tabelle aus.
            <table>
              <tbody>
                <tr>
                  <th></th>
                  <th>n-Dotierung</th>
                  <th>p-Dotierung</th>
                </tr>
                <tr>
                  <td>Wertigkeit des Fremdatoms</td>
                  <td>&nbsp;</td>
                  <td>&nbsp;</td>
                </tr>
                <tr>
                  <td>Name des Fremdatoms</td>
                  <td>&nbsp;</td>
                  <td>&nbsp;</td>
                </tr>
                <tr>
                  <td>Hauptladungsträger</td>
                  <td>&nbsp;</td>
                  <td>&nbsp;</td>
                </tr>
                <tr>
                  <td>Ladung des festen Atomrumpfes</td>
                  <td>&nbsp;</td>
                  <td>&nbsp;</td>
                </tr>
              </tbody>
            </table>
          </>
        ),
        a: (
          <table>
            <tbody>
              <tr>
                <th></th>
                <th>n-Dotierung</th>
                <th>p-Dotierung</th>
              </tr>
              <tr>
                <td>Wertigkeit des Fremdatoms</td>
                <td>5-wertig</td>
                <td>3-wertig</td>
              </tr>
              <tr>
                <td>Name des Fremdatoms</td>
                <td>Donator</td>
                <td>Akzeptor</td>
              </tr>
              <tr>
                <td>Hauptladungsträger</td>
                <td>Elektronen</td>
                <td>Löcher</td>
              </tr>
              <tr>
                <td>Ladung des festen Atomrumpfes</td>
                <td>positiv</td>
                <td>negativ</td>
              </tr>
            </tbody>
          </table>
        ),
      },
      {
        q: <>Warum nimmt die Leitfähigkeit von reinem Silizium mit steigender Temperatur zu? Warum ist es bei sehr tiefen Temperaturen ein Isolator?</>,
        a: (
          <>
            Mit steigender Temperatur brechen mehr Bindungen auf. Es entstehen mehr freie Elektronen und Löcher, die den Strom transportieren. Bei sehr tiefer Temperatur
            sind alle Valenzelektronen fest gebunden, es gibt keine beweglichen Ladungsträger.
          </>
        ),
        lines: 3,
      },
      {
        q: <>Ein n-dotierter Kristall hat viele freie Elektronen. Ist er deshalb negativ geladen? Begründe.</>,
        a: (
          <>
            Nein. Jedes freie Elektron stammt von einem Donatoratom, das dadurch zum positiven, ortsfesten Ion wurde. Die Gesamtladung bleibt null, der Kristall ist
            neutral.
          </>
        ),
        lines: 2,
      },
      {
        q: <>Erkläre, wie sich in einem p-dotierten Kristall ein Loch durch den Kristall bewegen kann, obwohl nur Elektronen &bdquo;springen&ldquo;.</>,
        a: (
          <>
            Ein Elektron aus einer benachbarten Bindung springt in das Loch und füllt es. An seiner alten Stelle fehlt nun ein Elektron: Das Loch ist an diese Stelle
            gewandert, also entgegen der Elektronenrichtung. Wiederholt sich das, wandert das Loch durch den Kristall wie eine positive Ladung.
          </>
        ),
        lines: 3,
      },
      {
        q: <>Zeichne ein Kristallgitter mit einem Phosphoratom (n-Typ) und eines mit einem Boratom (p-Typ) nach den Zeichenanleitungen 5 und 6 und beschrifte Donator, Akzeptor, Elektron und Loch.</>,
        a: (
          <>
            Vergleiche mit Abbildung 11 und Abbildung 12. Wichtig: Beim Phosphoratom bleibt ein Strich ohne Partner (freies Elektron), beim Boratom ist die vierte Bindung
            nur mit einem Strich besetzt und trägt ein offenes Loch.
          </>
        ),
        lines: 2,
      },
    ],
  },
  {
    part: 4,
    title: "Der p-n-Übergang und die Diode",
    items: [
      {
        q: (
          <>
            Bringe die Schritte der Entstehung der Raumladungszone in die richtige Reihenfolge (Zahlen 1 bis 4 eintragen):
            <br />
            ( ) Ein inneres elektrisches Feld verhindert weitere Diffusion.
            <br />
            ( ) Elektronen und Löcher diffundieren über die Grenzfläche.
            <br />
            ( ) Feste Atomrümpfe bleiben zurück, in n positiv, in p negativ.
            <br />
            ( ) Elektronen und Löcher rekombinieren in der Grenzschicht.
          </>
        ),
        a: <>Reihenfolge: Diffusion (1), Rekombination (2), feste Atomrümpfe bleiben zurück (3), inneres Feld verhindert weitere Diffusion (4).</>,
      },
      {
        q: <>Warum wächst die Raumladungszone nicht unbegrenzt weiter? Was ist die Diffusionsspannung?</>,
        a: (
          <>
            Das Feld der festen Ionen wirkt der Diffusion entgegen. Wenn die Feldkraft genauso groß ist wie die Diffusionsbewegung, stellt sich ein Gleichgewicht ein. Die
            Spannung über der Zone im Gleichgewicht heißt Diffusionsspannung (bei Silizium ca. 0,7 V).
          </>
        ),
        lines: 3,
      },
      {
        q: (
          <>
            Entscheide für jede Schaltung (Batterie, Diode und ein Vorwiderstand, der nicht gezeichnet ist), ob Strom fließt, und begründe.
          </>
        ),
        fig: (
          <Figure id="aufgdiode" caption="Drei Diodenschaltungen (zu Aufgabe 4.3). Es handelt sich um Silizium-Dioden, A = Anode, K = Kathode.">
            <FigAufgDiode />
          </Figure>
        ),
        a: (
          <>
            (a) Der Pluspol liegt über die Anode am p-Gebiet, die Spannung ist größer als 0,7 V: Durchlassrichtung, es fließt Strom.
            <br />
            (b) Der Pluspol liegt an der Kathode (n-Gebiet): Sperrrichtung, die Raumladungszone wird breiter, es fließt (fast) kein Strom.
            <br />
            (c) Durchlassrichtung, aber 0,5 V sind kleiner als die Schwellenspannung von 0,7 V: Die Sperrschicht bricht nicht zusammen, es fließt praktisch kein Strom.
          </>
        ),
      },
      {
        q: (
          <>
            (a) Eine Silizium-Diode liegt mit einem Vorwiderstand von 430 &Omega; in Durchlassrichtung an 5 V. Berechne den Strom.
            <br />
            (b) Welchen Vorwiderstand braucht man für 20 mA an 12 V?
          </>
        ),
        a: (
          <>
            (a) <i>I</i> = (5 V &minus; 0,7 V) / 430 &Omega; = 4,3 V / 430 &Omega; = <b>10 mA</b>.
            <br />
            (b) <i>R</i> = (12 V &minus; 0,7 V) / 0,020 A = 11,3 V / 0,020 A = <b>565 &Omega;</b>.
          </>
        ),
        lines: 3,
      },
      {
        q: <>An eine Diode wird eine Wechselspannung angelegt. Beschreibe, wie sich der Strom verhält, und erkläre den Begriff Gleichrichter.</>,
        a: (
          <>
            Nur wenn die Anode positiver als die Kathode ist (und die Spannung über etwa 0,7 V liegt), fließt Strom. Bei umgekehrter Polung sperrt die Diode. Aus dem
            Wechselstrom wird dadurch ein pulsierender Strom, der nur noch in einer Richtung fließt: Die Diode richtet gleich.
          </>
        ),
        lines: 3,
      },
      {
        q: <>Ordne zu: Welche Seite des Schaltzeichens gehört zum p-Gebiet, welche zum n-Gebiet? Wie heißen die Anschlüsse, und in welche Richtung zeigt das Dreieck?</>,
        a: (
          <>
            Das Dreieck (Anode) gehört zum p-Gebiet, der Strich (Kathode) zum n-Gebiet. Das Dreieck zeigt in die Durchlassrichtung, also in Richtung der technischen
            Stromrichtung.
          </>
        ),
        lines: 2,
      },
      {
        q: <>Beschreibe die Raumladungszone in Sperrrichtung. Woher kommt der kleine Sperrstrom?</>,
        a: (
          <>
            Die Zone wird breiter, weil Elektronen und Löcher von der Grenzschicht weggezogen werden. Der kleine Sperrstrom stammt von wenigen Elektron-Loch-Paaren, die
            durch Wärme in der Zone entstehen und vom starken Feld abgesaugt werden.
          </>
        ),
        lines: 2,
      },
    ],
  },
];

function Lines({ n }: { n: number }) {
  return (
    <div>
      {Array.from({ length: n }).map((_, i) => (
        <p key={i} className="answer-line">
          &nbsp;
        </p>
      ))}
    </div>
  );
}

export function TaskList({ part }: { part: number }) {
  const d = TASKS.find((t) => t.part === part)!;
  return (
    <div>
      <H2 id={`auf${part}`}>Aufgaben zu Teil {part}</H2>
      {d.items.map((t, i) => (
        <div key={i} className="task">
          <div>
            <span className="tn">Aufgabe {part}.{i + 1}</span>&nbsp; {t.q}
          </div>
          {t.fig}
          {t.lines ? <Lines n={t.lines} /> : null}
        </div>
      ))}
    </div>
  );
}

export function Solutions() {
  return (
    <div className="solutions">
      <H1 id="loesungen">Lösungen zu den Aufgaben</H1>
      {TASKS.map((d) => (
        <div key={d.part}>
          <h2>
            Teil {d.part}: {d.title}
          </h2>
          {d.items.map((t, i) => (
            <div key={i} className="sol-item">
              <span className="tn">
                {d.part}.{i + 1}
              </span>
              &nbsp; {t.a}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
