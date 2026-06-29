# Pass the Word 📱➡️

Ein Partyspiel nach dem Prinzip **„Stille Post mit Wort-Assoziationen"** – komplett
auf **einem einzigen Gerät**. Die Spieler sitzen zusammen und reichen das Handy reihum
weiter. Kein Server, kein Login, keine Internetverbindung nötig. UI auf Deutsch, mobile-first.

## 🎮 Jetzt spielen

**→ https://paule555.github.io/pass-the-word/**

Einfach auf Handy oder Rechner im Browser öffnen (am besten als Lesezeichen / zum
Home-Bildschirm hinzufügen). Gehostet über **GitHub Pages**: Jeder Push auf `main`
baut die App per GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml))
und veröffentlicht sie automatisch neu.

## Spielprinzip

Eine **Karte** besteht aus 6 thematisch verwandten Begriffen (z. B. _Filmschurken:
Darth Vader, Joker, Voldemort, Sauron, Hannibal Lecter, Thanos_). Pro Runde wird eine
Karte gezogen und daraus geheim **ein** Begriff als gesuchter Begriff bestimmt.

Eine Runde (Assoziationskette):

1. Der **Starter** sieht den geheimen Begriff und schreibt **eine** Assoziation dazu
   (z. B. Dracula → „Knoblauch").
2. Die nächste Person sieht **nur** das letzte Wort und schreibt eine **neue**
   Assoziation (Knoblauch → „Geruch").
3. So geht es durch die Reihe – jede Person sieht immer nur das letzte Wort.
4. Die **letzte Person** sieht das letzte Wort **plus alle 6 Begriffe der Karte** und
   rät, welcher davon der ursprünglich geheime Begriff war.
5. **Auflösung:** Die komplette Kette wird allen gemeinsam gezeigt – inklusive ob
   richtig geraten wurde. Danach rotiert der Starter und eine neue Runde beginnt.

### Weitergabe auf einem Gerät

Zwischen **jedem** Spielerwechsel kommt ein **Übergabe-Screen** („Gib das Handy an
[Name] weiter"), der alle Spielinhalte verdeckt. Erst nach Tippen des Bereit-Buttons
wird der jeweilige Inhalt aufgedeckt. Nach dem Bestätigen einer Eingabe geht es
**sofort** zurück zum Übergabe-Screen – das gerade getippte Wort bleibt nicht sichtbar.

## Schnellstart

Voraussetzung: **Node.js ≥ 18** (entwickelt mit Node 26).

```bash
npm install      # Abhängigkeiten installieren
npm run dev      # lokalen Dev-Server starten (Vite zeigt die URL an)
```

Dann die angezeigte URL (z. B. `http://localhost:5173`) im Browser öffnen – am besten
auf dem Handy oder im Responsive-Modus der Browser-Dev-Tools.

## Statischen Build erzeugen

```bash
npm run build    # erzeugt statische Dateien im Ordner dist/
npm run preview  # den Build lokal testen
```

Der Inhalt von `dist/` ist eine reine Static-Site und kann kostenlos gehostet werden
(Netlify, Vercel, Cloudflare Pages, GitHub Pages) oder einfach lokal serviert werden.
Dank `base: './'` in der Vite-Konfiguration funktioniert der Build auch in einem
Unterordner (z. B. auf GitHub Pages).

## Spieler & Regeln

- **3–8 Spieler**, in Sitz-/Weitergabe-Reihenfolge eingeben. Doppelte Namen werden
  abgefangen.
- Pro Person **genau ein Wort** (kurze Phrasen erlaubt, max. 30 Zeichen). Leere
  Eingaben werden abgelehnt.
- Die Kette läuft durch **alle** Spieler; der Starter rotiert jede Runde.
- Optionaler Punktestand pro Sitzung (richtig geratene Runden / gespielte Runden).

## Eigene Karten hinzufügen

Karten liegen als einfache Datei vor: [`src/data/cards.ts`](src/data/cards.ts).
Einfach ein weiteres Objekt mit eindeutiger `id`, einer `kategorie` und **genau 6**
`begriffe` ergänzen:

```ts
{
  id: 'meine-kategorie',
  kategorie: 'Meine Kategorie',
  begriffe: ['Begriff 1', 'Begriff 2', 'Begriff 3', 'Begriff 4', 'Begriff 5', 'Begriff 6'],
}
```

Tipp: Die 6 Begriffe so wählen, dass das Raten nicht trivial ist (ähnliche Kategorie).

## Technik

- **Vite + React + TypeScript**, Styling mit **Tailwind CSS v4** – mobile-first.
- Rein client-seitig: **kein Backend, keine Datenbank, keine Netzwerkaufrufe.**
- Gesamter Spielzustand im Speicher (`useReducer`). Eine Zustandsmaschine steuert die
  Runden-Phasen inkl. der Übergabe-Screens (siehe
  [`src/game/reducer.ts`](src/game/reducer.ts)).

### Projektstruktur

```
src/
  data/cards.ts        # Kartensatz (~30 Karten, leicht erweiterbar)
  game/
    types.ts           # Typen, Konstanten, Action-Definitionen
    reducer.ts         # Zustandsmaschine der Runde
  components/
    ui.tsx             # Layout- & Button-Bausteine
    SetupScreen.tsx    # Spielernamen eingeben
    HandoffScreen.tsx  # Übergabe-Screen
    StarterScreen.tsx  # geheimer Begriff + erste Assoziation
    ChainScreen.tsx    # nur letztes Wort + Eingabe
    GuessScreen.tsx    # letztes Wort + 6 Optionen
    RevealScreen.tsx   # komplette Kette + Auflösung
    AssociationForm.tsx# gemeinsames Eingabeformular
  App.tsx              # Screen-Routing nach Phase
```

## Hinweis

Der Spielzustand lebt nur im Speicher: Ein **Neuladen der Seite setzt das laufende
Spiel zurück**. Während einer Runde warnt der Browser vor versehentlichem Verlassen.

> **Tipp:** Liegt das Projekt in einem iCloud-Drive-Ordner (`com~apple~CloudDocs`),
> kann der Dev-Server beim ersten Start ein paar Sekunden länger brauchen, bis die
> URL erscheint (langsame Datei-Zugriffe). Für die beste Entwicklungs-Erfahrung das
> Projekt in einen lokalen Ordner (z. B. `~/Projekte`) legen.
