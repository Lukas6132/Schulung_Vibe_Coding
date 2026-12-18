# Event-Planner für Schulungen

## Zweck

Die App hilft mir, Schulungen vorzubereiten und zu organisieren. Ich sehe auf einen Blick, wann und wo die nächste Schulung stattfindet. Für die ausgewählte Schulung sehe ich, wie viele Personen zugesagt haben. Die Liste der Teilnehmenden und die externen Kontakte finde ich direkt bei der jeweiligen Schulung.

## Nutzer

Ich nutze die App allein und pflege alle Angaben selbst.

## Funktionen

### Muss

- **Schulungen verwalten.** Ich kann Schulungen anlegen, bearbeiten und löschen. Für jede Schulung erfasse ich Titel, Datum, Uhrzeit und Ort.
- **Teilnehmende verwalten.** Ich kann pro Schulung Personen hinzufügen, bearbeiten und entfernen. Für jede Person kann ich den Status auf „Offen“, „Zugesagt“ oder „Abgesagt“ setzen. Beim Hinzufügen ist der Status „Offen“ vorausgewählt.
- **Externe Ansprechpartner dokumentieren.** Ich kann pro Schulung mehrere Kontakte hinzufügen, bearbeiten und entfernen. Ich erfasse den Namen und bei Bedarf die Organisation, die E-Mail-Adresse, die Telefonnummer oder eine kurze Notiz.

### Soll

- **Nächste Schulung.** Eine Karte oben auf der Startseite zeigt Titel, Datum, Uhrzeit und Ort der Schulung, die als Nächstes beginnt. Ein Klick öffnet ihre Details.
- **Zusagen auf einen Blick.** Eine zweite Karte zeigt groß, wie viele Personen für die ausgewählte Schulung zugesagt haben, zum Beispiel „8 von 12 zugesagt“. Die Anzeige aktualisiert sich bei der Auswahl einer anderen Schulung und nach jeder Änderung an der Teilnehmendenliste.

### Bewusst nicht enthalten

- Benutzerkonten, gemeinsame Bearbeitung und Zugriff für Teilnehmende.
- Einladungen, Erinnerungen und automatische E-Mails.
- Kalender-Anbindung, Ablaufpläne und Aufgabenlisten.
- Datenaustausch zwischen Geräten sowie Import und Export.

## Daten

| Eintrag | Pflichtangaben | Optionale Angaben |
| --- | --- | --- |
| Schulung | Titel, Datum, Uhrzeit, Ort | |
| Teilnehmende | Name, Status | |
| Externe Ansprechpartner | Name | Organisation, E-Mail-Adresse, Telefonnummer, Notiz |

Teilnehmende und Kontakte gehören jeweils zu einer Schulung. Beim Löschen einer Schulung werden auch die zugehörigen Angaben gelöscht.

## Oberflächen

- **Startseite.** Oben stehen die beiden Karten. Darunter stehen die Schulungsliste und die Schaltfläche „Schulung anlegen“. Jede Schulung lässt sich aus der Liste öffnen. Gibt es keinen kommenden Termin, zeigt die erste Karte „Keine kommende Schulung“. Ist keine Schulung ausgewählt, zeigt die Zusagen-Karte einen Strich.
- **Schulungsdetails.** Die Ansicht zeigt die Termindaten, die Teilnehmenden und die externen Kontakte. Jede Liste hat eine Schaltfläche zum Hinzufügen. Bestehende Einträge lassen sich bearbeiten und entfernen. Vor dem Löschen einer Schulung fragt die App nach einer Bestätigung.
- **Formulare.** Für Schulung, Teilnehmende und Kontakte gibt es jeweils ein kurzes Formular. Fehlt eine Pflichtangabe, markiert die App das Feld und lässt das Formular geöffnet.

## Technik und Grenzen

- Eine kleine Website mit HTML, CSS und JavaScript. Sie verwendet keine externen Bibliotheken und braucht kein eigenes Backend.
- Die App speichert Daten mit `localStorage` im Browser. Sie bleiben beim Neuladen und nach dem Schließen des Browsers erhalten. Sie stehen im selben Browserprofil unter derselben Adresse zur Verfügung. Beim Löschen der Browserdaten gehen sie verloren.
- Die Startzeit richtet sich nach dem Datum, der Uhrzeit und der lokalen Zeitzone des Geräts.
- Passwörter und Schlüssel werden nicht in Dateien gespeichert.
- Formulare, Listen, zwei Karten und lokaler Speicher halten die erste Version klein genug für eine Umsetzungsrunde.

## Abnahmekriterien

1. Eine Schulung lässt sich mit Titel, Datum, Uhrzeit und Ort anlegen und bearbeiten. Bei einem leeren Pflichtfeld zeigt die App einen Hinweis und speichert den Eintrag nicht.
2. Ich kann mehrere Teilnehmende zu einer Schulung hinzufügen, ihre Namen und ihren Status ändern und sie entfernen. Neue Teilnehmende starten mit „Offen“.
3. Ich kann mehrere externe Kontakte zu einer Schulung hinzufügen, ihre Angaben bearbeiten und sie entfernen. Die Kontaktdaten erscheinen nur bei der zugehörigen Schulung.
4. Bei einer vergangenen und zwei zukünftigen Schulungen zeigt die Startseite die zeitlich nächste zukünftige Schulung. Ein Klick auf die Karte öffnet den richtigen Eintrag. Ohne zukünftige Schulung erscheint „Keine kommende Schulung“.
5. Wähle ich in der Liste eine vergangene oder zukünftige Schulung aus, zeigt die Zusagen-Karte die Zahlen für diese Schulung. Bei drei Teilnehmenden mit je einem offenen, zugesagten und abgesagten Status zeigt sie „1 von 3 zugesagt“. Setze ich den offenen Status auf „Zugesagt“, wechselt die Anzeige auf „2 von 3 zugesagt“. Schließe ich die Details, erscheint ein Strich.
6. Nach dem Neuladen sind Schulungen, Teilnehmende, Status und Kontakte weiterhin vorhanden. Lösche ich eine Schulung und bestätige den Vorgang, verschwindet sie samt ihren zugehörigen Einträgen.
