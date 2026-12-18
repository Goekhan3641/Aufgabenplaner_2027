AUFGABENPLANER 2027 – V5.9 | Bilddokumentation & Feinschliff

UPDATE (V5.5–V5.8, gleiches Repository und gleiche App-Adresse)
1. In der laufenden App unter Mehr > App & Sicherung eine externe JSON-Sicherung erstellen, z. B. in Dateien/iCloud Drive. Nicht im öffentlichen GitHub-Repository ablegen!
2. Andere App-Fenster schließen; ZIP entpacken. Die folgenden 13 Laufzeitdateien gemeinsam in das bisherige Repository hochladen (ein Commit):
   index.html, planner-v59.js, planner-v59.css, production-v59.js,
   database-v59.js, performance-v59.js, cockpit-v59.js, cockpit-v59.css,
   sw.js, manifest.webmanifest, icon-180.png, icon-192.png, icon-512.png.
   README, Prüfprotokoll und tests/ sind nur zur Dokumentation/Entwicklung.
3. GitHub-Pages-Veröffentlichung prüfen. In der bestehenden Home-App App & Sicherung > App aktualisieren; Version 5.9 kontrollieren. App nicht deinstallieren, Website-Daten nicht löschen.
4. Datenbankintegrität unter Erweitert & Diagnose prüfen, vorhandene Einträge kontrollieren. Testeintrag mit Foto erstellen, speichern, erneut öffnen und bei ausgeschaltetem Internet prüfen. Test-JSON exportieren und sicher aufbewahren. Wiederherstellung nur mit Testdaten bzw. nach zusätzlicher externer Sicherung prüfen (ersetzt den aktuellen Bestand).

BILDDOKUMENTATION
Bei Schichtbuch, Störungen, Übergaben, Maßnahmen und Produktionseinträgen: Editor öffnen > Bilddokumentation aufklappen > + Bild hinzufügen. Die Bildauswahl wird vom Gerät bereitgestellt. Bildbeschreibung ergänzen, bei Bedarf vergrößern oder entfernen. Erst Speichern schreibt Änderungen dauerhaft. Abbrechen verwirft Änderungen. Bis zu 3 Bilder je Eintrag. Quelldatei höchstens 20 MB, 50 Megapixel. JPEG, PNG, WebP; HEIF/AVIF nur, wenn der Browser das Format decodiert. Bei Lesefehler JPEG/PNG wählen. Die App speichert ausschließlich lokal neu kodierte JPEG-Kopien mit maximal 1600 Pixeln Kantenlänge und 250 KiB pro Bild. Große oder detailreiche Bilder werden stärker verkleinert bzw. bei Überschreiten des Limits abgelehnt. Keine Originaldatei, kein Dokumentenarchiv. Originale bei Bedarf separat sichern. Bilddaten werden nicht hochgeladen oder extern analysiert.

DATENBANK / BACKUP
Unveränderte IndexedDB-Datenbank, unveränderte Objektstores und Speicheradresse. Bilder werden als begrenzte JPEG-Daten-URLs im zugehörigen Datensatz gespeichert; Datensatz und Bilder bilden eine Transaktion. JSON-Sicherungen und Wiederherstellungspunkte enthalten die Bilder (Base64 vergrößert deren Speicherbedarf; lokale Wiederherstellungspunkte können zusätzliche Kopien halten). Externe Sicherungen regelmäßig erstellen; Speicherbelegung beobachten. Ältere JSON-Sicherungen können weiterhin geladen werden. V5.9-JSON ist nicht für ältere App-Versionen vorgesehen. Ein Downgrade nach Speicherung von Fotos ist nicht empfohlen; ältere Versionen verstehen das neue Feld nicht. App-Daten sind nicht verschlüsselt, keine Cloud-Synchronisierung und kein Schutz gegen Geräteverlust ohne externes Backup. Nur betrieblich freigegebene Bilder und Informationen dokumentieren.

OBERFLÄCHE
Aufklappbare Bilddokumentation, optionale Metadaten, weitere Aktionen; fachliche Gruppierung von KVP, 5-Why/6M, FMEA, 8D, SMED und Versuchen. Kompakte Sicherungsseite der V5.8 bleibt erhalten. Keine direkte SPS- oder KI-Anbindung.

TESTGRENZEN
118 automatisierte Prüfungen in Chromium, davon 90 Regression und 28 Bild/Formular. Canvas-Bildverarbeitung im echten Browser, IndexedDB-Testdouble. Echter Safari-/IndexedDB-, HEIC-, Kameraauswahl-, GitHub-Pages- und Offline-Service-Worker-Test offen; Navigation in der Testumgebung blockiert. Keine produktive Freigabe allein aufgrund der Tests.
