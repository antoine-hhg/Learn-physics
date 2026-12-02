import { Draw, Extra, Figure, H1, H2, Ref } from "../components/Doc";
import { FigStabmagnet, FigHufeisen, FigSuperposition } from "../figures/magnets";
import { FigLeiter, FigSpule } from "../figures/conductor";
import { FigLorentz, FigHand } from "../figures/lorentz";

export function Part1() {
  return (
    <div>
      <H1 id="teil1">Teil 1: Elektromagnetismus &amp; Lorentzkraft</H1>

      <H2 id="s11">1.1 Grundlagen magnetischer Felder</H2>
      <p>
        Ein Magnet ist von einem <b>Magnetfeld</b> umgeben. Auf andere Magnete und auf Eisen wirkt in diesem Feld eine Kraft. Das Feld selbst kann man nicht sehen. Man
        stellt es deshalb durch <b>Feldlinien</b> dar. Sie sind ein Modell, kein reales Objekt, aber sie zeigen Richtung und Stärke der Kraftwirkung zuverlässig an.
      </p>
      <ul>
        <li>
          <b>Feldlinien:</b> Sie verlaufen außerhalb eines Magneten immer vom Nordpol zum Südpol. Sie sind geschlossene Linien (auch durch das Innere des Magneten) und
          schneiden sich niemals.
        </li>
        <li>
          <b>Homogenes Feld:</b> Die Feldlinien verlaufen parallel und haben überall den gleichen Abstand (zum Beispiel zwischen den Polen eines Hufeisenmagneten). Die
          Kraftwirkung ist überall identisch.
        </li>
        <li>
          <b>Superpositionsprinzip:</b> Überlagern sich mehrere Magnetfelder, addieren sich die Kräfte vektoriell. Ungleichnamige Pole (Nord und Süd) ziehen sich an,
          gleichnamige Pole (Nord und Nord oder Süd und Süd) stoßen sich ab.
        </li>
      </ul>

      <Extra title="Zusatzerklärung: Wie liest man ein Feldlinienbild?">
        <ul>
          <li>
            <b>Dichte der Linien = Stärke des Feldes.</b> Dort, wo die Linien eng beieinander liegen (an den Polen), ist die Kraft am größten. Weit entfernt vom Magneten
            sind die Linien weit auseinander, die Kraft ist klein.
          </li>
          <li>
            <b>Die Richtung der Linie</b> ist die Richtung, in die ein kleiner frei beweglicher Nordpol (Probemagnet) gedrückt würde.
          </li>
          <li>
            <b>Magnetpole gibt es nur paarweise.</b> Teilt man einen Stabmagneten in der Mitte, erhält man zwei kleinere Magnete mit je einem Nord- und einem Südpol, nie
            einen einzelnen Pol.
          </li>
          <li>
            Im Innern eines Magneten laufen die Feldlinien von Süd nach Nord. Erst dadurch werden sie zu geschlossenen Kurven (siehe <Ref id="stab" />).
          </li>
        </ul>
      </Extra>

      <Draw n={1} title="Magnetfelder">
        <ul>
          <li>
            <b>Stabmagnet:</b> Zeichne einen rechteckigen Balken, links rot (Nord), rechts grün (Süd). Zeichne geschwungene Pfeile, die von Nord außen herum zu Süd
            verlaufen.
          </li>
          <li>
            <b>Hufeisenmagnet:</b> Zeichne ein &bdquo;U&ldquo; (oben rot, unten grün). Ziehe gerade, parallele Pfeile mit gleichem Abstand vom roten zum grünen Schenkel.
            Das ist ein homogenes Feld.
          </li>
        </ul>
      </Draw>

      <Figure id="stab" caption="Stabmagnet. Die Feldlinien sind mit Hilfe der Ströme einer Spule berechnet und verlaufen außen von N nach S, innen von S nach N.">
        <FigStabmagnet />
      </Figure>
      <Figure id="hufeisen" caption="Hufeisenmagnet (hier liegend gezeichnet, oben Nordpol, unten Südpol). Im Luftspalt ist das Feld homogen.">
        <FigHufeisen />
      </Figure>

      <h3>Superposition: zwei Magnete nebeneinander</h3>
      <p>
        Die Felder zweier Magnete überlagern sich an jedem Punkt vektoriell. In <Ref id="superpos" /> sieht man das Ergebnis: Zwischen ungleichnamigen Polen verlaufen
        die Linien direkt von Nord nach Süd und verdichten sich. Zwischen gleichnamigen Polen weichen die Linien einander aus. In der Mitte hebt sich das Feld auf, dort
        ist die Feldstärke null.
      </p>
      <Figure id="superpos" caption="Superposition der Felder zweier Stabmagnete. Die Abbildung zeigt einen Ausschnitt (Rahmen).">
        <FigSuperposition />
      </Figure>

      <H2 id="s12">1.2 Das Magnetfeld stromdurchflossener Leiter</H2>
      <p>
        Fließt Strom durch einen Leiter, erzeugt er ein Magnetfeld. Das ist die Grundlage des Elektromagnetismus. Der Strom ist also die Ursache des Feldes, bei einem
        Dauermagneten sind es die geordneten Elementarmagnete im Material.
      </p>

      <h3>Gerader Leiter</h3>
      <p>
        <b>Rechte-Faust-Regel:</b> Umfasse den Leiter mit der rechten Hand. Der Daumen zeigt in Richtung der technischen Stromrichtung (von Plus nach Minus). Die
        gekrümmten Finger zeigen die Richtung der kreisförmigen Feldlinien an.
      </p>

      <h3>Spule (Zylinderspule)</h3>
      <p>Eine Spule verhält sich wie ein Stabmagnet. Im Inneren ist das Feld homogen.</p>
      <p>
        <b>Rechte-Faust-Regel für Spulen:</b> Umfasse die Spule so, dass die Finger in Richtung des Stromflusses (durch die Windungen) zeigen. Der abgespreizte Daumen
        zeigt zum Nordpol der Spule.
      </p>

      <Extra title="Zusatzerklärung: Zwei Regeln, ein Prinzip">
        <ul>
          <li>
            Beim <b>geraden Leiter</b> zeigt der Daumen in die Stromrichtung, die Finger geben das Feld an. Bei der <b>Spule</b> ist es genau umgekehrt: Die Finger geben
            den Strom an, der Daumen das Feld (Nordpol).
          </li>
          <li>
            Eine Spule ist ein zu vielen Windungen aufgewickelter Leiter. Die Felder der einzelnen Windungen überlagern sich im Inneren und verstärken sich dort.
          </li>
          <li>
            <b>Das Feld einer Spule wird stärker durch:</b> größere Stromstärke, mehr Windungen pro Länge und einen Eisenkern im Inneren.
          </li>
          <li>
            Kehrt man die Stromrichtung um, vertauschen sich Nord- und Südpol der Spule. Das ist der große Vorteil gegenüber einem Dauermagneten: Der Elektromagnet
            lässt sich ein- und ausschalten und umpolen.
          </li>
          <li>
            Um die Blickrichtung zu beschreiben, nutzt man in Zeichnungen: <b>Punkt</b> = Strom kommt aus der Zeichenebene auf den Betrachter zu (Pfeilspitze),{" "}
            <b>Kreuz</b> = Strom fließt von dir weg in die Ebene hinein (Pfeilende).
          </li>
        </ul>
      </Extra>

      <Draw n={2} title="Feld um Leiter und Spule">
        <ul>
          <li>
            <b>Leiter:</b> Zeichne einen senkrechten Draht. Zeichne einen Pfeil am Draht nach oben (Strom I). Zeichne drei konzentrische Kreise um den Draht. Setze Pfeile
            auf die Kreise (von oben betrachtet: gegen den Uhrzeigersinn).
          </li>
          <li>
            <b>Spule:</b> Zeichne eine liegende Feder (Spule). Zeichne Feldlinien, die im Inneren gerade und außen geschwungen (wie bei einem Stabmagneten) verlaufen.
            Beschrifte die Enden mit N und S.
          </li>
        </ul>
      </Draw>

      <Figure id="leiter" caption="Magnetfeld um einen geraden Leiter. Die Feldlinien sind konzentrische Kreise; ihre Richtung folgt aus der Rechte-Faust-Regel.">
        <FigLeiter />
      </Figure>
      <Figure id="spule" caption="Zylinderspule mit Stromrichtung (rot), Feldlinien (blau) und Polen. Auf der vorderen Seite fließt der Strom aufwärts, daher liegt der Nordpol links.">
        <FigSpule />
      </Figure>

      <H2 id="s13">1.3 Die Lorentzkraft</H2>
      <p>
        Die Lorentzkraft ist die Kraft, die auf bewegte Ladungen (bzw. stromdurchflossene Leiter) in einem Magnetfeld wirkt. Sie ist am größten, wenn Stromrichtung und
        Magnetfeld senkrecht aufeinander stehen. Verlaufen Strom und Feld parallel, ist die Kraft null.
      </p>

      <h3>Drei-Finger-Regel der rechten Hand</h3>
      <p>Sie gilt für positive Ladungen bzw. für die technische Stromrichtung.</p>
      <ul>
        <li>
          <b>Daumen:</b> Stromrichtung (von + nach &minus;)
        </li>
        <li>
          <b>Zeigefinger:</b> Magnetfeldrichtung (von Nord nach Süd)
        </li>
        <li>
          <b>Mittelfinger:</b> Kraftrichtung (Lorentzkraft), zeigt senkrecht von der Handfläche weg
        </li>
      </ul>
      <p>
        <b>Achtung:</b> Bei Elektronen (negative Ladung) zeigt die Kraft in die entgegengesetzte Richtung (oder man nutzt die linke Hand).
      </p>

      <Extra title="Zusatzerklärung: Größe der Kraft und Vorgehen">
        <p>
          Für einen geraden Leiter der Länge <i>l</i>, der senkrecht zum Feld steht, gilt:
        </p>
        <p className="formula">
          <i>F</i> = <i>B</i> · <i>I</i> · <i>l</i>
        </p>
        <p>
          Dabei ist <i>B</i> die magnetische Flussdichte in Tesla (T), <i>I</i> die Stromstärke in Ampere (A) und <i>l</i> die vom Feld durchsetzte Leiterlänge in Meter
          (m). Es gilt 1 T = 1 N/(A·m). Für eine einzelne Ladung <i>q</i> mit der Geschwindigkeit <i>v</i> senkrecht zum Feld gilt <i>F</i> = <i>q</i> · <i>v</i> ·{" "}
          <i>B</i>.
        </p>
        <p>
          <b>Vorgehen in drei Schritten:</b>
        </p>
        <ol>
          <li>Stromrichtung bestimmen (technisch, von + nach &minus;). Bei Elektronen die Bewegungsrichtung umkehren.</li>
          <li>Feldrichtung bestimmen (von Nord nach Süd).</li>
          <li>Rechte Hand anlegen: Daumen = Strom, Zeigefinger = Feld, Mittelfinger = Kraft.</li>
        </ol>
        <p>
          <b>Beispiel:</b> Ein Leiter von 8 cm Länge führt 5 A und steht senkrecht in einem Feld von 0,2 T. Dann ist <i>F</i> = 0,2 T · 5 A · 0,08 m = 0,08 N.
        </p>
      </Extra>

      <Draw n={3} title="Drei-Finger-Regel">
        <ul>
          <li>Zeichne eine rechte Hand. Daumen zeigt nach oben, Zeigefinger nach vorne, Mittelfinger nach rechts (jeweils 90° Winkel).</li>
          <li>Beschrifte: Daumen = I (Strom), Zeigefinger = B (Magnetfeld), Mittelfinger = F (Kraft).</li>
        </ul>
      </Draw>

      <Figure id="hand" caption="Drei-Finger-Regel der rechten Hand (schematisch) und die drei Richtungen im Raum.">
        <FigHand />
      </Figure>
      <Figure id="lorentz" caption="Leiter im Magnetfeld: Die Kraftrichtung kehrt sich um, wenn der Strom umgekehrt wird. Für Elektronen gilt die entgegengesetzte Richtung wie für die technische Stromrichtung.">
        <FigLorentz />
      </Figure>
    </div>
  );
}
