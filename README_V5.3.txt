AUFGABENPLANER 2027 – V5.3 (Stabilitäts- und Qualitätspatch)
=========================================================
Basis: vom Nutzer bereitgestelltes V5.2-Vollpaket. Keine produktiven Daten im ZIP.
Speicherschlüssel jahresplaner_2027_v1 und App-ID bleiben unverändert.

UPDATE – BESTEHENDE GITHUB-PAGES-APP
1. In V5.2 Mehr > App & Sicherung > Datensicherung teilen; JSON extern ablegen.
2. Alle anderen geöffneten Fenster/Installationen des Planers schließen.
3. Die neun App-Dateien in denselben bisherigen Veröffentlichungsordner hochladen:
   index.html, planner-v53.css, planner-v53.js, production-v53.js, sw.js,
   manifest.webmanifest, icon-180.png, icon-192.png, icon-512.png.
   README und Prüfprotokoll sind Dokumentation, nicht erforderlich für die App.
   GitHub Pages Veröffentlichung abwarten; die V5.2-Dateien zunächst behalten.
4. Auf iPhone: bestehende App öffnen, Mehr > App & Sicherung > App aktualisieren.
   Ggf. vollständig schließen und erneut öffnen. Version 5.3 prüfen.
5. Aufgaben, Schichtbuch, OEE und Wartungshistorie kontrollieren. Danach die alten
   versionierten JS/CSS-Dateien bei Bedarf im Repository entfernen.
6. Keine App-Daten löschen. Unveränderte URL verwenden, sonst fehlt der bisherige
   lokale Speicher. Wenn der Start fehlschlägt: Originalspeicher exportieren.

V5.3 KORREKTUREN
- Schreibkonfliktprüfung: vor dem Speichern wird der persistierte Ausgangsstand
  mit dem aktuellen Hauptspeicher verglichen; ein veraltetes Fenster kann eine
  bereits erkannte neuere Änderung nicht überschreiben. Speicherereignisse zeigen
  einen Warnhinweis. Keine atomare Mehrbenutzertransaktion; kein Ersatz für eine
  zentrale Datenbank. Alte App-Versionen beachten diesen Schutz nicht.
- Keine erneute Hauptdaten-Schreiboperation beim Start mit gültigem V5.3-Stand.
- Rettungskopie: eine bereits vorhandene andere Kopie wird nicht fälschlich als
  erfolgreiche Sicherung eines neuen beschädigten Bestands gewertet. Bei Konflikt
  bleibt das neue Original unverändert; Export des Originalspeichers ist möglich.
- Unzulässige Sicherungsbereiche und doppelte Arbeitsbuch-/Projekt-/Notiz-IDs werden
  erkannt; bei beschädigtem Startbestand wird das Original vor Aufbereitung gesichert.
- Die frühere 500-Einträge-Kürzung bei Projekten und Notizen entfällt. Diese Ansichten
  erhalten echte Seiten mit je zehn Datensätzen. Bestehende Textfeldgrenzen bleiben.
- Wartungshistorie: keine automatische Kürzung auf 200 Einträge mehr; Befunde bis
  5000 Zeichen. Durchführung benötigt Datum, Intervall und nicht leeren Befund.
- Übergabe: weitere offene Störungen desselben Tages aus anderen Schichten werden
  aufgeführt, nicht als zeitlich geordnete Vorschichten behauptet. Alle offenen
  Störungen aus früheren Tagen erscheinen statt maximal 15. Zukünftig erfasste
  Maßnahmen werden ausgeschlossen. Automatische Schichtvorbelegung korrigiert.
- Pareto: neueste Meldung nach Datum und Uhrzeit (bei gleicher Gruppierung).
- CSV: Formel-Injektion auch bei führendem Leerraum wird entschärft.
- Serienexport: mehrere Termine am selben Datum fallen auf Einzeltermine zurück.
- Update wartet bei vorhandenem installierendem/wartendem Service Worker auf dessen
  Aktivierung (mit Timeout); kein Update bei bekannter ungesicherter Änderung.
- Service-Worker-Cache ist nach Registrierungs-Scope getrennt. Alte ungescopte
  Caches werden bewusst nicht pauschal gelöscht. Die App- und Storage-ID bleiben
  kompatibel; verschiedene Repositories derselben Origin sind damit nicht als
  vollständig getrennte Dateninstanzen zu behandeln.
- Import bestätigt die Anzahl aller fünf Datenbereiche statt nur Aufgaben.

NEU IN V5.2
1. Übergabebericht (Arbeit > Schichtbetrieb > "Übergabebericht erstellen")
   Datum und Schicht wählen (Schicht wird aus dem Schichtplan vorbelegt).
   Der Bericht fasst zusammen: Störungen der Schicht mit Minuten, Ursache und
   Maßnahme, noch offene Störungen aus Vorschichten, offene Punkte für die
   Folgeschicht, offene Maßnahmen (überfällige markiert), OEE der Schicht und
   Schichtbuch. "Bericht teilen" öffnet das iOS-Teilen-Menü (Mail, Teams,
   WhatsApp, Notizen …), "Kopieren" legt ihn in die Zwischenablage.
   Einträge ohne Schichtangabe werden mit aufgenommen.

2. Fehlerkatalog für Störungen
   Neues Feld "Fehlerkategorie" mit Vorschlagsliste (Mechanik, Elektrik,
   Sensorik, Pneumatik/Hydraulik, Steuerung/Software, Material/Zulieferteil,
   Werkzeug/Rüsten, Bedienung/Methode, Qualität/Messung, Logistik/Versorgung,
   Sonstiges). Eigene Kategorien sind möglich und erscheinen danach ebenfalls
   in der Liste. Suchbar und als Kennzeichen in der Störungsliste sichtbar.

3. Pareto-Analyse mit wählbarer Gruppierung
   "Gruppieren nach": Fehlerbild (wie bisher), Fehlerkategorie, Anlage oder
   Anlage · Station. Damit werden auch unterschiedlich formulierte Meldungen
   derselben Fehlerart zusammengefasst.

4. Export für Excel (CSV)
   - Störungsanalyse: "Störungen als CSV (Excel)" – alle Störungen im Filter.
   - OEE & Leistung: "OEE-Daten als CSV (Excel)" – inkl. V/L/Q/OEE in %.
   Format: Semikolon, Dezimalkomma, UTF-8 – öffnet sich in deutschem Excel
   direkt korrekt. Texte, die mit = + - @ beginnen, werden entschärft
   (Schutz vor Formel-Einschleusung).

5. Wartungshistorie
   "Wartung heute durchgeführt" setzt Datum und nächsten Termin, springt ins
   Befundfeld und schreibt beim Speichern einen Historie-Eintrag (Datum,
   Befund, Verantwortlich). Die Historie ist im Wartungseintrag aufklappbar und Teil der JSON-Sicherung.
   Status bleibt "Offen", da die Wartung wiederkehrend ist.

6. Kalender-Export mit echten Serienterminen
   Terminserien werden als EIN Serientermin (RRULE) in die .ics-Datei
   geschrieben statt als Hunderte Einzeltermine. Erledigte oder gelöschte
   Einzeltermine werden als Ausnahmen (EXDATE) ausgelassen.
   Automatischer Rückfall auf Einzeltermine, wenn eine Serie nicht eindeutig
   abbildbar ist: individuell geänderte Termine, Monatsserien am 29.–31.,
   wöchentliche Serien mit Starttag außerhalb der gewählten Wochentage,
   Wiedervorlagen.

7. Listen: 10 statt 3 Einträge pro Seite (Aufgaben, Arbeitsbuch, Kanban,
   Woche, Projekte/Notizen, Produktion). Auf dem iPhone wird gescrollt statt
   ständig geblättert.


PRÜFSTATUS V5.3
Chromium, mobile Emulation 390 × 844, de-DE, tatsächliches HTML/CSS/JavaScript
mit simuliertem localStorage (keine echte Browserpersistenz): 41/41 Prüfungen.
Syntaxprüfung aller drei JavaScript-Dateien und ZIP-Integritätsprüfung bestanden.
Das beigefügte PRUEFPROTOKOLL_V5.3.txt listet die einzelnen Prüfungen auf.
Nicht geprüft: echte Safari-/iOS-PWA, Netzwerk-/HTTPS-Bereitstellung, tatsächliche
Service-Worker-Installation und Offline-Start, Speicherquota unter iOS, echte
parallele Tabs, Apple-Kalender-Import, iOS-Teilen-Menü. Der HTTP-Aufruf wurde
in der Testumgebung durch eine Browser-Richtlinie blockiert. Die Testdaten sind
synthetisch. Kein Anspruch auf vollständige Produktionsfreigabe.

DATENSICHERUNG / BETRIEB
- localStorage bleibt bestehen. Größenbeschränkung und fehlende Synchronisierung
  sind weiterhin Grenzen der Architektur. Regelmäßig externe JSON-Sicherung.
- Die parallele Nutzung unterschiedlicher Fenster vermeiden. Bei Konflikt den
  aktuellen Arbeitsstand und Originalspeicher getrennt exportieren. Keine
  automatische Zusammenführung. Vor Wiederherstellung alle Daten prüfen.
- Bei beschädigtem Speicher: zuerst Original exportieren, dann ggf. ältere
  Rettungskopie ebenfalls exportieren. Nicht unüberlegt Sicherungen verwerfen.
- Bereits verlorene Einträge aus früheren Versionen kann V5.3 nicht rekonstruieren.
- Betriebliche und personenbezogene Inhalte nur gemäß betrieblicher Freigabe teilen.
  Keine Sicherungen mit produktiven Daten in öffentliche Repositories laden.
- Erneuter Kalenderexport kann Duplikate im Kalender erzeugen. Vorher sichern und
  Testexport durchführen.

Nächste sinnvolle Architekturmaßnahme: geplante IndexedDB-Migration mit Backup,
Rollback, echten iOS-Tests und Lasttests statt ungetesteter Datenbankumstellung.
