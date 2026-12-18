AUFGABENPLANER 2027 – V6.0 | Production Management System

UPDATE (V5.5–V5.9, gleiches Repository und gleiche App-Adresse)
1. In der bisherigen App unter Mehr > App & Sicherung eine externe JSON-Sicherung erstellen. Nicht in GitHub hochladen. Andere App-Fenster schließen.
2. ZIP entpacken. Diese 13 Laufzeitdateien gemeinsam in das bisherige Repository hochladen (ein Commit):
   index.html, planner-v60.js, planner-v60.css, production-v60.js,
   database-v60.js, performance-v60.js, cockpit-v60.js, cockpit-v60.css,
   sw.js, manifest.webmanifest, icon-180.png, icon-192.png, icon-512.png.
   PDF-Anleitung, README, Prüfprotokoll und tests/ sind lokal zu behalten und keine Laufzeitdateien.
3. GitHub-Pages-Veröffentlichung prüfen. Bestehende Home-App öffnen, App & Sicherung > App aktualisieren; Version 6.0 kontrollieren. App nicht deinstallieren, Website-Daten nicht löschen.
4. Datenbankintegrität prüfen; vorhandene Einträge und Bilder kontrollieren. Probeeintrag anlegen, neu öffnen und im Offlinebetrieb prüfen. Externe Test-JSON exportieren. Restore nur mit Testdaten bzw. nach zusätzlicher externer Sicherung prüfen (ersetzt den aktuellen Bestand).

NEU: PROZESSPARAMETER & GRENZWERTE
Arbeit > Optimierung > Prozessparameter & Grenzwerte > + Parameterprofil. Anlage, Station, Merkmal (Titel), Variante, Einheit, optional Sollwert, dokumentierten Ist-Einstellwert und eine oder beide Spezifikationsgrenzen eintragen. Freigegeben setzt Vorgabereferenz und mindestens eine numerische Vorgabe voraus. Keine Beispielgrenzen werden als Betriebsdaten angelegt. Profil öffnen > Neue Revision: jede Änderung als neuer Datensatz mit Änderungsgrund. Entwurf lässt vorige Freigabe aktiv; Freigegeben aktiviert neue Revision; Archiviert deaktiviert. Keine direkte Maschinensteuerung. Revisionshistorie ist kein manipulationssicheres Audit-Log.
SPC: Messreihe erfassen übernimmt aktive Vorgabe. Ein Einzelwert je Zeile, Dezimalkomma möglich, Grenzen inklusiv. Profilgebundene Alt-Messreihen behalten ihre Vorgaberevision und können nicht umgebunden werden. Ohne Profil sind manuelle Grenzen möglich. Ohne Grenzen keine Spezifikationsbewertung. Statistische Regelgrenzen sind getrennt von Toleranzen, keine automatische Prozessfreigabe.

WEITERE NEUE FUNKTIONEN
Anlagenakte: technische Datensätze je Anlage, Filter und Originaldatensatz öffnen.
Technischer Bericht: 7/30 Tage bis Enddatum, Filter Anlage, gemeldete Stillstandsminuten und Anzahl, fehlende Zeitangaben, gewichtete OEE aus vorhandenen Schichtdaten, aktuelle offene Maßnahmen, CSV. Stillstandsminuten nicht überschneidungsbereinigt; Rangfolge ist nur Engpassindikator.
Globale Suche: Mehr oder Arbeit > Optimierung, Texte aus Aufgaben, Projekten, Notizen und technischen Einträgen; keine Bildanalyse.
Fehlercode-Bibliothek: eigene Hersteller-/Modell-/Firmware-/Code-Einträge mit Quellen; keine vorinstallierten Herstellerdaten. Geprüfte Codes können im Diagnoseassistenten gefunden werden.
Alle V5.9-Funktionen und kompakte Sicherungsseite bleiben erhalten.

DATENBANK UND TESTGRENZEN
Unveränderte IndexedDB-Datenbankadresse und Objektstores. Neue Arten im vorhandenen Produktionsdatenspeicher; Parameterrevisionen, SPC-Snapshots und Fehlercodes sind Teil der vollständigen JSON-Sicherung. Kein Downgrade mit V6.0-Daten. Keine App-Verschlüsselung, kein Mehrbenutzerbetrieb, keine Cloud-Synchronisierung, keine SPS-/Roboteranbindung. Nur betrieblich freigegebene Informationen und Bilder erfassen.
149 automatisierte Prüfungen in Chromium mit simuliertem IndexedDB-Backend (118 Regression, 31 V6.0). Tatsächlicher Safari-/IndexedDB-, HEIC-/Kamera-, Offline-Service-Worker- und GitHub-Pages-Update-Test offen. Kein Nachweis einer vollständigen Produktionsfreigabe. Die beigefügte PDF-Anleitung enthält alle Bedienbereiche mit synthetischen Testbeispielen.
