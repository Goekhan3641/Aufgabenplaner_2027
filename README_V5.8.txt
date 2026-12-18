AUFGABENPLANER 2027 – V5.8 · INTELLIGENT ENGINEERING
Vollpaket für bestehende GitHub-Pages-Web-App / iPhone

WICHTIG: Vor dem Update eine externe JSON-Sicherung anlegen und in Dateien/iCloud Drive speichern. Dieselbe App-Adresse und dasselbe Repository verwenden. Andere App-Fenster schließen; App und Website-Daten NICHT löschen. Keine Sicherungsdateien oder betrieblichen Daten in ein öffentliches Repository hochladen.

INSTALLATION
1. ZIP entpacken.
2. Folgende 13 Laufzeitdateien vollständig, möglichst in EINEM Commit, in das bisherige Repository (bisheriger App-Ordner) hochladen:
   index.html
   planner-v58.js
   planner-v58.css
   production-v58.js
   database-v58.js
   performance-v58.js
   cockpit-v58.js
   cockpit-v58.css
   sw.js
   manifest.webmanifest
   icon-180.png
   icon-192.png
   icon-512.png
3. GitHub-Pages-Veröffentlichung abwarten; auf dem iPhone in der alten App unter Mehr > App & Sicherung auf App aktualisieren tippen.
4. Prüfen, ob Version 5.8 im Kopfbereich erscheint. Falls weiterhin 5.6/5.7 erscheint: Deployment und alle 13 Dateien kontrollieren, App vollständig schließen und erneut öffnen. Keine Website-Daten löschen.
5. Vorhandene Aufgaben, Störungen und Produktionsdaten kontrollieren. Unter Mehr > App & Sicherung > Erweitert & Diagnose die Datenbankintegrität prüfen. Einen Testeintrag anlegen, neu öffnen und im Flugmodus kontrollieren.
6. Eine neue externe Sicherung der V5.8 erstellen. Alte Versionen kennen die neuen Engineering-Datensatzarten nicht; nach dem Erfassen neuer Datensätze nicht unkontrolliert zurückstufen. Eine Rückkehr zur vorherigen Version setzt eine passende alte Sicherung voraus; Änderungen nach der Sicherung müssen separat dokumentiert bleiben.

WAS IST NEU?
- App & Sicherung: kompakter Status, drei Hauptaktionen, aufklappbare Wiederherstellung, Kalender & App-Einstellungen, Erweitert & Diagnose, Altbestände & Notfallexport. Alle bestehenden Funktionen bleiben erreichbar. Keine Daten werden bei dieser UI-Umstrukturierung gelöscht. Technische Sicherungsdaten sind nicht verschlüsselt.
- Arbeit > Optimierung: FMEA (interne RPZ B×A×E, Vorher/Nachher); SPC (Einzelwert-Regelkarte, Mittelwert, Regelgrenzen aus gleitender Spannweite, separate Spezifikationsgrenzen, N.I.O.-Anzahl); 8D (D1 bis D8 mit Abschlussprüfung); SMED (interne und externe Tätigkeiten, Stillstandszeit-Vergleich); technischer Diagnoseassistent (lokale Stichwortsuche in geprüftem Anlagenwissen und historischen Störungen).
- SPC: ein Messwert pro Zeile, Dezimalkomma oder Dezimalpunkt; maximal 500 Werte bzw. 5000 Zeichen je Reihe. Kontrollgrenzen sind aus der Reihe geschätzt, keine Toleranzen. Kurze Reihen sind explorativ. Keine Cp/Cpk-, MR-Karte oder Prozessfreigabe. Die FMEA ist eine interne RPZ-Hilfe und keine vollständige AIAG/VDA-FMEA oder Aktionsprioritätsberechnung.
- Alle neuen Einträge werden im vorhandenen IndexedDB-Datenspeicher mitgesichert. Datenbankschema, Name, Schlüssel und App-Adresse bleiben unverändert. Kein Server, keine Cloud, keine externe KI.
- Bildanhänge werden bewusst noch nicht eingeführt; Größenlimits, Export und Speicherverhalten auf iOS müssen dafür gesondert abgesichert werden.

TESTS
Siehe PRUEFPROTOKOLL_V5.8.txt und tests/. Ausführen mit Python, Playwright und Chromium; die Datenbank wird in den Tests simuliert. Ein nativer Browser-Origin-Test scheiterte an ERR_BLOCKED_BY_ADMINISTRATOR. Keine echte iPhone-/Safari-/Offline-Freigabe in dieser Umgebung.
