AUFGABENPLANER 2027 – V5.5 DATABASE & SECURITY EDITION
18.12.2026 | Update auf Basis des V5.3-Vollpakets

WICHTIG: Testversion vor produktiver Freigabe. Die Browser-Testumgebung blockierte
HTTP(S)- und Datei-Navigation; native IndexedDB, iPhone/Safari, Service Worker
und Offline-Aktualisierung wurden nicht praktisch getestet. 22 Prüfungen liefen
mit Chromium-Oberfläche und simuliertem IndexedDB-/localStorage-Backend.

INSTALLATION / GITHUB PAGES
1. V5.3 öffnen, unter Mehr > App & Sicherung eine vollständige JSON-Sicherung
   erstellen und außerhalb der App (Dateien/iCloud Drive) speichern. Kontrollieren,
   dass die Datei existiert und sich öffnen lässt. Keine Betriebsdaten hochladen!
2. Andere App-Fenster und die ältere App-Version schließen.
3. ZIP entpacken. Folgende 10 App-Dateien in das bisherige
   Repository in denselben Ordner wie die bisherige index.html hochladen:
   index.html, planner-v55.css, planner-v55.js, production-v55.js, database-v55.js,
   sw.js, manifest.webmanifest, icon-180.png, icon-192.png, icon-512.png.
   README, Prüfprotokoll und tests/ nicht nötig.
   Alte versionsbezogene JS/CSS-Dateien dürfen zunächst im Repository bleiben.
4. Commit changes und erfolgreiche GitHub-Pages-Veröffentlichung abwarten.
   Vorhandene App-Adresse und Home-Screen-App beibehalten, nicht deinstallieren.
5. In V5.3 unter Mehr > App & Sicherung > App aktualisieren; App schließen und
   erneut öffnen, sobald Version 5.5 angezeigt wird. Keine Website-Daten löschen.
6. Aufgaben, Schichtplan, Projekte, Notizen, Schichtbuch und Produktionsdaten
   kontrollieren. Unter Mehr > App & Sicherung Datenbankintegrität prüfen.
7. Testaufgabe anlegen, App schließen und wieder öffnen. Danach Testaufgabe
   löschen. Flugmodus aktivieren, Offline-Start und erneutes Speichern testen.
   Anschließend Verbindung wiederherstellen und neue JSON-Sicherung exportieren.

DATENBANK / MIGRATION
- Separate IndexedDB jahresplaner_2027_indexed_v55, Schema 1; gleicher Web-Ursprung
  und bisherige Manifest-ID. localStorage-Altbestand wird nicht verändert.
- Erste Migration übernimmt die fünf Gruppen und Schichtfolge. Original,
  altes Sicherungsarchiv und alte Rettungskopie bleiben zusätzlich in IndexedDB.
- Bei teilweise ungültigen Einträgen gelten die V5.3-Validierungsregeln, ggf.
  werden Einträge ausgesondert; Original unverändert exportierbar. Bei nicht
  lesbarem Gesamtbestand kein automatischer leerer Ersatz. Bei vorhandener
  Datenbank wird der Altbestand nicht erneut automatisch importiert.
- Transaktionale Speicherung einzelner geänderter Datensätze, Metadaten und
  Rückfallsicherungen; Versionsvergleich in derselben Schreibtransaktion.
- Automatische Tages-Rückfallstände sowie vor Serienänderungen/Wiederherstellung,
  manuelle Rückfallstände, insgesamt bis zu 10 rollierende Punkte.
- Backup/Recovery unter Mehr > App & Sicherung: vollständiger JSON-Export/Import,
  gespeicherter Stand, Altstand, Rohdaten-Diagnoseexport, Wiederherstellungspunkt,
  Integritätsprüfung, Browser-Speicherschätzung und Persistenzanfrage.
- Bei einem Schreibkonflikt zuerst Arbeitsstand als JSON sichern, anschließend
  neu laden. Nicht einfach den älteren Arbeitsstand über neuere Daten importieren.
  Bei Fehler bleibt der letzte bestätigte Datenbankstand erhalten; ein offenes
  Formular oder ungespeicherte Arbeitsdaten sind noch keine dauerhafte Sicherung.
- Bei beschädigter Datenbank: zuerst Rohdaten-Diagnoseexport und Originalexport
  sichern; keine automatische Löschung/Reparatur. Diagnoseexport ist kein direkt
  importierbares normales Backup. Für Restore normale JSON-Sicherung verwenden.
- Rückkehr zu V5.3: nach V5.5 gespeicherte Änderungen befinden sich NICHT im alten
  localStorage. Erst vollständige V5.5-JSON-Datei exportieren, dann ggf. ältere App
  separat testen/importieren. Abwärtsimport nicht praktisch geprüft.

TECHNISCHE GRENZEN
Keine Server- oder iCloud-Synchronisierung, keine Verschlüsselung oder getrennten
Benutzerrechte. Browser kann lokale Webdaten löschen; lokale Sicherungen sind
keine externen Backups. Keine Bildanhänge in dieser Version. Die Datenbank ist
für strukturierte Datensätze vorbereitet, aber die App hält weiterhin einen
Arbeitsbestand im RAM und vergleicht Datensätze beim Speichern. Keine garantierte
Performance bei sehr großen Beständen. Speicherschätzung ist ursprungsbezogen.
Safari und installierte Web-App können getrennte Speicher haben; dieselbe App
weiterverwenden. Bei Umzug JSON exportieren und importieren.

TESTS
Siehe PRUEFPROTOKOLL_V5.5.txt. Testskript tests/test_v55.py benötigt Python,
Playwright und Chromium; optional CHROMIUM_PATH setzen. Das Testdouble ist keine
native IndexedDB-Implementierung, sondern simuliert Requests und Transaktionen.
Die Testdateien sind keine produktiven App-Abhängigkeiten.
