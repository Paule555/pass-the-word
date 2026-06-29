# Auftrag: Baue „Pass the Word" als App für EIN Gerät (Handy weitergeben)

Du baust ein Partyspiel nach dem Prinzip „Stille Post mit Wort-Assoziationen", das **komplett auf einem einzigen Gerät** läuft. Die Spieler sitzen zusammen und **reichen das Handy reihum weiter**. Kein Server, kein Login, keine Internetverbindung nötig. Die Bedienoberfläche ist auf Deutsch, das Design ist mobile-first.

## Spielprinzip (verbindlich umsetzen)

Eine „Karte" besteht aus 6 thematisch verwandten Begriffen (z. B. berühmte Figuren: Kleopatra, Dracula, Rocky Balboa, Agatha Christie, Catwoman, Weihnachtsmann). Pro Runde wird eine Karte gezogen und daraus geheim **ein** Begriff als gesuchter Begriff bestimmt.

Ablauf einer Runde (Assoziationskette):
1. Der **Starter** sieht den geheimen Begriff und schreibt **eine** Assoziation dazu (z. B. Dracula → „Knoblauch").
2. Die nächste Person sieht **nur** die letzte Assoziation (nicht den geheimen Begriff) und schreibt eine **neue** Assoziation (Knoblauch → „Geruch").
3. So geht es weiter durch die Reihe; jede Person sieht immer **nur** das jeweils letzte Wort der Vorperson.
4. Die **letzte Person** sieht das letzte Wort der Kette **plus alle 6 Begriffe der Karte** und muss raten, welcher davon der ursprünglich geheime Begriff war.
5. **Auflösung:** Die komplette Kette wird allen gemeinsam gezeigt (geheimer Begriff → Assoziation 1 → 2 → … → letztes Wort → Tipp), inklusive ob richtig geraten wurde.

Danach wird der Starter rotiert und eine neue Runde gespielt. Optional: Punktestand mitführen.

Wichtig: Immer nur **ein Wort pro Person** (kurze Phrasen erlauben, Länge begrenzen, z. B. 30 Zeichen). Leere Eingaben ablehnen.

## Weitergabe-Mechanik auf einem Gerät (Kernfeature)

Da alle dasselbe Gerät benutzen, muss die App verhindern, dass jemand etwas sieht, das nicht für ihn bestimmt ist. Lösung: Zwischen **jedem** Spielerwechsel kommt ein **Übergabe-Screen**, der alle Spielinhalte verdeckt.

- Der Übergabe-Screen zeigt nur: „Gib das Handy an **[Name]** weiter" und einen großen Button „Ich bin [Name] – bereit".
- Erst nach Tippen dieses Buttons wird der jeweilige Inhalt aufgedeckt (geheimer Begriff / letztes Wort / Rate-Optionen).
- Sobald ein Spieler seine Eingabe bestätigt hat, geht es **sofort** zum Übergabe-Screen – die gerade getippte Assoziation darf danach **nicht** mehr sichtbar bleiben.
- Reihenfolge der Weitergabe = Reihenfolge der Spieler aus dem Setup.
- Vor der Auflösung ist **kein** Übergabe-Screen nötig: Die Auflösung sehen alle gemeinsam.

## Spieler-Setup
- Beim Start: Namen der Spieler eingeben (in Sitz-/Weitergabe-Reihenfolge).
- 3–8 Spieler (Minimum 3: Starter + mindestens ein Mittelglied + ratende Person). Kein hartes Maximum, aber für die Bedienung ~8 empfehlen.
- Namen sollten unterscheidbar sein (doppelte abfangen).

## Kettenlänge
Standard: Die Kette läuft durch **alle** Spieler (Starter + Mittelglieder + letzte ratende Person), Starter rotiert pro Runde. (Im Originalspiel sind es 4 Personen – guter Richtwert.)

## Screens (mindestens)
1. **Startseite / Setup:** Spielernamen eingeben, „Spiel starten".
2. **Übergabe-Screen:** „Gib das Handy an [Name] weiter" + Bereit-Button (vor jedem Spielerwechsel).
3. **Starter-Screen:** geheimer Begriff + Eingabefeld für die erste Assoziation.
4. **Ketten-Screen:** nur das letzte Wort + Eingabefeld.
5. **Rate-Screen:** letztes Wort + 6 Begriffe als auswählbare Optionen.
6. **Auflösung:** komplette Kette + richtig/falsch + (optional) Punktestand. Button „Nächste Runde".

## Tech-Stack (Empfehlung – du darfst begründet abweichen)
- **Reine Client-seitige Single-Page-App, kein Backend, keine Datenbank, keine Netzwerkaufrufe.**
- Vite + React + TypeScript, Styling mit Tailwind CSS, mobile-first.
- Gesamter Spielzustand im Speicher (React `useState`/`useReducer`).
- Karten als gebündelte lokale Datei (JSON oder TS-Modul).
- Läuft lokal mit `npm run dev`; `npm run build` erzeugt statische Dateien, die kostenlos als Static-Seite gehostet werden können (Netlify, Vercel, Cloudflare Pages, GitHub Pages) oder einfach lokal geöffnet/serviert werden.
- Optional: Punktestand pro Sitzung im `localStorage` sichern (nicht zwingend).

## Datenmodell & Inhalt
- Karten als leicht erweiterbare Datei: Array von `{ id, kategorie, begriffe: [6 Strings] }`.
- Lege einen Start-Satz von ~30 Karten an, thematisch kohärent, über mehrere Kategorien: berühmte Personen/Figuren, Filme & Serien, Tiere, Essen & Trinken, Orte & Länder, Gegenstände, Berufe.
- Die 6 Begriffe einer Karte so wählen, dass Raten nicht trivial ist (ähnliche Kategorie). Alle Begriffe auf Deutsch.
- Karten innerhalb einer Sitzung mischen und nicht wiederholen, solange noch unbenutzte vorhanden sind.
- Hinzufügen neuer Karten muss simpel sein (nur die Datei ergänzen).

## Edge Cases / Robustheit
- Getippte Eingabe darf nach dem Bestätigen nicht mehr sichtbar sein (Datenschutz beim Weiterreichen).
- Leere/Whitespace-Eingabe ablehnen; Eingabelänge begrenzen.
- Optional: warnen, wenn jemand exakt den geheimen Begriff als Assoziation eingibt (nicht blockieren).
- Spieleranzahl validieren (Minimum 3).
- Doppelte Spielernamen abfangen.
- Optional: vor versehentlichem Neuladen/Verlassen während einer laufenden Runde warnen (ein Reload setzt das Spiel sonst zurück – das ist akzeptabel, aber ein Hinweis ist nett).

## v1-Scope / Nicht-Ziele
- **Nur ein Gerät**, kein Mehrspieler über mehrere Geräte, kein Server, keine Räume, keine Links.
- Kein Login, keine Datenbank, kein Chat, keine Bilder (nur Wort-Assoziationen).
- Englischer Code/Kommentare ok; **UI-Texte auf Deutsch**.

## Optionale Erweiterungen (erst später, nicht für v1)
- Timer pro Zug, Soundeffekte, kleine Animationen bei der Auflösung.
- Eigene Wortpakete / Kategorienauswahl im Setup.
- Persistenter Punktestand über mehrere Runden / Spielende nach X Runden.
- (Viel später, falls gewünscht: echte Mehrspieler-Variante über mehrere Geräte.)

## Vorgehen
1. Zeig mir zuerst kurz deinen geplanten Aufbau (Stack-Bestätigung, Ordnerstruktur, Zustandsmaschine der Runde inkl. Übergabe-Screens) – dann fang an zu bauen.
2. Baue inkrementell und sorge **früh** für etwas Lauffähiges (erst Setup + Übergabe-Screen, dann eine komplette Runde, dann Auflösung).
3. Schreibe eine `README.md` mit Befehlen zum lokalen Starten (`npm install`, `npm run dev`) und zum Erzeugen der statischen Build-Dateien.
4. Achte auf gute Handy-Bedienung: große Tap-Flächen, lesbare Schrift, kein horizontales Scrollen.
