# Auswertung Traumteam-Verkaufsmails (Videotraining), Stand 21.11.2026

Quelle: Devine, Ordner „Evergreen Webinar Traumteamprogramm“, Statistik-Panel jeder Mail-Node (von Claude in Chrome ausgelesen).

## Einstieg in die Verkaufsmails
- Workflow **„Webinar_Sales Mails Webinarkit Ads“** (7352039c-…): Trigger = Tag `web_ttp_webinarkit_live_ads` hinzugefügt. Den setzt WebinarKit erst bei **75 % / 100 % Zuschauzeit**. 20 Kontakte gesamt, 3 aktiv.
- Deshalb landen von ca. 95 Ads-Anmeldungen nur ca. 20 in den Verkaufsmails: Nur wer mindestens 75 % geschaut hat, bekommt sie. Alle anderen laufen über die Verpasst-/Replay-Strecke (Replayroom Webinarkit, 237 Kontakte).
- 30 Min nach Einstieg entfernt der Workflow `ttp-sofortbonus` und `web_ttp_webinarkit_live_ads` wieder (Sofortbonus gilt also nur ca. 30 Min).
- Organisch: **„Webinar_Sales Mails Webinarkit“** (6e5d844c-…), 71 Kontakte gesamt. Die Mail-Statistik zeigt aber nur 13 bis 15 Empfänger (Statistik zählt vermutlich erst seit der letzten Änderung am 13.11.).

## Zahlen pro Mail

| Mail | Betreff (Ads) | Ads: Empf. / geöffnet / geklickt | Organisch: Empf. / geöffnet / geklickt |
|---|---|---|---|
| 1 | 💞 Bist du bereit, dass ihr ein echtes Team werdet? | 18 / 35 % / **18 %** | 15 / **93 %** / **33 %** |
| 2 | 💞 Du willst mehr Sicherheit & Verbindung mit deinem Pf… | 17 / 35 % / 0 % | 13 / 54 % / 0 % |
| 3 | 💞 Bin ich überhaupt die Richtige für dieses junge Pferd? | 17 / 29 % / 0 % | 13 / 46 % / 0 % |
| 4 | 💞 {{Vorname}}, hast du noch eine Frage? | 17 / 24 % / 0 % | 13 / 54 % / 0 % |
| 5 | 💞 Du willst es doch auch. | 15 / 27 % / 0 % | 13 / 38 % / 0 % |

Zugestellt jeweils 94 bis 100 %. Käufe aus den Ads: 1 (Steffi, erstattet).

## Befunde
1. **Alle Klicks kommen aus Mail 1.** Mail 2 bis 5 haben bei Ads UND organisch zusammen rund 120 Zustellungen und **null Klicks**. Das ist auffällig, vorher prüfen, ob in Mail 2 bis 5 ein klickbarer Link/Button mit Tracking steckt.
2. **Ads-Leads öffnen deutlich weniger** (24 bis 35 %) als organische (38 bis 93 %). Normal für kalte Kontakte, aber Mail 1 öffnet nur jede Dritte.
3. Öffnungsrate fällt bei Ads von Mail 1 zu Mail 4 ab (35 → 24 %).

## Link-Prüfung Ads-Workflow (21.11.2026, im Devine-Editor angesehen, nichts gespeichert)
| Mail | Links in der Mail | Problem |
|---|---|---|
| 1 | Button „Hier Traumteam werden!“ → **#top** (kein Ziel) · „Hier kannst du ihn direkt herunterladen“ → Google-Drive (Notfall-Guide) | **Kauf-Button ohne Ziel.** Die 18 %/33 % Klicks sind vermutlich nur der Download. |
| 2 | Button „Hier feste klicken!“ → **#top** · P.S. „hier klicken“ → automatehero (Angebot) | **Haupt-Button ohne Ziel.** Außerdem Satz aus dem Gelände-Funnel: „Wie geht’s dir inzwischen mit dem Wissen, wie du entspannt mit deinem Pferd ins Gelände kommst …“ |
| 3 | 3 Links → automatehero (Angebot) | ok |
| 4 | „Link.“ → automatehero · Button „Zum Traumteam-Programm.“ → **#top** · „Hier klicken zum Programm.“ → automatehero | **Haupt-Button ohne Ziel**, Textlinks ok |
| 5 | „Zum Programm.“ + „Die Mutigen klicken hier.“ → automatehero | ok |

⚠️ **Korrektur (Anika, 21.11.):** Die Buttons zeigen laut Anika alle auf die automatehero-Seite. Das „#top“ war vermutlich nur die Anzeige im Editor (Button-Link wird dort anders gespeichert), kein echter Fehler. Befund „Button ohne Ziel“ gilt NICHT. Der Gelände-Satz in Mail 2 bleibt ein echter Fund.

Angebotslink überall: `https://automatehero.io/api/path/RmhYTG85SFNIUVRX/?email={{contact.email}}`. Organischer Workflow nicht einzeln geprüft (gleiche Mails sehr wahrscheinlich kopiert, auch dort Mail 2–5 null Klicks).

## Passen die 20 Personen?
Ja. Laut WebinarKit-Exporten haben bis 21.11. ca. 20 Ads-Anmeldungen mindestens 75 % geschaut (vor den Änderungen 7 von 48, danach 13 von ca. 50). Der Engpass ist die Zuschauzeit, nicht der Workflow.
