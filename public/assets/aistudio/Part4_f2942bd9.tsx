import { Draw, Extra, Figure, H1, H2, Merke, Ref } from "../components/Doc";
import { FigBetrieb, FigDiode, FigPN } from "../figures/diode";

export function Part4() {
  return (
    <div>
      <H1 id="teil4">Teil 4: Der p-n-Übergang (Die Diode)</H1>

      <H2 id="s41">4.1 Entstehung der Raumladungszone</H2>
      <p>
        Bringt man eine p-Schicht (viele Löcher) und eine n-Schicht (viele Elektronen) zusammen, diffundieren (wandern) Elektronen von n nach p und Löcher von p nach n.
      </p>
      <p>
        In der Grenzschicht rekombinieren sie. Zurück bleiben die festen Atomrümpfe: In der n-Schicht sind sie positiv geladen, in der p-Schicht negativ.
      </p>
      <p>
        Es entsteht eine Raumladungszone mit einem inneren elektrischen Feld (von + nach &minus;). Dieses Feld verhindert, dass noch mehr Ladungsträger wandern
        (Gleichgewicht).
      </p>

      <Extra title="Zusatzerklärung: Die Entstehung in vier Schritten">
        <ol>
          <li>
            <b>Diffusion:</b> Auf der n-Seite gibt es viele Elektronen, auf der p-Seite fast keine. Aus diesem Konzentrationsunterschied wandern Elektronen nach links in
            die p-Schicht. Genauso wandern Löcher nach rechts in die n-Schicht.
          </li>
          <li>
            <b>Rekombination:</b> Ein Elektron, das in die p-Schicht gelangt, trifft auf ein Loch und füllt es. Beide Ladungsträger sind verschwunden.
          </li>
          <li>
            <b>Raumladung:</b> Bei den Donatoren in der n-Schicht fehlt nun das bewegliche Elektron: Es bleibt ein fest eingebautes positives Ion. In der p-Schicht
            bleiben fest eingebaute negative Ionen zurück. Dieser Bereich enthält kaum bewegliche Ladungsträger und heißt deshalb auch <b>Sperrschicht</b>.
          </li>
          <li>
            <b>Gleichgewicht:</b> Die Ionen erzeugen ein elektrisches Feld, das von der positiven zur negativen Seite zeigt (von n nach p). Es drängt Elektronen zurück
            nach n und Löcher zurück nach p. Sobald diese Feldkraft die Diffusion genau ausgleicht, wächst die Zone nicht weiter. Die zugehörige Spannung über der Zone
            heißt <b>Diffusionsspannung</b> und beträgt bei Silizium etwa 0,7 V.
          </li>
        </ol>
        <p>
          Die Diffusionsspannung kann man mit einem Voltmeter nicht messen. Sie ist eine innere Spannung des Kristalls (<Ref id="pn" />, unten).
        </p>
      </Extra>

      <Draw n={7} title="p-n-Übergang & Diode">
        <ul>
          <li>
            <b>Übergang:</b> Zeichne links einen blauen Block (p) und rechts einen roten Block (n). In der Mitte ein grauer Streifen. Zeichne im grauen Streifen auf der
            linken Seite Minuszeichen (Atomrümpfe der p-Schicht) und rechts Pluszeichen (Atomrümpfe der n-Schicht). Zeichne Pfeile für die Diffusion (Elektronen nach
            links, Löcher nach rechts).
          </li>
          <li>
            <b>Schaltzeichen der Diode:</b> Zeichne ein Dreieck, dessen Spitze auf einen senkrechten Strich zeigt. Das Dreieck ist die Anode (p), der Strich die Kathode
            (n). Die Spitze zeigt in Richtung des technischen Stromflusses (Durchlassrichtung).
          </li>
        </ul>
      </Draw>

      <Figure id="pn" caption="p-n-Übergang im Gleichgewicht, darunter Raumladungsdichte, elektrische Feldstärke und Potenzial entlang des Kristalls.">
        <FigPN />
      </Figure>

      <H2 id="s42">4.2 Die Diode in Betrieb</H2>

      <h3>Durchlassrichtung (Forward Bias)</h3>
      <ul>
        <li>Pluspol an p, Minuspol an n.</li>
        <li>Die äußere Spannung drückt die Ladungsträger in die Raumladungszone und verkleinert sie.</li>
        <li>Ist die Spannung größer als die Schwellenspannung (bei Silizium ca. 0,7 V), bricht die Sperrschicht zusammen und Strom fließt.</li>
      </ul>

      <h3>Sperrrichtung (Reverse Bias)</h3>
      <ul>
        <li>Minuspol an p, Pluspol an n.</li>
        <li>Die äußere Spannung zieht die Ladungsträger von der Grenzschicht weg. Die Raumladungszone wird breiter.</li>
        <li>Kein Strom fließt (nur ein minimaler Sperrstrom).</li>
      </ul>

      <Figure id="betrieb" caption="Diode in Durchlassrichtung (a) und in Sperrrichtung (b). Die Breite der Raumladungszone (RLZ) ändert sich mit der Polung.">
        <FigBetrieb />
      </Figure>

      <Extra title="Zusatzerklärung: Warum sperrt die Diode, und warum erst ab 0,7 V?">
        <ul>
          <li>
            <b>Durchlass:</b> Der Pluspol drückt Löcher aus der p-Schicht, der Minuspol drückt Elektronen aus der n-Schicht zur Grenze. Die äußere Spannung wirkt dem
            inneren Feld entgegen. Solange sie kleiner als die Diffusionsspannung (ca. 0,7 V) ist, bleibt noch eine Sperrschicht übrig und der Strom ist verschwindend
            klein. Erst darüber gelingt es den Ladungsträgern, die Zone zu überqueren, und der Strom steigt sehr steil an.
          </li>
          <li>
            <b>Sperrung:</b> Der Pluspol an n zieht die Elektronen aus der Grenzschicht heraus, der Minuspol an p zieht die Löcher heraus. Es bleiben mehr feste Ionen
            ungeschützt zurück, die Zone wird breiter und das innere Feld stärker. Ladungsträger können sie nicht überwinden.
          </li>
          <li>
            Der winzige <b>Sperrstrom</b> kommt von wenigen Elektron-Loch-Paaren, die durch Wärme in der Sperrschicht entstehen und vom Feld abgesaugt werden.
          </li>
          <li>
            <b>Vorwiderstand:</b> Oberhalb der Schwellenspannung steigt der Strom so steil an, dass die Diode ohne Begrenzung zerstört würde. In der Praxis liegt immer
            ein Widerstand in Reihe. Dann gilt für den Strom <i>I</i> = (<i>U</i> &minus; 0,7 V) / <i>R</i>.
          </li>
          <li>
            <b>Anwendungen:</b> Gleichrichter (aus Wechselspannung wird Gleichspannung, weil nur eine Stromrichtung durchgelassen wird), Verpolungsschutz, Leuchtdioden.
          </li>
        </ul>
      </Extra>

      <Figure id="diode" caption="Schaltzeichen der Diode mit zugehörigem p-n-Aufbau und schematische Kennlinie einer Siliziumdiode.">
        <FigDiode />
      </Figure>

      <Merke title="Merke: Durchlass und Sperrung im Vergleich">
        <table>
          <tbody>
            <tr>
              <th></th>
              <th>Durchlassrichtung</th>
              <th>Sperrrichtung</th>
            </tr>
            <tr>
              <td>Polung</td>
              <td>Plus an p (Anode), Minus an n (Kathode)</td>
              <td>Minus an p (Anode), Plus an n (Kathode)</td>
            </tr>
            <tr>
              <td>Raumladungszone</td>
              <td>wird schmaler</td>
              <td>wird breiter</td>
            </tr>
            <tr>
              <td>Ladungsträger</td>
              <td>werden zur Grenzschicht gedrückt</td>
              <td>werden von der Grenzschicht weggezogen</td>
            </tr>
            <tr>
              <td>Strom</td>
              <td>fließt ab ca. 0,7 V (Si)</td>
              <td>praktisch null (nur Sperrstrom)</td>
            </tr>
          </tbody>
        </table>
      </Merke>
    </div>
  );
}
