AUFGABENPLANER 2027 – V5.7 PROFESSIONAL UI/UX EDITION
18.12.2026 | Basis: Aufgabenplaner_2027_V5.6_iPhone_VOLLPaket.zip

NEU
- Arbeit öffnet ein Schichtleiter-Cockpit; der persönliche Startbildschirm
  bleibt erhalten und enthält einen zusätzlichen Direktzugriff auf das Cockpit.
- Vier interaktive Kennzahlen: offene Störungen, offene Maßnahmen, offene KVP,
  fällige Wartung. Klick öffnet die zugehörige gefilterte Liste.
- Schnellerfassung: Störung, Schichtbuch, KVP und OEE in den vorhandenen Editoren.
- Anlagenübersicht: offene Störungen ohne Datumsfilter, OEE aus tatsächlich
  vorhandenen Schichtdaten der letzten 30 Kalendertage (inkl. heute), gewichtet
  nach Planzeit; keine Daten werden als solche angezeigt. Anlagenzeile öffnet
  OEE-Bericht mit Anlagen- und 30-Tage-Filter. Kein Soll-OEE vorgegeben.
- Neueste drei offene Störungen (Ereignisdatum/-zeit) mit Direktbearbeitung.
- Vier Arbeitsregister: Cockpit, Schichtbetrieb, Optimierung und Analyse.
- Ruhige, dunkle Industrieoberfläche; responsive Kacheln, sichtbarer Tastaturfokus,
  feste untere Navigation und mindestens 44 CSS-Pixel hohe Cockpit-Bedienelemente.
- Keine neue Datenbank, kein neues Schema, keine externen Bibliotheken, kein
  Server, keine automatische Maschinenanbindung. Vorhandene Funktionen bleiben.

INSTALLATION / GITHUB PAGES
1. In V5.6 unter Mehr > App & Sicherung eine externe JSON-Sicherung erstellen.
   Andere Fenster schließen. Daten nicht in das GitHub-Repository hochladen.
2. ZIP entpacken; diese 13 Laufzeitdateien im bestehenden Repository in denselben
   Ordner wie die bisherige index.html hochladen, index.html und sw.js ersetzen:
   index.html
   planner-v57.css
   cockpit-v57.css
   planner-v57.js
   production-v57.js
   database-v57.js
   performance-v57.js
   cockpit-v57.js
   sw.js
   manifest.webmanifest
   icon-180.png
   icon-192.png
   icon-512.png
   README, Prüfprotokoll und tests/ müssen nicht auf GitHub hochgeladen werden.
   Alte versionsbezogene JS/CSS-Dateien für einen möglichen Rückfall behalten.
3. Commit changes bestätigen und GitHub-Pages-Veröffentlichung prüfen. In der
   bisherigen App Mehr > App & Sicherung > App aktualisieren. App ggf. vollständig
   schließen und erneut öffnen. Version 5.7 kontrollieren.
4. Datenbestand prüfen. Arbeit öffnen, Kennzahlen mit Datensätzen vergleichen,
   Testeintrag anlegen, App schließen und neu starten; Testeintrag prüfen/löschen.
   Flugmodus aktivieren und Offline-Start/Schreiben testen. Danach Verbindung
   wiederherstellen und externe Sicherung erstellen.

DATENSICHERHEIT / KOMPATIBILITÄT
- Gleiche URL verwenden, App nicht deinstallieren, Website-Daten nicht löschen.
- IndexedDB-Name jahresplaner_2027_indexed_v55 und Schema 1 bleiben unverändert.
  Bestehende Datensätze, Revisionen, Originale, Sicherungen und Schichtfolge
  werden gelesen, nicht neu importiert. JSON-Exporte tragen version: 5.7;
  Diagnoseformat planner-db-diagnostic-v55 bleibt gleich.
- Interne Wiederherstellungspunkte schützen nicht vor Löschen aller Browserdaten.
  Regelmäßige externe JSON-Sicherung erforderlich. V5.6 und V5.7 nicht parallel
  benutzen. Bei Rückfall zunächst aktuellen Bestand extern sichern.
- Keine produktiven Daten im ZIP. Nur freigegebene Betriebsdaten erfassen.

TESTS / GRENZEN
63 automatisierte Prüfungen bestanden: 22 Datenbank-/Regressionstests,
18 Performance-/Kompatibilitätstests und 23 Cockpit-Tests. Chromium mit
simulierter IndexedDB; Bildschirmgrößen 320x568 bis 1024x768. Native Browser-
Navigation wurde mit ERR_BLOCKED_BY_ADMINISTRATOR blockiert; daher kein echter
Safari-, IndexedDB-, Service-Worker- oder Offline-Test. Die vollständige
Freigabe auf dem iPhone ist noch erforderlich. Keine neue Geschwindigkeitsmessung
auf einem iPhone. FMEA, SPC, 8D und Bildanhänge sind nicht Teil von V5.7.

REPRODUZIERBARE TESTS (Python, Playwright, Chromium; optional CHROMIUM_PATH)
  python tests/test_v57.py
  python tests/test_performance_v57.py <Pfad zum V5.6-Vollpaket.zip>
  python tests/test_cockpit_v57.py
Ohne V5.6-Paket nutzt der Performance-Test die aktuelle Version als Referenz.
