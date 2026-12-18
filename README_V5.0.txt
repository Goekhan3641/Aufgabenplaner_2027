AUFGABENPLANER 2027 – V5.0 PRODUCTION & PROCESS EXCELLENCE
================================================================
Basis: V4.3 iPhone Vollpaket. Keine produktiven Daten im ZIP.

UPDATE – BESTEHENDE GITHUB-PAGES-APP
1. In der bisherigen App Mehr > App & Sicherung > Datensicherung teilen.
   JSON separat in Dateien sichern. Die bisherige App nicht löschen.
2. ZIP vollständig entpacken. Alle 9 App-Dateien (HTML, CSS, beide JS,
   sw.js, manifest.webmanifest und drei PNG-Icons) gemeinsam in genau
   den bisherigen Veröffentlichungsordner des bestehenden Repositorys
   hochladen. README ist optional. Nicht in einen neuen Unterordner.
3. GitHub Pages muss die neue Version veröffentlicht haben. Bestehende
   App öffnen, Mehr > App & Sicherung > App aktualisieren. Falls nötig,
   App vollständig schließen und erneut öffnen. Version 5.0 kontrollieren.
4. Aufgaben und Schichtbuch prüfen. Nur falls Daten fehlen, die vorher
   exportierte JSON-Datei unter App & Sicherung > Sicherung laden.
   Der Import ersetzt die aktuellen Daten nach Bestätigung.
5. Nach erfolgreicher Prüfung erneut eine vollständige Sicherung erstellen.

Gleicher Origin (HTTPS, Domain und bestehender App-Kontext) und gleicher
Speicherschlüssel wie V4.3. Kein Server für Nutzerdaten. LocalStorage ist
nicht mit iCloud synchronisiert und keine dauerhafte Archivierung.
Kein öffentliches Hochladen von JSON-Dateien oder internen Betriebsdaten.

NEU
Navigation Arbeit: Schichtbetrieb / Optimierung / Analyse.
- Schichtbetrieb: bestehendes Schichtbuch, Störungen, Übergabe, Maßnahmen.
- Optimierung: KVP/PDCA, 5-Why und 6M, Versuche/Parameteränderungen,
  Anlagenwissen, Wartungsintervalle. Verknüpfungen zu Störungen und
  weiteren Produktionseinträgen. Als Aufgabe übernehmen.
- Analyse: OEE-Schichtdaten mit gewichteten Tages-/Monatstrends;
  Pareto nach Dauer oder Häufigkeit; regelbasierte Wiederholfehler;
  kalkulatorischer Nutzenrechner.
- Vollständige JSON-Sicherung enthält auch Produktionseinträge.
- Anlagenbezeichnungen frei eingeben; vorgeschlagen MBGL, FAL, EMO, PL2, AFA.
- KVP-Abschluss erst in Phase Act mit Ziel, Wirksamkeitsnachweis und Standard.
- Bestätigte Ursache braucht Nachweis, Versuchsfreigabe Ergebnis,
  Rückfalllösung und Freigabereferenz.

GRENZEN UND PRÜFSTATUS
OEE-Eingaben manuell, ein Datensatz pro Linie/Datum/Schicht; keine SPS-Anbindung.
Qualität über mehrere Zykluszeiten idealzeitgewichtet; OEE entspricht Summe
idealer Gutstückzeiten / Summe geplanter Produktionszeiten. Keine automatische
Schätzung aus Störungszeiten. Pareto gruppiert gleichlautende Titel (nach
Normalisierung von Leerzeichen/Großschreibung), keine KI-Semantik.
Stillstandszeiten können überlappen; die Summe ist keine automatische OEE.
Keine echten MTBF/MTTR ohne vollständige Betriebs- und Reparaturzeitdaten.
Kein Bild-Upload, keine native iOS-App und keine automatische Prozessfreigabe.
Wartungsdatum und Intervall berechnen den nächsten Termin; keine externe
Push-Nachricht. Aufgaben/Apple-Kalender-Export wie bisher.
Syntaxprüfung aller drei JS-Dateien und isolierte Node-Logiktests bestanden:
Migration, OEE gültig/ungültig/Nullproduktion, OEE-Dubletten, KVP-Abschluss,
Ursachennachweis, Stichprobe, Speichern, Sicherungs-Roundtrip, Fehlergruppierung.
Browser-Integrationstest durch die Browser-Richtlinie der Testumgebung
blockiert. iPhone/Safari, Update via GitHub Pages und Offline-Betrieb müssen
vor produktivem Einsatz auf dem Zielgerät geprüft werden.
