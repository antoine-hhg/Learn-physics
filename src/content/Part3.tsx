import { Draw, Extra, Figure, H1, H2, Merke, Ref } from "../components/Doc";
import { FigDotierung, FigSilizium } from "../figures/semi";

export function Part3() {
  return (
    <div>
      <H1 id="teil3">Teil 3: Halbleiter &amp; Dotierung</H1>

      <H2 id="s31">3.1 Eigenleitung (Reines Silizium)</H2>
      <p>
        Silizium (Si) hat 4 Valenzelektronen. Es bildet ein Kristallgitter, in dem jedes Atom mit 4 Nachbarn eine feste Elektronenpaarbindung eingeht.
      </p>
      <p>Bei Wärmezufuhr lösen sich einzelne Elektronen aus diesen Bindungen. Zurück bleiben Löcher (fehlende Elektronen).</p>
      <p>Sowohl die freien Elektronen als auch die Löcher können sich bewegen und tragen zum Stromfluss bei (Eigenleitung).</p>

      <Extra title="Zusatzerklärung: Was ist ein Halbleiter, und wie wandert ein Loch?">
        <ul>
          <li>
            <b>Valenzelektronen</b> sind die Elektronen der äußersten Schale eines Atoms. Nur sie sind für chemische Bindungen und die Leitung wichtig.
          </li>
          <li>
            Bei sehr tiefer Temperatur sind alle Elektronen fest in Bindungen gebunden: Silizium ist dann ein <b>Isolator</b>. Ein Metall hat dagegen immer freie
            Elektronen und ist ein <b>Leiter</b>. Ein Halbleiter liegt dazwischen.
          </li>
          <li>
            <b>Mit steigender Temperatur nimmt die Leitfähigkeit eines Halbleiters zu</b>, weil mehr Bindungen aufbrechen und mehr Elektron-Loch-Paare entstehen. Bei
            Metallen ist es umgekehrt: Sie leiten bei Wärme schlechter.
          </li>
          <li>
            <b>Lochleitung:</b> Ein Elektron aus einer Nachbarbindung kann in ein Loch springen. Dort ist das Loch dann gefüllt, an der alten Stelle entsteht ein neues Loch.
            Das Loch hat sich also entgegen der Elektronenrichtung bewegt. Es verhält sich wie eine bewegliche positive Ladung.
          </li>
          <li>
            Elektronen und Löcher entstehen immer <b>paarweise</b>. Treffen sie wieder aufeinander, <b>rekombinieren</b> sie: Das Elektron füllt das Loch, beide
            verschwinden.
          </li>
        </ul>
      </Extra>

      <Draw n={5} title="Siliziumgitter">
        <ul>
          <li>Zeichne ein Raster aus Kreisen (Si-Atome). Zeichne zwischen jedem Atom zwei kurze Striche als Bindung.</li>
          <li>Zeichne eine Lücke (ein Strich fehlt) = Loch. Zeichne daneben ein kleines freies Elektron (e⁻).</li>
        </ul>
      </Draw>
      <Figure id="silizium" caption="Siliziumgitter (zweidimensional vereinfacht). Ein Strich entspricht einem Valenzelektron, zwei Striche zwischen zwei Atomen sind eine Elektronenpaarbindung.">
        <FigSilizium />
      </Figure>

      <H2 id="s32">3.2 Dotierung (Fremdatome einbringen)</H2>
      <p>Um die Leitfähigkeit zu erhöhen, werden gezielt Fremdatome eingebaut.</p>

      <h3>n-Dotierung (negativ)</h3>
      <ul>
        <li>Einbau von 5-wertigen Atomen (z. B. Phosphor, Arsen). Sie haben 5 Valenzelektronen.</li>
        <li>Vier Elektronen gehen die Bindung ein, ein Elektron ist überschüssig und frei beweglich.</li>
        <li>
          Das Fremdatom nennt man <b>Donator</b> (Elektronenspender).
        </li>
        <li>
          Hauptladungsträger: <b>Elektronen</b>.
        </li>
      </ul>

      <h3>p-Dotierung (positiv)</h3>
      <ul>
        <li>Einbau von 3-wertigen Atomen (z. B. Aluminium, Bor). Sie haben nur 3 Valenzelektronen.</li>
        <li>Es fehlt ein Elektron, um alle 4 Bindungen zu schließen. Es entsteht ein Loch.</li>
        <li>
          Das Fremdatom nennt man <b>Akzeptor</b> (Elektronenaufnehmer).
        </li>
        <li>
          Hauptladungsträger: <b>Löcher</b>.
        </li>
      </ul>

      <Draw n={6} title="Dotierung">
        <ul>
          <li>
            <b>n-Typ:</b> Zeichne ein Gitter mit einem Atom, das 5 Striche hat. Ein Strich zeigt ins Nichts, daneben fliegt ein freies Elektron.
          </li>
          <li>
            <b>p-Typ:</b> Zeichne ein Gitter mit einem Atom, das nur 3 Striche hat. An der vierten Stelle ist ein offener Kreis (Loch).
          </li>
        </ul>
      </Draw>
      <Figure id="dotierung" caption="Dotierung: (a) n-Typ mit einem Phosphoratom, (b) p-Typ mit einem Boratom. Das Gitter ist wie in Abbildung 11 vereinfacht dargestellt.">
        <FigDotierung />
      </Figure>

      <Extra title="Zusatzerklärung: Ist ein dotierter Kristall geladen?">
        <ul>
          <li>
            <b>Nein, jeder dotierte Kristall bleibt als Ganzes elektrisch neutral.</b> Das Phosphoratom hat im Kern ein Proton mehr als Silizium. Gibt es sein
            überschüssiges Elektron ab, bleibt ein <b>ortsfestes positives Ion (P⁺)</b> zurück. Der Kristall hat also genauso viele positive wie negative Ladungen.
          </li>
          <li>
            Entsprechend nimmt das Boratom ein Elektron aus der Umgebung auf und wird zum <b>ortsfesten negativen Ion (B⁻)</b>. Das fehlende Elektron ist das bewegliche
            Loch.
          </li>
          <li>
            <b>Wichtig:</b> Die Ionen sitzen fest im Gitter, nur die Elektronen (n-Typ) bzw. Löcher (p-Typ) sind beweglich. Diese festen Ionen bilden später die
            Raumladungszone im p-n-Übergang.
          </li>
          <li>
            Schon sehr wenig Fremdatome genügen: Etwa ein Fremdatom auf eine Million Siliziumatome vervielfacht die Leitfähigkeit. Dotierte Halbleiter leiten viel besser
            als reines Silizium.
          </li>
        </ul>
      </Extra>

      <Merke title="Vergleich n-Typ und p-Typ">
        <table>
          <tbody>
            <tr>
              <th></th>
              <th>n-Dotierung</th>
              <th>p-Dotierung</th>
            </tr>
            <tr>
              <td>Fremdatom</td>
              <td>5-wertig (Phosphor, Arsen)</td>
              <td>3-wertig (Bor, Aluminium)</td>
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
              <td>Fester Atomrumpf</td>
              <td>positiv (P⁺)</td>
              <td>negativ (B⁻)</td>
            </tr>
            <tr>
              <td>Gesamtladung des Kristalls</td>
              <td>neutral</td>
              <td>neutral</td>
            </tr>
          </tbody>
        </table>
      </Merke>
      <p className="small">
        Zur Orientierung: In den Abbildungen dieses Skripts gilt <Ref id="silizium" /> für reines Silizium und <Ref id="dotierung" /> für die Dotierung.
      </p>
    </div>
  );
}
