import { Draw, Extra, Figure, H1, H2, Merke, Ref } from "../components/Doc";
import { FigMotor3D, FigRotorMit, FigRotorOhne } from "../figures/motor";

export function Part2() {
  return (
    <div>
      <H1 id="teil2">Teil 2: Der Elektromotor</H1>

      <H2 id="s21">2.1 Das Grundprinzip (Leiterschleife im Magnetfeld)</H2>
      <p>
        Eine rechteckige Leiterschleife befindet sich zwischen einem Nord- und einem Südpol. Fließt Strom hindurch, wirkt auf die eine Seite die Lorentzkraft nach oben,
        auf die andere Seite nach unten. Es entsteht ein Drehmoment und die Schleife dreht sich.
      </p>

      <Extra title="Zusatzerklärung: Warum entstehen entgegengesetzte Kräfte?">
        <ul>
          <li>
            Der Strom fließt in der Schleife hin und zurück. Auf der einen Seite fließt er zum Betrachter hin, auf der gegenüberliegenden Seite vom Betrachter weg. Das
            Magnetfeld ist an beiden Stellen gleich gerichtet (von N nach S).
          </li>
          <li>
            Nach der Drei-Finger-Regel ergibt sich dadurch für die beiden Seiten <b>entgegengesetzte Kräfte</b>: die eine Seite wird nach oben, die andere nach unten
            gedrückt (<Ref id="motor" />).
          </li>
          <li>
            Zwei gleich große, entgegengesetzte Kräfte an verschiedenen Orten ergeben kein Kräfte-Gleichgewicht, sondern ein <b>Drehmoment</b>. Es ist am größten, wenn
            die Schleifenebene parallel zu den Feldlinien liegt (Hebelarm maximal).
          </li>
          <li>
            Die Seiten der Schleife, die parallel zum Feld liegen, erfahren keine Kraft. Sie dienen nur als Verbindung.
          </li>
        </ul>
      </Extra>

      <H2 id="s22">2.2 Das Problem und die Lösung (Der Kommutator)</H2>
      <p>
        <b>Problem:</b> Nach einer halben Umdrehung würde die Kraft die Schleife wieder zurückziehen. Sie würde nur hin- und herpendeln.
      </p>
      <p>
        <b>Lösung (Kommutator / Stromwender):</b> Ein in zwei Hälften geteilter Schleifring, der mit der Spule verbunden ist. Zwei feststehende Kohlebürsten schleifen
        darauf.
      </p>
      <p>
        Nach jeder halben Umdrehung wechselt die Stromrichtung in der Spule (Umpolung). Dadurch wirkt die Kraft immer in die gleiche Drehrichtung. Der Motor läuft
        kontinuierlich.
      </p>

      <Merke>
        <ul>
          <li>Ohne Kommutator: Strom immer gleich, Drehmoment kehrt sich nach dem Totpunkt um, die Schleife pendelt.</li>
          <li>Mit Kommutator: Strom wechselt im Totpunkt die Richtung, das Drehmoment hat immer dasselbe Vorzeichen, die Schleife läuft weiter.</li>
        </ul>
      </Merke>

      <Draw n={4} title="Motor mit Kommutator">
        <ul>
          <li>Zeichne links einen roten N-Pol, rechts einen grünen S-Pol. Dazwischen eine rechteckige Drahtschleife.</li>
          <li>Zeichne an der linken Drahtseite einen Pfeil nach oben (Kraft), an der rechten einen Pfeil nach unten.</li>
          <li>Zeichne unten an der Achse den Kommutator (zwei getrennte Halbkreise) und zwei schleifende Kontakte (Bürsten), die mit + und &minus; verbunden sind.</li>
        </ul>
      </Draw>

      <Figure id="motor" caption="Einfacher Gleichstrommotor in räumlicher Darstellung. Die Schleife hat sich um 18° im Uhrzeigersinn aus der waagerechten Lage gedreht.">
        <FigMotor3D />
      </Figure>

      <h3>Warum der Kommutator nötig ist: Blick entlang der Achse</h3>
      <p>
        Die folgenden Bilder zeigen den Motor von vorn, in Richtung der Drehachse. Die beiden Leiterseiten A (blau) und B (orange) sind als Kreise dargestellt. Ein
        <b> Punkt</b> bedeutet Strom auf den Betrachter zu, ein <b>Kreuz</b> Strom vom Betrachter weg. Das Magnetfeld zeigt immer nach rechts, daher erfährt eine Seite
        mit Punkt die Kraft nach oben, eine Seite mit Kreuz die Kraft nach unten.
      </p>
      <p>
        <b>Ohne Kommutator</b> (<Ref id="ohne" />): Die Seite A führt immer Strom aus der Ebene heraus. Kommt sie bei der Drehung auf die rechte Seite, wird sie nach oben
        gedrückt, also gegen die Drehrichtung.
      </p>
      <Figure id="ohne" caption="Schleife ohne Kommutator. Beim Drehwinkel 135° bremst das Drehmoment die Drehung ab (Pendelbewegung).">
        <FigRotorOhne />
      </Figure>
      <p>
        <b>Mit Kommutator</b> (<Ref id="mit" />): Die Bürsten stehen fest. Im Totpunkt (Schleifenebene senkrecht zum Feld) liegen sie genau auf der Lücke zwischen den
        Halbringen, der Strom ist kurzzeitig null. Danach berührt jede Bürste die andere Halbringhälfte, der Strom in der Schleife kehrt sich um. Immer die Seite, die
        gerade rechts ist, hat Strom in die Ebene hinein, immer die linke Seite hat Strom aus der Ebene heraus.
      </p>
      <Figure id="mit" caption="Schleife mit Kommutator. Die Umpolung im Totpunkt sorgt dafür, dass das Drehmoment immer im Uhrzeigersinn wirkt.">
        <FigRotorMit />
      </Figure>

      <Extra title="Zusatzerklärung: Praxis und Verbesserungen">
        <ul>
          <li>
            <b>Totpunkt:</b> In der senkrechten Stellung wirkt kein Drehmoment, weil die Kräfte genau entlang der Schleifenebene zeigen. Der Motor überwindet sie durch
            seinen <b>Schwung</b> (Trägheit). Echte Motoren haben mehrere gegeneinander versetzte Spulen, damit immer mindestens eine Spule ein Drehmoment erzeugt.
          </li>
          <li>
            <b>Drehmoment und Drehzahl erhöhen:</b> größere Stromstärke, stärkere Magnete, mehr Windungen, Eisenkern in der Spule.
          </li>
          <li>
            <b>Drehrichtung umkehren:</b> Batterie umpolen oder die Magnetpole vertauschen. Wird beides geändert, bleibt die Drehrichtung gleich.
          </li>
          <li>
            <b>Energie:</b> Der Motor wandelt elektrische Energie in Bewegungsenergie um. Der Wirkungsgrad ist nie 100 Prozent, ein Teil geht durch Reibung und die
            Erwärmung der Drähte verloren.
          </li>
        </ul>
      </Extra>
    </div>
  );
}
