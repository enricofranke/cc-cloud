import * as C from "./code.ts";
import { FIRST_SCRIPT, apiReference, sandboxLists } from "./cloudapi.ts";

const { code, recipe, RECIPES: R } = C;

export const de: Record<string, string> = {
  // ---------------------------------------------------------------- start
  start: `# Erste Schritte

CC: Cloud bringt deine Maschinen, dein Lager, deinen Redstone und deine Computer auf ein Dashboard in jedem Browser: PC, Tablet oder Handy. Das Dashboard läuft im Mod auf deinem eigenen Minecraft-Server, ganz ohne Konto. Standardmäßig bleibt es in deinem eigenen Netzwerk; von überall erreichst du es mit dem kostenlosen, optionalen [CC: Cloud Connect](#anywhere).

> **Tipp:** Der schnellste Weg: Cloud Mainframe craften, mit Strom versorgen, einen Cloud Uplink an eine Maschine oder einen Cloud Computer setzen, beide mit einer Cloud Link Card verbinden und den Browser koppeln. Das Gerät erscheint automatisch auf dem Dashboard – ganz ohne Code.
>
> Du willst nur eine Lampe schalten? Eine **Cloud-Lampe** setzen (oder einen Cloud-Schalter neben deine Redstone-Lampen) und verbinden – sie erscheint als Schalter im Dashboard. Siehe [Redstone-Geräte](/docs/redstone).

## Installation {#install}

Lege **CC: Cloud** in den \`mods\`-Ordner von Client **und** Server (Minecraft 26.1.2, NeoForge). Im Einzelspieler reicht der Client. **CC: Tweaked** (1.120.0 oder neuer) ist optional: Es ergänzt die Blöcke und Peripheriegeräte von ComputerCraft ([was sich ändert](#cc-tweaked)). Jedes Release hat drei Downloads:

| Datei | Nimm sie, wenn |
|---|---|
| \`cccloud-<version>.jar\` | du auf deinem eigenen Server oder im Einzelspieler spielst. Sie bringt die Quests mit (unten). |
| \`cccloud-<version>-modpack.jar\` | du ein Modpack baust: dieselbe Mod, aber sie fasst das Questbuch nie an. |
| \`cccloud-quests-atm11-<version>.zip\` | du ein Modpack baust oder die Quests von Hand installierst: die Quest-Kapitel. |

Client und Server brauchen **denselben CC: Cloud-Build**. Weicht deiner ab, kommst du trotzdem rein, und der Chat sagt es dir beim Beitreten – mit einem Link zur Jar des Servers. Siehe [Deine Version ist nicht die des Servers](/docs/faq#version-mismatch).

### Mit oder ohne CC: Tweaked {#cc-tweaked}

Der [Cloud Computer und der Advanced Cloud Computer](/docs/computers) sind in CC: Cloud enthalten. Öffne den Computer per Rechtsklick, schalte ihn ein und gib **help** ein. Mit **edit startup.lua** schreibst du ein Programm für den Systemstart. Bring einen Cloud Uplink an und verbinde ihn mit einem Mainframe, um Terminal und Editor im Browser zu nutzen.

| | Ohne CC: Tweaked | Mit CC: Tweaked |
|---|---|---|
| Mainframe, Uplinks, Sonden, Relays, Fiber Cable, Upgrades | ✓ | ✓ |
| Maschinen-, Energie-, Tank- und Lager-Karten, AE2-/RS-Bridges, Redstone-Geräte, Sensoren | ✓ | ✓ |
| Dashboard, Regeln, Szenen, Zeitpläne, Vorlagen, Push, Verlauf, Berichte, API, Tablet, Display | ✓ | ✓ |
| Cloud Computer, Lua-Shell, Browser-Terminal, Editor, Cloud Scripts und WebAssembly | ✓ | ✓ |
| ComputerCraft-Computer, eigene Lua-Widgets über **cloud_uplink**, Installationen aus dem Script Store | – | ✓ |
| Peripherie-Karte, Karten für Maschinen im Kabelnetz eines Computers | – | ✓ |
| CC-Netzwerkkabel und Wired Modems als Verbindung | – | ✓ |

Ohne CC: Tweaked nehmen die Rezepte mit CC-Teilen stattdessen Vanilla-Items (markiert mit **Nur ohne CC: Tweaked**, siehe [die Rezepte](#recipes)), das Questbuch bekommt nur das CC: Cloud-Kapitel, und im Script Store kannst du stöbern, aber nichts installieren. Installierst du CC: Tweaked später, kommt der Rest dazu – Mainframes, Verknüpfungen und Dashboards bleiben, wie sie sind.

### Quests (FTB Quests) {#quests}

Mit **FTB Quests** bekommst du zwei Quest-Kapitel: **CC: Tweaked** (24 Quests: Computer, Turtles, Monitore, Modems, erste Programme) und **CC: Cloud** (39 Quests: Mainframe, Uplinks, Koppeln, Bridges, Relays, Upgrades, Tablet, Display), auf Englisch und Deutsch.

Mit \`cccloud-<version>.jar\` kommen sie von selbst: Beim ersten Start, bevor FTB Quests seine Quests liest, trägt CC: Cloud sie ins Questbuch ein (\`config/ftbquests/quests\`) – in die Gruppe **Tech** von ATM11 nach Ender IO und XyCraft, sonst in eine neue Gruppe **CC: Cloud**. Die Spieler bekommen sie vom Server; im Einzelspieler passiert dasselbe in deinem Spielordner.

- Zuerst kommt ein Backup (\`config/ftbquests/quests.backup-<Zeit>\`). Andere Kapitel und Texte werden nie ersetzt.
- Hat das Questbuch schon ein CC: Tweaked-Kapitel, kommt nur das CC: Cloud-Kapitel dazu. Ist CC: Tweaked nicht installiert, wartet sein Kapitel und kommt beim ersten Start mit CC: Tweaked.
- Nur einmal: Ein gelöschtes Kapitel kommt nicht wieder. Neue Versionen aktualisieren ein Kapitel nur, wenn es niemand geändert hat; deine Änderungen bleiben.
- Im Server-Log steht eine Zeile dazu (\`FTB Quests: …\`). Abschalten mit \`installQuests = false\` in \`config/cccloud-server.toml\` auf dem Server (im Einzelspieler: in deinem Spielordner).

> **Modpack-Ersteller:** Nimm \`cccloud-<version>-modpack.jar\` – dieselbe Mod mit derselben ID und Version, sie kann also die normale Jar ersetzen, fasst aber das Questbuch nie an (\`installQuests\` ist aus und die Quest-Dateien sind nicht drin). Liefere die Kapitel aus \`cccloud-quests-atm11-<version>.zip\` in deinem Questbuch mit, unverändert oder angepasst (Layout, Belohnungen, Kapitelgruppe; die Meilenstein-Belohnungen nutzen die Belohnungstabellen von ATM11). Du nimmst doch die normale Jar? Dann \`installQuests = false\` in \`defaultconfigs/cccloud-server.toml\` eintragen. \`install.sh\` und \`README.txt\` im Zip beschreiben auch die Installation von Hand.

## Die Blöcke {#blocks}

| Block / Item | Funktion |
|---|---|
| **Cloud Mainframe** | Das Herz einer Basis. Zwei Blöcke hoch. Stellt die Verbindung zum Dashboard her, zeigt den Kopplungscode und verwaltet Geräte. Einer pro Basis oder Team. Braucht FE-Strom. |
| **Cloud Uplink** | Haftet wie ein Modem an einer Blockseite; an niedrigen oder kleinen Seiten (Stufen, Solarpanels) wird er zum kompakten Modul; oben oder unten braucht er eine volle Fläche. An einem Cloud Computer oder einem Computer von CC: Tweaked wird er zur Karte dieses Computers im Dashboard, an einer Maschine zur Karte der Maschine. Reichweite 48 Blöcke bis zum nächsten Mainframe oder Relay, gleiche Dimension. |
| **Advanced Cloud Uplink** | Genauso, aber mit 128 Blöcken Reichweite. Über Dimensionen hinweg verbinden [Ender Relays](/docs/network#ranges). |
| **Cloud-Sonde** | Liest **eine** Maschine bis zu 8 Blöcke entfernt, als säße ein Uplink daran – für eingebaute Maschinen oder wenn jede Seite mit Rohren und Kabeln belegt ist. Teuer; zählt wie zwei Geräte. Siehe *Maschinen ohne freie Seite* weiter unten. |
| **Cloud Link Card** | Verbindet Uplinks, Bridges und Redstone-Geräte mit einem Mainframe. |
| **Cloud-Schalter / -Taster / -Lampe / -Sensor** | Kleine [Redstone-Geräte](/docs/redstone) ohne Computer: verbinden und Lampen, Türen und Maschinen im Dashboard schalten. Geräte mit derselben Gruppe teilen sich eine Karte. |
| **ME / RS Cloud Bridge** | Hängt sich in ein Applied-Energistics-2- oder Refined-Storage-Netzwerk. Mit einem Uplink darauf bekommst du eine fertige Lager-Karte (Suche, Craften, Merkliste). Gibt es nur, wenn AE2 / RS installiert ist. |
| **Cloud Core** | Crafting-Zutat. |

## Crafting-Rezepte {#recipes}

Zutaten mit „(beliebig)“ akzeptieren jede Variante aus dem Tag (z. B. jeden Goldbarren). JEI/EMI zeigen im Spiel dieselben Rezepte.

Ohne CC: Tweaked nehmen die Rezepte mit CC-Teilen an derselben Stelle Vanilla-Items: einen **Werker** statt des Advanced Computers, ein **Gearbeitetes Bücherregal** statt des Disk Drives, einen **Beobachter** statt des Wired Modems, **Getöntes Glas** statt des Advanced Monitors, einen **Kompass** / eine **Uhr** statt des (Advanced) Pocket Computers und einen **Enderkristall** statt des Ender Modems. Bei jedem Rezept steht, wann es gilt (**Braucht CC: Tweaked** / **Nur ohne CC: Tweaked**).

### Cloud Core
${recipe(R.core)}

### Cloud Mainframe
${recipe(R.mainframe)}
${recipe(R.mainframeNoCct)}

### Cloud Uplink
${recipe(R.uplink)}
${recipe(R.uplinkNoCct)}

### Advanced Cloud Uplink
${recipe(R.advancedUplink)}

### Cloud-Sonde
${recipe(R.probe)}
Ohne Allthemodium ersetzen 4 Diamanten und 2 Netheritschrott die Vibranium-Barren (alle Rezepte: JEI/EMI oder die Rezeptseite).

### Cloud Link Card
${recipe(R.linkCard)}

### ME- und RS Cloud Bridge
${recipe(R.meBridge)}
${recipe(R.meBridgeNoCct)}
${recipe(R.rsBridge)}
${recipe(R.rsBridgeNoCct)}

## Mainframe aufstellen {#mainframe}

1. Stelle den **Cloud Mainframe** auf (er ist zwei Blöcke hoch). Wer ihn platziert, ist sein **Besitzer**.
2. Rechtsklick darauf: Der Bildschirm zeigt Status, Dashboard-Adresse (URL) und einen Kopplungscode.
3. Schalte dort das Dashboard **ein** (oder Schleichen + Rechtsklick mit leerer Hand).

Ein Redstone-Signal an einer der beiden Hälften ist ein **Not-Aus**: Der Mainframe geht offline, bis das Signal weg ist.

### Mainframe umbenennen {#rename}

Ein neuer Mainframe heißt nach seiner Position. Gib ihm einen Namen in seinem Fenster (**Name** im Reiter Übersicht) oder im Dashboard unter **Settings** beim Namen. Du brauchst dafür das Recht „Edit the layout“. Bis zu 32 Zeichen; ein leerer Name geht zurück zur Position. Dashboards, Tablets, Displays und die Netzwerkkarte folgen sofort.

### Mainframe abbauen und umziehen {#moving}

Der Mainframe trägt seine Identität im Item. Abbauen (Spitzhacke) und das Item wieder platzieren – egal wo, auch in einer anderen Basis – ergibt **denselben Mainframe**: Geräte, Konten, PIN, Layout, Regeln, Szenen und API-Schlüssel sind wieder da, verknüpfte Uplinks und Bridges verbinden sich von selbst. Er gehört weiter seinem Besitzer, egal wer ihn platziert. Upgrade-Karten fallen als eigene Items heraus; setze sie wieder ein.

- **Nichts wird sofort gelöscht.** Nach dem Abbauen behält der Server alles **7 Tage** lang (\`mainframeRetentionDays\`); das Dashboard zeigt den Mainframe solange als **Removed**. Erst danach oder mit \`/cccloud mainframe purge <id>\` werden seine Daten gelöscht.
- **Item verloren?** Im Kreativmodus fällt beim Abbauen nichts heraus: \`/cccloud mainframe recover\` listet deine abgebauten Mainframes und gibt dir ihr Item (einmal pro Abbau). Ist das Item gedroppt, platziere dieses – oder frag einen Server-Admin, der kann immer wiederherstellen.
- **Schutz vor Fehlklicks** (\`mainframeBreakProtection\`): Im Kreativmodus lässt sich der Mainframe nur **schleichend** abbauen; im Überlebensmodus nur von seinem Besitzer, seinen Admins und Server-Admins. Claim-Mods schützen ihn zusätzlich.

## Strom (FE) {#power}

Der Mainframe läuft mit **FE** (Forge Energy, auch RF genannt) – der Einheit von Powah, Ender IO, Thermal, AE2 und den meisten Technik-Mods. Schließe ein beliebiges FE-Kabel oder einen Generator an eine der beiden Hälften an.

| | Standard |
|---|---|
| Grundverbrauch | 40 FE/t |
| Pro Uplink / Advanced Uplink / Bridge | +4 / +8 / +10 FE/t |
| Pro verbundenem Dashboard | +2 FE/t |
| Pro zusätzlichem Sprung eines Geräts | +1 FE/t |
| Puffer | 200.000 FE |
| Max. Eingang | 2.000 FE/t |

Ohne Strom geht der Mainframe offline (nach 5 Sekunden mit leerem Puffer) und das Dashboard zeigt **„Mainframe has no power“**. Sobald der Puffer wieder voll genug ist, verbindet er sich von selbst. Uplinks und Bridges brauchen kein eigenes FE, [Relays](/docs/network#power) schon. Server-Admins können die Strompflicht abschalten (\`requirePower = false\`).

## Uplinks und Bridges verbinden {#linking}

1. Setze einen **Cloud Uplink** an eine Seite eines Computers (oder auf eine ME / RS Cloud Bridge).
2. Rechtsklick mit der **Cloud Link Card** auf den **Mainframe** – auf der Karte steht jetzt „Linked to Mainframe @ x y z“.
3. Rechtsklick mit der Karte auf den **Uplink** (oder die Bridge). Fertig – die Statusleuchte wird grün.

Schleichen + Rechtsklick in die Luft löscht die Karte. Nur Besitzer und vertraute Spieler dürfen verbinden.

### Maschinen ohne freie Seite: Cloud-Sonde {#probe}

Ein Uplink liest den Block, an dem er sitzt. Ist eine Maschine in eine Wand gebaut oder jede Seite mit Rohren und Kabeln belegt, nimm eine **Cloud-Sonde** im Umkreis von 8 Blöcken (gleiche Dimension):

1. Setz die Sonde an eine volle Fläche in der Nähe und verbinde sie wie einen Uplink mit dem Mainframe.
2. **Schleichen + Rechtsklick auf die Maschine** mit der Link Card – die Karte merkt sie sich (und die angeklickte Seite).
3. **Rechtsklick auf die Sonde** mit der Karte. Sie zeigt jetzt die Karte der Maschine, genau wie ein Uplink an dieser Seite.

Das Auswählen ist eine normale Interaktion, Claims und Spawn-Schutz gelten also: Wo du die Maschine nicht benutzen darfst, kannst du sie nicht auswählen. Nur du kannst deine Auswahl an eine Sonde geben, innerhalb von 10 Minuten. Die Sonde prüft weiter: Claimt ein anderes Team den Chunk der Maschine oder senkt der Server die Reichweite, liest sie nichts, bis sich das ändert; wird die Sonde versetzt (mit einem Block-Mover oder einer Contraption), vergisst sie ihre Maschine. Rechtsklick auf die Sonde öffnet ihren Bildschirm: Er zeigt, was sie liest, und hat **Ziel löschen**; der Cloud-Analysator, die Netzwerkkarte im Dashboard (2D und 3D) und die Minikarte im Mainframe-Bildschirm zeichnen eine dünne lila Linie zur Maschine. Wird die Maschine entfernt, vergisst die Sonde sie.

Zeigt ein Uplink keine Karte und sagt der Bildschirm *„Diese Seite gibt nichts frei“*, bietet die Maschine Energie, Items oder Flüssigkeiten an einer anderen Seite an – setz den Uplink dorthin (der Bildschirm nennt eine) oder nimm eine Sonde.

## Browser koppeln {#pairing}

1. Rechtsklick auf den Mainframe und den **Kopplungscode** merken (8 Zeichen, 10 Minuten gültig, einmal verwendbar).
2. Öffne die Dashboard-URL aus dem Mainframe-Bildschirm im Browser (z. B. \`http://192.168.1.20:8787\`). Im selben WLAN klappt das sofort.
3. Code und einen Namen für diesen Browser eingeben, **Pair device** anklicken.
4. Klicke in Minecraft im Chat (oder im Mainframe-Bildschirm) auf **[Allow]**. Der Browser macht automatisch weiter.

> **Tipp:** Verknüpfe deinen Spieler einmal mit \`/cccloud link\`, dann sieht der Browser jeden Mainframe, auf dem du eine Rolle hast – siehe [Konten und Rollen](/docs/accounts). Als App installieren: „App installieren“ in Chrome/Edge am PC, „Zum Home-Bildschirm“ auf Tablet und Handy.

## Von überall öffnen {#anywhere}

Ab Werk antwortet das Dashboard nur in deinem eigenen Netzwerk. Am einfachsten erreichst du es über mobile Daten oder bei Freunden mit **CC: Cloud Connect**: einem kostenlosen, optionalen Relay ohne Portfreigabe und ohne Domain. Führe das einmal im Spiel aus (Serverbesitzer, OP-Level 4 oder die Serverkonsole):

${code("", C.INTERNET_CONNECT)}

Dein Dashboard liegt dann unter **https://mybase.cccloud.dev**. Jeder neue Browser muss weiterhin gekoppelt und im Spiel erlaubt werden. Limits, Datenschutz und die anderen Wege: [Zugriff aus dem Internet](/docs/security#internet).

Wie es weitergeht: [das Dashboard](/docs/dashboard). Eigene Widgets? Mit CC: Tweaked startest du mit den [CC-Grundlagen](/docs/cc-basics) und der [Lua-Referenz](/docs/lua).
`,

  // ------------------------------------------------------------ cc basics
  "cc-basics": `# CC-Grundlagen für Einsteiger

Neu bei ComputerCraft? Die Beispiele auf dieser Seite verwenden **CC: Tweaked**. Die eingebauten Computer erklären wir unter [Cloud Computer](/docs/computers).

## Shell oder Lua? {#shell-vs-lua}

Ein Computer startet in der **Shell** – einer Kommandozeile wie im Terminal. Die Shell startet **Programme** über ihren Namen (\`edit\`, \`ls\`, \`cloud-demo\`). Lua-Code versteht sie **nicht**.

> **Achtung:** Tippst du Lua direkt in die Shell, z. B. \`cloud.setTitle("x")\`, kommt **„No such program“**. Die Shell sucht dann ein Programm namens \`cloud.setTitle("x")\`. Schreib Lua-Code in eine Datei (siehe unten) oder nutze die \`lua\`-Eingabe.

## Ein Programm mit edit schreiben {#edit}

${code("", C.SHELL_EDIT)}

1. \`edit startup.lua\` eingeben und Enter drücken. Ein Editor öffnet sich.
2. Code eintippen oder einfügen. (Aus dem Dashboard: mit **Copy** kopieren, dann in Minecraft Strg+V.)
3. **Strg** drücken, mit den Pfeiltasten **Save** wählen und Enter, dann **Strg** → **Exit**.

Eine Datei namens \`startup.lua\` startet automatisch, wenn der Computer hochfährt – ideal für Dashboards.

## Ein Programm starten {#run}

Gib seinen Namen ohne \`.lua\` ein:

${code("", C.SHELL_RUN)}

Ein laufendes Programm stoppst du mit **Strg+T** (eine Sekunde gedrückt halten). Neustart mit **Strg+R**.

## Dateien auf den Computer ziehen {#drag-files}

Schreib den Code am PC in einem beliebigen Editor, speichere ihn als \`startup.lua\` und **zieh die Datei auf den geöffneten Computerbildschirm** in Minecraft. CC: Tweaked lädt sie in den aktuellen Ordner hoch.

## Schnell testen mit der lua-Eingabe {#lua-prompt}

\`lua\` öffnet eine interaktive Lua-Eingabe – praktisch, um einzelne Zeilen auszuprobieren:

${code("", C.SHELL_LUA)}

## Nützliche Befehle {#commands}

| Befehl | Macht |
|---|---|
| \`ls\` | Dateien auflisten |
| \`edit <datei>\` | Datei bearbeiten oder anlegen |
| \`rm <datei>\` | Datei löschen |
| \`help cloud\` | Kurzreferenz zu CC: Cloud |
| \`cloud-demo\` | zeigt alle Dashboard-Widgets |
| \`cloud-storage\` | eigenes Lager-Dashboard für eine ME / RS Bridge |
| \`peripheral\` | in Lua: \`peripheral.getNames()\` listet angeschlossene Blöcke |

Weiter: [Lua-Referenz](/docs/lua) oder die [cloud.ui-Bibliothek](/docs/ui-library).
`,

  // ------------------------------------------------------------- dashboard
  dashboard: `# Das Dashboard

Öffne die URL, die der Mainframe anzeigt. Ein Browser kann mehrere Mainframes speichern; tippe einen an, um sein Dashboard zu öffnen.

## Karten und Widgets {#widgets}

Jeder Uplink wird zu einer **Karte**; [Redstone-Geräte](/docs/redstone) teilen sich eine Karte pro Gruppe. Ein Cloud Computer oder ein Computer von CC: Tweaked ohne eigenes Dashboard-Programm zeigt die automatische **Computer-Karte**: Strom, Turn on / Reboot / Shut down und seine sechs Redstone-Seiten (Seite antippen schaltet den Ausgang, die LED zeigt den Eingang; analoge Stärken unter „Advanced“).

**Maschinen im Kabelnetz des Computers** (CC: Tweaked). Hat der Computer ein Wired Modem mit CC-Netzwerkkabel zu anderen Maschinen (deren Modems eingeschaltet), zeigt der Uplink am Computer auch für jede dieser Maschinen eine Karte – dieselbe Karte, die ein Uplink direkt an der Maschine zeigen würde (Energie, Tanks, Lager-Controller, Mod-Maschinen), mit denselben Bedienelementen und Rechten. Bis zu 8 pro Uplink (Server-Einstellung \`wiredMachineCards\`); eine Maschine mit eigenem Uplink oder eigener Sonde behält diese, und gleichnamige Maschinen unterscheidet der Name, den der Computer für sie nutzt („Energy Cell (energy_cell_2)“). Normale Truhen haben keine Karte.

**Peripherie-Karte – für alles andere** (CC: Tweaked). Ein Uplink oder eine Sonde an einem Block ohne eigene Karte, den CC: Tweaked aber als Peripheriegerät anbietet (die Methoden, die ein Computer an ihm aufrufen könnte, auch CCs Energie-, Item- und Flüssigkeits-Methoden), zeigt die **Peripherie-Karte**: Name des Blocks und seine Peripherie-Typen. Was sie zeigt, wählst du im [Layout-Editor](#edit-mode): Karte anklicken, unter **Werte** bis zu 6 Methoden ohne Argumente ankreuzen (\`get…\`, \`is…\`, \`list…\` sowie \`size\`, \`list\`, \`tanks\` von Lagerblöcken), bis zu 2 Zahlen auch als Diagramm, dann **Werte speichern**. Eine Ja/Nein-Methode wird zur Lampe, alles andere zu einem kurzen Text. Hat der Block eine Methode \`set…(true/false)\`, kann sie der **Schalter** der Karte werden (Operatoren schalten ihn, mit Bestätigung und – wenn du es nicht abschaltest – der PIN). Aufgerufen werden nur die Methoden, die du gewählt hast, alle paar Sekunden und seltener, wenn sie langsam sind; Methoden mit Argumenten und die von Peripheriegeräten, die ihre Argumente nicht angeben, werden nicht angeboten – ein Lua-Programm kann sie weiter nutzen. Werte auswählen braucht das Recht, das Layout zu bearbeiten. Ein Peripheriegerät im Kabelnetz eines Computers bekommt keine Peripherie-Karte (nur Maschinen mit einer echten Karte).

| Widget | Zeigt / macht |
|---|---|
| gauge | Wert auf einem Bogen mit Warn-/Kritisch-Farben |
| chart | Linie oder Sparkline der letzten Werte |
| progress | Balken mit Wert / Maximum |
| indicator | LED an/aus |
| label | Text oder Schlüssel/Wert |
| button | sendet eine Aktion (optional mit Bestätigung und PIN) |
| toggle | Schalter (reagiert sofort, springt zurück, wenn der Computer nicht bestätigt) |
| slider | Zahl, wird beim Loslassen gesendet |
| select, buttons | eine Option wählen |
| number, text | Eingabefelder (Enter oder Set/Send) |
| item search, watchlist, jobs | Lager-Widgets der [Bridges](/docs/bridges) |

## Seiten und Layout-Editor {#edit-mode}

Programme können Widgets auf **Seiten** (Tabs: oben in breiten Fenstern, unten auf schmalen Bildschirmen) und in **Gruppen** legen. Wer das Recht **Edit the layout** hat, sieht einen **Stift**: Damit wird das Dashboard selbst zum Editor – du ordnest die echten, laufenden Karten an.

- **Verschieben:** eine Karte an ihrer Kopfzeile ziehen, ein Widget an beliebiger Stelle. Die anderen machen Platz und gleiten zur Seite; ein gestrichelter Rahmen zeigt, wo es landet. Ein Widget auf eine andere Karte ziehen, auf freie Fläche (es bekommt seine **eigene neue Karte**) oder auf einen Seiten-Tab (kurz darüber halten öffnet die Seite).
- **Größe ändern:** rechten Rand, unteren Rand oder die Ecke ziehen – das Schild zeigt die Größe (Karten nutzen 12 Spalten der Seite, Widgets 12 Spalten ihrer Karte).
- **Mehrere Widgets auswählen** mit Shift-Klick und eines davon ziehen, um alle zu verschieben.
- **Einstellungen** (✎ oder Klick): Beschriftung, Akzentfarbe (ein Button nimmt sie als seine Farbe – auch der eines Cloud Buttons, standardmäßig cyan), Icon, Größe und Darstellung mit Live-Vorschau – ein Gauge als Skala, Balken oder große Zahl, ein Label als Zeile oder große Zahl, ein Chart als Diagramm oder Sparkline, ein Indikator als Chip oder Lampe. Karten bekommen Titel, Icon, Akzent, den Stil kompakt oder komfortabel und ein [Design](#card-design) (Hintergrund, eigenes CSS, Kartenteile); eine [Peripherie-Karte](#widgets) auch ihre Werte und ihren Schalter.
- **Toolbox:** öffnet sich an der Seite (auf Handys als Sheet; Taste **A**). **Cards** enthält eine leere Karte und fertige Vorlagen, **Widgets** jeden Widget-Typ: eines auf eine Karte oder freie Fläche ziehen und dann seine Daten wählen. **Hidden** listet alles Ausgeblendete.
- **Ausblenden** mit × oder per Ziehen auf die Toolbox. Zurück holst du es mit einem Klick unter **Hidden** oder per Herausziehen.
- **Touch:** gedrückt halten zum Aufnehmen (kurze Vibration), dann ziehen – normales Wischen scrollt weiter. **Tastatur:** mit Tab zu Karte oder Widget, Leertaste nimmt auf, Pfeiltasten verschieben, Shift + Pfeiltasten ändern die Größe, Bild auf/ab verschieben ein Widget zur vorigen/nächsten Karte, Leertaste legt ab, Esc bricht ab. **?** zeigt alle Kürzel.
- **Rückgängig/Wiederholen** (Strg/⌘ + Z, Strg/⌘ + Shift + Z), **Reset** auf die Vorgabe der Skripte und **Save** (Strg/⌘ + S). Wer mit ungespeicherten Änderungen geht, wird vorher gefragt.

**Vorlagen** in **+ Add** legt eine fertige Seite auf dein Dashboard – siehe [Dashboard-Vorlagen](/docs/presets).

**Save** speichert das Layout auf dem Server – alle Browser sehen es. Startet ein Skript neu, bleibt das Layout erhalten, weil die Widget-IDs gleich bleiben. Auf schmalen Bildschirmen stehen die Karten in Lesereihenfolge untereinander (auf Handys zweispaltig).

## Kartendesign {#card-design}

In den Einstellungen einer Karte wählst du einen **Hintergrund** und, wenn du magst, ein paar Zeilen **eigenes CSS** für die Karte und ihre [Teile](#card-parts). Alles wird mit dem Layout gespeichert, reist in Teilen-Codes und Vorlagen mit und funktioniert im hellen und im dunklen Theme. Ein Programm kann ein [eigenes Design](#card-script-design) mitbringen.

- **Hintergrund:** Standard, eine **Tönung** in einer der acht Akzentfarben, vier **Verläufe** (Accent, Aurora, Ember, Lagoon), vier **Muster** (Grid, Stripes, Dots, Circuit) oder **Custom** mit deiner eigenen Farbe. Tönungen, Verläufe und Muster folgen dem Theme und dem Akzent der Karte. Bei einer eigenen Farbe wählt die Karte selbst helle oder dunkle Schrift und legt, wo nötig, einen leichten Schleier über die Farbe, damit die Schrift lesbar bleibt.
- **Icons:** das Icon eines Widgets (in seinen Einstellungen) steht vor seiner Beschriftung – bei Zeilen, großen Zahlen, Gauges, Charts, Schaltern, Slidern und Eingabefeldern –, genau wie das Icon einer Karte in der Kopfzeile. Widgets ohne Beschriftung, etwa die Artikelsuche, haben keine Icon-Einstellung.

### Eigenes CSS {#card-css}

**Custom CSS** (zuerst eingeklappt) nimmt Deklarationen, eine pro Zeile, \`eigenschaft: wert;\`:

\`\`\`css
background: linear-gradient(135deg, #1e3a5f, var(--panel));
border: 2px solid var(--accent);
border-radius: 12px;
letter-spacing: 0.04em;
\`\`\`

Nur Deklarationen – keine Selektoren, keine \`{ }\`-Blöcke, keine \`@\`-Regeln. Unter dem Feld listet der Editor jede verworfene Deklaration mit Grund. Das kannst du nutzen:

| Was | Eigenschaften |
|---|---|
| Hintergrund | background, background-color, -image, -size, -position, -repeat, -blend-mode |
| Rahmen | border (auch -top, -right, -bottom, -left, -width bis 8 px, -color, -style), border-radius bis 32 px, box-shadow (nur inset) |
| Fläche | opacity, filter (blur, brightness, contrast, grayscale, hue-rotate, saturate, sepia; sanfte Werte) |
| Schrift | color, font-family (silkscreen, monospace, sans-serif, serif, system-ui), font-weight, font-style, letter-spacing, text-transform, ein kleiner text-shadow |

Werte dürfen Farben sein (\`#hex\`, \`rgb()\`, \`hsl()\`, \`oklch()\`, \`color-mix()\` …), Verläufe und die Theme-Tokens des Dashboards mit \`var()\`, z. B. \`var(--accent)\`, \`var(--panel)\`, \`var(--text)\`, \`var(--muted)\`, \`var(--line)\` – so folgt die Karte dem Theme. Einheiten: px, em, rem, %, deg.

**Warum so streng?** Ein Layout kann von jedem mit Bearbeitungsrecht stammen, aus einem Teilen-Code oder aus dem Store. Das Dashboard behandelt jede Zeile als nicht vertrauenswürdig und prüft sie bei jedem Zeichnen der Karte neu:

- **Nichts lädt oder läuft:** kein \`url()\`, \`image-set()\`, \`attr()\`, \`expression\` oder \`javascript:\`, keine Kommentare, Backslash-Escapes, Anführungszeichen oder \`!important\`, nur einfaches ASCII. Eine Karte kann nichts nachladen und nicht erfahren, wer sie ansieht.
- **Nichts verlässt die Karte:** kein \`position\`, \`top\`/\`left\`/\`inset\`, \`z-index\`, \`transform\`, \`margin\`, \`width\`/\`height\`, \`content\`, \`pointer-events\`, \`cursor\` und keine äußeren Schatten (das kleine Leuchten eines Teils bleibt in der Karte), und Zahlen haben Grenzen. Der Hintergrund liegt auf einer eigenen Ebene, auf die Karte zugeschnitten und nie einem Klick im Weg – eine Karte kann also keine anderen Karten, die PIN-Abfrage oder den Login verdecken.
- **Schrift bleibt lesbar:** eine Schriftfarbe zu nah am Hintergrund wird verworfen (und angezeigt).
- Der Server prüft dieselben Regeln, bevor er ein Layout speichert.

### Kartenteile {#card-parts}

Unter **Parts**, unter Custom CSS, gestaltest du die Teile in einer Karte einzeln: Teil wählen, dann Deklarationen dafür schreiben wie oben. Ein Punkt markiert die Teile mit CSS. Jedes Teil nimmt nur die Eigenschaften seiner Zeile:

| Teil | Was es ist | Eigenschaften |
|---|---|---|
| title_bar | die Leiste mit dem Kartentitel | background, background-color, -image, border-bottom, box-shadow (inset) |
| title | der Titeltext | Schrift, font-size (10–22 px) |
| screen | die dunklen Kacheln von Gauges, Zahlen und Lampen | background, background-color, -image, border, border-color, border-radius, box-shadow |
| row | die Kästen von Label-Zeilen und Indikatoren | wie screen |
| label | die Beschriftung jedes Widgets | Schrift |
| value | die Werte: Zahlen, Texte, Zustände | Schrift |
| gauge_track | der unbeleuchtete Teil von Gauges und Balken | color (die Skala), background, background-color, -image, border, border-color, border-radius, box-shadow (inset) |
| gauge_fill | der beleuchtete Teil von Gauges und Balken | color (die Skala), background, background-color, -image, border-radius, box-shadow, filter |
| chart_line | die Linie von Charts | color (tönt auch die Fläche darunter), filter |
| button | jeder Button | background-color, background-image, color, border, border-color, border-radius, box-shadow, font-family, font-weight, letter-spacing, text-transform, text-shadow |
| toggle | der Schalter von Toggles (sein Hintergrund, solange er aus ist) | background, background-color, -image, border, border-color, border-radius, box-shadow (inset) |
| toggle_on | ein Schalter, solange er an ist | background, background-color, -image, border-color, box-shadow |

*Schrift* heißt color, font-family, font-weight, font-style, letter-spacing, text-transform und text-shadow. Ein leuchtendes Gauge, als **gauge_fill**:

\`\`\`css
color: #5ef0ff;
box-shadow: 0 0 6px rgba(94, 240, 255, 0.7);
filter: drop-shadow(0 0 3px rgba(94, 240, 255, 0.9));
\`\`\`

- **Leuchten:** screen, row, gauge_fill, button und toggle_on dürfen einen äußeren box-shadow haben, gauge_fill und chart_line ein \`drop-shadow()\` in filter. Nur px, Versatz bis 2 px, Unschärfe bis 6 px, Ausdehnung bis 2 px und zusammen höchstens 8 px – so bleibt es in der Karte.
- **Warnungen bleiben:** die Farben von gauge_fill, chart_line und value gelten im normalen Bereich. Im Warn- und im kritischen Bereich zeigt das Dashboard sein Gelb und Rot.
- Bis 512 Zeichen und 12 Deklarationen pro Teil, mit denselben Prüfungen wie Custom CSS. Eine Schriftfarbe zu nah am Hintergrund wird auch hier verworfen. Dialoge, die ein Widget öffnet (Artikelsuche, PIN-Feld, Bestätigungen), werden nie gestaltet.

### Das Design eines Programms {#card-script-design}

Ein Programm kann seiner Karte ein Design geben: \`dash:style{...}\` in [cloud.ui](/docs/ui-library#api) (eine Gruppe nimmt \`style\` in ihren Optionen), \`setStyle\` am [Uplink](/docs/lua#layout) oder \`cloud.setStyle(card, design)\` in einem [Cloud Script](/docs/scripts). Ein Design ist eine Tabelle mit \`bg\`, \`bgColor\`, \`css\` und \`parts\` und wird geprüft wie im Editor:

${code("lua", C.UI_STYLE)}

- Die Karte zeigt das Design des Programms, bis jemand das Design im Editor ändert. Die erste Änderung übernimmt das Design des Programms ins Layout, du änderst also nur, was anders sein soll. Ab dann gilt das Design aus dem Layout als Ganzes, und **Use the script's design** in den Einstellungen der Karte kehrt zum Design des Programms zurück.
- \`cloud.setStyle\` aus einem Cloud Script speichert das Design im Layout, wie der Editor (es braucht das Recht, das Layout zu bearbeiten); \`cloud.setStyle(card)\` entfernt es wieder.

## Meldungen {#alerts}

Programme senden Meldungen mit \`cloud.alert(text, level)\`. Sie erscheinen als Einblendung und bleiben im Protokoll unter der **Glocke**. Info-Meldungen verschwinden von selbst, warn und crit bleiben, bis du sie schließt. Mit **Enable notifications** im Protokoll bekommst du für kritische Meldungen System-Benachrichtigungen, auch wenn der Tab im Hintergrund ist. Das Protokoll kommt vom Server: Ein Browser, der sich neu verbindet, hat die letzten 50 noch (bis zum Neustart des Servers). Auf einem [Cloud Tablet](/docs/upgrades#tablet) stehen sie im Tab Alerts.

## PIN-geschützte Bedienelemente {#pin}

Widgets mit \`pin=true\` fragen vor dem Auslösen die Mainframe-PIN über ein Ziffernfeld ab. Der Besitzer legt sie mit \`/cccloud pin set <4-8 Ziffern>\` fest. Nach 5 falschen PINs ist das Gerät 5 Minuten gesperrt und der Besitzer wird im Spiel benachrichtigt.

## Zustände {#states}

| Anzeige | Bedeutung |
|---|---|
| Dashboard disabled | das Dashboard ist im Mainframe-Bildschirm ausgeschaltet |
| Offline | der Chunk des Mainframes ist nicht geladen oder der Redstone-Not-Aus ist aktiv |
| Removed | der Mainframe-Block wurde abgebaut – sein Item wieder platzieren bringt alles zurück ([wie](/docs/start#moving)) |
| Mainframe has no power | der FE-Puffer ist leer – siehe [Strom](/docs/start#power) |
| Uplink offline | dieser Uplink ist nicht geladen oder außer Reichweite |
| Gesperrt – diese Maschine liegt im Claim von … | ein anderes Team hat den Chunk der Maschine geclaimt – siehe [Claims](/docs/faq#claims) |
| Read-only device | dieses Gerät darf zusehen, aber nicht steuern |
| Server not reachable | siehe [Fehlerbehebung](/docs/faq#not-reachable) |
`,

  // -------------------------------------------------------------- presets
  presets: `# Dashboard-Vorlagen

Eine **Vorlage** ist eine fertige Dashboard-Seite. Sie sagt, welche Arten von Geräten sie braucht und wo deren Widgets hinkommen. Dein Dashboard passt sie an deine Geräte an und legt sie als **neue Seite** an, was du schon gebaut hast, bleibt also, wie es ist.

Eine Vorlage ist reine Layout-Beschreibung: kein Lua, nichts, was läuft, nichts, was installiert wird.

## Dein erstes Dashboard {#first-run}

Solange niemand das Dashboard eines Mainframes eingerichtet hat, sehen alle, die das Layout bearbeiten dürfen, über den Karten **Mit einer Vorlage starten**: die offizielle Vorlage, die am besten zu dieser Basis passt, einen Klick entfernt. Die neue Seite kommt nach vorne, deine automatischen Karten bleiben auf ihren Seiten. **Rückgängig** in der folgenden Meldung stellt alles wieder her.

**Nicht jetzt** blendet das Angebot für diesen Mainframe in diesem Browser aus. Andere Mainframes fragen weiter, und der Tab **Vorlagen** bleibt erreichbar. Eine leere Seite bietet ebenfalls **Vorlage hinzufügen** an.

## Vorlage hinzufügen {#add}

1. Tippe auf den **Stift**, dann auf **+ Add** und auf den Tab **Vorlagen**.
2. Wähle, woher die Vorlagen kommen: **Offiziell**, **Community** oder **Code**.
3. Such dir eine aus. Jede Vorlage sagt, wie sie zu dieser Basis passt: **Passt**, **Teilweise** oder **Geräte fehlen**. Die beste ist als empfohlen markiert.
4. Prüfe die Live-Vorschau und was die Vorlage benutzt, dann tippe auf **Als neue Seite hinzufügen**.

Die Vorlage landet auf neuen Seiten, sonst ändert sich nichts. Wie bei jeder Änderung im Editor nimmt **Rückgängig** sie zurück und **Save** behält sie. Ein Dashboard hat höchstens 12 Seiten. Braucht eine Vorlage mehr freie Seiten, als da sind, sagt sie das, und du löschst zuerst eine Seite.

| Offizielle Vorlage | Gemacht für |
|---|---|
| Basis-Übersicht | die wichtigsten Werte aller Geräte; passt zu jeder Basis |
| Stromnetz | alles, was Strom speichert, erzeugt und misst |
| ME/RS-Leitstand | Kapazität, Item-Suche, Merkliste und Crafting-Aufträge |
| Reaktorsteuerung | Kernwerte und Grenzen neben den Schaltern, Tanks auf einer zweiten Seite |
| Farmen und Produktion | Farmen, Maschinen und volle Ausgänge, Produktion auf einer zweiten Seite |
| Türen und Redstone | Türen, Tore und Redstone-Ausgänge mit deinen Szenen |
| Alarme und Status | jede Warnleuchte und jeder Wert mit Grenze |
| Handy-Schnellzugriff | eine schmale Spalte fürs Handy |

Offizielle Vorlagen gehören zur Mod und brauchen weder Store noch Internet.

## Welches Gerät wohin kommt {#slots}

Eine Vorlage hat **Plätze**: „ein Akku“, „bis zu acht Farmen“. Das Dashboard füllt jeden Platz mit den Geräten, die es sieht, funktionierende zuerst, und jedes Gerät füllt einen Platz. Passen mehr Geräte, als ein Platz fasst, fragt die Vorlage nach; sonst gibt es nichts zu wählen.

Ein Platz kann optional sein. Bleibt er leer, fällt dieser Teil der Vorlage weg. Bleibt ein nötiger Platz leer, sagt die Vorlage, was fehlt, und lässt sich noch nicht hinzufügen.

## Eine Seite teilen {#share}

Öffne die Seite, tippe auf den **Stift**, geh auf **+ Add**, **Vorlagen** und nimm **Diese Seite als Vorlage teilen**. Du bekommst einen **Code**, der mit \`ccp1.\` beginnt. Er enthält das Layout und welche Art Gerät jeder Teil braucht: keine Geräte-IDs, keine Werte, keine Koordinaten. Karten mit Gerätenamen tragen auf der anderen Basis den Namen des Geräts, das sie füllt.

Um einen Code zu benutzen, füge ihn unter **Code** ein und tippe auf **Code prüfen**. Ein Code braucht weder Server noch Internet. Er trägt eine Prüfsumme: Ein abgeschnittener Code wird mit einer klaren Meldung abgelehnt, statt halb zu funktionieren, und Grenzen verhindern, dass ein Code zu groß wird.

Einen Code kann jede Person schreiben, deshalb ist ein eingefügter Code als **Community, unsigniert** markiert. Er kann nichts ausführen, aber sieh dir an, was er auf dein Dashboard legt, bevor du ihn hinzufügst.

## Community-Vorlagen {#community}

Der Tab **Community** zeigt die Vorlagen des CC: Cloud-Stores. Dein **Server** lädt sie, prüft Signatur und SHA-256 und gibt sie erst dann ans Dashboard; der Browser lädt selbst nichts. Dafür brauchst du das Recht, das Layout zu bearbeiten. Ist auf dem Server der [Script Store](/docs/lua#store) ausgeschaltet, gibt es keine Community-Vorlagen. Offizielle Vorlagen und lange Codes funktionieren weiter.

Jede Store-Vorlage hat außerdem einen **Kurzcode**, ihre ID, zum Beispiel \`door-panel\`. Füge ihn unter **Code** ein. Die Website zeigt jede Store-Vorlage mit Kurz- und Langcode.

Eine Store-Vorlage kann das Skript nennen, für das sie gemacht ist. Das Dashboard bietet dann einen Knopf in den Script Store, wo die üblichen Schritte gelten: Du siehst den ganzen Quelltext und entscheidest selbst. Die Vorlage installiert nichts.

Um eine Vorlage zu veröffentlichen, starte mit einer geteilten Seite und folge der Anleitung zum Einreichen auf der Website.

## Was eine Vorlage nicht kann {#safety}

- **Etwas ausführen.** Sie enthält Positionen, Titel, Icons und Farben. Das Dashboard prüft jedes Feld gegen ein festes Format und lehnt alles andere ab.
- **Ein Bedienelement ändern.** Buttons, Schalter und Slider behalten, was sie tun, ihren Namen, ihre Bestätigung und ihre PIN. Wer sie benutzen darf, bleibt gleich, und eine Vorlage kann sie nicht umbenennen.
- **Mehr zeigen, als du sehen darfst.** Eingeschränkte Bereiche (Claims, Waystones, die Zahlen des Servers) nutzt nur ein Platz, der ausdrücklich danach fragt, und sie erscheinen nur für Personen, die sie sehen dürfen. In einem [Freigabe-Link](/docs/accounts#shares) sind sie nie enthalten.
- **Von selbst handeln.** Es ändert sich nichts, bis jemand mit dem Recht, das Layout zu bearbeiten, den Knopf drückt.
`,

  // ------------------------------------------------------------- redstone
  redstone: `# Redstone-Geräte

Eine Lampe vom Handy aus schalten – ohne Computer, Lua oder Kanäle: **hinstellen, mit der Link Card verbinden, fertig.** Vier kleine Blöcke, jeder günstiger als ein Uplink – und der [Erweiterte Cloud-Sensor](/docs/redstone#advanced-sensor), der dir sagt, wer oder was in eine Zone kommt.

| Block | Funktion | Im Dashboard |
|---|---|---|
| **Cloud-Schalter** | Haftet wie ein Hebel an jeder Blockseite – an der Wand, auf dem Boden oder unter der Decke. Gibt Strom wie ein Hebel: stark in den Block, an dem er hängt, schwach rundherum. An/aus (0 oder 15) oder analog (0–15). | ein Schalter, im Analog-Modus ein Schieberegler |
| **Cloud-Taster** | Wie ein Knopf: ein kurzer Impuls, 2–40 Ticks (Standard 10 = eine halbe Sekunde). | ein Knopf |
| **Cloud-Lampe** | Ein Lampenblock, der von selbst leuchtet – ganz ohne Redstone. Helligkeit 1–15; kann zusätzlich auf ein Redstone-Signal reagieren. | ein Schalter und ein Helligkeitsregler |
| **Cloud-Sensor** | Liest das Redstone-Signal, das er bekommt (der stärkste Nachbar, 0–15). | eine Leuchte (an/aus) und die Stufe |
| **Erweiterter Cloud-Sensor** | Überwacht eine Zone vor sich: wer hereinkommt (der Name eines Spielers) oder was (die Art des Mobs). Schickt eine Push-Nachricht und gibt Redstone aus, solange etwas drin ist. | eine eigene Karte: wer gerade drin ist, die letzten Ereignisse, heute, scharf/unscharf und die Filter |

## Einrichten {#setup}

1. Gerät craften und setzen (Rezepte [unten](/docs/redstone#recipes)).
2. Mainframe mit einer **Cloud Link Card** anklicken, dann das Gerät – wie bei einem Uplink und mit denselben Rechten (Besitzer, Admins, „Geräte verbinden“).
3. Es erscheint von selbst im Dashboard: auf der Karte **Redstone** oder auf der Karte seiner Gruppe.

In der Welt schaltet ein Klick einen Schalter oder eine Lampe und drückt einen Taster. **Schleichen + Rechtsklick** (beim Sensor jeder Klick) öffnet das Fenster des Geräts: was es ist, sein Zustand, Name und Gruppe, Modus oder Impulslänge, PIN und Nachfrage und wie es verbunden ist.

## Gruppen und Karten {#groups}

- Jedes Gerät hat einen **Namen** und optional eine **Gruppe**. Geräte mit derselben Gruppe am selben Mainframe teilen sich **eine Karte** – zum Beispiel „Halle“ mit sechs Lampenschaltern. Groß- und Kleinschreibung spielt keine Rolle.
- Geräte ohne Gruppe teilen sich die automatische Karte **Redstone** (eine pro Mainframe).
- Eine Karte mit zwei oder mehr Schaltern oder Lampen bekommt **Alle an** und **Alle aus**.
- Höchstens 32 Geräte pro Karte; weitere landen auf „Halle (2)“.
- Name und Gruppe setzt du im Fenster des Geräts oder im Dashboard: **Netzwerk** → Gerät antippen → **Dashboard** (braucht „Geräte verbinden“).
- Die Karten sind normale Karten: im [Layout-Editor](/docs/dashboard#edit-mode) anordnen, einzelne Regler auf eigene Karten ziehen, auf Cloud Tablet oder Cloud Display zeigen und schreibgeschützt teilen.

## Regeln, Szenen und die API {#automation}

- **Regeln:** einen Sensor unter **Wenn** → „ein Widget-Wert“ wählen (z. B. *über 0* = an) und eine Push-Nachricht senden, eine Szene starten oder eine Lampe schalten. Beispiel: Wenn *Türsensor* über 0 – dann *Verandalicht* an und Meldung „Jemand ist an der Tür“.
- **Szenen:** ein Schritt „Regler bedienen“ auf einem Schalter, einer Lampe (auch ihrer Helligkeit) oder einem Taster.
- Regeln und Szenen funktionieren weiter, wenn ein Gerät in eine andere Gruppe wechselt.
- **[Öffentliche API](/docs/api):** die Karten sind normale Bereiche – lesen mit \`read:sections\`, schalten mit \`action:widgets\` (\`POST …/sections/<Karte>/widgets/<id>\` mit \`{"value": true}\`). Geräte mit PIN sind über die API nicht erreichbar.
- **Verlauf:** das Licht der Lampe und die Stufe des Sensors werden aufgezeichnet (24 h, begrenzt durch das Memory-Upgrade des Mainframes) – auf das Diagramm-Symbol tippen.

## Rechte und Schutz {#rights}

- Bedienen braucht **„Redstone schalten“** (Operatoren haben es). Betrachter und Freigabe-Links schauen nur zu.
- Pro Gerät: **Mainframe-PIN abfragen** und **Vor dem Schalten nachfragen** (in seinem Fenster, braucht „Geräte verbinden“). „Alle an / Alle aus“ fragt, wenn ein Gerät der Karte fragt.
- Verbinden, Umbenennen und die Einstellungen brauchen **„Geräte verbinden“** am Mainframe; von Hand anklicken kann es trotzdem jeder, der den Block benutzen darf – wie einen Hebel.
- Jedes Gerät nimmt höchstens 4 Änderungen pro Sekunde aus Dashboard, Regeln, Szenen und API an (\`redstoneDeviceChangesPerSecond\`, kurz bis zu 8); Klicks in der Welt sind nicht begrenzt.
- Ein Gerät im Claim eines anderen Teams ist gesperrt: Seine Karte zeigt den Claim statt des Schalters – siehe [Claims](/docs/faq#claims).

## Reichweite, Kapazität und Strom {#network}

| | Redstone-Gerät | Cloud Uplink |
|---|---|---|
| Reichweite zum nächsten Knoten | 32 Blöcke (\`redstoneDeviceRange\`) | 48 |
| Geräte-Kapazität | 0,25 (\`redstoneDeviceCapacityWeight\`) | 1 |
| Strom am Mainframe | 1 FE/t (\`mainframePerRedstoneDeviceFE\`) | 4 FE/t |

- Nur Funk (keine Kabel); [Relais](/docs/network) verlängern die Reichweite wie bei Uplinks. Außer Reichweite oder über der Kapazität antworten seine Regler „keine Verbindung zum Mainframe“.
- Ein Gerät in einem nicht geladenen Chunk bleibt mit seinem letzten Zustand auf seiner Karte; seine Regler antworten „nicht geladen“.
- Die Geräte erscheinen auf der Netzwerkkarte, im Cloud Analyzer und in Jade.

## Rezepte {#recipes}

### Cloud-Schalter
${recipe(R.cloudSwitch)}

### Cloud-Taster
${recipe(R.cloudButton)}

### Cloud-Lampe
${recipe(R.cloudLamp)}

### Cloud-Sensor
${recipe(R.cloudSensor)}

### Erweiterter Cloud-Sensor
${recipe(R.advancedSensor)}
${recipe(R.advancedSensorFallback)}

## Erweiterter Cloud-Sensor {#advanced-sensor}

Du hast einen Raum, in den niemand rein soll? Platzier einen **Erweiterten Cloud-Sensor** – und du bekommst eine Push-Nachricht, sobald jemand reinkommt, und **wer** es war: den Namen eines Spielers oder die Art des Mobs.

1. Craften (Rezept [oben](/docs/redstone#recipes)), an Wand, Boden oder Decke setzen und mit der Link Card verbinden wie jedes Redstone-Gerät.
2. Anklicken öffnet sein Fenster: die Zone, was er erkennt, Meldungen. Solange du einen Erweiterten Cloud-Sensor oder eine Link Card hältst oder das Fenster offen ist, wird die Zone in der Welt umrandet (cyan = überwacht, grau = überwacht nicht).
3. Im Dashboard bekommt er **eine eigene Karte** – und auf der Redstone-Karte seiner Gruppe eine „besetzt“-Leuchte.

**Die Zone** ist ein Quader vor dem Sensor (ab dem Sensor, weg vom Block, an dem er hängt) oder um ihn herum: Breite × Höhe × Tiefe entlang X, Y und Z der Welt, standardmäßig 3 × 3 × 3, höchstens 9 × 5 × 9 (Server-Config \`advancedSensorMaxZoneX/Y/Z\`). Sie muss in deinem eigenen Claim oder auf freiem Land liegen – nicht im Claim eines anderen Teams (FTB Chunks), nicht im Spawnschutz und nicht jenseits der Weltgrenze. Claimt ein anderes Team später einen Teil davon, überwacht der Sensor nicht mehr, bis sich das ändert (seine Karte sagt es).

**Was er sieht:** Spieler (mit Namen), feindliche Mobs, friedliche Mobs (Tiere, Dorfbewohner, Golems), fallen gelassene Items und anderes, das sich bewegt (Loren, Boote, Rüstungsständer) – jeweils mit Art, z. B. „Zombie“ oder „Villager“. Er schaut zweimal pro Sekunde, nur in geladenen Chunks. Zuschauer und Spieler, die ein Vanish-Mod versteckt, werden nie gemeldet.

| Einstellung | Wirkung |
|---|---|
| Erkennen | alle, nur Spieler, nur Mobs oder nur feindliche Mobs |
| Mich und mein Team ignorieren | standardmäßig an: du (wer ihn gesetzt hat) und die Mitglieder deiner Teams (Scoreboard-Team, FTB Teams) werden nicht gemeldet |
| Nur diese Spieler | wenn gesetzt, werden nur diese Spieler gemeldet – auch aus deinem Team |
| Nie diese Spieler | werden nie gemeldet |
| Scharf | unscharf: nichts wird protokolliert, gemeldet oder an Regeln gegeben – der Redstone-Ausgang funktioniert weiter. Scharfschalten meldet nicht, wer schon drin ist. |
| Redstone-Ausgang | solange etwas Passendes drin ist, gibt er Strom wie ein Hebel: stark in den Block, an dem er hängt, schwach rundherum – auch ohne Mainframe |
| Melden | Aus, Info, Warnung (Standard) oder Kritisch: die Stufe seiner Meldungen |

**Die Karte** zeigt, wer gerade drin ist, die letzten 20 Ereignisse („Steve came in · 2m ago“) und wie viele heute hereingekommen sind, dazu die Regler oben und die Zone. *Occupied* („besetzt“) speichert einen 24-h-Verlauf.

**Meldungen:** jeder Zutritt wird eine Meldung im Dashboard und geht an deine [Push-Ziele](/docs/automation#push) (Discord, ntfy, Webhook) ab ihrer Stufe: „Steve entered Reactor room“. Kein Spam: die erste Meldung geht sofort raus, was in den nächsten 10 Sekunden hereinkommt, folgt als **eine** Zusammenfassung („3 Zombies entered Reactor room“), und ein Wesen, das binnen 60 Sekunden hinaus- und wieder hereinläuft, wird nicht erneut gemeldet (\`advancedSensorAlertCooldown\`, \`advancedSensorEntityCooldown\`).

**Regeln:** unter **Wenn** „ein Erweiterter Sensor erkennt …“ wählen – jemand oder etwas, ein Spieler (optional ein bestimmter Spieler), ein Mob, ein feindlicher oder friedlicher Mob, ein Item oder etwas anderes. Schreib \`{who}\` in eine Meldung: „{who} betritt den Reaktorraum“ wird zu „Steve betritt den Reaktorraum“ oder „2 Zombies betritt …“. Siehe [Regeln](/docs/automation#rules).

### Wer Namen sieht {#advanced-sensor-names}

Spielernamen sind auf einem gemeinsamen Server persönliche Daten, deshalb:

- Nur Spieler mit der Rolle **Operator** oder höher am Mainframe (das Recht „Koordinaten sehen“) sehen Namen – auf der Karte, in Meldungen und in der API. Betrachter, Freigabe-Links und Cloud Displays sehen immer **„a player“**; Mobs behalten ihre Art.
- Push-Ziele bekommen Namen (Admins richten sie ein).
- Der Server kann Namen ganz abschalten: \`advancedSensorPlayerNames = false\` – dann sehen alle „a player“, es werden keine Namen gespeichert, und Regeln für einen bestimmten Spieler lösen nie aus. Die Listen *Nur* und *Nie* funktionieren weiter.

### Rechte, Reichweite und Strom {#advanced-sensor-rights}

- Scharf- und Unscharfschalten braucht **„Redstone schalten“** (Operatoren) – auf der Karte und in seinem Fenster; PIN und Nachfrage aus seinem Fenster schützen den Schalter. Alle anderen Einstellungen brauchen **„Geräte verbinden“** (Admins).
- Reichweite 32 Blöcke wie die anderen Redstone-Geräte; er zählt **0,5** Geräte gegen die Kapazität des Mainframes (\`advancedSensorCapacityWeight\`) und kostet **4 FE/t, solange er scharf ist** (\`mainframePerAdvancedSensorFE\`), unscharf 1 FE/t.
`,

  // ---------------------------------------------------------------- computers
  computers: `# Cloud-Computer

Ein Computer, den du in die Welt stellst – ohne weitere Mod. Er führt Programme auf der eigenen Script-Engine von CC: Cloud aus, zeigt sie auf seinem Bildschirm, liest und setzt Redstone und erscheint im Dashboard wie jeder Computer.

| Block | Bildschirm | Maus |
|---|---|---|
| **Cloud-Computer** | 51×19 Zeichen, Graustufen | – |
| **Erweiterter Cloud-Computer** | 51×19 Zeichen, 16 Farben | Klicken, Ziehen, Scrollen |

## Benutzen {#use}

1. Herstellen und aufstellen (Rezepte [unten](/docs/computers#recipes)). Er schaut dich an; die Bildschirmseite ist **vorne**.
2. **Rechtsklick** öffnet den Bildschirm. Ist er aus, klick auf den Bildschirm, um ihn einzuschalten.
3. Tippen wie auf einer Tastatur; **Strg+V** fügt eine Zeile ein (bis 512 Zeichen). **Esc** schließt den Bildschirm, der Computer läuft weiter.
4. Eine Sekunde **halten**: **Strg+T** stoppt das laufende Programm, **Strg+R** startet den Computer neu, **Strg+S** fährt ihn herunter.

Abbauen behält den Computer: das Item merkt sich Nummer und Namen, und wieder aufgestellt sind seine Dateien wieder da. Zurück bekommt ihn nur sein Besitzer – stellt ein anderer Spieler das Item auf, bekommt er einen neuen, leeren Computer.

## Redstone {#redstone}

Programme benennen die Seiten so, wie der Computer sie sieht: **front** (der Bildschirm), **back**, **left**, **right**, **top** und **bottom**. Ausgänge versorgen wie ein Redstone-Block (stark, 0–15); Eingänge lesen das stärkste Signal auf der Seite. Herunterfahren schaltet alle Ausgänge ab.

## Im Dashboard {#dashboard}

Setz einen [Cloud Uplink](/docs/start) auf den Computer und verbinde ihn: er bekommt die automatische **Computer**-Karte (Strom, Name, Redstone je Seite), das Browser-Terminal und den Script-Editor – genau wie ein CC: Tweaked-Computer.

## Dateien und Grenzen {#limits}

Jeder Computer hat ein eigenes Laufwerk mit **1 MB**; \`rom\` enthält die eingebauten Programme und ist schreibgeschützt. Eine **Programmdatei darf höchstens 256 KB** groß sein – eine größere bricht mit *program too large, max 256 KB* ab (größere Daten in eigene Dateien legen und mit \`fs.open\` lesen). Offene Dateien halten zusammen höchstens die Größe des Laufwerks. Ein Programm bekommt einen Anteil der Serverzeit; eines, das zu lange läuft, ohne auf ein Ereignis zu warten (\`os.pullEvent\`, \`sleep\`), bricht mit *too long without yielding* und der Zeile ab, in der es passiert ist, und der Computer geht aus.

## Rechte {#rights}

- Wer einen Computer aufstellt, besitzt ihn. Besitzer, die Mitglieder seines Teams (FTB Teams) und Server-Admins dürfen den Bildschirm öffnen, tippen und ihn ein- und ausschalten; alle anderen bekommen eine Meldung.
- Ein Computer, den eine Maschine oder ein Befehl aufgestellt hat, hat keinen Besitzer und ist für alle offen.
- Ein Computer im Claim eines anderen Teams fährt herunter und lässt sich nicht benutzen, bis der Claim es erlaubt – siehe [Claims](/docs/faq#claims).

## Rezepte {#recipes}

${recipe(R.cloudComputer)}

${recipe(R.advancedCloudComputer)}
`,

  // ------------------------------------------------------------------ lua
  lua: `# Lua-Referenz

Alles, was ein Programm mit CC: Cloud tun kann. Im Spiel zeigt \`help cloud\` eine Kurzfassung.

> Diese Beispiele nutzen das Peripheral **cloud_uplink** auf einem Computer von **CC: Tweaked**. Die eingebauten [Cloud Computer](/docs/computers) haben eine eigene Lua-Shell und ein Terminal.

## Das Peripheral holen {#peripheral}

${code("lua", 'local cloud = peripheral.find("cloud_uplink")')}

Der Uplink muss den Computer berühren oder im Netzwerk seines Wired Modems hängen. Mehrere Uplinks? Nimm \`peripheral.wrap("cloud_uplink_0")\`.

## Ein erstes Programm {#first-program}

${code("lua", C.LUA_FIRST)}

## Widgets {#widgets}

Jedes Widget bekommt eine **ID** (1–32 Zeichen: a–z, 0–9, _), eine Beschriftung und optional eine Optionstabelle. Ein erneuter Aufruf mit derselben ID aktualisiert es.

| Methode | Optionen |
|---|---|
| \`cloud.setTitle(text)\` | Kartentitel (max. 48 Zeichen) |
| \`cloud.setStyle(design)\` | das [Design](/docs/dashboard#card-script-design) der Karte: \`{bg=, bgColor=, css=, parts={...}}\`, nil entfernt es |
| \`cloud.button(id, label, opts)\` | color, confirm, pin |
| \`cloud.toggle(id, label, opts)\` | value, confirm, pin |
| \`cloud.slider(id, label, opts)\` | min, max, step, value, unit, pin |
| \`cloud.gauge(id, label, opts)\` | min, max, unit, warn, crit, value |
| \`cloud.label(id, text)\` | – |
| \`cloud.chart(id, label, opts)\` | min, max, unit, points (60–300), interval, style = "line" \\| "sparkline" |
| \`cloud.progress(id, label, opts)\` | min, max, unit, value |
| \`cloud.indicator(id, label, opts)\` | value, onColor, offColor |
| \`cloud.select(id, label, opts)\` | options = {"low","mid","high"}, value |
| \`cloud.number(id, label, opts)\` | min, max, step, value, unit |
| \`cloud.text(id, label, opts)\` | maxLength (≤ 256), value, placeholder |
| \`cloud.buttons(id, label, opts)\` | options = {"A","B","C"} |
| \`cloud.itemSearch(id, label, opts)\` | bridge = Peripheral-Name (eine Seite oder eine Bridge im Kabelnetz des Computers, z. B. \`me_cloud_bridge_0\`), max |
| \`cloud.watchlist(id, label, opts)\` | bridge |
| \`cloud.jobs(id, label, opts)\` | bridge |

Farben: cyan, green, yellow, red, gray. Eine Gauge gilt als „wenig ist schlecht“, wenn crit < warn (z. B. Kühlmittel).

## Werte {#values}

| Methode | Macht |
|---|---|
| \`cloud.set(id, value)\` | Gauge, Label, Toggle, Chart (hängt einen Punkt an) … aktualisieren |
| \`cloud.setMany({id=value, …})\` | mehrere Werte auf einmal |
| \`cloud.remove(id)\` | ein Widget entfernen |
| \`cloud.clear()\` | alles entfernen (die automatische Computer-Karte kommt zurück) |

${code("lua", C.LUA_SETMANY)}

## Ereignisse {#events}

Bedient jemand ein Widget, bekommt jeder Computer am Uplink ein \`cloud_action\`-Ereignis:

${code("lua", C.LUA_EVENT)}

| Widget | value |
|---|---|
| button | \`true\` |
| toggle | \`true\` / \`false\` |
| slider, number | Zahl |
| select, buttons | die gewählte Option (String) |
| text | String (reiner Text) |
| itemSearch-Craft | Tabelle {op="craft", name, count, jobId} |

\`user\` ist der Gerätename, \`side\` der Peripheral-Name des Uplinks. Pro Computer warten höchstens 64 Aktionen in der Warteschlange.

## Layout: Seiten und Gruppen {#layout}

${code("lua", C.LUA_LAYOUT)}

- \`cloud.page(id, title, {icon=})\` – ein Tab. Mit Seiten darf ein Uplink 64 statt 32 Widgets haben.
- \`cloud.group(id, title, {page=, cols=1..4, x=, y=, w=3..12, h=1..60, color=, icon=, order=, style=})\` – eine Karte; Widgets kommen mit \`group=\` hinein. \`style\` ist das [Design](/docs/dashboard#card-script-design) der Gruppenkarte (ohne eines nimmt sie das des Uplinks).
- Jedes Widget akzeptiert außerdem \`page\`, \`group\`, \`span\` (1–4), \`order\` (0–10000), \`color\`, \`icon\` und eine Box \`x\`, \`y\`, \`w\`, \`h\`.
- Icons: home, bolt, flame, drop, box, fan, lock, warning, gear, chart, star, leaf, heart, cpu, shield, pick, lever, button, lamp, sensor.

### Größere Layouts {#composition}

Seiten und Karten liegen auf einem Raster mit 12 Spalten, die Widgets in einer Karte ebenso. Mit \`x\`, \`y\`, \`w\` und \`h\` sagt ein Skript, wohin sie kommen (eine Zeile ist etwa 32 px hoch). Alle vier setzen die Karte fest; \`w\` allein bestimmt nur ihre Breite. Kartenfarben: gold, cyan, green, yellow, red, purple, orange, gray.

${code("lua", C.LUA_COMPOSE)}

So starten die Karten eines Skripts. Was jemand im [Layout-Editor](/docs/dashboard#edit-mode) anordnet, hat Vorrang und bleibt auch, wenn das Skript neu startet.

## Canvas: die eigene Karte zeichnen {#canvas}

Ein Canvas ist eine Fläche in einer Karte, auf die dein Programm zeichnet: Fließbilder, Karten, eigene Diagramme, kleine Spiele. Das kann kein festes Widget. Probier \`cloud-mimic\`, \`cloud-map\`, \`cloud-snake\` und \`cloud-overview\` aus.

${code("lua", C.LUA_CANVAS)}

\`dash:canvas(id, label, opts, handler)\` kennt \`width\` (16–480, Standard 160), \`height\` (16–320, Standard 90), \`bg\`, \`input\`, \`pin\`, \`confirm\` und die Layout-Optionen. Koordinaten sind Pixel des Canvas, oben links ist 0, 0. Das Dashboard skaliert ihn auf die Karte.

| \`cloud.ui\` | Zeichnet |
|---|---|
| \`clear([color])\` | beginnt ein neues Bild |
| \`rect(x, y, w, h, color)\`, \`box(x, y, w, h, color, [line])\` | gefülltes Rechteck, Umriss |
| \`line(x1, y1, x2, y2, color, [line])\` | Linie, bis 16 breit |
| \`circle(x, y, r, color)\`, \`ring(x, y, r, color, [line])\` | gefüllter Kreis, Umriss |
| \`pixel(x, y, color)\` | ein Pixel |
| \`text(x, y, text, color, {size=8, align="l"})\` | reiner Text, Größe 6–64, align "l", "c" oder "r" |
| \`gradient(x, y, w, h, from, to, ["h"\\|"v"])\` | Farbverlauf |
| \`icon(x, y, name, [size], [color])\` | ein mitgeliefertes Icon |
| \`item(x, y, "minecraft:iron_ingot", [size])\` | das Icon eines Items, bis zu 64 pro Bild |
| \`bitmap(x, y, rows, [scale])\` | Zeilen aus paint-Farben 0–f, ein Leerzeichen ist durchsichtig |
| \`draw()\` | sendet das Bild, gibt seine Größe in Bytes zurück |

**Farben:** \`bg\`, \`panel\`, \`text\`, \`dim\`, \`line\`, \`accent\`, \`gold\`, \`cyan\`, \`green\`, \`yellow\`, \`red\`, \`purple\`, \`orange\` und \`gray\` folgen dem hellen oder dunklen Design des Dashboards. CCs Farbnamen und \`colors.red\` usw. gehen auch, ebenso \`"#rrggbb"\` oder \`"#rrggbbaa"\`.

**Eingabe:** Mit \`input="click"\` bekommt der Handler \`(user, {type="click", x=, y=})\`. Mit \`input="drag"\` kommen \`down\`, mehrere \`drag\` und ein \`up\`. Eingaben brauchen dasselbe Recht wie ein Knopf (\`act.buttons\`). \`pin\` und \`confirm\` wirken wie bei einem Knopf und brauchen \`input="click"\`. Teilen-Links zeigen den Canvas ohne Eingabe. Teilen-Links, die Zahlen ausblenden, zeigen gar keinen Canvas, weil er jede Zahl zeichnen kann.

**Grenzen:** 4 Canvas pro Uplink, 1024 Befehle und 24 KB pro Bild, 128 Zeichen pro Text. Ruf \`draw()\` so oft auf, wie du möchtest: Es gehen 10 Bilder pro Sekunde je Canvas, 64 KB/s je Uplink und 256 KB/s je Mainframe hinaus. Ein Bild über der Grenze wartet, das neueste gewinnt, also kommt das zuletzt Gezeichnete immer an. Ein Bild, das eine Regel verletzt, ist ein Fehler in deinem Programm.

Bilder werden nicht gespeichert: Nach einem Neustart wartet die Karte, bis dein Programm wieder zeichnet. Cloud Tablets und Cloud Displays zeigen statt des Canvas einen Hinweis.

Ohne \`cloud.ui\`: \`cloud.canvas(id, label, opts)\` und \`cloud.draw(id, commands)\`, mit Befehlen wie \`{"r", 0, 0, 10, 10, "red"}\`. Die Operationen stehen in \`help cloud\`.

## Meldungen und Status {#alerts}

| Methode | Macht |
|---|---|
| \`cloud.alert(text, level)\` | Einblendung + Protokoll; level "info", "warn" oder "crit"; max. 1 pro Sekunde |
| \`cloud.notify(text, level)\` | wie alert |
| \`cloud.isOnline()\` | true, wenn der Mainframe online und das Dashboard an ist |
| \`cloud.getClients()\` | Anzahl verbundener Dashboards |
| \`cloud.getLastClientSeen()\` | Sekunden seit zuletzt ein Dashboard verbunden war, oder nil |

## cloud_mainframe {#mainframe}

Ein Computer neben dem Mainframe kann ihn auslesen:

| Methode | Liefert |
|---|---|
| \`isEnabled()\` | Dashboard eingeschaltet |
| \`isOnline()\` | geladen, mit Strom, kein Redstone-Not-Aus und eingeschaltet |
| \`setEnabled(bool)\` | Dashboard ein-/ausschalten |
| \`getUplinks()\` | Liste von {id, title, online, loaded, x, y, z, dimension} |
| \`getEnergy()\`, \`getEnergyCapacity()\`, \`getEnergyUsage()\` | gespeicherte FE, Puffergröße, FE/t |
| \`getNetwork()\` | {nodes, links, routes} – siehe [Netzwerk](/docs/network#map) |
| \`getCards()\` | die Karten, die ein Programm lesen darf: Liste von {id, title, online, kind, widgets (Anzahl)}, höchstens 256 |
| \`getCard(id)\` | eine Karte: {id, title, online, kind, widgets={{id, type, label, value, unit, min, max, warn, crit}, …}} |

${code("lua", C.LUA_MAINFRAME)}

Der Kopplungscode ist aus Lua nie lesbar.

### Andere Karten lesen {#read-cards}

Ein Programm am Peripheral des Mainframes kann die Werte von Maschinenkarten zu einem eigenen Dashboard zusammenführen. Probier \`cloud-overview\` aus.

${code("lua", C.LUA_CARDS)}

Ein Computer hat keinen Besitzer, darum liest ein Programm, was ein Betrachter sieht: **nie** eingeschränkte Karten (Server, Claims, Backups und ähnliche), Spielernamen nur in ihrer öffentlichen Form und eine blockierte Karte ohne Werte. Zum Lesen braucht es einen Computer neben dem Mainframe oder in seinem Kabelnetz. Höchstens 10 Lesevorgänge pro Sekunde; darüber geben \`getCards\` und \`getCard\` \`nil, "rate_limited"\` zurück.

## Bridges {#bridges}

Peripheral-Typen \`me_cloud_bridge\` und \`rs_cloud_bridge\`, gleiche Methoden:

| Methode | Liefert |
|---|---|
| \`isConnected()\` | mit einem Netzwerk mit Strom verbunden |
| \`getEnergy()\`, \`getMaxEnergy()\`, \`getEnergyUsage()\` | Netzwerk-Energie |
| \`getStorage()\` | {itemsUsed, itemsTotal, typesUsed, fluidsUsed, fluidsTotal} |
| \`listItems([filter], [limit=256])\` | {name, displayName, count, craftable}… |
| \`findItems(query, [limit=50])\` | dasselbe, passend zu ID oder Name |
| \`getItem(name)\` | ein Item oder nil |
| \`isCraftable(name)\` | boolean |
| \`craft(name, count)\` | {ok, jobId} oder {ok=false, error} |
| \`getCraftingJobs()\` | laufende Aufträge |
| \`cancelCraft(jobId)\` | wo unterstützt |
| \`listFluids([limit])\` | Flüssigkeiten |

${code("lua", C.LUA_BRIDGE)}

## Grenzen {#limits}

- IDs: 1–32 Zeichen a–z, 0–9, _
- 32 Widgets pro Uplink, 64 mit Seiten
- Titel und Beschriftungen 48 Zeichen, Textwerte 256, Meldungstext 200
- Meldungen: 1 pro Sekunde und Uplink

## Skripte aus dem Browser hochladen {#upload}

Admins können Lua-Programme auf einen Computer bringen, ohne sie im Spiel abzutippen: **</>** oben in der Karte des Computers anklicken.

- **Upload:** eine \`.lua\`-Datei hineinziehen oder Code einfügen, Dateinamen wählen (\`name.lua\` oder \`ordner/name.lua\`), dann **Upload & run**. Vorhandene Dateien werden nur nach Bestätigung ersetzt.
- **Run it now** startet das Programm auf Advanced-Computern in einem neuen Tab. Normale Computer haben keine Tabs: Das Dashboard fragt, ob der Computer neu starten und es einmal ausführen soll.
- **Start it automatically** schreibt eine \`startup.lua\`, die deine Datei bei jedem Start ausführt.
- **Examples:** fertige Programme (Kontrollraum, Testprogramm, die Widget-Demo) – auswählen, anpassen, hochladen.
- **Files:** sehen, was auf dem Computer liegt, Dateien öffnen, herunterladen oder löschen, und wie viel Speicher frei ist.

Das sehen nur Admins des Mainframes, und Änderungen brauchen die Mainframe-PIN, falls eine gesetzt ist. Der Code läuft auf diesem CC-Computer in CCs Sandbox – nie auf dem Minecraft-Server selbst. Jeder Upload wird protokolliert, und der Besitzer bekommt eine Chat-Nachricht. Grenzen: 256 KB pro Datei, 10 Änderungen pro Minute.

## Script Store {#store}

Fertige Programme aus der Community: **Script Store** im Menü des Mainframes (Admins). Jedes Skript zeigt, was es tut, was es **nutzt** (Redstone, Peripherie, Internet …) und den vollständigen Quelltext – vor der Anzeige gegen den SHA-256 im Index des Stores geprüft. Der Index ist vom Store signiert: Dein Browser prüft die Signatur, wo er kann (**signed ✓**), und der Minecraft-Server prüft sie noch einmal, bevor er eine Datei schreibt. Das beweist, dass die Dateien aus dem Store stammen – nicht, dass der Code sicher ist, also **lies den Code, bevor du installierst**. Computer wählen und installieren; sofort starten oder automatisch beim Start. Installierte Store-Skripte zeigen **Update available**, wenn es eine neuere Version gibt, und du wirst gewarnt, bevor eine auf dem Computer geänderte Datei überschrieben wird.

Auf der Projekt-Website öffnet **Install** dein Dashboard unter \`/store#install=<skript>\` – dieselbe Ansicht, ohne deinen Klick wird nichts installiert. Server-Admins können den Store abschalten (\`scriptStore=false\`). Community-Skripte laufen auf deinem CC-Computer und können steuern, was er steuert – den Minecraft-Server selbst können sie nicht anfassen. Ohne CC: Tweaked auf dem Server kannst du im Store stöbern, aber es gibt nichts, worauf du installieren könntest.
`,

  // ---------------------------------------------------------- ui library
  "ui-library": `# cloud.ui-Bibliothek

\`cloud.ui\` liegt im ROM jedes Computers. Sie verpackt den Uplink in einen Baukasten und übernimmt die Ereignisschleife: eine Funktion pro Widget, Handler statt \`os.pullEvent\`, Timer mit \`every\`.

## Schnellstart {#quick-start}

${code("lua", C.UI_QUICK)}

## API {#api}

| Funktion | Macht |
|---|---|
| \`ui.connect([uplink])\` | findet den Uplink (oder nimmt einen Namen / ein Peripheral), liefert \`dash\` |
| \`dash:title(text)\` | Kartentitel |
| \`dash:style(design)\` | das [Design](/docs/dashboard#card-script-design) der Karte: \`{bg=, bgColor=, css=, parts={...}}\`, nil entfernt es |
| \`dash:page(id, title, opts)\`, \`dash:group(id, title, opts)\` | Layout |
| \`dash:canvas(id, label, opts, handler)\` | eine Fläche zum Zeichnen: [Canvas](/docs/lua#canvas) |
| \`ui.mainframe()\`, \`ui.readCards(mainframe)\` | das Mainframe-Peripheral und die [Werte der anderen Karten](/docs/lua#read-cards) nach Titel und Widget-ID |
| \`dash:gauge(id, label, opts)\` … | jeder Widget-Typ: button, toggle, slider, gauge, chart, progress, indicator, select, number, text, buttons, label, itemSearch, watchlist, jobs |
| \`(…, opts, handler)\` | optionales letztes Argument: \`function(user, value)\`, wird bei Bedienung aufgerufen |
| \`widget:set(value)\` | aktualisieren; \`widget:remove()\`, \`widget:on(handler)\` |
| \`dash:set(id, value)\`, \`dash:setMany(t)\` | über die ID aktualisieren |
| \`dash:on(id, handler)\` | Handler für ein Widget |
| \`dash:every(sekunden, fn)\` | Timer (erster Aufruf sofort) |
| \`dash:onEvent(event, fn)\` | jedes andere CC-Ereignis (redstone, timer, …) |
| \`dash:notify(text, level)\` | Meldung |
| \`dash:clients()\`, \`dash:isOnline()\` | Status |
| \`dash:clear()\`, \`dash:run()\`, \`dash:stop()\` | Ablauf |

Fehler in Handlern werden ausgegeben und stoppen die Schleife nicht. Strg+T beendet sie.

## Beispiel: Baumfarm {#example-farm}

${code("lua", C.UI_FARM)}

## Beispiel: Reaktor-Panel {#example-reactor}

Peripheral-Name und Methoden an deinen Reaktor-Mod anpassen.

${code("lua", C.UI_REACTOR)}

## Mitgelieferte Programme {#programs}

- \`cloud-demo\` – alle Widgets auf zwei Seiten
- \`cloud-storage [bridge] [uplink]\` – ein eigenes Lager-Dashboard für eine ME / RS Bridge
- \`cloud-mimic [uplink]\` – ein Reaktor-Fließbild auf einem [Canvas](/docs/lua#canvas), simuliert, bis du deinen Reaktor einträgst
- \`cloud-map [uplink]\` – eine Karte deines Netzwerks auf einem Canvas (braucht das Mainframe-Peripheral)
- \`cloud-snake [uplink]\` – Snake im Dashboard
- \`cloud-overview [uplink]\` – die Zahlen aller Maschinenkarten auf einem Canvas (braucht das Mainframe-Peripheral)
`,

  network: `# Netzwerk, Relays und Reichweite

Jeder Uplink und jede Bridge verbindet sich mit dem **nächsten erreichbaren Knoten** – dem Mainframe oder einem Relay – und das Netzwerk leitet ihn über den besten Weg zum Mainframe (wenigste Sprünge, dann bestes Signal; höchstens 8 Sprünge). Wie ein WLAN-Mesh: Mit Relays erreichst du weit entfernte Basen.

Ein Rechtsklick auf Uplink, Bridge oder Relay zeigt, womit der Block verbunden ist, welche Karte er ins Dashboard stellt (als Live-Vorschau), sein Signal und – wenn etwas nicht stimmt – eine Zeile, wie man es behebt. **Im Dashboard zeigen** schickt einen Chat-Link, der genau diese Karte öffnet; **Umbenennen** ändert den Titel der Karte für alle.

## Reichweiten {#ranges}

| Block | Reichweite zu Knoten | Reichweite für Geräte |
|---|---|---|
| Cloud Mainframe | 96 | 96 |
| Cloud Relay | 96 | 48 |
| Advanced Cloud Relay | 256 | 128 |
| Ender Relay | beliebig weit und dimensionsübergreifend zu anderen Ender Relays | 128 |
| Cloud Uplink | – | 48 |
| Advanced Cloud Uplink | – | 128 |
| ME / RS Cloud Bridge | – | 48 |
| Cloud-Schalter / -Taster / -Lampe / -Sensor | – | 32 |

**Knoten-Reichweite** = wie weit ein Relay oder der Mainframe **andere Relays und den Mainframe** erreicht. **Geräte-Reichweite** = wie weit er **Uplinks und Bridges** erreicht. Auf der Karte ist die Knoten-Reichweite der **durchgezogene Kreis**, die Geräte-Reichweite der **gestrichelte Kreis**; ein Klick auf ein Relay beschriftet beide, und das **?** auf der Karte erklärt, wie man Relays plant.

Entfernungen werden in Blöcken in gerader Linie gemessen (auch nach oben und unten), innerhalb einer Dimension. Eine Verbindung steht, wenn ein Ende das andere erreicht – die größere der beiden Reichweiten zählt. Kabel (unten) haben keine Reichweitengrenze.

## Signal {#signal}

Signal = 1 − Entfernung / Reichweite, angezeigt als 0–100 % und Balken. Unter 15 % ist eine Verbindung **schwach**: Sie funktioniert, wird aber gelb angezeigt – rück das Gerät näher heran oder setz ein Relay.

## Relays {#relays}

- **Cloud Relay** – ein Mast für mittlere Entfernungen.
- **Advanced Cloud Relay** – größere Reichweite für Knoten und Geräte.
- **Ender Relay** – verbindet sich mit anderen Ender Relays über jede Entfernung und **dimensionsübergreifend** (z. B. in den Nether). Ender Relays mit der Link Card zu einer Gruppe verbinden.

Relay aufstellen und mit FE versorgen: Es trägt dein Netzwerk von selbst, ohne Verbinden. Nur Ender Relays werden mit der Link Card zu einer Gruppe verbunden (auf den Mainframe, dann auf das Relay).

### Relays gehören deinem Team {#relay-team}

Ein Relay gehört dem Spieler, der es aufgestellt hat. Es trägt die Netzwerke seines Besitzers, des Teams des Besitzers und der Verbündeten dieses Teams (FTB Teams, Scoreboard-Teams; ohne Team-Mod nur deine eigenen). Andere Teams können nicht darüber routen, es zahlt für sie kein FE, und es erscheint nicht in ihrer Topologie, Karte, 3D-Ansicht oder ihrem Mainframe-Fenster.

- Rechtsklick auf ein Relay: **Geteilt mit** zeigt, wen es trägt. Sein Besitzer (oder ein Server-Admin) kann es auf **Allen** stellen – etwa für ein öffentliches Relay am Spawn – und zurück auf **Team**.
- Ein Ender Relay tritt nur der Gruppe eines Mainframes bei, den es trägt: Ein anderes Team kann dein Ender Relay nicht in seine Gruppe ziehen.
- Relays, die vor dieser Regel aufgestellt wurden (1.0.0-beta.1 und älter), haben keinen Besitzer und tragen wie bisher jedes Netzwerk. Abbauen und neu aufstellen, dann gehört es deinem Team.
- Server-Admins können **Allen** zum Standard machen: \`relayShareDefault = "everyone"\` in \`[network]\` der Server-Config (gilt sofort).

### Cloud Relay
${recipe(R.relay)}

### Advanced Cloud Relay
${recipe(R.advancedRelay)}

### Ender Relay
${recipe(R.enderRelay)}

> **Tipp:** Klappt das Verbinden nicht, nennt die Meldung den nächsten Knoten und seine Entfernung. Setz ein Relay dazwischen.

## Kabel (kabelgebundene Verbindungen) {#cables}

Geräte können sich auch **per Kabel** verbinden, wie bei AE2: Mit CC: Tweaked schließt du Uplink oder Bridge mit seinem **Networking Cable** und **Wired Modems** an den Mainframe oder ein Relay anschließen (Modems per Rechtsklick einschalten). Alles im selben CC-Kabelnetz ist verkabeltes Mitglied.

- Kabel haben **keine Reichweitengrenze**, immer **100 %** Signal und kosten **kein zusätzliches FE pro Sprung**.
- Ein Gerät kann Kabel und Funk gleichzeitig haben; das Kabel wird bevorzugt, Funk ist die Reserve.
- Im Dashboard sind Kabel **durchgezogene Linien** (grau = CC-Kabel, leuchtend cyan = Glasfaser), Funkverbindungen **gestrichelt** (nach Signal gefärbt), Ender-Verbindungen **gepunktet**.

**Fiber Cable** (Glasfaser, Teil von CC: Cloud, braucht kein CC: Tweaked) funktioniert genauso, verbindet aber nur unsere Geräte – ein sauberes eigenes Netz. Geräte an Glasfaser zählen nur **halb** für die Gerätekapazität des Mainframes und zahlen **halbes** FE. Mit der **Fiber Junction** verzweigst du und gehst durch Wände, ein **Ender Fiber Link**-Paar verbindet zwei Glasfasernetze über jede Entfernung und Dimension.

## Wenn ein Relay ausfällt {#reroute}

Ist ein Relay abgebaut, nicht geladen oder ohne Strom, wird alles dahinter **umgeleitet**, sofern es einen anderen Weg gibt. Sonst zeigen diese Geräte **No route**. Relays laden nie Chunks zwangsweise; Teile in nicht geladenen Chunks zeigen **Unloaded**.

Geräte, die vor v0.4 verbunden wurden und nach den neuen Regeln außer Reichweite sind, funktionieren weiter und zeigen **Out of range (legacy)**, bis du in der Nähe ein Relay aufstellst oder sie neu verbindest.

## Strom {#power}

Das Netzwerk kostet FE. Der Mainframe braucht 40 FE/t + 4 pro Uplink + 8 pro Advanced Uplink + 10 pro Bridge + 2 pro verbundenem Dashboard + 1 pro zusätzlichem Sprung jedes Geräts. Relays brauchen eigenes FE: Cloud Relay 20 FE/t, Advanced 60 FE/t, Ender Relay 120 FE/t. Ein Klick auf die Stromanzeige oben im Dashboard zeigt die Aufschlüsselung.

Die Aufschlüsselung zeigt auch Geräte an Glasfaser (sie zahlen die Hälfte), den **Chunk Anchor**, falls eingebaut, und ein **Efficiency**-Upgrade als grüne Zeile mit dem eingesparten FE. Darunter zeigt **Device capacity**, wie viele Geräte der Mainframe trägt und wie viele seine Upgrade-Karten erlauben; dieselbe Zahl steht als Chip im Network-Tab.

## Die Netzwerkkarte {#map}

Der Tab **Network** zeigt alles, was verbunden ist, in drei Ansichten:

- **Topology** – der Mainframe als Wurzel, Relays als Äste, Geräte als Blätter. Kabel sind durchgezogen, Funkverbindungen gestrichelt und nach Signal gefärbt (grün stark, cyan ok, gelb schwach), Ender-Verbindungen lila gepunktet, Legacy orange; der Punkt zeigt den Status. Geräte ohne Weg stehen unter **Not connected**.
- **Map** – eine Draufsicht (x/z) pro Dimension auf einer echten Karte der Welt: **Surface** (wie eine Minecraft-Karte) oder **Slice** – ein Schnitt in einer Höhe, die du mit dem Y-Regler wählst, damit eine Untergrundbasis auf y −60 ihre Räume und Höhlen zeigt (dunkler = tiefer). Gezeigt werden nur Orte in der Nähe deines Netzwerks und nur Chunks, die geladen waren. Jede Dimension deines Netzwerks bekommt einen Tab mit Name und Icon – auch Mod-Dimensionen wie der Aether, der Undergarden oder die Mining Dimension – und der Y-Regler deckt die Höhe genau dieser Dimension ab. Dimensionen mit Decke (Nether, Undergarden) öffnen mit einem Slice auf der Höhe deines Netzwerks, weil ihre Oberfläche die Decke ist. Mit Koordinatengitter, Reichweitenkreisen (umschaltbar; durchgezogen = Knoten-Reichweite, gestrichelt = Geräte-Reichweite), Verbindungen und Statuspunkten. Ziehen zum Verschieben, Scrollen oder Zwei-Finger-Zoom, ⤢ zeigt alles.
- **3D** – siehe unten.

Eine **Cloud-Sonde** hat ein eigenes Symbol und zeichnet eine dünne lila Linie zur Maschine, die sie liest (auch in 3D, dort bekommt die Maschine einen lila Rahmen); ihre Details sagen, welche Maschine und wie weit weg. Wie alle Koordinaten wird die Linie nur an Spieler geschickt, die Positionen sehen dürfen.

Mit FTB Chunks und Waystones zeigt die Karte auch die **geclaimten Chunks** deines Teams (Teamfarbe, zwangsgeladene gestrichelt) und deine **Wegsteine** (lila Rauten, globale gold) – ein- und ausschaltbar mit **Claims** und **Waystones**. Wegsteine sind auch in der 3D-Ansicht markiert. Wie alle Koordinaten werden sie nur an Spieler geschickt, die Positionen sehen dürfen.

Ein Klick auf einen Knoten zeigt Details mit Untermenüs: **Info** (Typ, Position, Dimension, Status, Signal oder Kabel, Reichweite), **Route** (jeder Sprung bis zum Mainframe und was ein Relay weiterleitet), **Power** (Verbrauch und Puffer) und **Card** (die Live-Karte des Geräts, Bedienung je nach Rolle). **Open card** springt zur Karte im Dashboard; **Unlink** entfernt ihn aus dem Netzwerk (Admins). Positionen sehen nur Browser, die den Mainframe steuern dürfen.

## 3D-Ansicht {#3d}

Die Ansicht **3D** zeigt deine Basis mit den echten Blockmodellen an ihren echten Koordinaten: Verbindungen als Linien (Kabel durchgezogen, Funk gestrichelt, Ender gepunktet), Reichweiten als durchscheinende Kugeln (Schalter **Ranges**) und – wenn der Server es schickt – das grobe Gelände um deine Blöcke (Schalter **Terrain**; nur geladene Chunks, schwarze Löcher sind nicht geladene Bereiche).

- **Maus:** ziehen zum Drehen, Rechtsklick- oder Shift-Ziehen zum Verschieben, Mausrad zum Zoomen. **Touch:** ein Finger dreht, zwei Finger zoomen und verschieben. **Tastatur:** Ansicht fokussieren, Pfeiltasten verschieben, + und − zoomen, Esc hebt die Auswahl auf. ⤢ zeigt wieder alles.
- Ein Klick auf einen Block zeigt seine Details. Ein Klick auf ein **Relay** (oder den Mainframe) hebt alles hervor, was darüber läuft, und blendet den Rest ab.
- **Fly to…** findet einen Block über den Namen und fliegt die Kamera hin; die Dimensions-Tabs wechseln zwischen Overworld, Nether und weiteren.
- **Blocks:** die Welt um dein Netzwerk als Voxel – echtes Gelände, Höhlen und deine Basis, eingefärbt wie eine Minecraft-Karte, mit weichen Schatten in Ecken, leuchtenden Lampen und durchsichtigem Wasser. Gesendet werden nur Blöcke, die Luft berühren (kein Röntgenblick auf Erze) und nur im Umkreis von etwa 40 Blöcken um deine Geräte. **Cut** entfernt alles oberhalb einer Höhe (Regler), damit du in eine Untergrundbasis schauen kannst; **Night** dunkelt die Welt ab und lässt die Lampen leuchten.
- Die Blöcke laden vom Mainframe aus nach außen, viele auf einmal, und dieser Browser behält sie: Beim nächsten Öffnen von 3D ist die Basis sofort da, nur geänderte Blöcke werden neu geholt. Die Zeile neben den Schaltern sagt, was gerade passiert (lädt, aktualisiert, baut auf). Entfernst du den Mainframe aus diesem Browser, verschwinden auch seine gespeicherten Blöcke.
- **Gelände vom letzten Besuch:** Der Server merkt sich das Gelände deines Netzwerks, deshalb funktioniert die Ansicht auch, wenn Chunks nicht geladen sind – wenn niemand in der Nähe der Basis ist, sogar bei entladenem Mainframe oder nach einem Server-Neustart. Sobald ein Chunk in der Nähe deines Netzwerks entladen wird, behält der Server seinen Zustand. Solche Blöcke zeigen den Stand von diesem Moment, **Erze sehen aus wie Stein**, und die Zeile neben den Schaltern sagt *Gelände vom letzten Besuch*. Sobald der Chunk wieder geladen ist, siehst du ihn live. Ein Gebiet, das seit dem Update nie geladen war, bleibt leer.
- Aus der Ferne werden Blöcke größer gezeichnet, damit die Basis lesbar bleibt; der farbige Punkt über jedem Block ist sein Status.
- 3D braucht WebGL. Ohne WebGL (abgeschaltet, sehr alte Grafik) zeigt das Dashboard stattdessen die 2D-Karte. Die 3D-Ansicht wird erst geladen, wenn du sie öffnest – der Rest des Dashboards bleibt schnell.

Aus Lua liefert \`cloud_mainframe.getNetwork()\` dieselben Knoten, Verbindungen und Wege.
`,
  upgrades: `# Upgrades, Tablet und Display

Mainframe-Upgrades für große Basen, das **Cloud Tablet** fürs Dashboard im Spiel und das **Cloud Display** für Karten an der Wand.

## Mainframe-Upgrades {#upgrades}

Der Mainframe hat **4 Upgrade-Slots** in seinem Fenster (Trichter können nichts einfügen). Zum Einsetzen klickst du den Mainframe mit dem Upgrade in der Hand rechts an oder legst es im Tab „Upgrades“ ein. Eine höhere Stufe ersetzt eine Karte desselben Typs und du bekommst die alte zurück; die gleiche oder eine niedrigere Stufe wird abgelehnt. Du brauchst dasselbe Recht wie für den Upgrades-Tab („Geräte verwalten“). Ohne Upgrades schafft er:

| Grenze | Ohne Upgrades |
|---|---|
| Verbundene Geräte (Uplinks, Bridges, Relays) | 16 |
| Browser gleichzeitig | 4 |
| Regeln | 8 |
| Verlauf | 1 h |
| Knoten-Reichweite des Mainframes | 96 |

Upgrade-Karten gibt es in drei Stufen. Pro Typ zählt nur eine Karte – die höchste Stufe gewinnt.

| Karte | Allthemodium | Vibranium | Unobtainium |
|---|---|---|---|
| Capacity (Geräte) | 48 | 128 | 512 |
| Bandwidth (Browser, Update-Rate) | 8 Browser | 16 | 64 |
| Range (Knoten-Reichweite ×) | ×1,5 | ×2 | ×3 |
| Efficiency (Mainframe-FE ×) | ×0,8 | ×0,65 | ×0,5 |
| Memory (Regeln / Verlauf) | 24 / 24 h | 64 / 7 Tage | 128 / 30 Tage |

- **Quantum Core** (ATM-Star-Stufe, einer pro Mainframe): unbegrenzt Geräte und Browser, der Mainframe arbeitet als Ender-Knoten (dimensionsübergreifend) und braucht nur ein Viertel des FE.
- Die Rezepte nutzen die Metalle des Packs (\`#c:ingots/allthemodium\` usw.). Ohne AllTheModium gibt es Ersatzrezepte mit Diamant, Netherit und Netherstern. Nachschauen in JEI/EMI.
- **Über der Grenze:** Neue Verbindungen werden mit einer klaren Meldung abgelehnt. Nimmst du eine Karte heraus, zeigen die überzähligen Geräte **Over capacity** und pausieren (die mit den meisten Sprüngen bzw. zuletzt verbundenen zuerst), bis wieder Platz ist.
- Das Dashboard zeigt die genutzte Kapazität (z. B. „12.5 / 48 devices“) im Network-Tab und im Strom-Popup; Geräte an Glasfaser zählen halb.

## Cloud Tablet {#tablet}

Ein Handgerät, das dein Dashboard **im Spiel** öffnet – ein eigenes Fenster mit denselben Karten und Widgets, ganz ohne Browser.

- Funktioniert in Netzwerk-Reichweite jedes Knotens (Mainframe oder Relay). Das **Advanced Cloud Tablet** funktioniert zusätzlich überall, wo ein Ender Relay hinreicht.
- Nutzt **deine Rolle** auf diesem Mainframe: Viewer schauen zu, Operatoren steuern, Admins bearbeiten.
- Optionale Taste zum Öffnen (standardmäßig nicht belegt; unter Steuerung einstellen), solange das Tablet im Inventar oder in einem Curios-Slot ist.
- Knöpfe mit Rückfrage zeigen nach dem ersten Klick **Zum Bestätigen nochmal klicken**; klick innerhalb von 3 Sekunden noch einmal. Knöpfe mit PIN fragen sie oben in der Liste ab.
- Der Tab **Alerts** zeigt die letzten Meldungen des Mainframes, auch die aus der Zeit, in der das Tablet zu war (bis zum Neustart des Servers). Du siehst, was deine Rolle sehen darf, wie im Dashboard.
- Mit einem **Advanced Cloud Tablet** im Inventar oder Curios-Slot erscheinen Meldungen seines Mainframes als Toast, auch bei geschlossenem Tablet. Ein Schalter oben im Tab Alerts stellt das für dieses Tablet ab. Kommen viele Meldungen auf einmal, zählt der Toast den Rest mit.
- Hergestellt aus einem CC-Pocket-Computer und einem Cloud Core (Advanced: dazu Gold und eine Enderperle).

## Cloud Display {#display}

Ein Display-Block, der eine Dashboard-Karte oder -Seite **in der Welt** zeigt, wie ein CC-Monitor.

- Mehrere nebeneinander ergeben einen größeren Bildschirm (Rechtecke bis **8 × 6**).
- Mit Schleichen + Rechtsklick in seinem Fenster die Karte wählen, oder im Dashboard unter **Cloud-Displays** in den Einstellungen (braucht „Layout bearbeiten“): Dort stehen alle Displays mit Position, Größe, Status und Vorschau. Es kann eine Originalkarte, eine eigene Karte oder eine ganze Seite zeigen. Standardmäßig nur zum Ansehen; Operatoren können **klickbare Buttons** erlauben – dann drückt ein Rechtsklick auf einen Button im Display ihn.
- **Eingeschränkte Karten** (Server, Claims, Waystones) bleiben von Displays fern, außer du erlaubst sie auf diesem einen Display. Das dürfen nur Spieler, die sie selbst sehen dürfen, und **jeder vor dem Display kann sie lesen**. Das endet, sobald der Spieler, der es erlaubt hat, dieses Recht verliert.
- Ist der Mainframe aus, ohne Strom oder deaktiviert, zeigt das Display **Mainframe offline**. Reichweite und Dimension spielen keine Rolle: Ein verbundenes Display funktioniert überall.
- Aktualisiert höchstens 4× pro Sekunde und wird ab 48 Blöcken Entfernung nicht mehr gezeichnet – schont Server und FPS.

## Drahtloses Redstone {#redstone}

Uplinks bekommen in ihrem Fenster (unter **Erweitert**) einen **Redstone-Modus**: **Sender** oder **Empfänger** auf einem Kanalnamen. Empfänger geben das stärkste Signal aller Sender auf diesem Kanal aus (0–15). Das funktioniert über Relays, Kabel und – mit Ender Relays – dimensionsübergreifend, mit dem nächsten Tick als Verzögerung. Bis zu 64 Kanäle pro Netzwerk; sehr schnelle Takte (schneller als 2 Ticks) werden geglättet.

Im Dashboard listet der Chip **Redstone** im Network-Tab jeden Kanal mit Pegel, Sendern und Empfängern. Spieler mit dem Recht „Switch redstone“ (ab operator) können einen Kanal **übersteuern** – ein Pegel von 0 bis 15 für 30 s, 5 min, 1 h oder bis zum Zurücksetzen –, etwa um vom Handy aus eine Tür zu öffnen. Die Übersteuerung gewinnt gegen die Sender, bis sie abläuft oder du sie aufhebst; jede wird protokolliert.
`,
  automation: `# Regeln, Szenen, Benachrichtigungen und Verlauf

Automatisierung, die auf dem **Server** läuft – ohne Browser und ohne Computerprogramm –, dazu Szenen, Zeitpläne, Meldungen aufs Handy, Langzeit-Diagramme und Produktionsstatistiken.

## Regeln {#rules}

Öffne **Rules** in den Dashboard-Einstellungen (⚙). Eine Regel liest sich wie ein Satz: **Wenn** etwas passiert, **falls** Bedingungen gelten, **dann** tue etwas.

| Teil | Möglichkeiten |
|---|---|
| Wenn | ein Widget-Wert überschreitet eine Zahl, eine Itemanzahl in einer Lager-Karte, Mainframe-Strom in %, eine Karte geht offline, ein [Erweiterter Cloud-Sensor](/docs/redstone#advanced-sensor) erkennt jemanden oder etwas, alle N Minuten, an Tagen zu einer Uhrzeit, eine Uhrzeit im Spiel ([Zeitpläne](/docs/automation#schedules)) |
| Falls (optional, alle müssen gelten) | Widget-Wert, Itemanzahl, Strom, eine Karte ist online |
| Dann (1–10, der Reihe nach) | eine Redstone-Seite eines Computers setzen, ein Bedienelement nutzen (Button, Schalter, Regler, Auswahl, Zahl, Text), ein Item craften, eine Meldung senden, das Dashboard ein-/ausschalten, eine [Szene](/docs/automation#scenes) starten |

- Wert-Auslöser feuern **einmal**, wenn die Prüfung wahr wird, nicht erneut, solange sie wahr bleibt. Die **Abklingzeit** (mindestens 5 s) ist der Mindestabstand zwischen zwei Läufen.
- **Run now** führt die Aktionen einmal aus und ignoriert Auslöser, Bedingungen und Abklingzeit – praktisch zum Testen.
- Sicherheit: Eine Regel darf nicht das Widget ändern, das ihr eigener Auslöser beobachtet (das wäre eine Schleife), PIN-geschützte Bedienelemente sind nicht erlaubt, und höchstens 20 Regelläufe pro Sekunde und Mainframe. Jeder Lauf wird protokolliert (**Recent runs**).
- Wie viele Regeln es geben darf, hängt vom **Memory**-Upgrade des Mainframes ab (8 ohne, dann 24 / 64 / 128).
- Rechte: „Edit rules“ zum Anlegen, Ändern und Löschen; „Enable rules“ zum Ein-/Ausschalten und für **Run now** (haben Operatoren).
- Lua: \`cloud_mainframe.getRules()\` und \`setRuleEnabled(id, enabled)\`.

**Beispiel:** Wenn *Core temperature (Fission Reactor)* über 900 – dann Redstone hinten am *Reaktor-Computer* auf 15 und Meldung „Reaktor heiß“ (Warnung).

**Ohne Computer:** ein [Cloud-Sensor](/docs/redstone#automation) neben einer Druckplatte – wenn *Türsensor* über 0, dann *Verandalicht* an und eine Push-Nachricht „Jemand ist an der Tür“.

**Wer war es?** Wenn *Reaktorraum* (ein [Erweiterter Cloud-Sensor](/docs/redstone#advanced-sensor)) einen Spieler erkennt – dann Meldung „{who} betritt den Reaktorraum“ (Warnung) und die Alarmlampe an. \`{who}\` wird zum Namen des Spielers (Operatoren und Push) oder „a player“ (Betrachter), oder zu den Mobs („2 Zombies“).

## Szenen {#scenes}

Eine Szene ist **ein Knopf, der mehrere Schritte nacheinander ausführt** – „Nachtmodus“: Licht aus, 2 s warten, Tür zu, Reaktor-Regler auf 3, eine Meldung. Öffne **Szenen** in den Dashboard-Einstellungen (⚙).

- **Schritte** (bis 16): dieselben Aktionen wie bei Regeln – Redstone-Seite setzen, Bedienelement nutzen, craften, Meldung senden, Dashboard an/aus – plus **Pause** (0,05–300 s, höchstens 600 s pro Szene). Mit ↑ und ↓ änderst du die Reihenfolge.
- Jede Szene ist ein Knopf auf der Karte **Scenes**: drück ihn im Dashboard, auf einem Cloud Tablet, auf einem Cloud Display (nur Szenen ohne Nachfrage und PIN) oder verschieb ihn mit dem Layout-Editor auf eine beliebige Karte. **Testlauf** im Szenen-Fenster startet die gespeicherte Szene und hakt jeden Schritt beim Ablauf ab; der letzte Lauf behält ein Ergebnis pro Schritt.
- Optionen: Farbe, Symbol, **vor dem Start nachfragen** und **immer nach der PIN fragen**. Ein Schritt auf einem PIN-geschützten Bedienelement lässt die Szene ohnehin nach der PIN fragen.
- **Rechte:** Anlegen und Ändern braucht „Edit rules“ **und** jede Berechtigung, die die Schritte brauchen – niemand kann mehr weitergeben, als er selbst darf. Drücken braucht „Use controls“; jeder Schritt wird **beim Ablauf** erneut geprüft, mit den Rechten dessen, der gedrückt hat. Ein Schritt ohne Berechtigung schlägt fehl, die anderen laufen trotzdem.
- **Planen…** öffnet eine neue Regel, die die Szene an Tagen zu einer Uhrzeit startet (unten).
- Grenzen: 32 Szenen pro Mainframe (\`maxScenesPerMainframe\`), dieselbe Szene nie zweimal gleichzeitig, höchstens 4 Läufe gleichzeitig und 30 pro Minute und Mainframe. \`scenesEnabled = false\` in \`[scenes]\` schaltet Szenen ab.

## Zeitpläne {#schedules}

Zeitpläne sind Regeln mit einem **Zeit-Auslöser** – wähle ihn im Regel-Editor unter **When**:

| Auslöser | Läuft |
|---|---|
| alle … Minuten | Echtzeit, alle N Minuten (mindestens \`minIntervalMinutes\`, Standard 1) |
| an Tagen zu einer Uhrzeit | Echtzeit: an den gewählten Wochentagen um HH:MM (24 h) in der **Zeitzone des Servers** – der Editor zeigt sie (Einstellung \`timezone\`, leer = Systemzone des Servers) |
| eine Uhrzeit im Spiel | wenn die Weltuhr die Uhrzeit überschreitet: **Sonnenaufgang**, **Mittag**, **Sonnenuntergang**, **Mitternacht** oder jede Spielstunde |

- Mit der Aktion **Run a scene** startet ein Zeitplan viele Schritte. Eine geplante Szene läuft mit den Rechten ihres **Besitzers** (wer sie zuletzt gespeichert hat), nie mit PIN – Szenen, die die PIN brauchen, lassen sich deshalb nicht planen.
- Die Regelliste zeigt bei Echtzeit-Plänen **next run in …**.
- **Verpasste Läufe:** Nach einem Server-Neustart wird höchstens **ein** verpasster Lauf nachgeholt, und nur wenn er jünger als \`missedWindowHours\` (24 h) ist; \`runMissed = false\` holt nie nach. Die Spielzeit steht still, solange der Server aus ist – Spielzeit-Auslöser holen deshalb nie nach.
- **Nicht geladene Mainframes:** Ist ein Lauf fällig, während der Mainframe nicht geladen oder offline ist, wird er **übersprungen** – das Protokoll zeigt einmal pro Ausfall „skipped – mainframe unloaded“, und nichts wird später nachgeholt. Halte den Chunk des Mainframes geladen (Chunk-Anchor-Upgrade, FTB Chunks) für verlässliche Zeitpläne.
- Höchstens 16 Zeit-Regeln pro Mainframe (\`maxSchedulesPerMainframe\` in \`[schedules]\`).

## Push-Benachrichtigungen {#push}

Öffne **Notifications** in den Dashboard-Einstellungen. Bis zu 5 Ziele pro Mainframe:

- **Discord:** in den Kanaleinstellungen → Integrationen → Webhooks → Neuer Webhook → URL kopieren.
- **ntfy:** eine Topic-URL wie \`https://ntfy.sh/meine-basis-alarme\` (langen, schwer zu ratenden Namen wählen oder ein Token nutzen); dasselbe Topic in der ntfy-App abonnieren.
- **Webhook:** jeder https-Endpunkt; er bekommt einen JSON-POST (event, mainframe, title, text, level, time).

Wähle die Mindeststufe (alles, Warnungen und Fehler oder nur Fehler) und die Ereignisse: **alerts** (Skripte, Karten, Crafting, Regeln), **rules** (Läufe von Regeln mit „push every run“), **approvals** (ein Browser wartet auf Freigabe) und **power** (kein Strom / wieder da). **Send test** prüft ein Ziel; das Ergebnis steht daneben.

Links und Tokens liegen nur auf dem Server – das Dashboard zeigt sie maskiert. Der Server sendet nur an öffentliche https-Adressen (kein lokales Netz, keine Weiterleitungen), höchstens 30 Nachrichten pro Minute und Mainframe. Braucht das Recht „Push targets“ (Admins).

## Langzeit-Verlauf {#history}

Widgets, deren Skript einen Verlauf anfordert (\`history="24h"\` in den Widget-Optionen, oder \`"1h"\`, \`"7d"\`, \`"30d"\`), bekommen einen kleinen **Diagramm-Button**. Er öffnet den Verlauf mit Zeitraum-Wahl (1 h, 24 h, 7 Tage, 30 Tage), Min / Durchschnitt / Max und dem Wert unter Finger oder Maus; Lücken bedeuten, dass Mainframe oder Chunk nicht geladen waren.

\`\`\`lua
cloud.gauge("temp", "Core temperature", { min = 0, max = 1200, unit = "K", history = "7d" })
\`\`\`

Wie viel der Server aufbewahrt, hängt vom **Memory**-Upgrade ab: 1 h ohne, 24 h / 7 Tage / 30 Tage mit den Stufen. **Export CSV** lädt die Werte (Zeit, Wert) für Tabellen herunter – braucht das Recht „Use controls“.

## Produktionsstatistik {#production}

Die Seite **Produktion** (ein Tab neben Network, oder ⚙ → Produktion) zeigt, was jedes AE2- bzw. Refined-Storage-Netz hinter deinen Karten **dazubekommt, verbraucht und craftet** – pro Minute oder pro Stunde, über die letzte Stunde.

- Der Server misst jeden Speicher jede Minute (\`sampleSeconds\`) und behält ein Fenster von 60 Messwerten (\`windowSamples\`). Die ersten Zahlen kommen nach einer Minute; ein Server-Neustart beginnt das Fenster von vorn.
- Pro Speicher: dazu, verbraucht, netto und gecraftet, ein Diagramm und die **größten Zugänge und Abgänge** mit ihren Symbolen.
- Ein Klick auf ein Item – „was frisst mein Eisen?“ – zeigt seine Raten und sein Diagramm, seine Crafting-Aufträge, was gerade im Netz gecraftet wird, die letzten 24 Stunden (beobachtete und favorisierte Items) und wann der Vorrat bei diesem Tempo leer ist.
- **Was sie nicht sagen kann:** AE2 und Refined Storage melden nur, wie viel der Speicher dazubekommt und verliert – nicht, welche Maschine, Leitung oder welcher Spieler die Items genommen hat. Was zwischen zwei Messungen kommt und geht, hebt sich auf. **Gecraftet** zählt fertige Aufträge, die über die Bridge gestartet wurden (Dashboard, Lua, Auto-Lager, Regeln); am Terminal gestartete Aufträge sind nur sichtbar, solange sie laufen.
- **Energie:** jede Energiekarte mit gespeicherter Energie und rein/raus in FE/t, die Summen und ein Diagramm. Blöcke, deren Mod keine Raten meldet, zeigen die gemessene Änderung („gemessen“).
- **Als Karte anheften** legt die Rate eines Items, die Netto-Rate eines Speichers oder die Energiesummen als Diagramm auf die Karte **Production** – mit dem Layout-Editor anordnen; Tablets und Displays zeigen sie auch. Bis zu 16 Anheftungen; braucht „Edit the layout“ (und „Search storage“ für Items und Speicher).
- Speicherzahlen brauchen das Recht „Search storage“. \`productionEnabled = false\` in \`[production]\` schaltet die Statistik ab.

## Terminal {#terminal}

Der Button **>_** auf der Karte eines Computers öffnet sein **Terminal** im Browser: der Bildschirm live (Farben bei Advanced-Computern) und deine Tastatur, als stündest du davor. Auf den Bildschirm klicken und tippen; **Terminate** ist Strg+T, **Reboot**, **Shut down** und **Turn on** steuern den Computer. Einfügen schickt die erste Zeile der Zwischenablage. Auf dem Handy ins Feld unter dem Bildschirm tippen und **Enter** drücken.

Braucht das Recht „Terminal“ (Admins) und die Mainframe-PIN, falls eine gesetzt ist; das Öffnen wird protokolliert. Der Server-Admin kann es abschalten (\`terminalEnabled\`) oder Skripte und Terminal für einen Spieler verbieten (\`cccloud.feature.scripts\`).

## Lua-Editor {#editor}

Im **</>**-Fenster eines Computers zeigt **Open the editor** alle Dateien und Ordner (bis 8 Ebenen) neben einem Code-Editor mit Lua-Hervorhebung, Zeilennummern, Suche (Strg/⌘ + F) und Rückgängig. **Save** (Strg/⌘ + S) speichert; **Save & run** startet die Datei zusätzlich in einem neuen Tab auf dem Computer. **+ File**, **+ Folder**, Umbenennen/Verschieben (✎) und Löschen (×) arbeiten im Dateibaum.

Wurde die Datei seit dem Öffnen auf dem Computer geändert, fragt das Speichern vor dem Überschreiben. Dateien sind auf 256 KB begrenzt, \`rom\` und Disketten werden nie angefasst, und der Editor braucht dieselben Rechte wie das Hochladen von Skripten (plus die PIN, falls gesetzt).
`,
  // ---------------------------------------------------------------- Cloud Scripts
  scripts: `# Cloud Scripts

Cloud Scripts sind Lua-Skripte, die **im Mainframe** laufen – ohne Computer, ohne Diskette, ohne eigenen Chunk. Sie lesen die Karten des Dashboards, reagieren, wenn sich ein Wert ändert, laufen nach Timern und handeln mit **deinen** Rechten: Knöpfe drücken, Schieberegler und Schalter stellen, Szenen starten, craften, das [Design](/docs/dashboard#card-script-design) einer Karte ändern, Meldungen schicken. Sie laufen weiter, auch wenn niemand das Dashboard offen hat.

Nimm sie für Logik, die für eine [Regel](/docs/automation#rules) zu viel ist – Zustand, Schleifen, mehrere Karten auf einmal – und die nicht davon abhängen soll, dass ein Computer geladen bleibt.

## Erste Schritte {#start}

1. Öffne **⚙ → Cloud Scripts** im Dashboard. Dafür brauchst du das Recht **Cloud Scripts** (\`code.edit\`): Admins und der Besitzer haben es, andere bekommen es unter [Zugriff & Rollen](/docs/accounts).
2. **Neues Skript** → wähle eine Vorlage – *Reaktorwächter*, *Warnung bei wenig Strom* oder *Nachtmodus* – oder ein leeres Skript, gib ihm einen Namen und **Anlegen**.
3. Ändere oben die Karten- und Widget-Namen auf deine (Titel oder ID einer Karte und die ID, die das Programm des Computers dem Widget gibt; \`cloud.getCard\` listet sie). Der Editor ergänzt beim Tippen \`cloud.\` und die Lua-Bibliotheken, zeigt die Doku und die Argumente, wenn du auf eine Funktion zeigst, und unterstreicht Fehler.
4. **Speichern** (Strg/⌘ + S). Jedes Speichern ist eine neue Version; der Server behält die letzten 20.
5. **Starten**. Das **Log** neben dem Editor (am Handy: der Tab **Log**) zeigt live, was \`print\`, \`cloud.log\` und \`cloud.warn\` schreiben; Fehler erscheinen dort mit ihrer Zeile, und der Editor markiert diese Zeile.
6. Setz den Haken bei **Autostart**, damit es wieder startet, wenn der Mainframe zurück ist, und nach einem Server-Neustart.
7. Stoppen kannst du es mit **Stoppen**, dem **Redstone-Notschalter** des Mainframes oder im Spiel mit \`/cccloud scripts stop [all|<name>]\`.

${code("lua", FIRST_SCRIPT)}

> **Tipp:** \`cloud.on\` und die Timer halten ein Skript nach seiner letzten Zeile am Leben. Ein Skript, das nur einmal durchläuft, ist **fertig** – es steht dann mit diesem Grund als gestoppt da.

## Der Editor {#editor}

- **Vervollständigung** für \`cloud.\`, \`cloud.store.\`, \`cloud.script.\`, die Lua-Bibliotheken (\`string.\`, \`table.\`, \`math.\` …), die Ereignisnamen in \`cloud.on("…")\` und die Lua-Schlüsselwörter. Strg + Leertaste öffnet sie überall.
- **Zeig** auf eine Funktion, um ihre Signatur zu sehen, was sie tut, ihre Parameter, das Recht, das sie braucht, ob sie wartet oder pausiert, und ein Beispiel. In einem Aufruf ist der Parameter hervorgehoben, den du gerade tippst.
- **Probleme:** Der Server kompiliert deinen Text kurz nachdem du aufhörst zu tippen und markiert Syntaxfehler; Namen, die die Sandbox entfernt (\`io\`, \`require\` …), bekommen eine Warnung. Auch der letzte **Laufzeitfehler** der gespeicherten Version ist an seiner Zeile markiert.
- **Versionen:** Wähle eine, um zu sehen, was sich gegenüber der aktuellen oder der vorigen geändert hat. **Auf v… zurück** speichert ihren Code als neue Version, es geht also nichts verloren.
- **Gleichzeitig gespeichert:** Hat jemand eine neuere Version gespeichert, während du bearbeitet hast, zeigt der Editor den Unterschied, und du behältst deine oder übernimmst ihre.
- Starte ein laufendes Skript nach dem Speichern neu, damit es den neuen Code ausführt.

## So laufen Skripte {#running}

- **Rechte:** Ein Skript handelt mit den aktuellen Rechten seines **Autors** – wer es zuletzt gespeichert hat –, aber nie mit mehr als die Person, die es gestartet hat. Verliert der Autor den Zugriff auf den Mainframe, stoppt das Skript. Widgets und Szenen mit PIN-Schutz werden abgelehnt; Widgets und Szenen, die nach Bestätigung fragen, brauchen \`{confirm=true}\`.
- **Audit-Log:** Jede Aktion landet im Audit-Log des Mainframes als „script *Name* (by *Spieler*) …“. Ab 6 protokollierten Aktionen pro Minute und Skript fasst ein Eintrag pro Minute sie zusammen, damit das Log lesbar bleibt.
- **Lesen** kommt aus einem Abbild, das der Mainframe fünfmal pro Sekunde macht; **Aktionen** gehen in die Warteschlange des Server-Threads (höchstens 20 pro Sekunde und Skript), und Funktionen, die auf den Server warten, wie \`cloud.press\`, pausieren das Skript für einen Tick.
- **Wann sie stoppen:** nur, wenn der Mainframe entladen wird, keinen Strom mehr hat oder sein Redstone-Notschalter an ist – das Dashboard auszuschalten stoppt sie **nicht**. Autostart-Skripte starten wieder, wenn der Mainframe zurück ist, und nach einem Server-Neustart.
- **Fehler:** Ein Fehler, der nicht abgefangen wird, stoppt das Skript; die Liste zeigt die Meldung und ihre Zeile, das Log behält sie.

## Grenzen {#limits}

Skripte laufen auf **Worker-Threads, nie auf dem Server-Thread**, damit ein beschäftigtes Skript den Server nicht ruckeln lässt. Diese Grenzen sorgen dafür (Server-Admins können sie in der Konfiguration ändern, \`cloudScripts.*\`):

| Grenze | Standard |
|---|---|
| CPU-Zeit | 50 ms pro Sekunde und Skript; ein Skript, das sie verbraucht hat, wird pausiert und macht in der nächsten Sekunde weiter |
| Ein Lauf zwischen zwei Pausen | höchstens 200 ms, sonst stoppt das Skript mit „ran too long without pausing“ – eine Endlosschleife lässt sich nicht mit \`pcall\` abfangen |
| Skripte | 16 pro Mainframe, davon 8 laufend |
| Quelltext | 32 KB pro Skript |
| Texte | 1 MB aus \`string.rep\`, \`string.format\`, \`table.concat\` und \`gsub\` |
| Speicher | 16 MB je Skript: die Größe dessen, was es behält, neu gemessen, sobald es ein Viertel davon oder das Doppelte seiner letzten Größe neu angelegt hat (und alle 10 s) – eine Schätzung, keine harte Grenze: zwischen zwei Messungen kann es kurz etwa das Dreifache halten, und ein mit \`..\` gebauter Text bekommt alle Bytes auf einmal, wenn er zum ersten Mal als Ganzes gebraucht wird |
| Timer | mindestens 0,25 s Abstand (\`cloud.sleep\` mindestens einen Tick), 32 Timer und 64 Handler pro Skript |
| Speicher für Werte | 16 KB pro Skript (\`cloud.store\`) |
| Log | 20 Zeilen pro Sekunde (mehr werden gezählt und verworfen), die letzten 200 Zeilen bleiben |
| Lesen | aus einem Abbild, 5-mal pro Sekunde |
| Aktionen | über den Server-Thread, höchstens 20 pro Sekunde und Skript |
| Versionen | die letzten 20 pro Skript |

## Sandbox {#sandbox}

Cloud Scripts sind Lua mit den üblichen Bibliotheken – aber ohne alles, was nach draußen reicht: kein \`io\`, kein \`os.execute\`, kein \`debug\`, kein \`package\`/\`require\`, kein Laden von Dateien, kein Bytecode (\`load\` nimmt nur Text), kein \`string.dump\` und kein Zugriff auf Java.

${sandboxLists("de")}

## API-Referenz {#api}

${apiReference("de")}
`,
  mods: `# Unterstützte Mods

CC: Cloud zeigt Maschinen vieler Mods als fertige Karten – ganz ohne Lua. Setz einen **Cloud Uplink** auf die Maschine (oder daneben), verbinde ihn mit der Link Card, und ihre Karte erscheint im Dashboard. Alles ist optional: Eine Karte gibt es nur, wenn der Mod installiert ist. Geprüft wurde alles mit **All the Mods 11** (MC 26.1.2).

Daneben funktionieren allgemeine Karten mit fast jeder Mod: die **Energy**-Karte für jeden Block, der FE speichert, die **Tank**-Karte für einfache Flüssigkeitstanks und mit CC: Tweaked die **Peripherie-Karte** für jeden anderen Block, mit dem CC: Tweaked sprechen kann – du wählst bis zu 6 seiner Werte und einen optionalen Ein/Aus-Schalter in den Karteneinstellungen ([so geht's](/docs/dashboard#widgets)). Was CC: Tweaked als Peripheriegerät sieht, erscheint also auch. Pack-Ersteller können einzelne Blöcke mit dem Block-Tag \`#cccloud:no_generic_card\` ausschließen. AE2 und Refined Storage haben eigene [Bridges](/docs/bridges).

Bedienelemente folgen den [Rechten](/docs/accounts#roles): Buttons und Schalter brauchen „Use controls“, der Redstone-Modus einer Maschine „Switch redstone“, und Karten mit Koordinaten (Wegsteine, Tore, Quests) „See coordinates“.

## Nach Bereich {#list}

Die Beschreibungen in den Tabellen stammen aus dem Kompatibilitäts-Verzeichnis und sind auf Englisch.

${C.modsSection("de")}

Diese Seite wird aus dem Kompatibilitäts-Verzeichnis (docs/COMPAT.md im Quellcode) erzeugt und passt damit immer zur Mod.
`,
  recipes: `# Alle Rezepte

Alle Crafting-Rezepte von CC: Cloud, erzeugt aus den Rezeptdateien des Mods selbst – die Liste ist also immer vollständig. Manche Rezepte hängen von anderen Mods ab: Ein Hinweis sagt **Braucht …** (nur mit dieser Mod) oder **Nur ohne …** (das Ersatzrezept für Packs ohne sie). Jedes Rezept mit einem Teil von CC: Tweaked hat einen Zwilling für Server ohne CC: Tweaked (\`*_no_cct\`).

Modpacks können Rezepte ändern (Datapacks, KubeJS, CraftTweaker). JEI/EMI und das Handbuch im Spiel zeigen immer die Rezepte der Welt, in der du spielst; die Doku im Dashboard deines Servers auch – sie markiert, was der Server geändert (**Von diesem Server/Modpack geändert**) oder entfernt hat (**Auf diesem Server nicht herstellbar**).

## Grundlagen {#basics}

${C.recipeSection("basics", "de")}

## Relays und Kabel {#network}

${C.recipeSection("network", "de")}

## Bridges {#bridges}

${C.recipeSection("bridges", "de")}

## Tablet, Display, Analyzer {#devices}

${C.recipeSection("devices", "de")}

## Redstone-Geräte {#redstone}

${C.recipeSection("redstone", "de")}

## Mainframe-Upgrades {#upgrades}

${C.recipeSection("upgrades", "de")}

## Sonstiges {#misc}

${C.recipeSection("misc", "de")}

## Für Modpack-Ersteller {#pack-makers}

Die Rezepte sind darauf ausgelegt, von Modpacks geändert zu werden:

- **Feste Rezept-IDs.** Jedes Rezept heißt \`cccloud:<name>\` ([Liste unten](/docs/recipes#recipe-ids)) und behält seine ID über Versionen hinweg. Überschreiben mit einer Datapack-Datei \`data/cccloud/recipe/<name>.json\`, entfernen mit einer Datei, die nur eine \`neoforge:never\`-Bedingung enthält (unten), oder per KubeJS / CraftTweaker.
- **Tags statt Items.** Die Zutaten sind die üblichen \`c:\`-Tags (\`#c:ingots/gold\`, \`#c:nuggets/gold\`, \`#c:ender_pearls\`, \`#c:dusts/redstone\`, \`#c:glass_panes\`, \`#c:gems/diamond\`, \`#c:storage_blocks/gold\`, \`#c:ingots/vibranium\` …), daher tauschen Vereinheitlichungs-Mods wie AlmostUnified das Material, ohne diese Rezepte anzufassen.
- **AllTheModium-Rezepte mit Bedingung.** Die Mainframe-Upgrades, die Cloud Probe und der Erweiterte Cloud-Sensor nutzen AllTheModium-Metalle, wenn AllTheModium installiert ist (\`neoforge:mod_loaded\`); ohne lädt stattdessen die \`*_fallback\`-Variante (Gold, Diamant, Netherit, Netherstern, \`neoforge:not\`). Genauso der Ender Fiber Link (\`ender_fiber_link_unobtainium\` mit AllTheModium, \`ender_fiber_link\` ohne) und der Quantum Core (ATM-Stern aus All The Tweaks, ohne: \`quantum_core_fallback\`). Wer eines davon ändert, ändert beide IDs – die Tabelle unten sagt, welches wann lädt.
- **CC: Tweaked optional.** Jedes Rezept mit einem Item von CC: Tweaked lädt nur mit CC: Tweaked (\`neoforge:mod_loaded computercraft\`); sein Zwilling \`<name>_no_cct\` mit Vanilla-Items an denselben Stellen lädt nur ohne. Änderst du eines, ändere beide.
- **FTB Quests:** Die CC: Cloud-Kapitel nutzen Item-Aufgaben (Item haben oder craften), nie Rezept-IDs – sie funktionieren also weiter, egal was du änderst. Für ein Modpack nimm die Modpack-Jar und liefere sie in deinem Questbuch mit ([Quests](/docs/start#quests)).
- **Was Spieler sehen:** JEI/EMI, das Handbuch im Spiel und das Dashboard des Servers zeigen die aktuellen Rezepte; das Dashboard markiert geänderte, hinzugefügte und entfernte. Die Website zeigt die Standard-Rezepte.

Ein Rezept per Datapack entfernen (\`data/cccloud/recipe/cloud_core.json\` in deinem Pack):

${code("json", C.DATAPACK_REMOVE)}

### KubeJS {#kubejs}

${code("js", C.KUBEJS_RECIPES)}

### Rezept-IDs {#recipe-ids}

${C.recipeIdTable("de")}
`,
  // --------------------------------------------------------------- bridges
  bridges: `# Bridges: AE2 und Refined Storage

Die **ME Cloud Bridge** (Applied Energistics 2) und die **RS Cloud Bridge** (Refined Storage) verbinden ein Lagernetzwerk mit dem Dashboard. Es gibt sie nur, wenn der jeweilige Mod installiert ist.

## Einrichten {#setup}

1. Bridge craften ([Rezept](/docs/start#recipes)) und wie jedes andere Gerät **ins Netzwerk** setzen (ME: belegt einen Kanal; RS: ein Netzwerkknoten).
2. Einen **Cloud Uplink direkt auf die Bridge** setzen und den Uplink mit der Link Card verbinden.
3. Das Dashboard zeigt eine fertige **Storage**-Karte – ohne Computer, ohne Code.

Die Bridge nutzt den Strom des Netzwerks, kein FE vom Mainframe.

## Die Lager-Karte {#storage-card}

- Anzeigen: belegter Speicher, Energie
- Werte: Items gesamt, Item-Typen, Energieverbrauch
- **Suche**: Name oder ID eintippen, Anzahl, „craftable“-Abzeichen und Mod jedes Items sehen
- **Merkliste** und **Crafting-Aufträge** (siehe unten)

## Craften im Dashboard {#crafting}

Ein craftbares Item antippen → **1 / 16 / 64 / eigene Menge** wählen → **Craft**. Der Auftrag erscheint unter den Crafting-Aufträgen mit Fortschrittsbalken. Fehler werden erklärt: kein Muster, alle CPUs belegt, Menge zu groß (Grenze \`maxCraftAmount\`, Standard 100000). Craften dürfen nur Geräte mit Steuerrechten.

**Nicht genug Items:** Der Dialog zeigt, was fehlt (vorhanden / nötig) und, wenn der Mod es sagen kann, wie viele jetzt möglich sind – **Craft 37** macht genau diese. **Order anyway** behält die ganze Menge: Der Auftrag wartet als *Waiting for items* und startet von selbst, sobald die Items da sind. Bestellungen überleben einen Neustart, bis zu 8 pro Bridge, und lassen sich abbrechen. Ein Lua-\`craft()\` oder eine Regel wartet genauso; \`getCraftingJobs()\` zeigt die Liste \`missing\`.

**Stuck:** Ein Auftrag, der sich \`craftStuckSeconds\` lang nicht bewegt (Server-Config, Standard 60, 0 = aus), bekommt ein rotes **Stuck**-Abzeichen mit Grund, einen Alarm und kann eine Regel starten („a craft gets stuck“). AE2 sagt nicht, welche Maschine hängt, also den Wert über die langsamste Maschine legen. **Retry** bricht den Auftrag ab und fordert denselben Craft neu an; das gibt es nur für Crafts aus dem Dashboard, weil ein Lua-Programm oder eine Regel selbst neu anfragen kann.

## Factory-Manager-Programm {#sfm-program}

Der Knopf **</>** auf einer Factory-Manager-Karte zeigt das Programm auf der Disk mit allen Fehlern und Warnungen und einem Kopier-Knopf. Es verrät den Aufbau der Basis, braucht daher „See coordinates“ und erscheint nie auf Share-Links oder Displays.

Mit **Write machine programs** (\`device.program\`, Admin und Besitzer) lässt es sich bearbeiten, SFML einfügen oder eine .sfml-, .sfm- oder .txt-Datei bis 32 KB laden. **Check and review** kompiliert und zeigt alte und neue Zeilenzahl und die Änderungen. Ein Programm mit Fehlern wird nur nach Bestätigung geschrieben, denn dann läuft der Manager nicht mehr. Die PIN wird abgefragt, wenn der Mainframe eine hat, jeder Schreibvorgang steht im Audit-Log, und **Undo last change** stellt das alte Programm einmal wieder her, bis zum Server-Neustart.

## Merkliste {#watchlist}

Füge Items mit einer Mindestmenge hinzu (aus einem Suchergebnis oder per ID). Items unter ihrem Minimum stehen rot ganz oben und lösen pro Unterschreitung einmal eine **warn**-Meldung aus. Minimum ändern oder Items entfernen geht jederzeit. Die Merkliste wird in der Bridge gespeichert.

## Durchsuchen, Auto-Lager und Crafting-CPUs {#storage-v2}

- **Browse** (neben der Suche): alle Items als Raster mit Icons – sortiert nach Menge, Name oder Mod, mit einem Tab **Craftable**, **Fluids** und ★ **Favoriten** oben angepinnt. Weiter scrollen lädt mehr.
- **Item-Details:** Menge, ein 24-Stunden-Verlauf, letzte Aufträge, ★, **Craft…** und **Keep in stock…**.
- **Crafting-Vorschau:** Bevor ein Auftrag startet, siehst du, was aus dem Lager genommen, was gecraftet wird und was fehlt, dazu freie CPUs. Mit **Notify me** bekommst du eine Meldung, wenn er fertig ist oder fehlschlägt.
- **Auf Lager halten (Auto-Lager):** Minimum und Ziel festlegen – fällt die Menge unter das Minimum und es gibt ein Muster, craftet der Server in Paketen zu 64 bis zum Ziel (ein Auftrag pro Item, höchstens alle 30 s). Das Abzeichen zeigt den Zustand: crafting, waiting for a CPU, missing resources oder nach 3 Fehlschlägen pausiert. Solange alle Crafting-CPUs belegt sind, hat das Item eine Zeile „Waiting for CPU“ in den Crafting-Aufträgen – es wird alle 30 s neu versucht und zählt nie als Fehlschlag. Läuft auf dem Server – kein Computer nötig. Aus Lua: \`bridge.setAutoStock(name, min, target, enabled)\`.
- **CPUs & Aufträge:** jede Crafting-CPU mit ihrem aktuellen Auftrag, alle laufenden Aufträge und **Cancel** (Operatoren).
- **Produktion:** was das Netz pro Minute dazubekommt und verbraucht und was ein Item frisst – siehe [Produktionsstatistik](/docs/automation#production).

## Aus Lua {#lua}

${code("lua", C.LUA_BRIDGE)}

Eine eigene Lager-Karte mit denselben Widgets:

${code("lua", C.LUA_BRIDGE_WIDGETS)}

Oder einfach \`cloud-storage\` starten. Alle Methoden: [Lua-Referenz → Bridges](/docs/lua#bridges).
`,

  accounts: `# Konten, Rollen und Teilen

Ein **Gerät** ist jeder Browser – auf PC, Tablet oder Handy. Jede Seite des Dashboards funktioniert überall gleich, mit Maus, Tastatur oder Touch.

## Spieler verknüpfen {#link}

1. Tippe in Minecraft \`/cccloud link\` (oder nutze „Link this browser“ im Mainframe-Bildschirm). Du bekommst einen Einmal-Code (10 Minuten).
2. Dashboard öffnen, Code und einen Namen für diesen Browser eingeben, **Pair device** anklicken.
3. Im Chat auf **[Allow]** klicken.

Der Browser ist jetzt mit **deinem Spieler** verknüpft, nicht mit einem einzelnen Mainframe: Er zeigt jeden Mainframe, auf dem du eine Rolle hast, und du wechselst über den Mainframe-Namen oben in der Kopfzeile. Browser, die vorher mit einem Mainframe-Code gekoppelt wurden, funktionieren für diesen einen Mainframe weiter.

## Rollen {#roles}

| Rolle | Darf |
|---|---|
| viewer | Werte und Meldungen sehen – keine Bedienung, keine Koordinaten |
| operator | viewer + Koordinaten, Buttons, Schalter, Schieberegler, Redstone, Craften, Regeln ein-/ausschalten |
| admin | alles: Skripte, Terminal, Layout bearbeiten, Regeln, Geräte, Zugriff, Freigabe-Links, PIN |
| owner | der Spieler, der den Mainframe aufgestellt hat: admin + übertragen und löschen |

Rollen sind **Vorlagen**. Jedem Spieler und jedem Team-Rang kannst du einzelne Rechte dazugeben oder wegnehmen (**Custom** auf der Seite Access) – etwa ein operator, der auch das Layout bearbeiten darf, oder ein admin ohne Skript-Upload. Wegnehmen gewinnt gegen Dazugeben. Ohne „View the dashboard“ hat ein Spieler gar keinen Zugriff. Du kannst nur Rechte vergeben, die du selbst hast (der Besitzer kann alle vergeben). Ein Server kann Skripte und Terminal mit dem Permission-Node \`cccloud.feature.scripts\` für alle abschalten.

Rollen kommen aus mehreren Quellen – **die höchste gilt**: der Besitzer, einem Spieler gegebene Rollen (\`/cccloud role <spieler> <rolle>\`, Mainframe-Bildschirm oder Seite **Access**), Team-Ränge und Server-Rechte. Was du nicht darfst, ist ausgeblendet oder deaktiviert, mit Begründung.

## Teams {#teams}

Ein Mainframe kann einem Team aus **FTB Teams**, **Open Parties and Claims** oder einem Vanilla-Scoreboard-Team zugeordnet werden. Jeder Team-Rang bekommt eine Rolle auf diesem Mainframe (Standard: owner/officer/leader → admin, member → operator, ally → viewer). Tritt jemand ein oder aus, ändert sich sein Zugriff sofort.

Deine [Relays](/docs/network#relay-team) tragen auch die Netzwerke deines Teams und deiner Verbündeten, und sonst keine – außer du teilst sie mit allen.

## Die Seite Access {#access}

Admins öffnen sie über das Mainframe-Menü in der Kopfzeile (**Access & roles**):

- die Liste der Spieler mit Rolle und Herkunft der Rolle
- direkt vergebene Rollen ändern oder entfernen, Spieler per Name hinzufügen
- ein Team zuordnen und die Rolle pro Team-Rang wählen
- **Custom** neben einer Rolle: einzelne Rechte dazugeben oder wegnehmen, gruppiert (Ansehen, Bedienung, Lager, Skripte & Terminal, Layout & Automatisierung, Verwaltung), jeweils mit kurzer Erklärung; der Button zeigt, wie viele von der Vorlage abweichen (z. B. „−2“)

Wer die Seite öffnen darf, ist ebenfalls ein Recht („Manage access“); Freigabe-Links brauchen „Share links“.

## Geräte {#devices}

**Devices** im Kopfzeilen-Menü listet jeden Browser, der mit deinem Spieler verknüpft ist – Name, Typ (Computer, Tablet, Handy), letzte Adresse und letzte Nutzung. Ein verlorenes oder altes Gerät dort entfernen, oder im Spiel mit \`/cccloud devices\` und \`/cccloud revoke\`.

## Freigabe-Links {#shares}

Admins können eine **schreibgeschützte** Ansicht teilen – für ein Stream-Overlay, einen Freund oder ein Wand-Display:

1. Mainframe-Menü → **Share links** → **New link**.
2. Ganze Seiten oder einzelne Karten wählen, die Laufzeit (1 Stunde, 24 Stunden, 7 Tage oder unbegrenzt), wie viele gleichzeitig zusehen dürfen, und optional **genaue Zahlen ausblenden** (nur Anzeigen).
3. Link kopieren – er wird nur einmal angezeigt.

Der geheime Teil hinter \`#\` landet nie in den Server-Logs und verschwindet aus der Adresszeile, sobald die Seite offen ist. Der Browser hält ihn nur im Speicher – nach einem Neuladen oder aus einem Lesezeichen den vollständigen Link erneut öffnen. Wer den Link hat, sieht **„Shared by …“** und kann nichts drücken: Es gibt gar keine Bedienelemente, und der Server lehnt jede Aktion über einen Freigabe-Link ab. Nie enthalten: Koordinaten, Item-Suche, Netzwerkkarte und Verlaufs-Export. Ein Widerruf trennt alle Zuschauer sofort.

## Server-Rechte {#permissions}

Server-Admins steuern CC: Cloud mit **LuckPerms** oder **FTB Ranks** (oder über das OP-Level, wenn kein Rechte-Mod installiert ist):

| Node | Standard | Erlaubt |
|---|---|---|
| \`cccloud.use\` | alle | Blöcke aufstellen und nutzen, Browser verknüpfen |
| \`cccloud.admin.view\` | OP | jeden Mainframe ansehen |
| \`cccloud.admin.operate\` | OP | jeden Mainframe bedienen |
| \`cccloud.admin.manage\` | OP | Geräte und Rollen jedes Mainframes verwalten |
| \`cccloud.limit.mainframes\` | 3 | Mainframes pro Spieler |

Schaut ein Admin auf einen fremden Mainframe, sieht der Besitzer das im Protokoll.

## Tastatur {#keyboard}

Tab springt durch alles, Enter oder Leertaste löst aus, Escape schließt Dialoge und Menüs, die Pfeiltasten wechseln zwischen Seiten-Tabs und Menüeinträgen, und „Skip to content“ springt an der Kopfzeile vorbei.
`,
  // -------------------------------------------------------------- security
  api: `# Öffentliche API

Mit der öffentlichen API können **deine eigenen Programme** Werte lesen und Knöpfe drücken: ein Discord-Bot, Home Assistant, ein Tabellen-Skript. Es ist eine kleine HTTP-JSON-API unter der Adresse des Dashboards, mit **API-Schlüsseln**, die du im Dashboard anlegst.

> **Hinweis:** Die API ist **standardmäßig aus**. Ein Server-Admin schaltet sie ein; bis dahin gibt es die Routen nicht.

## Einschalten {#enable}

In der \`serverconfig/cccloud-server.toml\` der Welt (beim dedizierten Server: \`world/serverconfig/\`), Abschnitt \`[api]\`. Speichern schaltet sie ein, ohne Neustart ([Live-Konfiguration](/docs/security#live-config)):

${code("toml", C.TOML_API)}

Spieler brauchen auf dem Mainframe die Berechtigung **API keys** (Admins und Besitzer haben sie; siehe [Rollen](/docs/accounts#roles)). Server-Betreiber können Schlüssel für einen Spieler mit dem Berechtigungsknoten \`cccloud.api.keys\` verbieten – seine Schlüssel funktionieren dann auch nicht mehr.

## Schlüssel anlegen {#keys}

Dashboard → ⚙ → **API-Schlüssel** → **Neuer Schlüssel**:

1. Ein **Name** (ein Schlüssel pro Programm – dann kannst du ihn einzeln widerrufen).
2. Die **Bereiche** (Scopes) – was der Schlüssel darf (unten).
3. Ein **Ablauf**: 1 Stunde, 24 Stunden, 7, 30 oder 90 Tage oder nie.
4. Optional: die **IP-Adressen**, von denen er genutzt werden darf (bis 8, z. B. \`192.168.1.0/24\`).

Der Schlüssel (\`cck_…\`) wird **genau einmal** angezeigt – kopiere ihn dann. Der Server behält nur einen Fingerabdruck (Hash). Die Liste zeigt jeden Schlüssel mit Bereichen, Erstellung, Ablauf, letzter Nutzung und IP; **Widerrufen** stoppt einen Schlüssel sofort. Spieler mit „Manage access“ sehen und widerrufen alle Schlüssel des Mainframes. Ein Schlüssel endet auch, wenn der Browser widerrufen wird, mit dem du ihn erstellt hast (Handy verloren: es zu widerrufen beendet auch seine Schlüssel).

## Bereiche {#scopes}

Eine Anfrage braucht den Bereich **und** die aktuelle Berechtigung des Schlüssel-Besitzers – ein Schlüssel kann nie mehr als sein Spieler.

| Bereich | Erlaubt | Braucht |
|---|---|---|
| \`read:sections\` | Karten, Widgets und Werte lesen; der Live-Ereignisstrom | View |
| \`read:storage\` | Speicherkarten durchsuchen, Itemmengen | Search storage |
| \`read:stats\` | Produktionsstatistik | View (Speicher: Search storage) |
| \`action:widgets\` | Knöpfe drücken, Schalter, Regler, Auswahl, Zahlen und Texte setzen | Use controls (Redstone-Widgets: Switch redstone) |
| \`run:scenes\` | Szenen auflisten und starten | Use controls und die Berechtigung jedes Schritts |

## Routen {#routes}

Alles JSON, \`Authorization: Bearer cck_…\` bei jeder Anfrage. \`<id>\` ist der Mainframe des Schlüssels (steht im Dashboard unter ⚙ → This mainframe).

| Route | Bereich |
|---|---|
| \`GET /api/v1/me\` | jeder – der Schlüssel, sein Spieler und Mainframe |
| \`GET /api/v1/mainframes/<id>/sections\` | read:sections |
| \`GET /api/v1/mainframes/<id>/sections/<sectionId>\` | read:sections |
| \`POST /api/v1/mainframes/<id>/sections/<sectionId>/widgets/<widgetId>\` mit \`{"value": …}\` | action:widgets |
| \`GET /api/v1/mainframes/<id>/storage/<sectionId>/items?q=iron&limit=20\` | read:storage |
| \`GET /api/v1/mainframes/<id>/production\` | read:stats |
| \`GET /api/v1/mainframes/<id>/scenes\`, \`POST …/scenes/<sceneId>/run\` | run:scenes |
| \`GET /api/v1/mainframes/<id>/events\` (Server-Sent Events) | read:sections |
| \`GET /api/v1/openapi.json\` | öffentlich – die OpenAPI-Beschreibung |

## Grenzen {#limits}

- 60 Anfragen pro Minute und Schlüssel und 120 pro IP-Adresse (\`apiRequestsPerMinute\`, \`apiIpRequestsPerMinute\`); darüber antwortet der Server mit \`429 rate_limited\` und einem \`Retry-After\`-Header. Item-Suchen: 5 pro Sekunde und Schlüssel.
- Anfragen bis 2 KB (\`apiMaxBody\`), bis zu 5 Schlüssel pro Spieler (\`apiKeysPerPlayer\`).
- Ereignisströme: 2 pro Schlüssel (\`apiStreamsPerKey\`), 32 insgesamt; alle 20 s hält eine Kommentarzeile sie offen, langsame Leser werden getrennt.

## Sicherheit {#security}

- **Keine PIN in der API, mit Absicht:** PIN-geschützte Bedienelemente und Szenen antworten mit \`403 pin_required\` – ein verlorener Schlüssel kommt nie an den zweiten Faktor. Admin-Seiten, Zugriff, Geräte, Kopplung, Schlüsselverwaltung, Terminal, Skripte, Layout, Regeln, Push und die Karte sind mit einem Schlüssel nie erreichbar.
- Schlüssel werden **einmal** gezeigt und nur als Hash gespeichert. Bewahre sie in einer Geheimnis-Datei auf, nie in einer URL – ein Schlüssel im Query-String (\`?key=\`) wird mit \`400 key_in_query\` abgelehnt.
- Wähle **wenige Bereiche**, einen **Ablauf** und wo möglich eine **IP-Liste**; **widerrufe** Schlüssel, die du nicht mehr brauchst oder die bekannt geworden sein könnten.
- Die API folgt den Regeln des Dashboards: dieselben Host- und Nur-LAN-Einstellungen, IP-Sperren und Verbindungsgrenzen. Nutze HTTPS, wenn sie aus dem Internet erreichbar ist ([Zugriff aus dem Internet](/docs/security#internet)). Jede Widget-Aktion und jeder Szenenlauf landet im Audit-Protokoll des Mainframes („API key 'bot' (Steve) …“).
- Browser-Programme auf anderen Seiten brauchen ihren genauen Ursprung in \`apiCorsOrigins\`; sonst können Browser die API nicht aufrufen (Server und Bots betrifft das nicht).

## Beispiele mit curl {#curl}

${code("bash", C.API_CURL)}

Fehler sind JSON wie \`{"error":"pin_required"}\`: \`401 unauthorized\` / \`expired\` (Schlüssel), \`403 no_access\` (der Spieler hat keinen Zugriff mehr), \`ip_not_allowed\`, \`pin_required\`, \`404 not_found\`, \`429 rate_limited\`.

## Home Assistant {#home-assistant}

Ein **REST-Sensor** liest ein Widget, ein **rest_command** startet eine Szene (in Automationen oder als Dashboard-Knopf). Der Schlüssel braucht \`read:sections\` und \`run:scenes\`.

${code("yaml", C.API_HA)}

## Ein kleiner Discord-Bot {#discord}

\`!temp\` antwortet mit der Reaktortemperatur, \`!night\` startet die Szene „Nachtmodus“. Er braucht Node 18 oder neuer, einen Discord-Bot mit dem Intent **Message Content** (Discord Developer Portal → Bot) und einen Schlüssel mit \`read:sections\` und \`run:scenes\`. Die IDs deiner Karten und Szenen listest du einmal mit curl auf (\`/sections\`, \`/scenes\`).

${code("js", C.API_DISCORD)}
`,

  security: `# Sicherheit und Hosting

Über das Dashboard lässt sich deine Welt steuern – deshalb ist es wie ein echter Webdienst geschützt.

## Standard: nur LAN {#lan-only}

Ab Werk können nur Geräte im lokalen Netzwerk des Servers (und der Host selbst) das Dashboard öffnen. Alle anderen bekommen „LAN only“.

${code("toml", C.TOML_LAN)}

Die Konfigurationsdatei ist \`<welt>/serverconfig/cccloud-server.toml\`; Änderungen greifen ohne Neustart (siehe [unten](/docs/security#live-config)).

## Freigaben und Geräte {#devices}

- Ein Kopplungscode ist 10 Minuten gültig und funktioniert einmal.
- Nach dem Code muss der Spieler, der ihn geöffnet hat, im Spiel auf **[Allow]** klicken (innerhalb von 2 Minuten).
- Jedes Gerät gehört zu diesem Spieler. Verliert er den Zugriff (nicht mehr vertraut, kein OP mehr, gebannt), funktioniert das Gerät sofort nicht mehr.
- Geräte, die 30 Tage nicht benutzt wurden, verfallen.
- Geräte auflisten und entfernen: im Mainframe-Bildschirm oder per Befehl.

## Besitzer, vertraute Spieler, OPs {#trust}

Wer den Mainframe platziert hat, besitzt ihn. Besitzer, vertraute Spieler und OPs (Level 2+) sehen den Kopplungscode, geben Geräte frei, verbinden Uplinks und ändern Einstellungen. Alle anderen sehen nur den Status.

## Befehle {#commands}

Schau den Mainframe an und gib ein:

${code("", C.COMMANDS)}

## PIN {#pin}

Kritische Widgets (\`pin=true\`) brauchen eine 4- bis 8-stellige PIN. 5 Fehlversuche sperren das Gerät für 5 Minuten und benachrichtigen den Besitzer.

## Zugriff aus dem Internet in 2 Minuten {#internet}

**Empfohlen: CC: Cloud Connect.** Ein Befehl im Spiel (Serverbetreiber, OP-Level 4, oder die Server-Konsole):

${code("", C.INTERNET_CONNECT)}

Dein Dashboard ist dann unter **https://mybase.cccloud.dev** erreichbar – HTTPS, von überall, ohne Portfreigabe, ohne eigene Domain und ohne Proxy. Der Server baut eine Verbindung nach außen zum CC: Cloud-Relay auf und hält sie offen; an deinem Router ändert sich nichts. Such dir einen freien Namen aus (3–32 Zeichen: a–z, 0–9 und -); \`/cccloud internet connect\` ohne Namen schlägt einen vor. Es gilt sofort, ohne Neustart. In \`serverconfig/cccloud-server.toml\`: \`internetAccess = "connect"\` und \`connectName = "mybase"\` unter \`[connect]\`.

| Modus | Einfach | Sicher | Braucht |
|---|---|---|---|
| \`connect\` – **empfohlen** | ein Befehl | ja – HTTPS, Freigabe im Spiel | ausgehendes HTTPS (Port 443) |
| \`off\` (Standard) | nichts zu tun | ja – nur dein lokales Netz | – |
| \`http\` – Einfach-Modus | ein Befehl, ein Port | **nein**, siehe unten | TCP-Port 8787 weitergeleitet |
| HTTPS (Caddy, Cloudflare Tunnel, eigenes Zertifikat) | etwas Einrichtung | ja | eine Domain, siehe [Erweitert](#advanced) |

\`/cccloud internet\` zeigt den aktuellen Modus, die Adresse und ob sie online ist; \`/cccloud internet off\` schließt den Zugriff aus dem Internet wieder.

### CC: Cloud Connect {#connect}

- **Es funktioniert einfach:** Jeder neue Browser braucht weiter **[Erlauben]** im Spiel, danach verhalten sich die Steuerelemente wie im LAN; PIN-geschützte fragen weiter nach ihrer PIN. Browser über Connect zählen als Internet-Adressen: Falsche Kopplungscodes und Anmeldungen sperren eine Adresse eine Weile.
- **Strenger, wenn du willst:** \`internetRequirePin = true\` in der Server-Config lässt jede Steuer-Aktion aus dem Internet nach der Mainframe-PIN fragen (einmal, dann 10 Minuten pro Browser); Mainframes ohne PIN sind von außen dann nur ansehbar (\`/cccloud pin set <Ziffern>\`).
- **Wo du es siehst:** Der Mainframe-Bildschirm zeigt die Adresse zuerst und ob Connect online ist; Kopplungslinks im Chat nutzen sie, damit sie auch auf dem Handy mit mobilen Daten funktionieren.
- **Der Name gehört dir:** Der Mod erzeugt einen Schlüssel in \`<Serverordner>/cccloud/connect/\` und weist ihn beim Relay nach; niemand sonst kann den Namen übernehmen. Server umziehen? Kopiere den Ordner mit. Ein Name, der 90 Tage nicht benutzt wird, wird frei; \`/cccloud internet connect release\` gibt ihn sofort frei und schaltet Connect aus.
- **Grenzen:** 20 gleichzeitig offene Dashboard-Tabs und 2 GB Datenverkehr pro Tag und Server. Die öffentliche API funktioniert über Connect (nicht mit \`internetRequirePin\`: ein Schlüssel kann keine PIN mitschicken); Live-Event-Streams (\`/events\`) laufen nicht darüber.
- **Wer was sehen kann:** HTTPS endet bei Cloudflare, wo der Relay läuft. Der Relay reicht deinen Dashboard-Verkehr weiter und könnte ihn technisch mitlesen; er wird vom Autor von CC: Cloud betrieben, speichert nichts und führt keine Anfrage-Logs. Die Dashboard-Seiten kommen immer vom Relay (die offiziellen Dateien deiner Mod-Version), nie von einem Minecraft-Server – so kann niemand eine gefälschte Anmeldeseite unter einer cccloud.dev-Adresse ablegen. Missbrauch meldest du über den CC: Cloud-Discord oder GitHub; Namen, die für Phishing genutzt werden, werden abgeschaltet. Wenn du dem Relay nicht vertrauen willst, nutze \`/cccloud internet off\` und einen der [erweiterten](#advanced) Wege.

### Einfaches HTTP – Einfach-Modus {#http}

${code("", C.INTERNET_HTTP)}

Der Chat antwortet mit dem **Link** zum Öffnen, dem **Port**, den du im Router weiterleitest, und **wie du es testest** (Handy mit ausgeschaltetem WLAN). Dasselbe in der Config: \`internetAccess = "http"\` (optional \`internetDomain = "meinebasis.duckdns.org"\` für einen festen Namen). Es ist nicht verschlüsselt – nimm lieber Connect.

### Einfaches HTTP: was passieren kann {#http-mode}

> **Achtung:** Einfaches HTTP ist nicht verschlüsselt: Jeder auf dem Weg (dasselbe WLAN, ein Hotspot, dein Provider) kann Anmeldung und PIN mitlesen und das Dashboard dann wie du benutzen.

Es funktioniert einfach: Steuerelemente verhalten sich wie im LAN, PIN-geschützte fragen weiter nach ihrer PIN. Was bleibt: Neue Browser brauchen **[Erlauben]** im Spiel, ein Browser, der 24 Stunden nicht benutzt wurde, wird abgemeldet, wenn er aus dem Internet kommt (\`publicTokenIdleHours\`), falsche Kopplungscodes und Anmeldungen sperren eine Adresse eine Weile, Freigabe-Links bleiben nur lesend und API-Schlüssel können über einfaches HTTP nichts steuern.

Strenger: \`internetRequirePin = true\` in der Server-Config lässt jede Steuer-Aktion aus dem Internet nach der Mainframe-PIN fragen (einmal, dann 10 Minuten pro Browser); Mainframes ohne PIN sind von außen dann nur ansehbar. Sicherer: HTTPS – [CC: Cloud Connect](#connect) oder einer der [erweiterten](#advanced) Wege.

## Erweitert: eigenes HTTPS {#advanced}

Diese Varianten nutzen die erweiterten \`[web]\`-Schlüssel und \`internetAccess = "off"\`.

### Caddy als Reverse Proxy (empfohlen) {#caddy}

${code("toml", C.TOML_CADDY)}

${code("", C.CADDYFILE)}

Caddy holt sich automatisch ein Zertifikat und leitet WebSockets weiter.

### Cloudflare Tunnel (kein offener Port) {#cloudflare}

Gleiche \`[web]\`-Einstellungen wie bei Caddy, dann:

${code("bash", C.CLOUDFLARED)}

${code("yaml", C.CLOUDFLARED_YML)}

### TLS direkt im Mod {#tls}

${code("toml", C.TOML_TLS)}

Den Let's-Encrypt-Schlüssel vorher umwandeln: \`${C.PKCS8}\`. Lassen sich die Dateien nicht laden, startet das Dashboard nicht – es fällt nie heimlich auf HTTP zurück.

### Port von Hand freigeben {#open-port}

Ältere Einrichtungen: \`webAllowInternet = true\` mit \`publicUrl = "http://mc.example.com:8787"\` öffnet den Port ohne die Schutzmaßnahmen des Modus \`http\`. Besser \`/cccloud internet http\`.

## Item-Icons auf einem dedizierten Server {#item-icons}

Das Dashboard zeigt echte Item-Icons. Die besten kommen aus dem Spiel selbst: Jeder Spieler mit CC: Cloud rendert Icons im Hintergrund (bei einem großen Pack ein paar Minuten, ohne FPS zu kosten), und der Server bewahrt sie in \`<world>/cccloud/icons\` auf.

Damit ein frischer Server schon Icons hat, bevor jemand beitritt, zeichnet er die einfachen direkt nach dem Start selbst, auf einem einzigen Hintergrund-Thread mit niedriger Priorität:

- **Zeichnet der Server:** flache Items (Barren, Werkzeuge, die meisten Mod-Items) und einfache Blöcke (Stein, Erze, Stämme, Speicherblöcke, Maschinen mit Würfelmodell).
- **Bleibt für die Spieler:** Truhen, Schilde, Köpfe und andere Spezialmodelle, Stufen, Treppen, Zäune und andere Formen, 3D-Maschinenmodelle. Sie zeigen eine Buchstaben-Kachel, bis ein Spieler mit dem Mod beitritt.

Die Renderings der Spieler ersetzen die des Servers später; sie sehen genau wie im Inventar aus. In All the Mods 11 zeichnet der Server etwa 27.000 von 38.500 Items selbst (29.000 mit Vanilla-Texturen), mit etwa 10 Sekunden CPU-Zeit auf einem Kern, nie auf dem Haupt-Thread des Servers; die Ticks merken davon nichts.

**Vanilla-Items** brauchen die Texturen von Minecraft, und ein dedizierter Server hat keine (das Server-Jar enthält keine Texturen). Beide Wege dahin entscheidest du:

${code("toml", C.TOML_ICONS)}

- \`downloadVanillaAssets = true\` lädt einmal das offizielle Minecraft-Client-Jar genau deiner Serverversion von Mojangs Servern (etwa 40 MB, gegen Mojangs SHA-1 geprüft, abgelegt in \`<server>/cccloud/cache\`). Es wird nur lokal für Texturen gelesen; nichts davon wird weitergegeben – Browser bekommen nur die 32×32-Icons. Mit dem Einschalten stimmst du Mojangs Bedingungen zu (der [Minecraft-EULA](https://www.minecraft.net/eula)).
- \`vanillaAssetsJar\` zeigt auf ein Client-Jar, das du schon hast, z. B. \`.minecraft/versions/26.1.2/26.1.2.jar\`.

Ohne beides bekommen Vanilla-Items ihre Icons, sobald der erste Spieler mit dem Mod beitritt; das Server-Log sagt das einmal beim Start. Die Einstellungen stehen im Abschnitt \`[icons]\` von \`<world>/serverconfig/cccloud-server.toml\` und gelten im laufenden Betrieb: Nach einer Änderung sucht der Server erneut nach fehlenden Icons (Vanilla-Items werden also gleich gezeichnet, nachdem du den Download erlaubt hast). Im Einzelspieler und im LAN rendert das Spiel des Hosts alle Icons, dort bleibt der Server-Renderer aus.

\`/cccloud icons status\` zeigt, wie viele Icons von Spielern kommen, wie viele vom Server und wie viele fehlen, und wie weit der Server-Renderer ist. \`/cccloud icons rebuild\` zeichnet alles neu, \`/cccloud icons clear\` löscht alle Icons.

## Große Server {#big-servers}

CC: Cloud ist für große Basen gebaut: hunderte Maschinen an einem Mainframe, viele Mainframes und viele Browser. Das meiste braucht keine Einstellung; das kann ein Serverbetreiber tun.

- **Seiten:** Das Dashboard zeichnet nur die Karten in der Nähe des Bildschirms, aber eine Seite mit 500 Karten bleibt ein langer Scroll. Teile große Basen in Seiten auf (Layout-Editor oder \`opts.page\` in Lua); bis etwa 100 Karten pro Seite ist angenehm. Layouts mit bis zu 2048 Karten lassen sich speichern.
- **Kompression:** Lass \`webCompression = true\` (Standard). Browser bekommen Snapshot und Updates komprimiert (5–10× kleiner); das kostet etwas CPU auf den eigenen Threads des Webservers, nie auf dem Server-Thread. Reverse-Proxys (Caddy, nginx, Cloudflare) reichen das durch.
- **Browser:** Jeder Browser eines Mainframes bekommt alle seine Updates. Ein Mainframe mit 500 Geräten, bei dem sich ständig alles ändert, schickt etwa 130 KB/s pro Browser (komprimiert etwa 60 KB/s). Das Bandbreiten-Upgrade (oder \`baseBrowsers\`) begrenzt die Browser pro Mainframe; Freigabe-Links zählen extra.
- **Langzeit-Statistik:** Jeder Mainframe hält höchstens 2 MB Verlauf; \`historyMaxTotalMB\` (Standard 128) begrenzt alle Mainframes zusammen. Jede Reihe hat von Anfang an eine feste Größe (1 h ≈ 240 B, 24 h ≈ 5,6 KB, 7 Tage ≈ 14 KB, 30 Tage ≈ 20 KB).
- **Kartenkacheln auf der Festplatte:** Die 2D-Karte speichert ihre Kacheln in \`<world>/cccloud/maptiles\`. Kacheln, die 30 Tage weder gezeichnet noch angesehen wurden, werden gelöscht (\`mapTileMaxAgeDays\`, 0 behält sie), und das Löschen eines Mainframes (purge) entfernt seine Höhlenschnitte.
- **Voxel-Gelände auf der Festplatte:** Die 3D-Ansicht speichert das Gelände um jedes Netzwerk in \`<world>/cccloud/voxels\`, damit sie auch nicht geladene Chunks zeigen kann. Darin steht nur, was dieser Mainframe ohnehin sehen durfte, je Mainframe ein Ordner, und **keine Erze** (sie erscheinen als Stein). Claims, Rollen und die Reichweite werden bei jeder Anfrage geprüft, wie bei Live-Blöcken. Chunks, die 30 Tage weder aktualisiert noch angesehen wurden, werden gelöscht (\`voxelCacheMaxAgeDays\`, 0 behält sie), höchstens 32 MB pro Mainframe (\`voxelCacheMainframeMB\`) und 512 MB insgesamt (\`voxelCacheTotalMB\`, 0 speichert nichts auf der Festplatte), und das Löschen eines Mainframes (purge) entfernt seinen Ordner.
- **Bildschirme im Spiel:** Der Mainframe-Bildschirm listet die ersten 600 Geräte (Probleme zuerst) und bekommt das Netzwerk nur, wenn es sich geändert hat; die Netzwerk-Seite des Dashboards zeigt alle Geräte. Große Netzwerkkarten lassen Verbindungen weg, die ein Gerät nicht benutzt.
- **Langsame Browser:** Ein Browser, der mehr als 4 MB oder 10 Sekunden zurückliegt, wird getrennt und verbindet sich mit einem frischen Snapshot neu; auf dem Server stapelt sich nichts.
- **Erweiterte Cloud-Sensoren:** jeder schaut zweimal pro Sekunde mit einer begrenzten Entity-Abfrage in seine Zone, verteilt über die Ticks; \`advancedSensorScansPerTick\` (Standard 32) begrenzt die Scans pro Tick auf dem ganzen Server, und ein unscharfer Sensor ohne Redstone-Ausgang scannt gar nicht.
- **Messen:** \`/neoforge tps\` oder spark zeigen die Tick-Zeit des Servers. Der eigene Anteil von CC: Cloud liegt bei einem Mainframe mit 500 Geräten und 10 Browsern bei etwa 0,5–1 ms pro Tick (Entwickler: \`./gradlew runGameTestServer -PscaleTest\` misst das).

## Einstellungen ohne Neustart ändern {#live-config}

Jede Einstellung in \`cccloud-server.toml\` und \`cccloud-integrations-server.toml\` greift, während der Server läuft. Datei bearbeiten und speichern: NeoForge bemerkt die Änderung (innerhalb weniger Sekunden), CC: Cloud übernimmt sie. Oder als OP (Berechtigung \`cccloud.command.reload\`):

${code("", "/cccloud config reload     # beide Dateien neu lesen, anwenden, Änderungen auflisten\n/cccloud config show       # alle Werte (Geheimes nur als \"set\")\n/cccloud config show webPort")}

\`config reload\` zeigt, welche Werte sich geändert haben, was live übernommen wurde und was einen Neustart bräuchte (die letzte Kommentarzeile jeder Einstellung in der Datei sagt es; derzeit greift jede Einstellung live). Es lädt außerdem erneuerte TLS-Zertifikatsdateien unter denselben Pfaden und versucht ein Dashboard neu, das nicht starten konnte. Derselbe Bericht steht im Server-Log.

Was mit dem Dashboard passiert:

- **\`[web]\` (Port, Adresse, TLS, Proxys, Internetzugriff, erlaubte Hosts):** Der Webserver startet allein neu, ohne das Spiel. Ein neuer Port oder eine neue Adresse wird geöffnet, **bevor** der alte schließt; klappt das nicht (Port belegt, keine Berechtigung), ändert sich nichts, der alte läuft weiter, und Log und \`config reload\` sagen warum. Unlesbare TLS-Dateien behalten ebenfalls die alten Einstellungen – ein Reload fällt nie auf unverschlüsseltes HTTP zurück. Offene Dashboards verbinden sich selbst neu; nach einer Port-, Adress- oder TLS-Änderung die neue Adresse öffnen (Mainframe-Bildschirm und \`/cccloud status\` zeigen sie).
- **Internetzugriff:** \`webAllowInternet\` einschalten wirkt genau wie ein Serverstart damit (dieselben Warnungen im Log, z. B. bei HTTP ohne TLS); ausschalten trennt sofort jede Verbindung, und nur Browser im LAN kommen wieder herein.
- **Funktionsschalter** (API, Push, Regeln, Szenen, Terminal, Voxel, Produktionsstatistik, Script Store): gelten ab der nächsten Aktion; offene Dashboards passen ihre Menüs an.
- **Limits** (API-Ratenlimits, Änderungen pro Sekunde der Cloud-Schalter, Grundwerte der Upgrades, Speicher der Statistik, Puffer): gelten sofort. Ein gesenktes Limit rechnet an, was schon verbraucht wurde; ein erhöhtes schenkt nichts zurück. Browser, die über einem gesenkten Browser-Limit schon offen sind, bleiben verbunden (wie nach dem Entfernen eines Bandbreiten-Upgrades).
- **Reichweiten und Energie:** Jedes Netzwerk wird innerhalb einer Sekunde neu berechnet.
- **Item-Icons** (\`[icons]\`): Der Server öffnet die Vanilla-Texturen neu (lädt sie einmal, wenn du den Download gerade erlaubt hast) und zeichnet die Icons, die noch fehlen; das Ausschalten des Server-Renderers stoppt ihn, die gezeichneten Icons bleiben.

Eine Datei mit Syntaxfehler ersetzt NeoForge durch die Standardwerte (mit einer Sicherungskopie daneben) – die Standardwerte sind nur LAN, es öffnet sich also nichts aus Versehen.

## Absturzberichte, Nutzungsstatistik und Feedback {#reports}

CC: Cloud kann Berichte an seinen Entwickler senden. **Ohne ein Ja wird nichts gesendet.** Die Entscheidung liegt beim Betreiber des Servers: einem Operator der Stufe 4, der Konsole oder dem Spieler, der eine Einzelspielerwelt hostet. Wenn du unter 16 bist, frag zuerst deine Eltern. Einzelheiten stehen in der [Datenschutzerklärung](https://cccloud.dev/de/legal/privacy/).

| | Absturzberichte | Nutzungsstatistik |
|---|---|---|
| **Was** | Fehler von CC: Cloud selbst: der Fehler, Stellen im Code, Versionen | Versionen, Betriebssystem-Familie, grobe Anzahlen, Internet-Modus, aktive Integrationen |
| **Wie oft** | höchstens 5 pro Lauf, 1 pro Fehler am Tag | höchstens einmal am Tag |
| **Einstellung** | \`crashReports\` | \`usageStats\` |

Der Betreiber wird einmal gefragt, im Dashboard und am Mainframe-Bildschirm. Ja und Nein gelten für jeden Kanal einzeln, und nach einem Nein fragt niemand mehr.

- **Erst ansehen:** „Genau zeigen, was gesendet würde“ oder \`/cccloud reports show\` zeigt die echten Daten.
- **Jederzeit entscheiden:** \`/cccloud reports on\` oder \`off\`, mit \`crash\` oder \`stats\` nur für eines davon, oder **Einstellungen → Absturzberichte & Statistik** im Dashboard. Ein Nein wirkt sofort.
- **Nie gesendet:** Spielernamen, UUIDs, IP-Adressen, die Server-Adresse, Connect-Name oder -Schlüssel, Welt- oder Dateinamen, Benutzerordner, Koordinaten, Chat, Lua-Code, Items oder Inventare, Tokens, PINs. Es gibt keine Installations-ID.
- **90 Tage aufbewahrt,** ohne IP-Adresse, in der EU.
- \`on\` in die Konfigurationsdatei zu schreiben reicht nicht: Nur die Antwort zählt, ein Modpack oder eine kopierte Welt kann also nicht für dich zustimmen. \`off\` in der Datei wirkt immer, und Pack-Macher können beides in \`defaultconfigs\` auf \`off\` stellen.

**Feedback** nimmt denselben Weg, aber nur, wenn du es sendest: **Einstellungen → Feedback senden** im Dashboard oder \`/cccloud feedback <Text>\`. Du siehst die genaue Nachricht und bestätigst sie. Bitte lass persönliche Daten weg. Technische Infos kommen nur dazu, wenn du das Häkchen setzt, ein Kontakt nur, wenn du einen angibst.

## Was der Server protokolliert {#logs}

Jede Kopplung, Freigabe, Sperre und Dashboard-Aktion steht als \`[cccloud] …\` im Server-Log.
`,

  // ------------------------------------------------------------------- faq
  faq: `# Fehlerbehebung und FAQ

## „No such program“ {#no-such-program}

Du hast Lua-Code in die **Shell** getippt. Die Shell startet nur Programme. Schreib den Code mit \`edit startup.lua\` in eine Datei und starte \`startup\`, oder tippe vorher \`lua\`. Siehe [CC-Grundlagen](/docs/cc-basics#shell-vs-lua).

## „No widgets yet“ / leere Karte {#no-widgets}

- Der Uplink muss **an einem Computer** (oder einer Bridge) sitzen und mit der Link Card **verbunden** sein.
- Ein Computer ohne eigenes Programm zeigt die automatische Computer-Karte. Hat dein Programm alle Widgets entfernt (\`cloud.clear()\`), kommt die Karte nach Programmende zurück.
- Dein Programm muss wirklich laufen: Leg es in \`startup.lua\`, damit es nach Neustart oder Chunk-Laden startet.

## Die Bridge erscheint nicht {#bridge}

- Der Uplink muss **direkt auf der Bridge** sitzen, nicht an einem Kabel daneben.
- Die Bridge muss Teil eines Netzwerks mit Strom sein (ME: braucht einen Kanal – Controller und Kanalanzahl der Kabel prüfen; RS: der Controller braucht Energie).
- Verbinde mit der Link Card den **Uplink**, nicht die Bridge.

## Das Dashboard ist nicht erreichbar {#not-reachable}

- Nimm die URL aus dem Mainframe-Bildschirm. \`localhost\` funktioniert nur auf dem PC, auf dem Minecraft läuft.
- Das Gerät mit dem Browser und der Minecraft-Server müssen im selben Netzwerk sein (z. B. im selben WLAN, nicht mobile Daten) – oder siehe [Zugriff aus dem Internet](/docs/security#internet).
- Erlaube Java in der PC-Firewall für private Netzwerke.
- Port 8787 muss frei sein; sonst steht es im Server-Log und ein Admin kann \`webPort\` ändern.
- Auf einem gemieteten Server muss der Port freigegeben sein – oder Reverse Proxy / Tunnel nutzen – oder ganz ohne Port mit [CC: Cloud Connect](/docs/security#connect).

## Eine cccloud.dev-Adresse zeigt „offline“, „aktualisieren“ oder „kein Dashboard“ {#connect-pages}

- **Offline:** Der Minecraft-Server ist nicht mit dem Relay verbunden. Er kommt von selbst wieder (die Seite lädt alle 30 Sekunden neu). Server-Admins: \`/cccloud internet\` zeigt den Grund (kein Internet, Name abgelehnt, …).
- **CC: Cloud aktualisieren:** Der Server nutzt einen CC: Cloud-Build, dessen Dashboard auf cccloud.dev nicht veröffentlicht ist (ein Entwicklungs-Build). Veröffentlichte Versionen funktionieren immer; die LAN-Adresse funktioniert weiter.
- **Kein Dashboard:** Kein Server nutzt diesen Namen (Tippfehler, freigegeben oder 90 Tage unbenutzt).
- **Zu viel Verkehr:** Der Server hat ein Connect-Limit erreicht (Tabs oder Tagesvolumen); versuch es später noch einmal.

## „Mainframe has no power“ {#no-power}

Der FE-Puffer ist leer. Schließe einen Generator oder ein FE-Kabel an den Mainframe an; er verbindet sich von selbst, sobald der Puffer wieder voll genug ist. Siehe [Strom](/docs/start#power).

## „Access revoked“ {#revoked}

Das Gerät wurde entfernt (im Mainframe-Bildschirm oder mit \`/cccloud revoke\`), ist nach 30 Tagen verfallen, oder der Spieler, der es freigegeben hat, hat keinen Zugriff mehr. Mit einem neuen Code erneut koppeln.

## „LAN only“ {#lan-only}

Der Server erlaubt nur lokale Adressen. Der Serverbetreiber kann ihn mit \`/cccloud internet\` öffnen – siehe [Zugriff aus dem Internet](/docs/security#internet).

## Bedienelemente sind ausgegraut {#locked}

Das Dashboard ist ausgeschaltet, der Mainframe offline oder ohne Strom, der Uplink offline, oder dein Gerät ist schreibgeschützt. Das Banner oben sagt, was zutrifft.

## Meine Geräte gehen offline, wenn ich weggehe {#unloaded}

Minecraft lässt nur die Chunks in der Nähe von Spielern laufen. Gehst du weg, wird der Chunk eines Computers, Uplinks oder einer Bridge entladen – er steht still, und CC: Cloud erreicht ihn nicht. Das Dashboard behält seine Karte **ausgegraut mit den letzten Werten** und zeigt „last seen 12 min ago – chunk not loaded“; die Bedienelemente sind gesperrt, bis der Chunk wieder geladen ist. CC: Cloud lädt nie selbst Chunks.

Damit eine Basis weiterläuft, während du weg bist, halte ihre Chunks geladen: mit FTB Chunks **force-loaden** (claimen, dann in der Karte force-load), mit einem Chunk-Loader aus einer anderen Mod, oder über die Spawn-Chunks des Servers. Dann wird die Karte von selbst wieder lebendig.

## Items zeigen einen Buchstaben statt eines Icons {#letter-icons}

Das Icon gibt es noch nicht. Auf einem dedizierten Server zeichnet der Server beim Start die einfachen Icons; Truhen, Stufen, Treppen, 3D-Maschinen – und Vanilla-Items, solange du die Vanilla-Texturen nicht erlaubst – warten auf den ersten Spieler mit CC: Cloud, dessen Spiel sie im Hintergrund rendert. Siehe [Item-Icons auf einem dedizierten Server](/docs/security#item-icons).

## Falsche PIN / gesperrt {#pin-locked}

Nach 5 falschen PINs ist das Gerät 5 Minuten gesperrt. Der Besitzer kann die PIN mit \`/cccloud pin set\` ändern.

## „Deine Version ist nicht die des Servers" {#version-mismatch}

Deine CC: Cloud-Jar ist nicht der Build, den der Server hat. Minecraft lädt nie Mods von einem Server, und Test-Builds tragen alle dieselbe Versionsnummer, also sagt es dir sonst niemand. Du kannst weiterspielen, aber Karten, Bildschirme und neue Blöcke können sich seltsam verhalten, bis beide gleich sind.

- **Klicke im Chat auf [Jar des Servers herunterladen]** oder hol dir den Link mit \`/cccloud version\` noch einmal. Es ist genau die Jar, die auf dem Server läuft.
- **Tausche sie aus:** Lösche die alte CC: Cloud-Jar aus deinem \`mods\`-Ordner – zwei Kopien laden nicht –, leg die neue hinein und starte das Spiel neu.
- **Kein Link?** Das Dashboard ist von deinem Standort aus nicht erreichbar (nur LAN oder ausgeschaltet), oder der Server-Besitzer hat den Download mit \`webJarDownload = false\` abgeschaltet. Frag ihn nach der Jar.
- **Dein Browser warnt vor dem Download?** Das tun Browser bei \`.jar\`-Dateien und bei allem über einfaches HTTP. Der Link kommt von dem Server, auf dem du spielst.
- **Über CC: Cloud Connect** wird die Datei als \`cccloud.jar\` gespeichert, ohne Version im Namen. Es ist dieselbe Datei.

Für Server-Besitzer: \`/cccloud version\` zeigt den Build des Servers, das Server-Log nennt jeden Spieler mit einem anderen, und die Jar ist auf 6 Downloads pro Stunde je Adresse begrenzt.

## Keine Quests nach der Installation {#no-quests}

- Der Server braucht **FTB Quests** und die normale Jar \`cccloud-<version>.jar\` – die Modpack-Edition fügt nie Quests hinzu.
- Im Server-Log steht, was passiert ist: Suche nach \`FTB Quests:\` (zum Beispiel \`installQuests = false\`, eine ID, die im Questbuch schon vergeben ist, oder ein Kapitel, das früher gelöscht wurde).
- Die Quests kommen nur einmal; ein gelöschtes Kapitel kommt nicht wieder. Für einen Neuanfang \`config/cccloud/quests-installed.json\` löschen und neu starten. Siehe [Quests](/docs/start#quests).

## Ich kann im Script Store stöbern, aber keine Skripte installieren {#no-cc-tweaked}

Programme aus dem Script Store sind für Computer von **CC: Tweaked** geschrieben. Installiere CC: Tweaked ab Version 1.120.0 auf Server und Clients und starte sie neu. Die eingebauten [Cloud Computer](/docs/computers), das Browser-Terminal und der Editor funktionieren auch ohne die Erweiterung. Siehe [Mit oder ohne CC: Tweaked](/docs/start#cc-tweaked).

## Eine Karte zeigt „Gesperrt – diese Maschine liegt im Claim von …“ {#claims}

Maschinen im Claim eines anderen Teams funktionieren auf dem Dashboard nicht mehr. Claimt ein Team den Chunk einer Maschine, die ein Uplink, eine Sonde, eine Bridge, ein Redstone-Gerät oder eine Karte über ein CC-Kabel liest, und ist weder der Spieler, der es verbunden hat, noch der Besitzer des Mainframes in diesem Team oder mit ihm verbündet, zeigt die Karte den Claim statt der Werte, und jedes Bedienelement wird abgelehnt – auch aus Regeln, Szenen und der API. Den Namen des Teams sehen nur Spieler, die Positionen sehen dürfen.

Sie geht von selbst wieder, sobald der Claim entfernt wird oder eure Teams Verbündete werden. Server-Operatoren bekommen keine Ausnahme. Claims kommen aus FTB Chunks; andere Claim-Mods werden noch nicht geprüft.
`,
};
