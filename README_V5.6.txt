AUFGABENPLANER 2027 – V5.6 PERFORMANCE & ARCHITECTURE EDITION
18.12.2026 | Basis: Aufgabenplaner_2027_V5.5_iPhone_VOLLPaket.zip

ZIEL
Bestehende V5.5-Funktionen und Datenbestand erhalten, größere Listen effizienter
bedienen, Datenbank-Schreibtransaktionen kürzer halten. Kein neues DB-Schema,
keine neue App-Adresse, keine zusätzlichen Bibliotheken, kein Server erforderlich.

INSTALLATION / GITHUB PAGES
1. In der funktionierenden V5.5 unter Mehr > App & Sicherung eine vollständige
   JSON-Datei exportieren und außerhalb der App (z.B. Dateien/iCloud Drive)
   ablegen. Datei auf Lesbarkeit prüfen. Betriebsdaten nicht auf GitHub ablegen.
2. Andere App-Fenster schließen. Die installierte App NICHT deinstallieren,
   Website-Daten NICHT löschen und die bisherige URL beibehalten.
3. ZIP entpacken. Diese 11 Laufzeitdateien im bestehenden Repository in denselben
   Ordner wie die bisherige index.html hochladen (index.html und sw.js ersetzen):
   index.html
   planner-v56.css
   planner-v56.js
   production-v56.js
   database-v56.js
   performance-v56.js
   sw.js
   manifest.webmanifest
   icon-180.png
   icon-192.png
   icon-512.png
   README, Prüfprotokoll und tests/ müssen nicht hochgeladen werden.
   Alte versionsbezogene JS/CSS-Dateien für einen möglichen Rückfall behalten.
4. Commit changes bestätigen und erfolgreiche GitHub-Pages-Veröffentlichung
   abwarten. In V5.5 unter Mehr > App & Sicherung > App aktualisieren.
   App ggf. vollständig schließen und wieder öffnen. Version 5.6 kontrollieren.
5. Aufgaben, Termine/Serien, Projekte, Notizen, Schichtplan, Arbeitsbuch und
   Produktionsdaten kontrollieren. Datenbankintegrität prüfen.
6. Eine Testaufgabe anlegen, App schließen und neu starten, Testaufgabe prüfen
   und wieder löschen. Flugmodus aktivieren und Offline-Start/Schreiben testen.
   Anschließend Verbindung wiederherstellen und neue externe JSON-Sicherung.

NEU IN V5.6
- Neue Laufzeitdatei performance-v56.js mit Gruppen-/ID-Indizes,
  Seiteneinteilung, verzögerter Suche (140 ms) und lokalen Laufzeitmessungen.
- Erinnerungen und Terminserien: nur zehn Karten pro Seite werden erzeugt.
- Kalender: Monatsanzahl offener Aufgaben gemeinsam mit Tagesgruppen in einem
  Durchlauf; Wochenansicht ohne doppelte Darstellung; Vorschau nur einmal.
- Jahresstatistik, Themen und Projektfortschritt: Gruppenbildung in einem
  Durchlauf statt mehrfacher Suche durch den Gesamtbestand.
- Aufgaben: Projektname über ID-Map statt linearer Projektsuche je Aufgabe.
- Arbeitsbuch: Suchtexte und Sortierung pro Datenstand vorberechnet; neu nach
  Speicherung. Produktion: Suchtexte pro Ansicht vorbereitet; Datumsgrenzen
  einmal pro Filter, Quellverknüpfungen per ID-Map. Eingabeentprellung verhindert
  mehrfaches Rendering während schneller Texteingaben. Keine neue Suchsyntax.
- Startseite: Kennzahlen in einem Durchlauf, Erinnerungszähler ohne Sortierung,
  kein periodisches Rendern im Hintergrund; bei Fokus/Sichtbarkeit erneut prüfen.
- Datenbank: Änderungssatz außerhalb der Schreibtransaktion berechnen, Revision
  innerhalb der Transaktion prüfen; Datensatzgruppen beim Lesen einmal bilden.
- Tages-Rückfallstand nicht unnötig erneut validieren, wenn bereits vorhanden.
- Mehr > App & Sicherung: lokale Dauer der letzten vollständigen Ansicht und
  des letzten erfolgreichen Schreibvorgangs (inkl. Validierung). JavaScript-
  Messzeit, kein Browser-Paint-Benchmark; nur im RAM, keine Datenübertragung.

KOMPATIBILITÄT UND DATENSICHERHEIT
- IndexedDB-Name jahresplaner_2027_indexed_v55 und Schema 1 bleiben unverändert.
  V5.5-Revision, Datensätze, Originale, Sicherungen und Schichtfolge werden direkt
  gelesen, nicht neu importiert. BroadcastChannel-Name bleibt ebenfalls gleich.
- Externe JSON-Sicherungen aus V5.5 können weiterhin eingelesen werden. Neue
  Exporte tragen version: 5.6. Die Rohdaten-Diagnose behält ihre Formatkennung
  planner-db-diagnostic-v55, da das DB-Schema unverändert ist.
- Wie in V5.5: bis zu 10 interne Recovery-Punkte; Originalbestand unverändert;
  interne Sicherung ist kein Ersatz für externe JSON-Dateien. Keine automatische
  Löschung bei Defekt. Bei Fehler zuerst Rohdaten/Original und Arbeitsstand
  sichern, erst dann neu laden. Konflikte nicht durch blindes Importieren lösen.
- V5.5 und V5.6 nicht gleichzeitig benutzen. Falls Rückkehr nötig: zuerst aktuelle
  externe JSON-Sicherung, ältere Programmdateien unter derselben URL bereitstellen,
  den Cache-Aktualisierungsvorgang prüfen und vorhandenen DB-Stand kontrollieren.
  Rückfall über echten Safari-Service-Worker nicht getestet.

GRENZEN / FREIGABE
Der Nutzer hat V5.5 auf dem iPhone als funktionierend bestätigt. V5.6 wurde in
Chromium mit 390 x 844 CSS-Pixeln und simuliertem IndexedDB-/localStorage-Backend
getestet. Direkte HTTP(S)-Navigation wurde von der Testumgebung blockiert.
Native IndexedDB, echter iPhone/Safari-Betrieb, Service-Worker-Update,
Apple-Kalender und Offline-Start dieser neuen Version sind nicht verifiziert.
RAM-Arbeitsbestand und vollständige Validierung/JSON-Vergleich bleiben erhalten;
keine echte Datenbank-Cursor-Paginierung, keine garantierte Beschleunigung auf
jedem Gerät. Keine Cloud-Synchronisierung, Bildanhänge oder Verschlüsselung.
Keine produktiven Betriebsdaten in diesem ZIP enthalten.

TESTS
Siehe PRUEFPROTOKOLL_V5.6.txt. Testskripte benötigen Python, Playwright,
Chromium (optional CHROMIUM_PATH). Nicht Bestandteil der Laufzeit.
  python tests/test_v56.py
  python tests/test_performance_v56.py <Pfad zum V5.5-Vollpaket.zip>
Ohne V5.5-ZIP testet der zweite Test eine V5.6-Bestandsdatenbank statt des
Vergleichs mit der Originalversion. Das Testdouble ist keine native IndexedDB.
