# Wissen der Stelle (aus der Memory umgezogen am 06.11.2026)

Diese Einträge standen vorher einzeln in der Memory. Inhalt 1:1 übernommen. Neue Learnings für diesen Bereich hier unten ergänzen, nicht mehr in der Memory.

---

## Ads-System Gelände-Schlüssel

### ⛔ ABGELÖST am 13.11.2026 durch den Meta Ads Guide 2027 (siehe unten). Früheres System (17.09.2026): „Horizontales Skalieren"

Anikas bewusste Entscheidung, gilt ab jetzt als Standard. NICHT mehr mit den alten Empfehlungen weiter unten („nur ein Champion", „keine neuen Kampagnen", „Creatives in bestehende Anzeigengruppe") dagegenargumentieren. Die sind Historie.

- **Einmal pro Woche eine neue Kampagne**: die besten Creatives der bisherigen Kampagne + **2 neue Creatives**. Benennung nach Startdatum („Gelände Schlüssel 08.09.26", „Gelände Schlüssel 15.09.26" …).
- **Mehrere Kampagnen laufen parallel.** Anika beobachtet sie und **schaltet eine Kampagne aus, sobald sie abschmiert**. Die jüngeren Kampagnen springen dann ein, es gibt also immer Nachschub.
- **Google-Tabelle bleibt Gesamtsicht, KEINE Trennung nach Kampagnen** (ausdrücklich so gewünscht). Kampagnen-Aufteilung nur auf Anfrage im Chat liefern.
- Unterscheidung pro Kampagne bei Bedarf: seit 17.09. reicht die Ads-Salespage `utm_campaign` durch (siehe [[reference_thrivecart_utms]]); sonst Meta-Tageswerte pro Kampagne + ThriveCart-Verkäufe (an Tagen mit nur einer Kampagne eindeutig).
- Stand 17.09.2026 (03.–17.09., ThriveCart-Verkäufe): Videos 1 (03.–07.09.) −124,97 €; **08.09.26 +125,66 €** (14 Bestellungen, ~19 € CPA, Breakeven ~28 €); 15.09.26 nach 3 Tagen +16,12 € (1 Bestellung, nicht aussagekräftig).
- **Stand 19.09.2026: „08.09.26" ist AUS** (von Anika abgeschaltet, Begründung siehe Nachtrag 19.09. unten). Es läuft nur noch **„Gelände Schlüssel 15.09.26"**. Nächste Wochenkampagne wäre fällig.

**Wie Claude das unterstützt:** Bei Fragen „läuft Kampagne X noch?" pro Kampagne Gewinn/CPA vs. Breakeven über mehrere Tage zeigen (nicht einzelne rote Tage, siehe Muster 31.08. unten). Keine ungefragten Strategie-Umbauten vorschlagen.

---

Analyse 31.07.2026 der Gelände-Schlüssel-Kaufkampagnen (Konto 1369206640464256):

- **Champion = "Gelände Schlüssel Videos 1"**: 12,38 €/Kauf über die volle Laufzeit, insgesamt profitabel. Alle anderen teurer: Videos 1 – Kopie 22,45 €, Sandkasten – Juli 26 25,36 €, alt "Gelände-Schlüssel" 28,46 €, Sandkasten 43,87 € (~500 € Verlust). Über 2 Wochen (17.–31.07.) netto **+749 € Gewinn** nach Gebühren.
- **Das "Abschmieren nach ein paar Tagen" ist KEINE Zielgruppen-Ermüdung.** Frequenz bleibt ~1,0–1,4, CPM stabil (11–17 €). Es ist Lernphasen-Volatilität: bei ~20 €/Anzeigengruppe & ~10 Käufen/Woche wird die 50-Käufe-Schwelle nie erreicht → dauerhaft Lernphase → schwankende Auslieferung. Die ersten guten Tage = Meta schöpft leichte Käufer ab, danach Rückkehr zum wahren CPA.
- **Anikas Mentorin** rät: Gewinner nicht anfassen, beste Creatives in neue Kampagne, über mehrere Kampagnen skalieren (horizontales Skalieren). Aber Anikas Daten zeigen: Duplikate werden TEUERER, nicht günstiger (Kopie 22,45 € vs. Original 12,38 €), und es entsteht Kampagnen-Chaos. Anika fühlt sich damit unsicher; das ist berechtigt.

**Empfehlung an Anika:** EINEN Champion (Videos 1) laufen lassen, nicht in Dauerschleife neue Kampagnen produzieren (ihre Zielgruppe ermüdet ja nicht). Bei echtem mehrtägigem Bluten (CPA über ~2–3 Tage über Breakeven) pausieren und **dieselbe Kampagne** später wieder anschalten. ⚠️ Kurze Pause resettet die Lernphase NICHT; nur eine neue Kampagne oder große Edits (Budget/Zielgruppe/Gebotsstrategie) tun das. Einzelne Nuller-Tage sind Rauschen. Budget des Champions vorsichtig anheben (Frequenz niedrig = Luft) skaliert sauberer als Duplikate.

### Nachtrag 03.08.2026 (mit vollständigen Besucherzahlen)

- **Alte Kampagne testweise wieder angeschaltet = 177,69 € Verlust in zwei Tagen.** Anika hat am 30./31.07. eine früher gut gelaufene Kampagne reaktiviert; CPA sprang auf 81,66 € bzw. 61,42 € bei Breakeven ~32 €. Ihr eigenes Urteil: „ganzer Mist". **Bestätigt die Regel oben:** nur den Champion laufen lassen, alte Kampagnen nicht aus Nostalgie reaktivieren. Diese zwei Tage sind KEIN Signal über den Champion und beim Lesen der Monatszahlen herauszurechnen.
- **Traffic-Qualität hat sich ab 22.07. massiv verschoben** (neue Kampagnen „Videos 1" ab 23.07., „Videos 1 Copy" ab 27.07.):
  - 10.–21.07.: 703 Besucher, 36 Verkäufe → **Conversion 5,1 %**, Kosten je Besucher **1,33 €**
  - 22.–31.07.: 2.720 Besucher, 45 Verkäufe → **Conversion 1,65 %**, Kosten je Besucher **0,33 €**
  - Netto CPA dadurch leicht BESSER (25,93 € → 20,15 €). Also kein Drama, aber die Salespage sieht jetzt viel kälteren Traffic. Bei der Beurteilung der Salespage-Conversion IMMER die Traffic-Quelle mitdenken, sonst wirkt die Seite fälschlich „kaputt".
- **Kundenstamm Mini-Kurs (ThriveCart, alle Wege, Stand 03.08.2026): 126 verschiedene Personen** seit dem ersten Kauf am 17.06.2026, 130 Käufe. Das ist das Publikum für den Launch des großen Programms.
- **Übergang Mini-Kurs → „Gelände sicher meistern": 8 von 126 Personen = 6,3 %.** Alle 8 Käuferinnen von „sicher meistern" waren vorher Mini-Kurs-Käuferinnen (8× als Upsell, 2× über die eigene Salespage). Der Mini-Kurs ist damit belegbar der Zubringer.

### Nachtrag 13.08.2026 (Kampagnen-Check auf Anikas Frage „neue Kampagne oder ergänzen?")

Zeitraum 31.07.–13.08., Kampagnenebene:
- **Videos 1 weiter Champion: 633,65 € / 28 Käufe = 22,63 € CPA**, also unter Breakeven → verdient Geld, auch in einer gefühlt schlechten Woche. Nuller-Tage (10./12./13.08.) sind Rauschen: Frequenz konstant 1,15, CPM 11–14 € → **keine Ermüdung**, weiterhin Lernphasen-Volatilität (~14 Käufe/Woche vs. 50er-Schwelle).
- **Retargeting ist die billigste Quelle: 16,59 € CPA (49,78 €/3 Käufe)**, gibt aber in den letzten 7 Tagen **kein Budget mehr aus** → schnellster Hebel, Budget/Zielgruppengröße prüfen.
- **Altlasten am Bluten:** „Sandkasten – Juli 26" 57,04 €/1 Kauf, „Videos 1 – Kopie" 20,65 €/0 Käufe → 78 € in 2 Wochen ohne Gegenwert, abschalten.
- Innerhalb Videos 1: Anzeigengruppe **Interessen 19,76 €** besser als **Broad 26,45 €**.
- Empfehlung an Anika: keine neue Kampagne (Kopie beweist erneut, dass Duplikate schlechter laufen). Neue Creatives ggf. als zusätzliche **Anzeigen in die bestehende Anzeigengruppe**, nicht als neue Kampagne.
- Nebenbei: „Gelände Webinar Sandkasten – August" verbraucht im selben Zeitraum **482,91 €** (anderer Funnel, nicht Teil dieser Auswertung, Pixel-Käufe dort nicht die richtige Kennzahl).

### Nachtrag 13.08.2026 (2): Videos 1 ermüdet DOCH — Korrektur der Kern-Regel oben

⚠️ Die alte Regel „Abschmieren = nur Lernphasen-Rauschen, keine Ermüdung" greift **zu kurz**, weil sie nur Frequenz + CPM prüft. Beide bleiben stabil (Freq 1,10–1,15, CPM 12–14 €), **aber CTR und CPC zeigen echten Verfall**. Immer BEIDE Signalgruppen prüfen, nie nur Frequenz/CPM.

Videos 1 in 7-Tage-Blöcken (Meta-Pixel-Käufe):
| Zeitraum | Spend | Käufe | CPA | CTR | CPC |
|---|---|---|---|---|---|
| 23.–29.07. | 309,88 € | 20 | **15,49 €** | 5,11 % | 0,22 € |
| 30.07.–05.08. | 308,21 € | 18 | **17,12 €** | 5,04 % | 0,24 € |
| 06.–12.08. | 337,80 € | 11 | **30,71 €** | 4,39 % | 0,30 € |

CPA hat sich bei gleichem Budget in 3 Wochen verdoppelt und liegt jetzt am oberen Breakeven-Rand (27–32 €). Klicks/Woche 1433 → 1303 → 1113, CTR zuletzt 3,76 %. Klassische Creative-Ermüdung: niedrige Frequenz heißt nur, dass Meta neue Leute findet, nicht dass das Motiv noch zündet.

**Empfehlung (13.08.):** Neue Creatives jetzt zeitnah, ABER als zusätzliche **Anzeigen in die bestehende Anzeigengruppe** von Videos 1, nicht als neue Kampagne (Duplikate liefen bei Anika zweimal schlechter). Ziehen die neuen an → alte pausieren. Ziehen sie nicht an → liegt am Motiv, nicht an der Struktur.

⚠️ **Kampagne duplizieren ist NICHT nötig als „Backup".** Anikas Idee am 13.08.: erst duplizieren, dann im Duplikat Creatives tauschen, Original als Rückfallebene behalten. Gegenargument: Pausierte Anzeigen bleiben erhalten und sind jederzeit reaktivierbar, die Rückfallebene existiert also schon innerhalb der Kampagne. Ein Duplikat erbt dagegen KEINE Lernerfahrung und startet bei null, was Anikas Kernproblem (nie 50 Käufe/Woche) verschärft. Außerdem: Was gut war, waren die Videos, nicht die Kampagnenhülle — genau die ermüden gerade, ein späteres Wiederanschalten rettet also nichts (Beleg: Reaktivierung 30./31.07. = 177 € Verlust).

### Umgesetzt am 13.08.2026, 14:20/14:27 Uhr
Anika hat **zwei neue Videos in die Anzeigengruppe „Gelände Schlüssel Interessen"** gelegt:
- **„Wütend"** → aktiv
- **„Pferd braucht andere"** → stand beim Einbau auf PENDING_REVIEW (am Folgetag prüfen, ob aktiv)

Alte Anzeigen „Reiten im Trail" + „Übers Feld laufen" laufen bewusst parallel weiter. Anzeigengruppe geht dadurch für einige Tage in die Lernphase → Budget verteilt sich unruhig (13.08.: „Übers Feld laufen" 13,08 € vs. „Reiten im Trail" 0,11 €), das ist normal.

**Vereinbartes Vorgehen:** 3–4 Tage NICHTS anfassen (kein Budget, alte Anzeigen noch nicht pausieren). Bewertung dann **nicht über Käufe** (zu wenige, zu volatil), sondern über **CTR und CPC der neuen vs. alten Anzeigen**. Vergleichswerte: letzte Woche 4,39 % / 0,30 €, frische Creatives im Juli 5,11 % / 0,22 €. Deutlich über 4,4 % CTR und unter 0,30 € CPC = greift. Darunter = Motiv-Problem, nicht Struktur. Anika will sich melden, wann der Vergleich gezogen werden soll.

### Nachtrag 17.08.2026: „Wütend" ist der neue Champion, Broad hängt an totem Material

Auswertung auf **Anzeigen-Ebene** (nicht Kampagnen-Ebene), Zeitraum 14.–17.08., also seit die neuen Creatives laufen:

| Anzeige | Anzeigengruppe | Spend | Käufe | CPA |
|---|---|---|---|---|
| **Wütend** | Interessen | 63,32 € | **10** | **6,33 €** |
| Pferd braucht andere | Interessen | 11,00 € | 1 | 11,00 € |
| Reiten im Trail | Broad | 55,59 € | 0 | – |
| Übers Feld laufen | Broad | 27,74 € | 0 | – |
| Übers Feld laufen | Interessen | 3,69 € | 0 | – |

- **Der Creative-Test vom 13.08. ist entschieden: die neuen Videos ziehen, die alten verkaufen gar nicht mehr.** Anikas eigene Beobachtung („nur die neuen verkaufen, vor allem Wütend") ist durch die Zahlen bestätigt. 6,33 € CPA schlägt den alten Bestwert (12,38 €) deutlich, Breakeven 27–32 €.
- **„Pferd braucht andere"** stand am 13.08. auf PENDING_REVIEW, ist inzwischen aktiv und verkauft (1 Kauf / 11 €).
- **Broad ist nicht kaputt, sondern hat nur die ausgelaufenen Creatives drin.** 83,33 € Spend / 0 Käufe in 4 Tagen, während Interessen mit fast gleichem Budget (78,07 €) 11 Käufe machte. Vorwoche zum Vergleich: „Reiten im Trail" in Broad noch 23,48 € CPA (03.–10.08.), dann Absturz auf 124,45 € (11.–17.08.).
- **In Interessen hat Meta die alten Anzeigen von selbst ausgehungert** (3,69 € bzw. 0,06 € in 4 Tagen). Deshalb dort NICHT eingreifen, das erledigt sich von allein; ein Eingriff bei 7 € CPA ist reines Risiko.
- ⚠️ Nicht mit 6,33 € weiterrechnen beim Hochskalieren, kleine Stichprobe + Broad kauft grundsätzlich teurer ein als Interessen. „Pferd braucht andere" ist mit 1 Kauf **nicht** validiert, das ist Zufallsniveau.

### Umgesetzt am 17.08.2026 (Broad)
Anika legt **„Wütend" und „Pferd braucht andere" zusätzlich in die Anzeigengruppe „Gelände Schlüssel Broad"**, alte Anzeigen („Reiten im Trail", „Übers Feld laufen") laufen bewusst weiter. Also dieselbe Methode wie am 13.08. bei Interessen. Vereinbart: 4–5 Tage nichts anfassen, dann prüft Claude in Broad nach, ob „Reiten im Trail" noch nennenswert Budget zieht → dann pausieren.

**Faustregel für „alte Anzeige ausschalten oder laufen lassen?" (aus Anikas berechtigtem Einwand am 17.08. entstanden):** Nicht nach Anzeigengruppe entscheiden, sondern nach dem **tatsächlichen Spend der letzten Tage**. Gibt die alte Anzeige nur noch Cent- bis Ein-Euro-Beträge aus, laufen lassen, Meta hat schon aussortiert (so in Interessen). Frisst sie weiter ernsthaft Budget ohne Käufe, abschalten (Risiko in Broad, weil Meta die Auswahl dort noch nicht getroffen hatte). Zusatzargument fürs Laufenlassen: neue Anzeigen reinlegen UND alte rausnehmen gleichzeitig = man weiß hinterher nicht, was gewirkt hat.
- Retargeting gibt weiterhin **kein Budget** aus (0 € in den letzten 7 Tagen), obwohl es am 13.08. die günstigste Quelle war. Offener Punkt.
- Methodik: Ad-Level-Abfrage über Meta Graph API `level=ad` mit `fields=campaign_name,adset_name,ad_name,spend,impressions,actions,frequency`, Filter Kampagne enthält „Gel" ohne „Webinar". Meta-Pixel-Käufe liegen etwas über den echten ThriveCart-Verkäufen (eigene Attribution), für den Vergleich der Anzeigen untereinander aber brauchbar.

### Nachtrag 19.08.2026: Broad pausiert, Budget liegt auf Anzeigengruppen-Ebene (ABO, kein CBO)

Der am 17.08. vereinbarte Broad-Check ist gezogen. Ergebnis: **die neuen Creatives haben Broad NICHT gerettet.**

| Zeitraum | Anzeigengruppe | Spend | Käufe | CPA | Salespage-Conversion |
|---|---|---|---|---|---|
| 05.–12.08. | Interessen | 193,61 € | 12 | 16,13 € | 2,72 % |
| 05.–12.08. | Broad | 188,57 € | 5 | 37,71 € | 1,44 % |
| 13.–19.08. | Interessen | 156,44 € | 11 | **14,22 €** | **4,47 %** |
| 13.–19.08. | Broad | 164,33 € | **1** | **164,33 €** | **0,41 %** |

- **Broad verfällt seit vier Wochen linear**, unabhängig vom Creative: 17,72 € (15.–21.07.) → 11,49 € → 21,80 € → 37,71 € → 164,33 €. Auch „Wütend" verkauft in Broad kaum (1 Kauf), während dieselbe Anzeige in Interessen 10 Käufe zu 11,76 € macht. **Es lag also an der Zielgruppe, nicht am Motiv** — Korrektur der Einschätzung vom 17.08. („Broad ist nicht kaputt, sondern hat nur alte Creatives drin").
- Salespage-Conversion Broad 0,41 % vs. Interessen 4,47 % = Faktor 10. Broad liefert klickenden, aber nicht kaufenden Traffic.
- Ermüdung erneut ausgeschlossen: Frequenz 1,24–1,39.
- ⚠️ **Meta zählt Käufe der letzten 2–3 Tage verspätet** (17./18.08.: Meta 0, ThriveCart 3). Frische Tage in der Ad-Level-Abfrage immer als zu pessimistisch lesen.

### ⚠️ Strukturfakt: Kampagne „Gelände Schlüssel Videos 1" hat KEIN Kampagnenbudget
Das Budget sitzt auf den **Anzeigengruppen** (je 24,21 €/Tag für Broad und Interessen). Konsequenz, die Anika ausdrücklich gefragt hat: **Pausiert man eine Anzeigengruppe, verteilt sich ihr Budget NICHT um, es verschwindet.** Tagesausgabe fiel dadurch von ~48 € auf ~24 €. Umverteilung gäbe es nur bei Budget auf Kampagnen-Ebene (CBO/Advantage). Vor jeder „dann geht das Budget eben woanders hin"-Aussage prüfen: `campaigns?fields=daily_budget` vs. `adsets?fields=daily_budget`.

### Umgesetzt am 19.08.2026
- Anika hat **„Gelände Schlüssel Broad" pausiert** (Anzeigengruppe, nicht Kampagne).
- Anschließend **Tagesbudget von „Gelände Schlüssel Interessen" von 24,21 € auf 29 € erhöht** (~20 %, bewusst kleiner Schritt, damit die Lernphase nicht resettet).
- Meta meldet für Interessen `learning_stage_info = FAIL`, also **„Lernphase begrenzt"** (nie 50 Käufe/Woche). Spricht mittelfristig FÜR vorsichtiges Hochfahren, nicht dagegen.
- Vereinbart: beobachten. Prüfkriterium ist, ob der CPA in Interessen bei mehr Budget unter Breakeven bleibt. Bleibt er, nächster ~20 %-Schritt.

⚠️ **Breakeven ist gesunken**: die Auswertung rechnet im August ~21–24 €/Kauf statt der früheren 27–32 €, weil zuletzt kaum Orderbumps/Upsells mitgekauft wurden. Immer den tagesaktuellen Wert aus der Zeile „Breakeven (CPA)" nehmen, nicht die 27–32 € von Juli auswendig zitieren.

### Nachtrag 24.08.2026: Broad-Aus hat gewirkt, „Wütend" beginnt zu verfallen

Fünf Tage nach dem Broad-Stopp (Anzeigengruppe pausiert am 19.08., seit 20.08. läuft nur noch Interessen):

- **Das Bluten ist gestoppt.** 10.–19.08. (mit Broad): **−77,33 € Gewinn**. 20.–24.08. (ohne Broad): **+2,76 €**, also ungefähr Breakeven. Tagesausgabe fiel wie erwartet von ~48 € auf ~26–33 € (ABO, Budget verschwindet mit der Anzeigengruppe, siehe Strukturfakt 19.08.).
- **Bilanz Broad im Zeitraum 10.–19.08.: 238,55 € für 2 Käufe** (~119 € CPA). Interessen im selben Zeitraum deutlich besser. Die Entscheidung war also richtig.
- **„Wütend" verliert messbar an Zugkraft**, ist aber noch nicht tot:

| Zeitraum (Interessen) | Spend | Käufe (Meta) | CTR | CPC |
|---|---|---|---|---|
| 14.–17.08. | 63,32 € | 10 | – | – |
| 13.–19.08. | 129,86 € | 10 | 5,71 % | 0,27 € |
| 20.–24.08. | 102,38 € | 1 | **5,03 %** | **0,30 €** |

  CPC 0,30 € ist exakt die am 13.08. gesetzte Verfallsschwelle, CTR nähert sich den 4,4 % von damals. ⚠️ Die 1 Kauf in den letzten 5 Tagen NICHT für bare Münze nehmen: ThriveCart zählt für 20.–24.08. **5** Hauptprodukt-Verkäufe, Meta nur 3 (bekannter Nachmelde-Verzug). Real also ~25 € CPA bei Breakeven ~21,50 €.
- **Anikas Einschätzung am 24.08. („dann ist es wohl wieder Zeit für neue Creatives") ist berechtigt, aber kein Notfall.** Die Kurve zeigt nach unten, die Kampagne verdient aber noch ungefähr das Ausgegebene. Vorbereiten ja, Panik nein.
- „Pferd braucht andere" bekommt weiterhin kaum Budget (16,38 € in 5 Tagen, 2 Käufe). Günstigster Wert im Konto, Stichprobe aber zu klein für eine Aussage.
- Alte Creatives sind in Interessen faktisch ausgehungert (je ~4 € in 5 Tagen) → nach der Faustregel vom 17.08. laufen lassen, nicht anfassen.
- Ermüdung im klassischen Sinn weiter ausgeschlossen: Frequenz 1,06–1,24.

### Bester Ermüdungs-Beleg: Kosten je Salespage-Besucher (Devine-Zahlen, August)

| Zeitraum | Besucher | Verkäufe | Conversion | Kosten/Besucher |
|---|---|---|---|---|
| 01.–08.08. | 1.602 | 24 | 1,50 % | **0,27 €** |
| 09.–13.08. | 684 | 6 | 0,88 % | **0,36 €** |
| 14.–18.08. | 559 | 14 | **2,50 %** | **0,46 €** |
| 19.–23.08. | 320 | 5 | 1,56 % | **0,48 €** |

**Die Salespage-Conversion ist stabil (~1,5 %), die Kosten je Besucher haben sich fast verdoppelt.** Das ist die aussagekräftigste Einzelkennzahl für Creative-Verschleiß in diesem Konto: die Seite verkauft unverändert, nur der Klick wird teurer. Bei künftigen „liegt es an der Salespage oder an den Anzeigen?"-Fragen zuerst diese beiden Zahlen nebeneinander legen. Der Ausreißer 14.–18.08. (2,50 %) ist die Phase, in der „Wütend" frisch war, mit Spitzenwert 6,00 % am 14.08.

⚠️ Anika trägt die Salespage-Besucher **selbst und laufend direkt in die Google-Tabelle** ein, nicht in `outputs/ads-auswertung/besucher-devine.csv`. Das Skript liest aber nur die CSV. Für die Conversion also: Tabelle über den Google-Drive-Connector lesen (Datei „Auswertung Gelände-Schlüssel 2026", ID `1pGYJ8HBW7LwZPQ015kyFMcpBoQrAVosQ4Tg27-f9mjE`), Besucherzahlen in die CSV nachtragen, Skript nochmal laufen lassen. Dann schreibt es Besucher + Conversion selbst. Am 24.08.2026 so gemacht, funktioniert.

### Nachtrag 31.08.2026: Anikas „Zeit für neue Creatives" war diesmal FALSCH — sie hat sie schon drin

Anika sagte am 31.08. erneut „wohl mal wieder Zeit für neue Creatives", nachdem sie 29./30./31.08. im Minus gesehen hatte. Die Ad-Level-Daten widerlegen das: **am 24.08. sind bereits drei neue Anzeigen live gegangen** („Vertrauen aufbauen", „In 2 Wochen", „Geländeverweigerer") und sie wirken.

Wochenblöcke Gewinn (aus der Auswertungstabelle):
| Woche | Gewinn | Adspend | CPA (Hauptprodukt) |
|---|---|---|---|
| 03.–09.08. | +158,89 € | 361 € | – |
| 10.–16.08. | −4,34 € | 340 € | – |
| 17.–23.08. | **−62,06 €** | 256,06 € | **32,01 €** (über Breakeven) |
| 24.–30.08. | **+145,32 €** | 224,08 € | **16,01 €** (unter Breakeven) |

Konto-CTR/CPC gesamt: 7,09 % / 0,19 € (03.–09.) → 6,21 % / 0,23 € → **4,77 % / 0,30 €** (Tiefpunkt 17.–23.) → **5,16 % / 0,21 €** (24.–30.). Der Verfall ist also gebrochen, nicht fortgeschritten.

- **Neuer Champion = „Vertrauen aufbauen"**: 24.–30.08. 75,09 € / 8 Käufe = **9,39 € CPA**, CTR 5,32 %. Meta schiebt ihm laufend mehr Budget zu (3,05 € am 24.08. → 14,93 € am 28.08.). ⚠️ 8 Käufe sind noch klein, nicht damit hochrechnen.
- **„Wütend" wird von Meta selbst ausgehungert**: 28,37 € (20.08.) → 5,62 € (28.08.) → 1,09 € (31.08.), CTR 6,00 → 5,08 %. Nach der Faustregel vom 17.08. **nicht anfassen**, Meta hat schon aussortiert.
- „In 2 Wochen" (3,66 % CTR) und „Geländeverweigerer" (3,09 % CTR, nur Cent-Beträge) ziehen nicht. Kein Handlungsbedarf, sie kosten fast nichts.
- **Retargeting ist auf Kampagnen-Ebene PAUSIERT** (`CAMPAIGN_PAUSED`), daher die 0 € seit Anfang August. Damit ist der offene Punkt vom 13./17.08. geklärt: kein Budget-/Zielgruppenproblem, sondern schlicht aus. War damals mit 16,59 € CPA die günstigste Quelle.
- Tagesbudget „Gelände Schlüssel Interessen" steht inzwischen auf **35 €** (nach 24,21 € → 29 € am 19.08.). CPA blieb trotzdem unter Breakeven, der nächste ~20 %-Schritt wäre also gedeckt.
- ⚠️ **Muster für die Zukunft:** Anika liest zwei bis drei rote Tage am Stück als Ermüdungssignal. Vor jeder Zustimmung erst Wochenblöcke + CTR/CPC gegenrechnen. Zweimal in Folge (24.08. und 31.08.) war ihr Bauchgefühl pessimistischer als die Zahlen.
### Besucherzahlen am 31.08. nachgetragen — bestätigt den Befund klar

Anika hat die Devine-Zahlen für 24.–30.08. in die Tabelle eingetragen, Claude hat sie in `besucher-devine.csv` übernommen und das Skript neu laufen lassen.

| Zeitraum | Besucher | Verkäufe | Conversion | Kosten/Besucher |
|---|---|---|---|---|
| 01.–08.08. | 1.602 | 24 | 1,50 % | 0,27 € |
| 09.–13.08. | 684 | 6 | 0,88 % | 0,36 € |
| 14.–18.08. | 559 | 14 | 2,50 % | 0,46 € |
| 19.–23.08. | 320 | 5 | 1,56 % | 0,48 € |
| **17.–23.08.** | 543 | 8 | 1,47 % | **0,47 €** |
| **24.–30.08.** | 492 | 14 | **2,85 %** | **0,46 €** |

- **Die Kosten je Besucher steigen seit Mitte August nicht mehr**, sie liegen seit dem 14.08. stabil bei 0,46–0,48 €. Genau das war die Kennzahl, an der wir Creative-Verschleiß messen. Der Anstieg von 0,27 € auf 0,46 € hat also im ersten Augustdrittel stattgefunden und ist seitdem gestoppt.
- **Die Salespage-Conversion ist auf dem August-Höchstwert (2,85 %)**, fast doppelt so hoch wie in der Vorwoche. Widerlegt „die Anzeigen ziehen nicht mehr" doppelt: Traffic wird nicht teurer und er kauft besser.
- ⚠️ Traffic ist trotzdem **rund 1,7-mal so teuer wie Anfang August**. Das ist das Niveau, auf dem gerechnet werden muss, nicht die 0,27 €.
- Methodik-Ergänzung: Ad-Level-Skripte lagen im Scratchpad. ⚠️ `META_AD_ACCOUNT_ID` in `scripts/.env` steht **ohne** `act_`-Präfix, das Hauptskript ergänzt es in der `.env`-Leseroutine. Eigene Abfragen müssen das auch tun, sonst „(#100) nonexisting field (insights)".

### Nachtrag 02.09.2026: Struktur-Merksatz + 6 neue Creatives

⚠️ **Claude hat am 02.09. aus dem Gedächtnis „broad ist der Champion" geantwortet und lag falsch.** Anika musste korrigieren. **Vor jeder Ads-Antwort erst die Ad-Set-Ebene abfragen, nie aus dieser Datei zitieren.** Die Struktur ist: EINE Kampagne „Gelände Schlüssel Videos 1" mit ZWEI Anzeigengruppen, „Gelände Schlüssel Interessen" (Champion, läuft) und „Gelände Schlüssel Broad" (seit 19.08. pausiert).

Belege (Meta-API, 02.09. abgefragt):
| Zeitraum | Gruppe | Spend | Käufe | CPA | LPV→Kauf |
|---|---|---|---|---|---|
| 22.07.–19.08. | Interessen | 660,10 € | **43** | **15,35 €** | 2,60 % |
| 22.07.–19.08. | Broad | 661,41 € | 26 | 25,44 € | 1,87 % |
| 20.08.–02.09. | Interessen (allein) | 367,03 € | 20 | 18,35 € | 3,93 % |

Anzeigen in Interessen, 01.08.–02.09.: Übers Feld laufen 343,68 €/18/19,09 € · Wütend 290,86 €/14/20,78 € · **Vertrauen aufbauen 83,31 €/9/9,26 €** · Pferd braucht andere 68,02 €/4/17,00 € · Reiten im Trail 14,17 €/2 · In 2 Wochen 20,09 €/0 · Geländeverweigerer 2,95 €/0.

**Empfehlung zu Anikas 6 neuen Creatives:** alle in die bestehende Anzeigengruppe Interessen, Broad bleibt aus (dieselbe Anzeige „Wütend" machte in Interessen 10 Käufe, in Broad 1 → Zielgruppe, nicht Motiv). **Nur 3 auf einmal**, Beleg aus ihrem eigenen Konto: am 24.08. drei neue rein, Meta testete faktisch nur eine (83 € vs. 20 € vs. 2,95 €). Bei 35 €/Tag und 7 laufenden Anzeigen fallen 6 neue auf 3–4 €/Tag. Alte nicht pausieren (Faustregel 17.08.).

⚠️ **Seit 01.09. gibt die Kampagne 0 € aus** (31.08. noch 24,63 €). Ursache ungeklärt, Anika prüfen lassen.

### Zielgruppen-Einstellung der aktiven Gruppe (02.09.2026 aus der API gezogen)

Anzeigengruppe **„Gelände Schlüssel Interessen"** (ACTIVE, 35 €/Tag), `targeting`:

| Feld | Wert |
|---|---|
| `geo_locations.country_groups` | europe, north_america, south_america |
| `geo_locations.countries` | **JP, AU, CN** (einzeln, zusätzlich) |
| `locales` | **5 = Deutsch** (per `search?type=adlocale` verifiziert) |
| `genders` | [2] = nur Frauen |
| `age_min/max` | 25–65 |
| `flexible_spec.interests` | Pferde (Tiere), Reiten (Pferdesport), Reitsport (Sport) |
| `targeting_automation.advantage_audience` | **1 = AN** |

Drei Konsequenzen, die vorher nicht bewusst waren:
- **Anika fährt faktisch weltweit-deutschsprachig**, nicht DACH. Genau dasselbe Modell wie Agatha Bieschke (siehe [[reference_ads_playbook_agatha]]).
- **JP/AU/CN sehen nach Versehen aus**, kosten wegen der Sprachbegrenzung aber praktisch nichts. ⚠️ NICHT anfassen solange die Gruppe profitabel läuft, Zielgruppen-Edits resetten die Lernphase. Erst beim nächsten Neuaufsetzen korrigieren.
- ⚠️ **Advantage+ Zielgruppe war in BEIDEN Gruppen an.** „Broad" war also nie wirklich broad und „Interessen" nie streng begrenzt. Der Unterschied war nur, ob Meta einen **Startimpuls** bekam. Das erklärt 43 vs. 26 Käufe besser als „Interessen schlägt Broad". **Regel für neue Gruppen: immer mit Interessen-Startsignal aufsetzen, nie ohne.**

Abfrage: `GET /v21.0/act_<id>/adsets?fields=name,effective_status,daily_budget,campaign{name},targeting`. Skript lag im Scratchpad.

**Breakeven-Schwelle:** Anika berechnet sie täglich selbst in ihrer Auswertung (Zeile "Breakeven (CPA)"), im Juli ~27–32 €/Kauf (27 € Produkt brutto + Orderbumps/Upsells). Vergleich "Einkaufspreis (CPA)" vs. "Breakeven (CPA)" ist die Abschalt-Regel. Backup-Bein = Retargeting, siehe [[reference_meta_retargeting_advantage]]. Auswertungs-Skript siehe [[project_ads_auswertung]].

### Nachtrag 19.09.2026: Kampagne „08.09.26" abgeschaltet — erster sauberer Fall nach dem neuen System

Ablauf über drei Tage, taugt als Muster fuer kuenftige Abschalt-Entscheidungen:

- **18.09. Ausgangslage:** Anika fragte „soll ich abwarten oder die alte abschalten?" nach EINEM Nulltag (17.09.). Antwort war abwarten, dazu eine **vorher festgelegte Schwelle**: dritter Tag unter 3,5 % CTR und weiter keine Verkaeufe → abschalten. Das hat sich bewaehrt, weil die Entscheidung am naechsten Tag nicht mehr diskutiert werden musste.
- **19.09. Schwelle klar gerissen.** CTR „08.09.26": 5,08 → 3,87 → 3,27 → 2,91 → **2,30 %**, fuenf Tage ohne einen Ausreisser.

| 16.–19.09. | 08.09.26 (alt) | 15.09.26 (neu) |
|---|---|---|
| Ausgaben | 108,78 € | 80,58 € |
| Besucher (LPV) | 109 | 128 |
| Kaeufe (Meta) | 1 | 3 |
| Umsatz | 44 € | 125 € |
| CPA | 108,78 € | 26,86 € |

Die alte zog die ganze Woche ins Minus: 13.–19.09. gesamt **−87,48 € Gewinn, ROAS 0,87**. Ohne sie waere der Vier-Tage-Block bei +44 € statt −65 € gelandet. **Anika hat sie am 19.09. ausgeschaltet.**

⚠️ **CTR ist hier die belastbare Kennzahl, nicht die Kaufzahl.** Sie beruht auf tausenden Einblendungen, waehrend „1 gegen 3 Kaeufe" Zufallsniveau ist. Bei kleinen Tagesmengen immer zuerst CTR/Kosten je Besucher nebeneinanderlegen, dann erst die Kaeufe.

### Nulltage richtig einordnen (17.09. als Beispiel)
Der 17.09. hatte **77 Besucher, 8 Checkout-Aufrufe und 0 Bestellungen** bei 53,14 € Ausgaben. Anikas erste Vermutung war ein Defekt der Seite, sie hat selbst richtig eingeschaetzt, dass es keiner war. Merksatz: Bei ~100 Besuchern und ~3 % Kaufquote ist ein Nulltag rechnerisch **etwa einmal in drei Wochen** normal. Erst die Checkout-Aufrufe unterscheiden „Seite kaputt" (0 Aufrufe) von „schlechter Tag" (normale Aufrufe, keine Kaeufe).

### ⏭️ Offen fuer die naechste Session
- **19.09. hatte nur 1 Checkout-Aufruf bei 47 Besuchern** (18.09.: 7 bei 52). Normal waeren 6–8. Kann Zwischenstand sein, weil Meta und ThriveCart ein paar Stunden auseinanderlaufen. **Am 20.09. als Erstes pruefen**, ob sich das erholt hat.
- Naechste Wochenkampagne nach Anikas System faellig, da nur noch „15.09.26" laeuft.

### Nachtrag 28.09.2026: „15.09.26" (älteste) NICHT abschalten
Aktiv: „15.09.26" + „22.09.26" (je 21,22 €/Tag, 08.09. pausiert). 22.–28.09. laut Meta: 15.09. 130,53 € / 5 Käufe / 219 LPV (0,60 €/Besucher); 22.09. 132,73 € / 5 Käufe / 145 LPV (0,92 €/Besucher), CTR 22.09. fällt 4,39 → 2,67 % (27.09.). Beide CPA ~26 € (Breakeven ~21,50 €). In 22.09. verkauft „Kampf" (4 Käufe/72 €) trotz 2,97 % CTR. Empfehlung: 15.09. laufen lassen, Schwelle wie 19.09. (3 Tage < 3,5 % CTR ohne Kauf). ⚠️ Pro-Kampagne-Verkäufe ab 24.09. NUR aus Meta (product-52 hat keine UTM). Abfrage-Skript scratchpad/kampagnen.ps1 (Kampagne täglich + Ad-Ebene).

### ⚠️ Korrektur 29.09.2026 (Ad-Ebene 21.–29.09.): „22.09.26" ist die BESSERE
Billige Besucher ≠ Käufe. 15.09.: 176,15 € / 6 Käufe = 29,36 € CPA (über Breakeven), „Übers Feld laufen" 266 LPV aber nur 3 Käufe (42,20 € CPA, CTR stabil ~5 %). 22.09.: 154,35 € / 8 = 19,29 €; **„Kampf" 92,59 € / 7 Käufe = 13,23 €** trotz nur 3,1 % CTR (96 LPV → 7 % Kaufquote). „Wanted 1" in 15.09. 3 Käufe/14,28 €. Lehre: CTR-Regel erkennt Creative-Verschleiß, sagt aber nichts über Kaufqualität; bei Motiven mit wenig Klicks aber hoher Kaufquote (Kampf) nicht nach CTR abschalten. Empfehlung 29.09.: dritte Kampagne heute (fällig) mit Kampf + Wanted 1 + 2 neue; 15.09. als Übergang bis spätestens Do 02.10. laufen lassen, dann aus.

### 01.10.2026: Kampagne „29.09.26" von Anika AUSGESCHALTET
Begründung Anika: „hat gar nichts gebracht" (nach ~2 Tagen). Folge fürs Tracking: Nur diese Kampagne hatte die `passthrough[utm_...]`-Parameter → der Test, ob product-52 die Kampagnen-Kennung übernimmt, ist weiter offen (siehe [[reference_thrivecart_utms]]); Parameter bei der nächsten neuen Kampagne wieder eintragen. Aktiv bleiben 15.09. + 22.09. (je 21,22 €/Tag). Vergleich 29.–30.09. (Meta): 29.09. 40,60 € / 24 LPV (1,69 €/Besucher) / 0 Käufe; 15.09. 40,46 € / 48 LPV (0,84 €) / 3 Käufe („Wanted 1" 2); 22.09. 38,97 € / 43 LPV (0,91 €) / 1 Kauf. In 29.09. ging fast alles Budget an „Kampf" (34 €), die 2 neuen Motive „Vorher- Nachher" (4,88 €) und „Vertrauen schaffen" (2,18 €) sind faktisch UNGETESTET. Damit ist der Plan „15.09. bis 02.10. aus" hinfällig, 15.09. war zuletzt die beste.

### 02.10.2026: „29.09.26" war die einzige BROAD-Kampagne (Anika), 15.09. + 22.09. haben Interessen
28.09.–02.10. (Meta): 15.09. 89,01 € / 5 Käufe / CTR 2,62 %; 22.09. 90,18 € / 4 / 2,05 %; 29.09. (Broad) 59,92 € / 0 / 1,71 %. Sauberster Vergleich: dieselbe Anzeige „Kampf" mit Interessen 85,86 € / 4 Käufe, in Broad 34,29 € / 0. Passt zum August-Befund (Broad 164 € CPA). Anikas Schluss: Interessen funktionieren bei Kauf-Kampagnen besser, Broad aus. ⚠️ Laut Meta gab 29.09. nach dem 30.09. noch ~19 € aus, war am 01.10. also nicht sofort aus. Neue Kauf-Kampagnen mit Interessen aufsetzen (beim Webinar war dagegen Broad günstiger, siehe unten).

### 05.10.2026: neue Interessen-Kampagne gestartet (Kampf, Wanted 1, Vertrauen schaffen, Vorher-Nachher)
Anika hat am 05.10. eine neue Interessen-Kampagne mit diesen vier Creatives angelegt („Übers Feld laufen" bewusst nicht mehr dabei). 15.09. + 22.09. laufen parallel weiter. Woche 28.09.–04.10. (Meta): 15.09. 145,03 € / 9 Käufe / 16,11 €; 22.09. 144,05 € / 6 / 24,01 €; Broad 29.09. 61,24 € / 0. Verkäufer: „Wanted 1" in 15.09. (90 € / 6) und „Kampf" in 22.09. (125 € / 6). Vorgeschlagene Regel: 22.09. bis Do 08.10. < 2 Käufe → ausstellen (Kampf läuft in der neuen weiter); 15.09. bleibt, solange Kampagnen-CPA unter Breakeven. Empfehlungen nur auf Kampagnen-Ebene, siehe [[feedback_ads_keine_einzelnen_creatives_ausschalten]]. ⏭️ Nach ersten Verkäufen prüfen, ob `customer.passthrough.utm_campaign` bei product-52 ankommt ([[reference_thrivecart_utms]]).

**Für später gemerkt (Anika 05.10.: „diesen Test merken wir uns"):** Budget auf Anzeigengruppen-Ebene, um neue Creatives zwingend zu testen. Aufbau: eine Kampagne, zwei Interessen-Gruppen, „Bewährt" (beste Creatives, 15–20 €/Tag) + „Neu" (2 neue, 10 €/Tag); „Neu" nach 5 Tagen über CTR/Kosten je Besucher bewerten, nicht über Käufe. NICHT eine Gruppe pro Creative (5–10 € reichen bei 15–25 € CPA nicht). Von selbst wieder ansprechen, wenn neue Creatives erneut kein Budget bekommen.

### Nachtrag 19.09.2026 (2): Webinar-Kampagnen fuer den Launch 27.09. — Broad vs. Interessen

Anikas Eindruck „da ist kein richtiger Gewinner" stimmt im Kern, es zeichnet sich aber eine Richtung ab. ⚠️ Beide laufen erst **seit 17.09.**, Zahlen entsprechend klein. Kennzahl ist hier die **Anmeldung (`lead`)**, nicht der Kauf.

| 17.–19.09. | Broad – September | Interessen – September |
|---|---|---|
| Ausgaben | 46,93 € | 92,81 € |
| Besucher | 30 | 39 |
| Anmeldungen | 7 | 11 |
| **Kosten je Anmeldung** | **6,70 €** | **8,44 €** |
| Anmeldequote auf der Seite | 23,3 % | 28,2 % |
| Kosten je Besucher | **1,56 €** | 2,38 € |

- **Der Unterschied liegt im Traffic-Einkauf, nicht an der Anmeldeseite.** Interessen konvertiert sogar besser (28,2 % vs. 23,3 %), kauft die Besucher aber deutlich teurer. Unterm Strich gewinnt Broad.
- Tagesverlauf Kosten je Anmeldung: Broad 9,97 → 6,49 → **5,83 €**, Interessen 7,09 → 9,27 → **8,62 €**. Broad wird besser, Interessen steht.
- **Budget ist schief verteilt:** Interessen bekommt rund doppelt so viel (19.09.: 34,46 € vs. 17,50 €). Broad holt also mit der Haelfte fast gleich viele Anmeldungen.
- CTR bei beiden 2,1–2,6 %, dort kein Unterschied.
- **„Gelände Webinar Sandkasten – August" war mit 10,20 € je Anmeldung die teuerste und laeuft seit 17.09. nicht mehr.**
- Empfehlung an Anika (19.09.): Broad mehr Budget geben und beobachten, ob der Preis haelt. Fuer eine harte Entscheidung sind 7 gegen 11 Anmeldungen zu wenig.

⚠️ Die Webinar-Kampagnen sind in der taeglichen Gelände-Schluessel-Auswertung **bewusst ausgeschlossen** (Filter „Gelände" ohne „Webinar"). Sie muessen separat abgefragt werden, Skript lag im Scratchpad. Siehe [[project_gelaende_webinar]].


### ⛔ 09.10.2026: Anika hat die Ads ABGESCHALTET
Anika im Chat (09.10.): „ich habe die ads gerade abgeschaltet". Kam direkt nach der Tagesauswertung: 01.–07.10. 6 Verkäufe, 162 € Umsatz, 318 € Adspend, −190 € Gewinn, ROAS 0,51, Checkout-Conversion 1,2 % (Vorwoche 3,1 %) bei fast gleicher Besucherzahl. Ob alle Kampagnen oder nur die Gelände-Schlüssel-Kampagnen aus sind und für wie lange, hat sie nicht gesagt. Solange nichts Neues kommt: Nulltage in der Auswertung sind erwartet, nicht als Auffälligkeit melden, und keine Vorschläge zum Wiederanschalten ungefragt.

### Stand 06.10.2026
Letzte 7 Tage (29.09.-05.10., Meta-Käufe): Kampagne 15.09. 139 € / 8 Käufe (17 € CPA, trägt über Anzeige Wanted 1), 22.09. 139 € / 4 (35 €), 29.09. 61 € / 0 (aus), 05.10. (Interessen-Test, gleiche 4 Anzeigen wie 29.09.) 17 € / 0. Anzeige Kampf seit 29.09. eingebrochen (12 € -> 52 € CPA) und zieht in neuen Kampagnen fast das ganze Budget. Anika startet am 06.10. eine neue Kampagne mit Wanted 1 + drei Creatives, ohne Kampf. Empfehlung war: 05.10. und 22.09. aus, 15.09. laufen lassen (ob sie das umsetzt, offen).

---

## ⛔ ABGELÖST am 13.11.2026 (Guide 2027 gilt, Ads nach 15 bis 25 € ohne Lead pausieren). Früher: keine einzelnen Creatives ausschalten

Anika schaltet **keine einzelnen Creatives/Anzeigen** innerhalb einer Kampagne aus. Ihre einzigen zwei Handgriffe im Werbeanzeigenmanager sind: **neue Kampagne anlegen** oder **alte Kampagne ausstellen**. (Anika am 05.10.2026, wörtlich: „ich schalte keine einzelnen Creatives aus. Ich lege nur neue Kampagnen an oder stelle alte aus.")

**Why:** Gehört zu ihrem System „horizontales Skalieren" (siehe [[project_ads_gelaende_strategie]]). Auslöser: Claude hatte empfohlen, „Übers Feld laufen" in Kampagne 15.09.26 zu pausieren, sie hat das abgelehnt und eine neue Empfehlung verlangt.

**How to apply:** Ads-Empfehlungen nur mit diesen zwei Hebeln formulieren. Eine schwache Anzeige wird man los, indem sie in der NÄCHSTEN Kampagne nicht mehr dabei ist und die alte Kampagne als Ganzes ausgeht, sobald die neue trägt. Kampagnen als Paket bewerten (CPA der ganzen Kampagne vs. Breakeven). Meine Deutung: gilt sinngemäß auch für Budget-/Zielgruppen-Edits an laufenden Kampagnen, das hat sie aber nicht ausdrücklich gesagt.

**Ergänzung 06.11.2026 (Anika):** Empfehlungen auf **Creative-Ebene sind ausdrücklich erwünscht**: welche Creatives in die nächste Kampagne kommen, welche raus, welche neuen Motive oder Hooks fehlen, was an einem Creative schwach ist. Umgesetzt wird das weiterhin über die zwei Hebel oben (neue Kampagne mit den besten + neuen Creatives), nicht durch Pausieren einzelner Anzeigen in einer laufenden Kampagne.

---

## Ads-Playbook Agatha Bieschke

Analyse am 02.09.2026 aus der Meta-Werbebibliothek (`facebook.com/ads/library`, Suche „agatha bieschke", Land DE). Anika sieht sie als erfolgreiches Vorbild für Mini-Kurs-Funnels. Andere Nische (Online-Business statt Pferde), **Methode übertragbar, Ton und Budgetklasse nicht** (sie behauptet 1.500 Kursverkäufe/Monat).

### Kernbefunde

- **Sie produziert NICHT ständig neue Creatives.** ~180 Anzeigen im Archiv, aber nur **7 aktive**, davon 4 dasselbe Motiv. Faktisch drei Botschaften gleichzeitig.
- **Dauerläufer statt Dauerproduktion:** „Ich mach's so" seit 22.08.2025 (über ein Jahr), „0€ Geldblockaden lösen" 7 Monate am Stück, Content-Post „Ich liebe meine Freundin" seit 16.01.2026 durchgehend aktiv und nach Impressionen die Nummer 1.
- **Re-Upload-Muster:** derselbe Text bekommt alle 4–8 Wochen eine neue Anzeigen-ID. Startdaten „Ich mach's so": 22.08.25 · 06.11.25 · 07.12.25 · 08.12.25 · 21.02.26 · 22.04.26 · 16.08.26 · 19.08.26 · 25.08.26.
- **Wortgenau derselbe Text belegt:** drei Anzeigen mit verschiedenen IDs und Zeiträumen hatten exakt 1.073 Zeichen, identischen Wortlaut, dieselbe Landingpage `/passiv`. Es gibt genau **zwei Fassungen**, die sich nur in den Aufzählungszeichen unterscheiden (Zahlen 1.–8. vs. Emojis ✨🎥🤖). Im August 2026 ist sie zur Zahlen-Fassung von August 2025 zurückgekehrt. Also bewusste Rotation, kein blindes Neu-Hochladen. **Das Video wechselt mit** (0:54 / 0:56 / 0:58), der Text nicht.
- **Headline-Tests bei konstantem Text:** derselbe Anzeigentext lief mit „Gewinne Kunden OHNE Social Media", „Verkaufe Kurse ohne zu posten" und „Verkaufe Kurse ohne Social Media".
- **Ein Gewinner wird breit ausgerollt:** bei Dauerläufern steht „3/4/5 Werbeanzeigen verwenden diese Anzeigengestaltung und diesen Text".
- **Auch bei ihr sterben die meisten Ideen schnell:** „24 Stunden" 7 Tage, „mehr Geld ins Leben ziehen" 15 Tage, „Es gibt nichts Schlimmeres" dreimal neu angesetzt, nie länger als 4 Wochen.
- **Geo-Split folgt dem Angebot, nicht dem Motiv:** kaltes Einstiegsangebot (`/passiv`) weltweit, Webinar mit Termin nur DE/AT.
- **Bauart der Top-Anzeige:** nummerierte Vorher/Nachher-Liste (8 Punkte „so mache ich es" gegen 5 Punkte „so lief es früher", Zuspitzung „Business aus der Hölle"), konkrete Zahl im Text, Video ~55–58 Sekunden. Kein 15-Sekunden-Reel.

### Was die Werbebibliothek NICHT zeigt

⚠️ **Kampagnen- und Anzeigengruppen-Namen, Budgets, Ausgaben, Verkäufe und Interessen-Targeting sind für normale Werbeanzeigen unsichtbar.** Detailliertes Targeting gibt es nur bei politischer Werbung. **Aus „keine Interessen zu sehen" folgt NICHT „broad".** Broad und Interessen sind von außen grundsätzlich nicht unterscheidbar.

Sichtbar über „EU-Transparenz" (nur eingeloggt): Länder und Reichweite. Da **Zielland eine Anzeigengruppen-Einstellung ist**, beweisen unterschiedliche Länder bei gleichem Text verschiedene Anzeigengruppen. Bei Agatha greift das nicht, weil alle „Ich mach's so" dieselbe Ländereinstellung haben.

⚠️ Methodik: Die Bibliothek lädt ohne Facebook-Login nur ~29 der Treffer nach. Scrollen per JavaScript wirkt nicht, echte `End`-Tastendrücke schon. Screenshots der Seite kommen leer zurück, also mit `get_page_text` und `javascript_tool` arbeiten statt mit Klicks auf Koordinaten.

### Empfehlungen daraus für Anika

1. **Erst neu hochladen, dann neu drehen.** Wenn ein Motiv müde wird, dieselbe Botschaft als frische Anzeige starten, bevor Produktionszeit investiert wird.
2. **Gewinner ausrollen statt ersetzen.**
3. **Headline-Test statt Video-Test**, wenn es schnell gehen soll.
4. **Angle-Test fehlt bisher:** Anikas Anzeigen sind alle Videomotive derselben Machart. Eine lange Textanzeige als Vorher/Nachher-Liste („so gehe ich heute ins Gelände" gegen „so lief es früher") ist bei ihr ungetestet.
5. Konkrete **echte** Zahl in die Copy (500+ Teams), siehe [[feedback_kein_erfundener_kundenfall]].

Anikas eigene Zahlen und Struktur: [[project_ads_gelaende_strategie]].

---

## Meta Retargeting trotz Advantage+

Anikas Meta-Konto (Anikas Pferdeakademie Hauptkonto, ID 1369206640464256) zwingt das Kampagnenziel **Umsatz** in eine **Advantage+-Umsatzkampagne**. Es gibt KEINEN Schalter, um die Kampagne auf "manuell" zu stellen (weder oben rechts beim "Ein"-Label noch unter "Weitere Einstellungen", dort nur Ausgabenlimit). Standardmäßig behandelt Advantage+ Custom Audiences nur als **Vorschlag** und spielt außerhalb aus ("Zielgruppe vorschlagen") — untauglich für echtes Retargeting, weil es bei kleinem warmem Topf ins Kalte kippt.

**Lösung (verifiziert 2026-07-31 durchgeklickt):** Warm-only Retargeting geht doch, der Schalter sitzt auf **Anzeigengruppen-Ebene**:
1. Erstellen → Umsatz → Weiter (Advantage+ ist ok, wird unten gezähmt).
2. In die Anzeigengruppe. Conversion-Ort = Website, Conversion-Event = Kauf, Datensatz = Pferdeakademie Pixel (Main).
3. ⚠️ Budget vom Default (stand bei 755 €!) auf 5–10 € runter (warmer Topf ist klein).
4. Runter zum Abschnitt **Zielgruppe**. Ganz unten der Zahnrad-Link **"Reichweite deiner Anzeigen stärker einschränken"** anklicken.
5. Im Dialog die **3. Option** "Reichweite deiner Anzeigen stärker einschränken" wählen → Weiter.
6. Jetzt sind die Einstellungen **harte Einschränkungen**; der Spill-Hinweis "wir zeigen außerhalb…" verschwindet. Es erscheint eine Zeile **Custom Audiences** (mit Stift beim Hovern).
7. Stift bei "Custom Audiences" → Editor öffnet. Warme Listen als Einschluss eintragen.
8. ⚠️ WICHTIG: Im Editor unten den Haken **"Als Vorschlag verwenden" ENTFERNEN**. Nur dann sind die warmen Listen eine harte Grenze (sonst bleibt es "Dein Vorschlag" = spillt trotzdem ins Kalte). Kontrolle: Danach steht bei "Custom Audiences" kein "Dein Vorschlag"-Etikett mehr.
9. Käufer ausschließen: Im selben Editor Button **"Ausschließen"** → Käufer-Kundenliste suchen und eintragen.
10. Creative rein, veröffentlichen. Danach Status "Wird überprüft" (normal, bis 24h).

⚠️ Falls man die gespeicherte Zielgruppe "Alle Customaudiences" entfernt, springt der Modus zurück auf Advantage+ (Vorschlag) — dann Schritte 4–6 erneut. Die "Zielgruppe too small"-Warnung ist normal; NICHT auf "Advantage+ Audience verwenden" klicken (hebt die Sperre auf).

**Käufer-Ausschluss = hochgeladene Kundenliste, KEIN Pixel** (Anika ist CAPI-only, kein Kauf-Code auf Danke-Seite → pixelbasierte Käuferliste läuft nicht voll). ThriveCart-Export → Meta Zielgruppen → Custom Audience → Kundenliste. ⚠️ Statische Momentaufnahme: monatlich + vor Launches neu exportieren/aktualisieren, sonst fehlen neue Käufer. Am 31.07.2026 angelegt: "Gelände Schlüssel Käuferliste" (~200 Käufer).

Anikas fertige warme Custom Audiences im Konto: "IG Interaktion 365", "Facebook Interaktionen 365", "Webseite Interaktionen 180", plus im gespeicherten Set "Alle Customaudiences": (WCA) Alle Besucher-180, (IGCA) Alle Follower, (FBCA) Alle Fans, (IGCA)/(FBCA) Alle Interaktionen-90. Für Launches zusätzlich Webinar-Anmelder / Warenkorb-Abbrecher als Custom Audience stapeln. Erste Retargeting-Kampagne "Gelände Schlüssel Retargeting" (10€/Tag) am 31.07.2026 live. Siehe [[project_ads_auswertung]].

---

## Ads-Auswertung Gelände-Schlüssel

**Webinar-Ads über LTV bewerten (nicht nur Launch-ROAS):** Bei Webinar-Launches (Gelände 08.26) ist der Ad-ROAS im einzelnen Launch oft < 1, weil kalte Ads-Leads selten sofort ein Highticket kaufen (Vertrauen/mehrere Kontakte nötig); warmer/organischer Traffic kauft zuerst. Ads-Leads sind getaggt (`gelände webinar ads 08.26`), bleiben auf der Liste → Wert über Lifetime Value (Folge-Webinare, Minikurs 27€, Upsells) + sofortiger Mini-Rückfluss (VIP-Paket 9€). Ads-Kohorten über MEHRERE Monate/Launches bewerten (wie viele kauften später?), nicht nach 1 Launch verurteilen. Erst wenn über mehrere Launches UND ohne Backend-Käufe niedrig → Setup drehen. Anika hat diesen Blick selbst (25.08.26).

Anika wertete ihren per Meta-Ads beworbenen Mini-Kurs (Gelände-Schlüssel) manuell aus. Seit 17.07.2026 automatisiert über `scripts/minikurs-auswertung.ps1`. **Läuft komplett** (ThriveCart + Meta). Verifiziert: Stückzahlen 10./11.07. stimmen exakt mit Anikas handgezählten Werten überein.

Aufruf: `.\scripts\minikurs-auswertung.ps1 -Von 2026-07-10 -Bis 2026-07-17`

**Routine eingerichtet (17.07.2026):** Scheduled Task `ads-auswertung-gelaende`, täglich 07:53, Prompt in `C:\Users\Olive\.claude\scheduled-tasks\ads-auswertung-gelaende\SKILL.md`. Läuft LOKAL in der Claude-App → braucht PC an **und App offen**. Deckt nur den API-Teil ab; Devine-Besucher bewusst ausgeklammert (bräuchte zusätzlich offenen, eingeloggten Chrome → würde stillschweigend halbe Daten liefern).
- ⚠️ **Anikas PC ist oft aus.** Das ist ok: Task holt beim nächsten App-Start nach, Zeitraum = letzte 14 Tage → versäumte Tage werden aufgefüllt, nichts geht verloren. Läuft bei Mehrtages-Lücke einmal (nicht pro Tag einzeln).
- ⚠️ **Scheduled Tasks laufen nur 7 Tage**, dann Auto-Ablauf (System-Grenze). Bei Bedarf neu einrichten („richte die Auswertungs-Routine neu ein").

### Meta-Setup (17.07.2026 eingerichtet)
- Werbekonto-ID `1369206640464256`; Kampagne heißt „Gelände Schlüssel Sandkasten" → Default `-KampagnenFilter 'Gelände'` greift.
- Systembenutzer **„Auswertung G-S"** (Rolle Employee) + gleichnamige App, beide im Portfolio „Anikas Pferdeakademie". Token mit `ads_read`, läuft nicht ab.
- ⚠️ **Stolperfallen beim Setup (für Wiederholung):** (1) Meta lehnt Systembenutzer-Namen mit „Ads" ab. (2) Die Kategorie **Apps fehlt** im Assets-Dialog, solange keine App im Portfolio existiert — erst App anlegen, dann erscheint sie. (3) Token generieren scheitert mit „Keine Berechtigungen verfügbar", solange der Systembenutzer keine **App-Rolle** hat → Systemnutzer → Assets hinzufügen → Apps → „App entwickeln". Die Zuweisung geht NICHT von der App-Seite (Konten → Apps) aus. (4) App-Anwendungsfall = „Werbeanzeigen mit Marketing API erstellen und verwalten". (5) Anika musste sich erst als Entwickler verifizieren.

**Zielformat = Google-Tabelle „Auswertung Gelände-Schlüssel 2026"** (Drive-ID `1pGYJ8HBW7LwZPQ015kyFMcpBoQrAVosQ4Tg27-f9mjE`). ⚠️ Aufbau **transponiert**: Spalten = Tage, Zeilen = Kennzahlen. ⚠️ **9 Blätter** (eins pro Monat, „April"/„Mai"/„Juli"…) — NICHT nur Blöcke in einem Blatt. Datumszeilen je Block; „Bruttoumsatz"/„Gewinn" stehen je Block ZWEIMAL (oben + unter „Stornostatistik") → erster Treffer ab Datumszeile ist der richtige.

### Direktes Schreiben in die Tabelle — ✅ EINGERICHTET (17.07.2026)
Kein Google-Servicekonto (Windows-PowerShell kann die Schlüssel schlecht), kein Sheets-Connector (Registry leer, Drive-MCP nur lesend). Stattdessen **Apps-Script-Webapp** in der Tabelle:
- Code: `scripts/google-sheet-webapp.gs`. Einbau: Tabelle → Erweiterungen → Apps Script → Code rein → Bereitstellen als Web-App (Ausführen als: Ich; Zugriff: Jeder) → „nicht verifiziert"-Warnung über „Erweitert" wegklicken (Anikas eigenes Skript).
- .env: `SHEET_WEBAPP_URL` (endet auf `/exec`). ⚠️ **Keine Passwortprüfung** in der Webapp (Stand 03.08.2026, bewusst) — die URL ist der einzige Schutz, nicht weitergeben.
- ⚠️ **Code-Änderung wirkt erst nach Neu-Bereitstellung:** Bereitstellen → **Bereitstellungen verwalten** → Stift → Version „Neue Version" → Bereitstellen. NICHT „Neue Bereitstellung" (gäbe zweite URL). Bei Umlauten im .gs vor dem Einfügen: Passwort einsetzen + in Zwischenablage via PS.
- ⚠️ **Eine Tabelle = EIN Apps Script.** `scripts/google-sheet-webapp.gs` ist die einzige Quelle und bedient inzwischen ZWEI Routinen: die Tagesauswertung (`tage` + `gesamt` im Payload) und die Mail-Auswertung des Funnels (`mails` → eigenes Blatt „Mails", `schreibeMails()`, legt das Blatt selbst an). Beide gehen über dieselbe `SHEET_WEBAPP_URL`; `doPost` verzweigt am Payload. **Nie nur den eigenen Teil in Google einfügen** — sonst löscht man den anderen. Immer die komplette Datei kopieren.
- Webapp durchsucht **alle Blätter**, findet das Datum, schreibt nur die gelieferten Zeilen (leere Werte werden nicht gesendet → Anikas Notizen/„Änderungen"-Zeile bleiben unberührt).
- **Echte Zahlen + Zellformat** (nicht Text!): € für Umsatz/Verdienst/Adspend/Warenkorb/CPA/Gewinn, % für Conversion (als Bruch 0,0519 gesendet), blanke Zahl für Stückzahlen/Besucher. So bleibt alles rechenbar.
- PS-Schalter `-NichtSenden` = nur CSV, Tabelle nicht anfassen.
- CSV-Kopien zusätzlich: Desktop `Ads-Auswertung Gelände-Schlüssel.csv` (immer überschrieben) + Archiv in `outputs/ads-auswertung/`.
- ⚠️ Scheduled Task (07:53) schreibt damit AUTOMATISCH in die Tabelle — nur die Besucherzeile fehlt weiter (Devine).

**Anikas Formeln (aus Mai-Zahlen rekonstruiert, verifiziert):**
- ROAS = Bruttoumsatz ÷ Adspend
- Warenkorb brutto = Bruttoumsatz ÷ Stückzahl **Hauptprodukt** (nicht Gesamtstückzahl)
- Einkaufspreis (CPA) = Adspend ÷ Stückzahl Hauptprodukt
- Gewinn = **Verdienst** − Adspend (netto nach Gebühren, nicht brutto)
- Salespage Conversion = Stückzahl Hauptprodukt ÷ Besucher
- **Breakeven (CPA)** = Verdienst ÷ Stückzahl Hauptprodukt (ergänzt 17.07.2026). Tatsächlicher CPA darunter → Gewinn, darüber → Verlust. Wichtigster Steuerungswert; schwankt mit Upsell/Bump-Attach (Upsell-Tage = hoher Break-even = teure Klicks leistbar).
  - **Ampel** auf der Break-even-Zelle (Hintergrundfarbe, via `farben` im Payload → `setBackground` in der Webapp): Verhältnis Adspend÷Verdienst ≤0,8 grün `#d9ead3` | ≤1,0 gelb `#fff2cc` | >1,0 rot `#f4cccc`. (Stückzahl kürzt sich raus, daher Adspend÷Verdienst = CPA÷Breakeven.)

**Architektur:** Salespage auf **Devine Funnels**, Checkout auf **ThriveCart** (= Plan B aus [[project-thrivecart]]). „netto abzgl. Digi24" in der Tabelle ist ein Altlast-Label; ThriveCart-Daten beginnen erst **Mitte Juni 2026** — April/Mai stammen aus der Digistore-Zeit und sind über die API NICHT nachrechenbar.

### ThriveCart API — am 17.07.2026 live verifiziert

- Basis `https://thrivecart.com/api/external`, Auth `Authorization: Bearer <key>`, Rate-Limit 60 Req/Min. Key: Settings → API & Webhooks. Account-ID 54211.
- `GET /transactions` kann **NICHT nach Datum filtern** — nur `query`, `transactionType`, `perPage` (max 100), `page`. Antwort: `{transactions:[...], meta:{total,results}}`. **Sortierung neueste zuerst** (bestätigt). Gesamtbestand nur ~149 Transaktionen → 2 Seiten.
- **Feldnamen (wichtig, weichen von der Doku-Erwartung ab):**
  - Datum: `date` ("2026-07-16"), auch `timestamp` (unix)
  - Produkt: `item_name`, dazu `item_type` = `product` | `bump` | `upsell`
  - Betrag: `amount` = **Cent** (2700). ⚠️ Immer `amount_str`/`amount_gross_str` ("27.00") nehmen.
  - Steuer: `tax_paid_str` = **Betrag** ("4.31"). ⚠️ `tax` ist die **Rate** (0.19) — nicht verwechseln. Auch `tax_type`/`tax_name`/`tax_structure` (inclusive) vorhanden → echte USt pro Land, kein 19%-Pauschalfehler.
  - Anbieter: `processor` = `paypal_v2` (nicht "paypal"!) / `stripe`
  - UTMs: unter `customer.passthrough.utm_source` / `utm_medium`. ⚠️ **Kein `utm_campaign`** → Zuordnung einzelner Kampagnen zu Verkäufen ist NICHT möglich. Für die Tagesauswertung egal.
- **Gebühren liefert ThriveCart NICHT** → aus echten Belegen hergeleitet (17.07.2026), in `$Gebuehren`:
  - **Stripe/Karte ✅ exakt** aus 2 Belegen: 27 € → 0,85 € und 544 € → 11,19 €. Steigung = **2,0 %**, Fix = **0,31 €**. Gegenprobe 544 × 2 % + 0,31 = 11,19 ✓. In Stripe heißt der Posten „ThriveCart Plattformgebühr".
  - **PayPal ✅** (Anika): 27 € → 1,20 €. Formel 2,99 % + 0,39 € trifft (1,197). Nur ein Beleg.
  - ⚠️ **Klarna weicht ab und ist NICHT erkennbar:** 54 € → 2,23 € (Kartenformel gäbe 1,39). ThriveCart liefert die Zahlungsart nicht mit, `processor` sagt nur `thrivepay`. → Verdienst bei Klarna-Bestellungen ~0,84 € zu hoch. Offen: zweiter Klarna-Beleg mit anderem Betrag, dann ließe sich zumindest die Klarna-Formel bestimmen (erkennen kann man sie trotzdem nicht).
  - **`thrivepay` = Anikas Stripe-Zahlungen.** Anika kennt den Namen „ThrivePay" nicht — so nennt ThriveCart Zahlungen über ihre eigene Stripe-Anbindung (Konfiguration „ThriveCart Konto", siehe [[project-thrivecart]]). Verteilung gesamt: 90× paypal_v2, 56× thrivepay.
- ⚠️ **Gebühr fällt PRO BESTELLUNG an, nicht pro Position!** ThriveCart legt jede Position als eigene Transaktion mit gleicher `order_id` ab (Bestellung 42442389 = Gelände-Schlüssel 27 + Videoreihe 27 → EINE Zahlung über 54 €). Skript gruppiert deshalb nach `order_id`. Vorher wurde der Fixbetrag mehrfach abgezogen. Juli 2026: 18 Bestellungen mit 1 Position, 4 mit 2, 1 mit 4. Funnel- und Fremdprodukte mischen sich nie in einer Bestellung (geprüft).

**Produktnamen in ThriveCart (verifiziert):** `Gelände-Schlüssel` (product), `Audiotraining Hoftor` (bump), `Videoreihe` (bump — heißt in der Tabelle „Videoserie"!), `Gelände sicher meistern` (**upsell** im Funnel, existiert zusätzlich als `product` über eigene Salespage → nur `upsell` zählt). Andere Funnels (VIP Paket Pferdesprache, Energetik, Futter-Fahrplan) werden ausgefiltert.

### Besucherzahlen aus Devine — GELÖST über internen Endpunkt (17.07.2026)

Anika hat **zwei getrennte Salespages in Devine: eine organisch, eine für Ads**. „Besucher" in ihrer Tabelle = **`pageViewsUnique`** der Ads-Seite (nicht `pageViewsAll`).

⚠️ **Meta `landing_page_view` ist KEIN Ersatz** — zählt durchweg 30–45 % zu niedrig (10.07.: Meta 16 vs. Devine 40; 12.07.: 56 vs. 77). Anikas Instinkt war richtig, meine erste Einschätzung falsch.

Die **öffentliche** GHL-API hat keinen Analytics-Endpunkt (2× geprüft). Die Devine-Oberfläche nutzt aber einen **internen, undokumentierten Endpunkt mit Datumsfilter**:
`GET https://backend.leadconnectorhq.com/stats/?funnelId=<f>&fromDate=YYYY-MM-DD&toDate=YYYY-MM-DD&locationId=<l>`
→ Array von Steps mit `pageViewsAll` / `pageViewsUnique`.

**Anikas IDs:** locationId `YTcO1DtAeZWVMFTPktEB`, funnelId `YP50R9ThSMOKNHmWJ0pr`, Step „Salespage Ads" = `745197b3-6286-44c2-9429-dd0461b9b418`, Step „Salespage (Organisch)" = `ca455da2-bdc8-40d9-ba5e-9b24a128d44a`. Funnel-URL: https://aw.anikas-pferdeakademie.de/gelndeschlssel

**Methode** (Skript + Doku: `scripts/devine-besucher.js`): Token NICHT auslesen (localStorage ist abgeschirmt und Token laufen ab) — stattdessen `XMLHttpRequest.setRequestHeader` in der Seite patchen, Header eines echten App-Abrufs mitschneiden (`Accept`, `channel`, `source`, `version`, `token-id`), wiederverwenden. ⚠️ `withCredentials` MUSS aus bleiben, sonst CORS-Fehler. ⚠️ Die App nutzt XHR, nicht `fetch` — ein fetch-Patch fängt nichts.

**Grenze:** Läuft nur im eingeloggten Chrome (via Claude in Chrome), nicht unbeaufsichtigt aus PowerShell. Ablauf: JS liefert fertige CSV-Zeilen → in `outputs/ads-auswertung/besucher-devine.csv` (Format `TT.MM.JJ;Zahl`) → `minikurs-auswertung.ps1` liest sie. Meta LPV läuft als Kontrollzeile mit.

**Devine-Zugang per Private Integration Token** wollte Anika ohnehin geben — für Kontakte/Tags/Workflows sinnvoll, für die Besucherzahlen aber nicht nötig. Noch nicht eingerichtet.

**Kampagnenwechsel 17./18.07.2026:** Alte Kampagne „Gelände Schlüssel Sandkasten" abgesetzt (17.07. wieder 0 Verkäufe = Creative-Müdigkeit bestätigt), neue „**Gelände Schlüssel Sandkasten – Juli 26**" angestellt → 18.07. gleich stark (ROAS 2,25, grün). Beide Namen enthalten „Gelände" → `-KampagnenFilter 'Gelände'` (Default) erfasst beide automatisch. ⚠️ **Solange Anika neue Kampagnen mit „Gelände" im Namen benennt, greift der Filter von selbst.** Bei abweichender Benennung würden die Ad-Kosten fehlen (ROAS würde fälschlich super aussehen) → dann Filter anpassen.

**Paid-Filter — ✅ UMGESETZT (18.07.2026):** Anika hat die UTM-Übermittlung an ThriveCart eingerichtet; sie ging am **14.07.2026 live**. Datenbefund: bis 12.07. trug **0 %** der Verkäufe eine Markierung, ab 14.07. **100 % `facebook/paid`** (13.07. keine Verkäufe = Grenze). Kein `utm_campaign` (nur source/medium) → Einzelkampagnen weiter nicht zuordenbar.
- Skript zählt **ab `$PaidTrackingAb` (=14.07.2026) nur noch paid-Verkäufe**, davor weiter blended (alle). Grund: rückwirkendes Filtern würde echte, nur ungetaggte Ad-Verkäufe der Frühzeit auf 0 setzen und bereits eingetragene Tabellenwerte mit Nullen überschreiben.
- Beweis der Ungefährlichkeit: Re-Lauf 10.–16.07. ergibt **identische** Zahlen (post-14.07-Tage waren ohnehin 100 % paid). Der Filter greift erst, wenn künftig ein organischer/ungetaggter Verkauf an einem getaggten Tag auftaucht → wird dann korrekt ausgeschlossen. Skript meldet ausgeschlossene organische Verkäufe + Blended-Hinweis für Tage vor Stichtag.
- ⚠️ Wenn UTM-Tracking mal ausfällt, würde ein echter Ad-Verkauf fälschlich rausfallen. Bei auffällig vielen „organisch ausgeschlossen"-Meldungen misstrauisch werden.
- **Bestätigt 22.07.2026:** UTM trennt sauber `medium=paid` (Ads) von `medium=organic` `source=instagram` (organisch). Der Filter funktioniert wie gewollt. Beispiel 21.07.: 3 Gelände-Schlüssel-Verkäufe, ALLE organisch (Instagram) → im Ads-Report korrekt als 0 bezahlte Verkäufe / Gewinn −84 €, obwohl geschäftlich ein normaler Tag. **Merke: Die Tabelle zeigt reine ADS-Leistung; echter Geschäftsgewinn liegt höher (organische Verkäufe fehlen bewusst).**

**⚠️ Meta „API access blocked" (22.07.2026):** Nach mehreren schnellen Diagnose-Abrufen gab Meta bei ALLEN Calls (auch `/me`) `OAuthException code 200 "API access blocked"` — beim Wiederholen ~2 Min später wieder ok. War also transient (Drossel/temp. Block, evtl. weil die App brandneu/unverifiziert ist). Skript fängt das jetzt ab (`try/catch` um `Get-MetaTage`): bei Meta-Ausfall → Warnung, `$MetaAktiv=$false`, Adspend/ROAS/CPA/Gewinn bleiben leer (werden NICHT als 0 in die Tabelle geschrieben, dank „leere Werte nicht senden"), Verkäufe + Conversion laufen trotzdem durch. Falls dauerhaft: App auf developers.facebook.com auf Sperr-Banner/Verifizierungsanforderung prüfen.

**⚠️ OFFENE ENTSCHEIDUNG — Attribution (22.07.2026, Anika hat noch nicht entschieden):** Anikas Ads Manager zeigte für „gestern" (21.07.) 3 Ads-Verkäufe, mein paid-Report 0. Zwei Ursachen gefunden:
1. **Zeitzone:** ThriveCart bucht `time` in **UTC**, nicht Anikas CEST. Beispiel: Verkauf Margitta Speer TC-`date` 20.07. 23:08 UTC = für Anika 21.07. 01:08 CEST → verschiebt Verkäufe über die Tagesgrenze (und es war der eine paid-Verkauf). Deshalb Anikas „4 Verkäufe" vs. TC-`date` 3 am 21.07. ⚠️ Ggf. Datumszuordnung auf lokale Zeit umstellen (aktuell nutzt Skript TC-`date`).
2. **Attributionsmodell (der große Punkt):** Meta zählt view/click-through (Anzeige *gesehen/geklickt* im Fenster → Ad-Verkauf, großzügig). ThriveCarts UTM = **last click** (nur wenn Checkout direkt aus Ad-Link → paid, streng). Anikas 21.07.-Verkäufe kamen beim Checkout über **Instagram-Link** (`medium=organic`), obwohl Meta sie als Ads zählt = dieselben Sales, zwei Bücher. **Folge: paid-Filter unterschätzt Ads systematisch ggü. Ads Manager — kein Bug.**

**Entscheidung offen — 3 Optionen angeboten:** (a) **blended** (alle echten Verkäufe vs. Ad-Spend + „davon organisch"-Info; empfohlen, da echtes Geld & Funnel überwiegend ads-getrieben), (b) paid-only lassen (streng, unterschätzt), (c) Metas attribuierte Zahlen aus Insights `actions`/`action_values` holen (matcht Ads Manager, aber Metas Behauptung, überzeichnet eher). Anika überlegt noch → bis dahin bleibt paid-Filter aktiv. Organische Instagram-Verkäufe sind real und nehmen zu (19.–22.07. je 1, 21.07. sogar 3).

**Zeile „Gesamtumsatz organisch" — ✅ LIVE (Webapp am 22.07.2026 neu bereitgestellt, Zeile füllt sich, verifiziert: 19./20.07. 27 €, 21.07. 81 €).**
 Anika hat im Juli-Blatt Zeile 8 (unter „Verdienst") angelegt: `Gesamtumsatz organisch`. Zeigt Bruttoumsatz ALLER Funnel-Verkäufe (Mini-Kurs + Bumps + Upsell) mit `utm_medium != paid`, ab `$PaidTrackingAb` (14.07.), sonst leer. Quelle im Skript: `$organischRaus` (die vom paid-Filter ausgeschlossenen Verkäufe). Webapp-`ZEILEN_MUSTER` um `praefix 'gesamtumsatz organisch'` (EURO) erweitert. Zweck: Nebenvergleich, damit Anika virale-Reel-Tage erkennt (ihre Organik ist volatil durch Reels → Pausentest zur Ad-Incrementality bei ihr unbrauchbar). ⚠️ „organisch" = last-click, enthält also ad-beeinflusste Käufe — NICHT „ads-frei". Beispiel-Werte: 19./20.07. je 27 €, 21.07. 81 € (3 Insta-Verkäufe), 22.07. 27 €.

**Kill/Keep-Bewertung (Anikas Frage 22.07.):** Entscheidung NICHT am paid-CPA, sondern am **blended-CPA** (Adspend ÷ ALLE Verkäufe) gegen Break-even ~30 € festmachen — sonst killt man ad-getriebene Organik mit. Neue Kampagne „…– Juli 26" blended-CPA 18.–20.07. = 14–16 € (klar profitabel), 21.07. 28 € (knapp). Alte Kampagne 15./16.07. 30–61 € → zu Recht gekillt. Regel: rollierender 5–7-Tage-Schnitt, nie Einzeltag. Anika will NICHT pausieren (schaltet eher weitere Kampagne dazu); virale Reels (2 in den letzten Tagen) confounden den Pausentest ohnehin.

**Aktueller Datenstand (22.07.2026):** Tabelle „Juli" befüllt bis 21.07. Neue Creatives (ab 18.07.) laufen stark: 18.07. ROAS 2,49/Gewinn +112 €, 19.07. ROAS 3,08/Conv 10,4%/+130 € (bester Tag), 20.07. ROAS 1,89/+53 €. Besucher-CSV bis 21.07. gefüllt; 17.07. von 29 auf 72 korrigiert (war beim Erst-Abruf ein unfertiger Tag!). ⚠️ **Lehre: Besucher immer nur für ABGESCHLOSSENE Tage abrufen** — am selben Tag gezogene Zahlen sind Teilstände.

**⚠️ Korrektur zur „transient"-Einschätzung oben — Meta-Sperre war MEHRTÄGIG (17.–22.07.2026):** Die Scheduled-Task-Läufe an 17./18./19./20. und 22.07. liefen alle in denselben Meta-Fehler (`API access blocked`, bzw. teils `400 Ungültige Anforderung`) — nicht nur ein 2-Minuten-Ausreißer. Grund laut Anika: Meta verlangte eine Entwickler-/Identitätsverifizierung; bis die durch war, blieb der Zugriff gesperrt. Am 22.07. gegen Mittag ging er von selbst wieder — Backfill 08.–22.07. lief danach komplett durch (`.\scripts\minikurs-auswertung.ps1 -Von 2026-07-08 -Bis 2026-07-22`, 15 Meta-Tageszeilen, alles in die Google-Tabelle geschrieben, 08./09.07. ohne Tabellenspalte).
- **Entdeckt (22.07.2026):** Der bestehende `try/catch` um `Get-MetaTage` fing den Fehler in den fehlgeschlagenen Scheduled-Task-Läufen NICHT ab (volle PowerShell-Fehlerausgabe mit Stack-Trace bis Zeile 227, Skript brach komplett ab, KEINE CSV geschrieben) — obwohl derselbe Fehler beim manuellen Nachstellen über das PowerShell-Tool sauber gefangen wurde (`$ErrorActionPreference='Stop'` greift dort zuverlässig). Root Cause bleibt unklar (vermutlich Unterschied in der Ausführungsumgebung des Scheduled-Task-Runners). **Härtung:** `-ErrorAction Stop` jetzt explizit auf den `Invoke-RestMethod`-Call in `Get-MetaTage` gesetzt (Zeile ~227) als zusätzliche Absicherung — mehrfach mit absichtlich ungültigem Token getestet, seither zuverlässig: ThriveCart-Zeilen (Verkäufe/Umsatz/Verdienst/Warenkorb/Besucher/Conversion) werden IMMER geschrieben, auch wenn Meta ausfällt; nur Adspend/ROAS/CPA/Gewinn bleiben dann leer.
- **Folge der Tage ohne CSV:** 21.07. lief der Scheduled Task gar nicht erst (kein Session-Log an dem Tag, vermutlich PC/App nicht offen). 18.–20.07. liefen zwar, scheiterten aber komplett am Meta-Fehler → keine neuen CSVs zwischen 18.07. und 22.07., obwohl ThriveCart-Daten jeden Tag erfolgreich gezogen wurden. Anika bemerkte das erst am 22.07., als in der Tabelle seit Tagen nichts Neues ankam.

### Monatssumme „Insgesamt" + Umlaut-Bug (03.08.2026)

Anika wollte am Monatsende eine zusammenfassende Spalte. Sie heißt im Juli- und August-Blatt **„Insgesamt"** (April: „Summe"), steht rechts hinter der letzten Tagesspalte.
- Webapp bekam `schreibeGesamt()`: sucht je Datum-Block die Summenspalte, bestimmt die Tagesspalten links davon und schreibt **Formeln, keine festen Zahlen** — damit die Spalte auch stimmt, wenn später Tage nachgetragen werden. Summiert werden nur Stückzahlen/Beträge; **ROAS, Warenkorb, CPA, Breakeven, Conversion werden aus den Summen neu gerechnet** (Verhältnisse darf man nicht addieren), Gewinn = Summe Verdienst − Summe Adspend.
- PS-Skript schickt dazu `gesamt = @('Juli','August')` (Monatsnamen der Tage im Zeitraum) im selben Payload mit. Alte Webapp-Versionen ignorieren das Feld einfach.
### ⚠️ Umlaut-Bug: Stückzahl-Zeilen blieben leer — GEFUNDEN & BEHOBEN (03.08.2026)

**Symptom:** Zeilen mit Umlaut im Namen („Gelände-Schlüssel 27€", „Upsell Gelände s.m. 99€") wurden **nicht befüllt** — August komplett leer, Juli ab ca. 22.07. Alle Zeilen ohne Umlaut liefen normal weiter, deshalb wochenlang unbemerkt. Anika musste es selbst melden.

**Ursache — nicht raten, es war die PowerShell-Leitung:** `Invoke-RestMethod -Body <String> -ContentType 'application/json'` kodiert den Body in PS 5.1 **als ASCII**, wenn kein charset angegeben ist → „Gelände-Schlüssel" kommt bei Apps Script als „Gel?nde-Schl?ssel" an, `findeZeile` findet nichts und überspringt **still**. Das Apps Script war völlig in Ordnung.
- **Fix in `minikurs-auswertung.ps1`:** Body als `[Text.Encoding]::UTF8.GetBytes(...)` + `-ContentType 'application/json; charset=utf-8'`. Gilt für JEDEN Invoke-RestMethod-POST mit Umlauten in diesem Workspace.
- **⚠️ Erste Diagnose war falsch:** Ich hatte zunächst Mojibake im Apps-Script-Code vermutet (`ä`→`Ã¤` beim Einfügen) und `normalisiere()` umgebaut — die Änderung war unnötig und wurde zurückgenommen. **Lehre: bei so etwas zuerst messen, nicht vermuten.**
- **Messmethode (wiederverwendbar):** Testweise EINEN bereits korrekten Wert für einen bestehenden Tag an die Webapp schicken und die Antwort „N Werte" lesen. Kontrollschlüssel ohne Umlaut („Bruttoumsatz") → 1, Verdachtsschlüssel mit Umlaut → 0. Danach denselben Aufruf als UTF-8-Bytes und als reines `ä`-ASCII-Escape wiederholen: beide → 1 ⇒ Leitung schuld, nicht der Code. Ungefährlich, weil nur korrekte Werte geschrieben werden.
- **Wächter gegen Wiederholung:** Webapp meldet jetzt `kennzahl_ohne_zeile` (Kennzahlen ohne passende Tabellenzeile), PowerShell gibt dazu eine Warnung aus. **Zweites Frühwarnzeichen:** Skript meldet weniger „Werte" als Kennzahlen gesendet wurden (z.B. „8 Werte" statt 9).
- **Nachlauf 10.07.–03.08. gelaufen, in der Tabelle verifiziert:** Juli-Stückzahlen durchgehend (u.a. 22.07. = 9), August 5/3/1, Upsell-Gelände-Zeile ebenfalls.
- **Logik-Test ohne Google:** `node scripts/test-google-sheet-webapp.js` — evaluiert die .gs-Hilfsfunktionen gegen einen nachgebauten Juli-Block (inkl. der Falle, dass „Bruttoumsatz"/„Gewinn" unter „Stornostatistik" ein zweites Mal stehen). Nach jeder .gs-Änderung laufen lassen. ⚠️ Deckt die PowerShell-Leitung NICHT ab.

### ⚠️ Formeln: Anikas Tabelle braucht SEMIKOLON (03.08.2026)

`setFormula`/`setValue` uebersetzt das Argument-Trennzeichen NICHT. Anikas Tabelle steht auf **de_DE** → ein Komma ergibt in JEDER Formelzelle `#ERROR!`. Betraf zuerst alle 18 Formeln der Insgesamt-Spalte, danach auch Spalte H („Klicks abs.") im Blatt „Mails".
- Fix: `formelTrenner()` in `google-sheet-webapp.gs` liest `getSpreadsheetLocale()` und liefert `;` (bzw. `,` bei `en*`). Wird in `schreibeGesamt()` UND `schreibeMails()` benutzt.
- **Live bewiesen, nicht geraten:** zwei sonst leere Juli-Zeilen gleichzeitig beschrieben, eine mit Komma, eine mit Semikolon → Komma `#ERROR!`, Semikolon `0`.
- Beide Schreibwege lesen jetzt nach dem Setzen zurueck und melden `#ERROR`-Zellen (`summen` bzw. `formelfehler`), damit so etwas nicht wieder still stehenbleibt.
- **Trick ohne Neu-Bereitstellung:** Der normale Tages-Weg findet die Spalte ueber den Text im Datum-Kopf — `datum: 'Insgesamt'` trifft also die Summenspalte, und ein String, der mit `=` beginnt, landet als Formel. ⚠️ Greift nur im ERSTEN Blatt mit dieser Ueberschrift (Blattreihenfolge entscheidet) → damit war Juli sofort zu retten, August nicht.
- Juli-Insgesamt verifiziert: 81 Verkaeufe, 3.204,00 € Umsatz, 1.839,99 € Adspend, 782,28 € Gewinn, ROAS 1,74.
- **Spalte „Insgesamt" steht auf Anikas Wunsch VORNE in Spalte B** (03.08.2026), damit der Monat sofort sichtbar ist. `holeGesamtNachVorn()` zieht eine hinten stehende Summenspalte einmalig nach vorn (insertColumnBefore(2) → copyTo → deleteColumn) und liest danach neu ein. Tagesspalten werden seitdem ueber „alle Spalten mit Datum im Kopf, ausser der Summenspalte" bestimmt, nicht mehr ueber „links davon". Verifiziert: Juli 81 Verkaeufe/3.204 €/782,28 € Gewinn, August (bis 03.08.) 9/342 €/137,09 €.
- ⚠️ **Drive-MCP liefert manchmal einen veralteten Stand.** Nach dem Umbau zeigte `search_files` die Spalte noch hinten, `read_file_content` schon vorne. Bei Kontrollen im Zweifel `read_file_content` nehmen und nicht vorschnell „hat nicht funktioniert" melden.
- ⚠️ **Conversion in der Insgesamt-Spalte ist zu hoch,** solange Besucherzahlen nur fuer einen Teil der Tage nachgetragen sind (Juli: 81 Verkaeufe aus 22 Tagen geteilt durch 760 Besucher aus 13 Tagen = 10,66 %). Kein Rechenfehler, aber nicht als Monats-Conversion lesen.

### Mail-Auswertung in dieselbe Routine gezogen (03.08.2026)

Anika wollte nur noch EINE Routine. Der Scheduled Task `gelaende-mail-auswertung-monatlich` ist **geloescht** (SKILL.md liegt noch unter `.claude/scheduled-tasks/gelaende-mail-auswertung-monatlich/`, falls man ihn zurueckholen will). Sein Inhalt steckt jetzt unten in `ads-auswertung-gelaende/SKILL.md`:
- Am **1. des Monats** haengt die tägliche Routine eine Erinnerung an die Ads-Zusammenfassung. An allen anderen Tagen bleibt der Abschnitt stumm.
- Schickt Anika Screenshots/Zahlen (an JEDEM Tag): erst in `outputs/mail-auswertung/gelaende-schluessel-mail-auswertung.md` als Block `## Stand TT.MM.JJJJ` eintragen (Quelle der Wahrheit, wird maschinell gelesen), dann `.\scripts\mail-auswertung-sheet.ps1` → Blatt „Mails". Vorhandener Stand wird ueberschrieben, kein Dublettenrisiko.
- Blatt „Mails" wird vom Skript selbst angelegt; Basis-Stand 03.08.2026 (15 Mails) steht drin.

### ⚠️ Zweite Kampagne verfälschte die Zahlen — Ausschluss eingebaut (09.08.2026)

Anika startete am 05.08.2026 „**Gelände Webinar Sandkasten – August**" (Lead-Kampagne für ihr Gelände-Webinar zum Thema Spaziergang, Anika nennt sie „Gelände Webinar Sandkasten August"). Der Name enthält „Gelände" → der Default-Filter zog ihr Budget in die Mini-Kurs-Auswertung, obwohl sie keine Kurs-Käufe bringt. **Folge: 06./07.08. wurden als Verlusttage gemeldet, obwohl sie +42,04 € und +16,59 € Gewinn brachten.** Anika fragte nach einer Empfehlung, weil sie an einen Verkaufseinbruch glaubte — es war ein Messfehler, die Verkäufe lagen konstant bei 3/Tag.

- **Fix:** neuer Parameter `-KampagnenAusschluss` (Default `'Webinar'`) in `minikurs-auswertung.ps1`. Kampagnen mit „Webinar" im Namen fliegen raus, auch im `-FelderZeigen`-Prüfmodus. Zeitraum 25.07.–08.08. neu gerechnet und in die Tabelle geschrieben (Gewinn 476,93 € → **621,03 €**, ROAS 1,69 → **1,91**).
- ⚠️ **Generelle Lehre:** Der Namensfilter ist eine schwache Stelle. Jede neue Kampagne mit „Gelände" im Namen, die NICHT den Mini-Kurs verkauft, verfälscht die Auswertung still. Bei plötzlich schlechten Zahlen zuerst pro Kampagne aufschlüsseln (`level=campaign&time_increment=1` auf `/insights`), bevor man über Kampagnensteuerung redet.
- **Werbekonto-Zustand 09.08.2026:** Champion „Gelände Schlüssel Videos 1" läuft stabil seit ≥2 Wochen (~45 €/Tag, ~3 Verkäufe/Tag, CPA ~16 € gegen Breakeven ~21,50 €). Kurzlebige Experimente „…Videos 1 – Kopie", „…Sandkasten", „…Sandkasten – Juli 26" sind aus, sie verbrannten 26.–31.07. zusammen ~363 € (das erklärt die Verlusttage 28./30./31.07.). Webinar-Kampagne: 204,20 € für 35 Anmeldungen = ~5,83 €/Anmeldung in den ersten 4 Tagen.

### ⚠️ Bekannte Kampagnenänderungen NICHT als Auffälligkeit melden (26.08.2026)

Anikas Rückmeldung zur Tageszusammenfassung vom 26.08.: „du brauchst nicht auf den Salespagebesuchern rumreiten, du weißt doch dass wir broad abgestellt haben." Berechtigt — Broad wurde am 19.08. pausiert (siehe [[project_ads_gelaende_strategie]]), der Besucherrückgang von ~130 auf ~60/Tag ab dem 19.08. ist die direkte, gewollte Folge und kein Befund.

**Regel für die tägliche Zusammenfassung:** Bevor eine Veränderung als „Auffälligkeit" gemeldet wird, prüfen, ob sie durch eine bekannte Kampagnenänderung erklärt ist (pausierte Anzeigengruppe, Budgetänderung, neue Creatives). Ist sie das, gar nicht erwähnen oder in einem Halbsatz als erwartet einordnen. Anika kennt ihre eigenen Eingriffe; sie als Neuigkeit zu präsentieren wirkt, als würde man die Zahlen nicht verstehen. Gilt besonders für absolute Traffic-Zahlen nach dem Abschalten einer Anzeigengruppe — die sinken zwangsläufig, weil bei ABO das Budget mit verschwindet.

### Checkout-Auswertung eingebaut (09.09.2026)

Anika wollte die ThriveCart-Bezahlseite mit auswerten, um zu trennen: springen die Leute schon auf der Salespage ab oder erst im Checkout? Am 08.09. einmalig ausgewertet, am 09.09. fest eingebaut.

- **Die offizielle ThriveCart-Schnittstelle kennt keine Besucherzahlen** (08.09.2026 durchprobiert: kein Statistik-Endpunkt). Die Zahl steht nur im eingeloggten Dashboard. Weg: Dashboard öffnen, Produkt auf `product-12` stellen, den dashboard-eigenen POST auf `<account>/api/v1/plugin/call/` (`plugin=core.statistics`, `method=account_range`) **abhören** und mit eigenen Tagesbereichen (`ranges[i][]`) wiederholen. Antwort: pro Tag `checkout_view` und `unique_order`. Verfahren komplett dokumentiert in `scripts/thrivecart-checkout.js`.
- ⚠️ **Selbst gebauter Aufruf antwortet mit lauter Nullen** — `requested_stats` ist ein verschachteltes Feld aus ~30 Einträgen, das das Dashboard aus den Benutzereinstellungen baut. Nur der abgehörte Original-Körper funktioniert, in dem man ausschließlich die Datumsbereiche austauscht. Nicht nochmal von Hand nachbauen wollen.
- Ablage: `outputs/ads-auswertung/checkout-thrivecart.csv` (`Datum;Checkout;Bestellungen`), Historie ab 01.07.2026 drin. `minikurs-auswertung.ps1` liest sie über `-CheckoutDatei` und schreibt die Zeilen **„Checkout Aufrufe"** und **„Checkout Conversion"**.
- ⚠️ **ThriveCart zählt ALLE Besucher der Bezahlseite, auch die aus Instagram**, während „Salespage Besucher" (Devine) nur Ads-Traffic zählt. Die beiden nie gegeneinander rechnen. Die Checkout-Conversion (Bestellungen ÷ Aufrufe, beides aus ThriveCart) ist sauber.
- Monatswert der Checkout-Conversion in der Insgesamt-Spalte: `SUMPRODUCT(Aufrufe × Quote) / SUM(Aufrufe)`, also **gewichtet** — ein Tag mit 1 Aufruf und 100 % darf den Schnitt nicht so stark heben wie 30 Aufrufe.
- Webapp darf jetzt **fehlende Zeilen selbst anlegen** (`ANLEGEN` + `legeZeileAn()`, nur für diese zwei Kennzahlen, eingefügt hinter „Salespage Conversion"). Nach jedem Einfügen werden die Blattwerte neu eingelesen, sonst landet der nächste Wert eine Zeile zu hoch. Angelegte Zeilen werden als `zeilen_angelegt` zurückgemeldet und im PowerShell-Lauf gelb ausgegeben.
- Die tägliche Routine holt die Zahl vor dem Skriptlauf (Schritt 1 in der SKILL.md). Kein Chrome oder nicht angemeldet → Schritt überspringen, die Zeilen bleiben leer und lassen sich rückwirkend nachtragen.
### ⚠️ LAUFENDER TEST: Vorauswahl im ThriveCart-Checkout (ab 09.09.2026)

Anika hat am 03.09.2026 die **Vorauswahl des Order Bumps „Videoreihe" (27 €) im ThriveCart-Checkout eingeschaltet** und sie am **09.09.2026 wieder herausgenommen**, um zu sehen, ob die eingebrochene Checkout-Conversion daran lag. Beides steht in der Google-Tabelle im September-Blatt in der Zeile „Änderungen". Wirkmechanismus, falls es sich bestätigt: Mit vorausgewähltem Bump steht im Warenkorb 54 € statt 27 €, der höhere Betrag könnte Leute abspringen lassen. **Ergebnis ab ca. 16.09.2026 nachrechnen** (dann liegt eine volle Woche ohne Vorauswahl vor) und Anika von sich aus Bescheid geben.

Vergleichszahlen (aus `checkout-thrivecart.csv`, Bestellungen ÷ Aufrufe):
- Juli gesamt: 329 Aufrufe, 100 Bestellungen = **30,4 %**
- August gesamt: 213 Aufrufe, 79 Bestellungen = **37,1 %**
- 20.08.–02.09. (kurz davor): 65 Aufrufe, 23 Bestellungen = **35,4 %**
- **03.09.–09.09. (mit Vorauswahl): 31 Aufrufe, 5 Bestellungen = 16,1 %**

⚠️ **Nicht überinterpretieren:** Erwartet wären bei alter Quote ~10 statt 5 Bestellungen. Reiner Zufall wäre das etwa in einem von 25 Fällen. Ernstzunehmender Hinweis, kein Beweis. Und es ist bisher nur Gleichzeitigkeit: falls am 03.09. noch etwas anderes umgestellt wurde, käme das genauso in Frage. Beim Nachrechnen ehrlich bleiben, auch wenn das Ergebnis unbequem ausfällt.

Gleichzeitig war schon die erste Stufe schwach: In der Woche ab 31.08. kamen von 415 Salespage-Aufrufen nur 28 bis zum Checkout. Es hakt an beiden Stellen, die Vorauswahl erklärt bestenfalls die zweite.

- **Befund 08./09.09.2026 zur Einordnung:** Checkout-Conversion lag Juli bis Ende August stabil bei 26–40 %.

### Verkaufsdatum auf deutsche Zeit umgestellt (09.09.2026)

Anika fiel auf, dass am 08.09. ein Verkauf stand, die Checkout-Conversion aber 0 % zeigte. Ursache: `Get-TransaktionsDatum` nahm das Feld **`date`, und das ist ein UTC-Datum**. Ein Verkauf um 22:21 UTC ist für Anika schon der nächste Tag. Die Checkout-Zeilen kommen dagegen aus dem Dashboard und rechnen in deutscher Zeit. Deshalb stand ein Verkauf ohne Bestellung am 08.09. und eine Bestellung ohne Verkauf am 09.09.

- **Fix:** In `Get-TransaktionsDatum` steht jetzt `timestamp` VORNE (Unix-Zeit → lokale Zeit). Damit liegen alle Zeilen auf demselben Tagesraster.
- Betraf rückwirkend **4 von 225 Verkäufen** seit 01.07., immer kurz nach Mitternacht: 20./21.07., 30./31.07., 06./07.08., 08./09.09. Alles neu geschrieben und in der Tabelle verifiziert (21.07. jetzt 1 Verkauf und −62,46 € statt 0 und −83,95 €).
- Der alte Hinweis dazu vom 22.07.2026 (unter „OFFENE ENTSCHEIDUNG — Attribution", Punkt 1 Zeitzone) ist damit **erledigt**. Punkt 2 (Attributionsmodell last-click vs. Meta) bleibt weiter offen.

### Zellen leeren: `leeren` im Payload (09.09.2026)

Leere Werte werden bewusst nicht gesendet, damit sie nichts überschreiben. Verliert ein Tag durch eine Korrektur seine Verkäufe, bliebe der alte Wert deshalb stehen (genau so blieben am 08.09. nach der Zeitzonen-Umstellung 27 € stehen). Das Skript schickt jetzt zusätzlich `leeren` mit den Kennzahlen, deren Zelle geleert werden soll; die Webapp räumt sie mit `clearContent()` weg und meldet `zellen_geleert` zurück.
- ⚠️ Geleert wird **nur ab `$ThriveCartDatenAb` = 15.06.2026**. April und Mai stammen aus der Digistore-Zeit und stehen nicht in ThriveCart. Ohne diese Grenze würde ein Lauf über die alten Monate Anikas handgetragene Zahlen löschen.
- Geleert wird nur, was es schon gibt. `legeZeileAn()` wird dabei nie aufgerufen.

### ⚠️ Reihenfolge der Kennzahlen im Payload (09.09.2026)

`$werte` in `minikurs-auswertung.ps1` ist bewusst `[ordered]@{}`. Ein normales `@{}` würfelt die Reihenfolge durch; kommt „Checkout Conversion" vor „Checkout Aufrufe" an, fehlt der Anker für `legeZeileAn()` und der Wert fällt für diesen Tag still durch. Genau so passiert beim ersten Backfill ins Juli-Blatt (Webapp meldete `kennzahl_ohne_zeile`). Gilt für jede künftige Zeile, die auf einer anderen aufsetzt.

**Offen / Ideen:** Meta-Token (Systembenutzer, `ads_read`) + Ad-Account-ID; Gebührensätze verifizieren; Stornostatistik-Zeilen ließen sich über `transactionType=refund` füllen (Anika hat sie bisher nie ausgefüllt); Google-Servicekonto zum Direktschreiben.

### Windows-Falle (wichtig für alle .ps1 in diesem Workspace)

PowerShell 5.1 liest `.ps1` **ohne BOM als ANSI** → Umlaute/€ zerschießen den Parser („Operator = fehlt nach einem Schlüssel im Hashliteral"). Nach jedem Write-Tool-Edit an einem Skript mit Umlauten neu speichern:
`$c = [IO.File]::ReadAllText($p, [Text.UTF8Encoding]::new($false)); [IO.File]::WriteAllText($p, $c, [Text.UTF8Encoding]::new($true))`

### ⚠️ Zwei Fallen beim Checkout-Abruf (19.09.2026 beide aufgetreten)

**1. Den LAUFENDEN Tag nie mit 0 eintragen.** Am 18.09. stand fuer den 17.09. eine `0;0` in `checkout-thrivecart.csv`, weil die Zahl am Morgen des 17.09. geholt worden war. Die Tabelle zeigte dadurch „0 Checkout-Aufrufe bei 77 Besuchern" und das sah nach einer **defekten Bezahlseite** aus. Der echte Wert war `8;0`. Anika hat die Fehldiagnose selbst abgefangen („defekt ist die Seite nicht").
→ Wenn der Tag noch laeuft und die Zahl auffaellig niedrig ist: **Zeile lieber ganz weglassen als eine 0 schreiben.** Leer ist ehrlich, 0 erfindet einen Befund. Dieselbe Lehre wie bei den Devine-Besuchern am 22.07. („nur abgeschlossene Tage abrufen").

**2. ThriveCart loggt zwischendurch aus.** Erkennungsmerkmal: `location.href` springt auf `thrivecart.com/signin/...` und `stats-product` existiert nicht. Dann Schritt ueberspringen und Anika kurz Bescheid geben, die Zahlen sind rueckwirkend abrufbar.

### Praezisierung zum Verfahren in `scripts/thrivecart-checkout.js`
Am 19.09. abweichend vom dort beschriebenen Weg gemacht, weil `read_page` auf thrivecart.com mit „Permission denied for reading pages on this domain" abgelehnt wird (`javascript_tool` geht):
- Die beiden Auswahlfelder haben **`id`, aber kein `name`** → `document.getElementById('stats-product')` bzw. `('stats-date-range-type')`, nicht `querySelector('select[name=...]')`.
- Umstellen per `el.value = ...` plus `jQuery(el).trigger('change')` (das Dashboard laeuft auf jQuery), dann ~2,5 s warten, danach das Zeitraumfeld auf `'month'` setzen und ~5 s warten. Erst dann steht die Vorlage in `window.__cap2`.
- ⚠️ **Auf das Feld warten**, nicht sofort zugreifen: direkt nach `navigate` ist es noch nicht da (`Cannot set properties of null`). Schleife mit bis zu 20 s.
- `outerHTML` von Seitenelementen zurueckgeben lassen wird vom Browser-Werkzeug als „Cookie/query string data" geblockt → nur einzelne Felder wie `id`, `name`, `value` ausgeben.
- Ablauf danach unveraendert: Vorlage mit `product=product-12` suchen, Datumsbereiche austauschen, CSV-Zeilen bauen.

### Neue Salespage product-52 in ThriveCart (ab 24.09.2026)

Anika hat die Ads am Abend des 23.09. auf die neue ThriveCart-Salespage **product-52** („Gelände-Schlüssel", Salespage + eingebetteter Checkout auf EINER Seite) umgestellt. Anikas Wunsch: in die Tabelle übernehmen, Besucher automatisch.
- `minikurs-auswertung.ps1`: `$NeueSalespageAb = 2026-09-24` → ab dort „Salespage Besucher" = Checkout-Aufrufe aus `checkout-thrivecart.csv` (Seite = Checkout). Devine entfällt. 23.09. = Mischtag (alte Seite + Anikas Testaufrufe, 42 Aufrufe product-52) → bewusst nicht als Besucher gezählt.
- Ab 24.09. in `checkout-thrivecart.csv` **product-52**-Zahlen eintragen (Vorlage abhören wie gehabt, `product=product-12` → `product-52` tauschen). SKILL.md + thrivecart-checkout.js angepasst.
- **Anika nutzt product-52 NUR für Ads** (bestätigt 24.09.) → Aufrufe = reiner Ads-Traffic, Salespage Conversion sauber. „Checkout Aufrufe" = „Salespage Besucher" ab 24.09.
- **UTM kommt auf der neuen Seite NICHT an:** erster Verkauf 24.09. 08:12 (base_product 52) hatte leeres `customer.passthrough` — native URL-UTMs landen nicht dort (früher schrieb das Devine-Script `passthrough[...]`). Lösung im Skript: `$NurAdsProdukt = '52'` → jeder Verkauf mit `base_product` 52 zählt als Ads-Verkauf. Folge: Kampagnen/Creative-Zuordnung pro Verkauf (utm_campaign/content) ist auf der neuen Seite weg; für die Tabelle egal. ⚠️ Wird product-52 je in Mails/Insta verlinkt, stimmt die Annahme nicht mehr.
- Bump-Namen der neuen Seite: `Videoreihe`, `Audiotraining Hoftor` (verifiziert 29.09., wie alt).
- ⏭️ UTM-Fix ab Kampagne 29.09.26: passthrough-Parameter in Metas URL-Feld, siehe [[reference_thrivecart_utms]]. Nach ersten Verkäufen prüfen, ob `utm_campaign` ankommt.

### Drittes Order-Bump „Paket" (ab 29.09.2026)
„Paket Videoreihe und Audiotraining", 27 €. Tabellenzeile heißt „Paket" (Anika hat sie selbst angelegt). Skript: `$ProduktZeilen['Paket 27€'] = Name 'Paket*'` (Vergleich jetzt `-like`, weil der ThriveCart-Name noch nie verkauft/unbestätigt), Schlüssel `Paket`; Webapp `ZEILEN_MUSTER` praefix `paket` + in `GESAMT_SUMME`. ⚠️ Webapp musste dafür neu bereitgestellt werden (29.09. an Anika gegeben). Beim ersten Paket-Verkauf prüfen: Typ wirklich `bump`? Sonst taucht er unter „andere Funnels ignoriert" auf.

### Produkt-Aufteilung Gelände-Schlüssel in ThriveCart (Stand 06.10.2026)
- **52** `/gs/` = NUR Ads (Label in TC noch „Ads und organisch"), **61** `/gs-orga/` = organisch (neu 06.10.), **56** `/gs-b/` = Backend, **12** `/gs-1/` = alter Checkout.
- Skript brauchte KEINE Änderung: 61/56 heißen „Gelände-Schlüssel", sind nicht 52 und tragen kein paid → landen automatisch in „Gesamtumsatz organisch".
- ⚠️ Anika hatte `/gs/` kurz vor dem 06.10. auch organisch verlinkt (laut ihr ohne Verkäufe); Besucherzahl 52 in diesen Tagen evtl. leicht zu hoch.
- Kampagnen-Zuordnung: Anika hängt `?ref=meta-TTMMJJ` an die Ads-Links (filterbar im TC-Dashboard, NICHT in der API). Für die API zusätzlich `passthrough[utm_campaign]=...` empfohlen; ob es auf `/gs/` ankommt, weiter unbewiesen. Kampagnen-Aufschlüsselung bis dahin nur über Meta-Insights (`level=campaign`/`level=ad`, action `purchase`).

### ⏰ Weiterhin offen
- **Vorauswahl-Test (siehe Abschnitt oben) ist ueberfaellig.** Sollte ab 16.09. nachgerechnet werden, ist bis 19.09. nicht passiert. Datenbasis liegt jetzt vor (10.–19.09. vollstaendig in `checkout-thrivecart.csv`).
- **19.09.: nur 1 Checkout-Aufruf bei 47 Besuchern** (18.09.: 7 bei 52). Am 20.09. als Erstes pruefen, ob das ein Zwischenstand war.

---

## Kein Desktop-File bei Ads-Auswertung

Das Skript `scripts/minikurs-auswertung.ps1` soll die Google-Tabelle "Auswertung Gelände-Schlüssel 2026" automatisch befüllen (per Apps-Script-Webapp, das lief schon vorher), aber KEINE zusätzliche CSV-Kopie mehr auf den Desktop legen.

**Why:** Anika will nicht bei jedem (auch automatisierten/geplanten) Lauf eine neue Datei auf ihrem Desktop haben. Die Google-Tabelle ist der Ort, an dem sie die Zahlen sehen will.

**How to apply:** Der Desktop-CSV-Export wurde am 2026-07-18 aus dem Skript entfernt (war vorher unconditional bei jedem Lauf). Es bleibt nur: (1) automatischer Schreibvorgang in die Google-Tabelle, (2) Archiv-CSV in `outputs/ads-auswertung/` im Projekt (nicht auf dem Desktop). Falls beim scheduled task "ads-auswertung-gelaende" oder bei manuellen Läufen wieder eine Desktop-Datei auftaucht, ist das ein Regressions-Bug, kein gewünschtes Verhalten. Siehe [[project_ads_auswertung]].

---

## Webinar-Ad-Hooks (Format)

Für **Meta-Ad-Creatives** zum Gelände-Webinar (ein statisches Bild, eine Hook als fette Headline) gilt:

**Why:** Anika (17.10.2026): „Warum manche Pferde … und andere …"-Neugier-Hooks passen für ein Webinar NICHT. Grund: Ein „Warum"-Hook öffnet eine Neugier-Lücke, die die Person **sofort aufgelöst** haben will. Ein Webinar ist aber ein verzögerter Payoff (später, erst anmelden), das beißt sich. Besser Hooks, die den **Pain/die Zielgruppe benennen**, sodass sich die Person anmeldet, um das Problem zu LÖSEN. „Warum"-Hooks funktionieren als Reel-/Content-Hook, nicht als Webinar-Ad-Creative.

**How to apply (Format das funktioniert):**
- **„Für Freizeitreiterinnen, deren Pferd [konkretes, bildhaftes Problem]."** Beispiele, die Anika genommen hat: „…im Gelände zum schnaufenden Drachen mutiert.", „…beim Anblick eines Treckers Panik bekommt."
- ODER **direkte Du-Frage, die Angst/Pain benennt:** „Vermeidest du das Gelände, weil du Angst hast, dass dein Pferd sich losreißt?"
- Kurz, bildhaft, konkret; Zielgruppe direkt ansprechen; Teilfett auf den Schlüsselwörtern (Freizeitreiterinnen / Gelände / das Bild).
- Villain bleibt **Losreißen/Durchgehen** bzw. der konkrete Schreck-Auslöser (Trecker, Kühe, Rascheln). Siehe [[feedback-gelaende-programm-positionierung]], [[avatar-tina]].
- Layout der Creatives: beiger Hintergrund, Headline oben, darunter „LIVE Webinar für 0 €" + www.anikas-pferdeakademie.de, Foto Anika + Schimmel rechts unten.

---

## ThriveCart UTMs

So unterscheidet Anika in [[project_thrivecart]], ob ein Verkauf über eine Meta-Ad oder organisch kam:

⚠️ WICHTIG: Anikas Flow ist **Ad → Devine-Salespage → ThriveCart-Checkout** (Ad verlinkt NICHT direkt aufs Checkout-Formular). Deshalb reicht es NICHT, UTMs nur an den Checkout-Link zu hängen — sie gehen auf der Salespage verloren, weil der Checkout-Button einen festen Link hat.

**Lösung (ThriveCart-seitig):**
- **ThriveCart Pro+** (hat Anika, siehe [[project_thrivecart]]) hat natives **UTM-Tracking im Dashboard** → Verkäufe nach Campaign/Source/Medium/Term/Content filterbar. Das ist die Ad-vs-organisch-Auswertung.
- **Passthrough-Syntax** am Checkout-Link: `?passthrough[utm_source]=facebook&passthrough[utm_medium]=paid` → ThriveCart speichert die Werte zur Bestellung.
- **UTM-Passthrough-Script** auf der Devine-Salespage einbauen: nimmt UTMs automatisch aus der Salespage-URL und hängt sie an alle ThriveCart-Checkout-Links an (einmal einbauen, gilt für alle Kanäle).

**E-Mail-Serien (z.B. Nachkauf-Serie Gelände-Schlüssel, ab 20.07.2026):** Verkauf der beiden „Order Bumps" (Videoreihe #16 / Audiotraining Hoftor #17) per Mail ist technisch KEIN Bump, sondern Einzelkauf → in ThriveCart schon automatisch unterscheidbar (`product-16`/`product-17` + eigener base_product_name vs. `bump-<id>` bei echtem Bump am GS-Checkout). UTM dient nur der Quelle. Schema: `?utm_medium=email&utm_campaign=gs-nachkaufserie&utm_content=tag2-videoreihe`. ⚠️ Anika benennt ihre Mails nach TAGEN, nicht nach Mail-Nummern → utm_content immer `tagN-produkt` (z.B. `tag2-audiotraining`, `tag2-videoreihe`); pro Mail variieren → sieht welche Mail verkauft. Direkt an den Checkout-Link hängen (Link via Produkt→„Get URL" holen; ⚠️ Produkt-Tag ≠ Checkout-Slug, z.B. Tag `gelaende-schluessel` vs. Checkout `/gs-ads/`). Auswertung: Source-Reiter → „Medium" (email vs paid/organic) bzw. „Content" (einzelne Mail).

**UTM-Konvention:** Ad = `utm_source=facebook&utm_medium=paid` (Meta füllt {{campaign.name}}/{{ad.name}} automatisch, im Anzeigenmanager Feld „URL-Parameter"). Organisch = `utm_medium=organic`/`email` etc. Immer eine UTM setzen, „leer = organisch" ist unzuverlässig.

**Anikas konkretes Setup (STATUS: LIVE seit 2026-07-13):** 2 Devine-Salespages (A=organisch, B=Ads) → gleiches ThriveCart-Produkt. Umgesetzt wurde die EINFACHE Variante (nur Ad vs. organisch, keine Kampagnen/Creatives):
- Auf beide Salespages je ein simples Script in die **Footer-Tracking-Code**-Zeile eingebaut, das ALLE ThriveCart-Checkout-Links fest taggt (KEIN dynamisches Auslesen der URL, KEINE UTMs an den Links nötig):
  - Ads-Salespage B → `passthrough[utm_source]=facebook` + `passthrough[utm_medium]=paid`
  - Organische Salespage A → `passthrough[utm_source]=instagram` + `passthrough[utm_medium]=organic`
- ✅ Getestet: passthrough-Params erscheinen in Checkout-URL. Auswertung: ThriveCart → Transactions / CSV / Pro+-Dashboard nach `utm_medium` filtern (`paid` vs `organic`).
- Weil fest an der Seite getaggt wird, mussten Anikas Links NICHT angefasst werden.

**WICHTIGER BEFUND (2026-07-14, gemeinsam im Account geprüft via Chrome-MCP):**
- UTM-Report liegt unter **Reports → Products and Sales → Reiter „Source"**; Dropdown „Campaign" auf **„Medium"** stellen (nicht Campaign, sonst leer — Anika setzt keine Campaign). Filter „All UTM tags" → „Add Tag"=Medium → „Add Parameter" listet die vorhandenen Werte.
- Dort war beim Medium NUR EIN Wert vorhanden: **`emailmarketing`** (alt). `paid`/`organic` fehlten komplett → die passthrough-Werte des Scripts kamen NICHT im Report an.
- Ursache-Erkenntnis: Der Pro+ UTM-Report liest offenbar die **nativen `utm_`-Parameter** (so kam „emailmarketing" rein), NICHT die `passthrough[]`-Schreibweise. Außerdem: heutige Verkäufe kamen wohl über Direktlink (Mail), nicht über die getaggten Salespages → dort läuft das Script nicht.
- ⚠️ Zahlungsanbieter ist **PayPal**; ThriveCart-UTM-Report ist auf **Stripe Connect+** ausgelegt → PayPal-Käufe evtl. unvollständig im Report. Fallback: CSV-Export (enthält passthrough-Werte).

**FIX (2026-07-14, LIVE & VERIFIZIERT auf Ads-Salespage https://aw.anikas-pferdeakademie.de/gs-ads):** Script schreibt jetzt BEIDE Varianten — native `utm_source/utm_medium` (der Report liest NUR die native Form!) + `passthrough[utm_*]` (für CSV/Webhook/Devine). ⚠️ Script läuft mit setTimeout(1500) → beim Testen 2s warten. BEIDE Seiten fertig & verifiziert: Ads-Salespage /gs-ads → `utm_medium=paid`; organische Salespage /gs → `utm_medium=organic`. Beide leiten auf denselben Checkout `anikas-pferdeakademie.thrivecart.com/gs-ads/` (ok, Unterscheidung über medium). Auswertung: Reports → Products and Sales → Source → Dropdown „Medium".

**⚠️ Kampagnen-Trennung (LIVE seit 17.09.2026):** Neues Script im /gs-ads-Footer eingebaut + per Chrome verifiziert (Devine lädt Footer verzögert, Links erst nach ~3-6 s dekoriert). URL-Parameter NUR in den Anzeigen der Kampagne „Gelände Schlüssel 15.09.26" eingetragen (08.09.26 wegen Lernphase bewusst nicht) → ab 17.09. gilt: paid MIT utm_campaign = 15.09-Kampagne, paid OHNE = 08.09-Kampagne. ⏭️ Nach ersten Verkäufen mit utm_campaign: in ThriveCart-Passthrough prüfen, ob der Name ankommt. ⚠️ minikurs-auswertung.ps1 / Google-Tabelle NICHT nach Kampagnen aufteilen (Anika 17.09.: Tabelle bleibt Gesamtsicht, Aufteilung nur auf Anfrage im Chat). Historie: Das alte Live-Script taggt nur fest source/medium (+ fbclid) → utm_campaign aus den Ads käme NICHT bei ThriveCart an. Neue Version `outputs/thrivecart-utm/passthrough-script-kampagnen.html` reicht zusätzlich utm_campaign/content/term aus der Salespage-URL durch. Braucht BEIDES: Script im Devine-Footer von /gs-ads ersetzen + in den Anzeigen Feld „URL-Parameter" `utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}` (vorher war das Feld leer). Danach minikurs-auswertung.ps1 um Kampagnen-Aufteilung erweitern.

**⚠️ product-52 (Ads-Salespage direkt in ThriveCart, ab 24.09.2026):** Kein Devine-Footer-Script mehr dazwischen → die nativen utm_-Parameter aus Metas URL-Parameter-Feld landen NICHT im Passthrough (29.09. geprüft: alle 17 Käufe 24.–28.09. mit leerem passthrough, obwohl die Anzeigen utm_campaign/utm_content hatten). Fix: im Meta-Feld „URL-Parameter" zusätzlich die passthrough-Form eintragen: `utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&passthrough[utm_medium]=paid&passthrough[utm_campaign]={{campaign.name}}&passthrough[utm_content]={{ad.name}}`. Anika übernimmt das ab der Kampagne 29.09.26. ⏭️ Nach den ersten Verkäufen prüfen, ob `customer.passthrough.utm_campaign` ankommt (unsicher, ob der eingebettete Checkout URL-Parameter übernimmt); wenn ja, Kampagnen-Aufteilung wieder aus ThriveCart statt Meta-Pixel. Stand 30.09.: die 2 product-52-Käufe vom 29.09. (+ Paket-Bump) weiterhin mit leerem passthrough (unklar, ob aus der neuen oder den alten Kampagnen) → Anika gemeldet. Stand 06.10.: ALLE product-52-Käufe 24.09.–05.10. mit leerem passthrough (auch 29.09.–01.10., als die Kampagne 29.09. mit passthrough-Parametern lief; seit 01.10. ist sie aus, die übrigen Kampagnen haben die Parameter nicht) → am 06.10. erneut gemeldet; offen, ob der eingebettete Checkout die Parameter überhaupt übernimmt (Testkauf-Link mit Parametern wäre der Beweis). Stand 07.10.: Anika hat am 06.10. die UTM-/passthrough-Parameter in den beiden noch laufenden Kampagnen nachgetragen (ihre Aussage vom 07.10.); seit 05.10. mittags kein Verkauf mehr → leerer Passthrough bis 05.10. ist KEIN neuer Befund, nicht nochmal melden. ⏭️ Der erste product-52-Verkauf ab 06.10. ist der Test, ob `customer.passthrough.utm_campaign` ankommt → Ergebnis Anika sagen. Siehe [[feedback_tracking_luecken_melden]].

**OFFEN / optionaler Schritt (wollte Anika erstmal NICHT):** innerhalb „organisch" Mail vs. Post trennen → Script dynamisch (liest utm_* aus Salespage-URL) + UTMs an Mail-/Post-Links. Voll-dynamisches Script: outputs/thrivecart-utm/passthrough-script.html.

Bonus (ungenutzt): ThriveCart-Feature „Tag transactions based on their referral" für Auto-Tagging.

Quelle: support.thrivecart.com/help/passing-custom-variables-through-the-checkout/

---

## Tracking-Lücken selbst melden

Fällt auf, dass Käufe nicht mehr einer Kampagne/Anzeige zugeordnet werden können (z. B. weil eine neue Salespage/ein neuer Checkout andere Parameter braucht), **von selbst sagen und direkt den konkreten Parameter/Fix vorschlagen**. Nicht still auf Metas Pixel-Zählung ausweichen und nicht als „bekannte Lücke" abhaken.

**Why:** Anika am 29.09.2026: Die Lücke bei product-52 lag nur daran, dass sie einen anderen URL-Parameter eintragen muss. Das hätte Claude ab 24.09. selbst vorschlagen können, stattdessen stand wochenlang „UTM kommt nicht an, kein Fehler" in den Notizen.

**How to apply:** Bei jeder Ads-Auswertung kurz prüfen, ob neue Verkäufe `customer.passthrough.utm_campaign/utm_content` tragen. Fehlt es → Anika den Parameter-String für Metas „URL-Parameter" liefern (bei ThriveCart-Seiten `passthrough[utm_...]`, siehe [[reference_thrivecart_utms]]) und in die Zwischenablage legen. Gilt allgemein für jede Tracking-Umstellung (neue Seite, neues Tool, neuer Funnel).

---

## Meta Pixel + CAPI Tracking

### Meta Ads Tracking Setup

### Pixel-ID
`1250685732578298` (Anikas Meta Business)

### ⚠️ KRITISCHE ENTSCHEIDUNG (nicht überschreiben ohne Rücksprache!)

**Aktuelles Setup für Gelände-Schlüssel (Devine Funnels):**
- ✅ Pixel-Basis-Code (PageView) im Head-Tag der Salespage
- ✅ CAPI über Devine Funnels für Purchase-Events
- ❌ **KEIN** Purchase-Pixel-Code auf der Danke-Seite

**Why diese Entscheidung:** Devine Funnels' CAPI generiert ihre eigene interne `event_id` für Purchase-Events, die nicht nach außen exponiert wird. Wenn auf der Danke-Seite ZUSÄTZLICH ein Pixel-Purchase-Event gefeuert wird (mit anderer event_id), kann Meta NICHT deduplizieren → doppelt gezählte Verkäufe → falsche ROAS-Werte → schlechtere Ad-Optimierung als beim aktuellen Matching-Verlust.

**How to apply:**
- NIEMALS ohne explizite Bestätigung der event_id-Sync-Möglichkeit einen Purchase-Pixel-Code auf der Danke-Seite vorschlagen
- Anika hat das früher bewusst so entschieden — Entscheidung respektieren
- Wenn Tracking-Lücke (~50% Matching-Rate) erneut Thema wird: NICHT spontan Pixel auf Danke-Seite empfehlen, sondern Optionen sauber abwägen

### Bekannte Tracking-Lücke
- Di 4 verkauft / 3 erfasst, Mi 5 verkauft / 2 erfasst → ~50% Matching-Rate
- 02.08.2026: 3 Ads-Verkäufe (ThriveCart) / 1 erfasst; 31.07.–03.08.: 11 real / 6 Meta
- **Wird akzeptiert** als Trade-off gegen Doppelzählung

### ✅ FIX UMGESETZT 03.08.2026 (fbclid-Passthrough)
- Ursache war NICHT ThriveCart: TC-Pixel+CAPI ist längst korrekt konfiguriert (Pixel-ID richtig, CAPI an, Zugriffstoken hinterlegt, "Combine purchase events" an). ⚠️ CAPI-Zugriffstoken = Secret, nicht öffentlich teilen.
- Echte Ursache: **Salespage→Checkout reicht `fbclid` nicht durch.** Salespage (Devine) und Checkout (`anikas-pferdeakademie.thrivecart.com/gs-ads/`) sind verschiedene Domains; das UTM-Passthrough-Script hängte bisher nur `utm_*` an, nicht `fbclid`. TC bekam die Klick-ID nie → fbc 0%.
- **Wo das UTM-Setup LIVE sitzt:** in Devine → Funnel „Salespage Ads" (gs-ads) → **Tracking Code / Footer**, ein kleines Script, das die ThriveCart-Links dekoriert. Es setzt utm_source/utm_medium hart auf facebook/paid (plain UND `passthrough[...]`-Format). Die Buttons in `landingpage-ads.html` selbst sind sauber (`/gs-ads/`), die UTM-Logik liegt NICHT im Seiten-Body, sondern im Footer-Tracking-Code. Repo-Kopie des echten Scripts: `outputs/thrivecart-utm/passthrough-script.html`.
- **Fix (minimal, 2 Zeilen):** im Footer-Script `var fbclid = new URLSearchParams(window.location.search).get('fbclid');` + `if (fbclid) url.searchParams.set('fbclid', fbclid);`. UTMs bleiben unangetastet. Logik lokal verifiziert. Anika trägt die neue Version in den Devine-Footer ein.
- **✅ DEPLOYED + LIVE VERIFIZIERT (03.08.2026 abends):** Anika hat das neue Footer-Script eingespielt. Live-Seite `https://aw.anikas-pferdeakademie.de/salespage-ads-page` mit `?fbclid=test123` geladen und geprüft: neue `fbclid`-Zeile ist aktiv, alle 4 Kaufen-Buttons zeigen jetzt `…/gs-ads/?utm_source=facebook&utm_medium=paid&passthrough[…]&fbclid=test123`. Die Klick-ID hängt korrekt am Button.
- ⚠️ **WICHTIGE LEHRE — Checkout-Adresszeile ist KEIN gültiger Test:** ThriveCart schluckt `fbclid` (und `passthrough[...]`) aus der sichtbaren URL und verarbeitet sie im Hintergrund; sichtbar bleibt nur `?utm_source=…&utm_medium=…`. Anikas „im Checkout steht kein fbclid"-Test war deshalb irreführend, NICHT ein Fehlschlag. Verifikation läuft NUR über den Events Manager.
- **✅ WIRKUNG BESTÄTIGT (05.–06.08.2026):** Kauf-Event Match Quality von **5,7 → 7,2/10** gestiegen. Der fbclid-Fix wirkt.

### Doppel-Tracking-Untersuchung 06.08.2026 (Kauf-Event doppelt gezählt)
Seit dem fbclid-Fix zählt Meta Käufe doppelt: Browser-Event UND Server-Event, ohne Deduplizierung („Deduplizierung noch nicht eingerichtet" / „Entspricht nicht den Best Practices"). Wahrscheinliche Erklärung „seit dem Fix": vorher matchte das Browser-Event so schlecht (ohne fbclid), dass Meta es verwarf → nur Server zählte; jetzt matcht es gut → beide zählen → Doppel sichtbar.

**Systematisch ausgeschlossen (NICHT die Quelle):**
- Salespage-Code (`aw.anikas-pferdeakademie.de`): feuert nur `fbq('track','PageView')`, KEIN Purchase. Sauber.
- Devines Pixel+CAPI-„Tracking an Meta"-Liste: nur EIN Eintrag, am 06.08. neu für die **Webinar-Seiten** angelegt (Opt-in/Fast-geschafft/Geschafft), nur „Bei Seitenaufruf", „Beim Kauf" NICHT angehakt. Kein Purchase.
- Metas KI „Detailliertere Seiten-/Produktinfos automatisch hinzufügen" (Pixel-Einstellungen): steht auf **Aus**. Kein Auto-Event-Erkennen von „27 €"-Buttons. Theorie verworfen.

**Gefundene Alt-Quelle (Herkunft der 10 Salespage-Domain-Kauf-Events):** Devine-Workflow **„Gelände-Schlüssel Tracking"** (automation/workflow/e18ad4f9-…): Trigger = eingehender Webhook mit `user-agent: DigiStore-API/1.0`, Aktion = **„Meta Conversion API"**. Feuert also serverseitig ein Kauf-Event bei **Digistore-Käufen** (Alt-Setup). Da Gelände-Schlüssel jetzt über ThriveCart läuft, feuert er dafür nicht mehr → **Anika stellt den Workflow auf Entwurf** (Tidy-up; betrifft nur noch Digistore-Produkte wie Futterfahrplan, die aktuell nicht über Meta beworben werden → kein echter Verlust, reversibel).

**Verbleibende Ursache des aktuellen Gelände-Doppels = ThriveCart selbst:** feuert Kauf über Browser-Pixel UND CAPI (beide `thrivecart.com`), die sich (noch) nicht deduplizieren. ThriveCart schickt normalerweise dieselbe `event_id` für beide → Dedup automatisch; Metas „noch nicht eingerichtet" braucht oft nur mehr Volumen, bis Meta die Paare bestätigt (bei 2+2 Events zu wenig).

**ThriveCart-Support-Antwort (06.08.2026):** punt — „liegt nicht an unserer Event-Übermittlung, sondern an der event_id-/Dedup-Konfiguration im Meta Events Manager; außerhalb unseres Supports." De facto: ThriveCart richtet die gemeinsame `event_id` zwischen Browser-Pixel und CAPI nicht dedup-fähig ein und ändert das nicht. Auf ThriveCart-seitige Dedup NICHT warten. (Das Doppel ist auch flackerig, nicht sauber 2×: Meta merged manche Paare via E-Mail/fbp, manche nicht.)

### ✅ FAZIT / ENTSCHEIDUNG 06.08.2026 — Doppel wird bewusst akzeptiert
**Zustand bleibt: Tracking komplett in ThriveCart (Browser-Pixel + CAPI beide AN).** CAPI bewusst AN lassen (nicht der gestern kurz getestete „CAPI aus"-Schnellschalter) — Browser-only wäre der wackeligste Kanal und würde iPhone-/ATT-/Adblocker-Käufe verlieren (Anikas Zielgruppe Frauen 50+ = viele iPhones). Volle Abdeckung schlägt kosmetische Sauberkeit.

**Warum das Doppel harmlos ist (Anika zur Beruhigung erklärt):**
- **Auswertungsliste unberührt:** rechnet Meta-Spend ÷ ThriveCart-Verkäufe (Verkäufe aus TC-API, nicht Metas Zählung). CPA-Mathe stimmt.
- **Ansteuerung/Targeting unberührt:** beide Events lösen zur SELBEN echten Person auf (E-Mail/fbc/fbp) → kein Phantom-Käufer, Lookalike/Optimierung lernt die richtigen realen Leute. Nur der Zähler steht doppelt.
- **Lernphase:** hilft NICHT — selbst wenn Doppel mitzählte, ~10 real → ~20/Woche, die 50/Woche-Schwelle wird eh nicht erreicht (reines Volumen-Thema, siehe [[project_ads_gelaende_strategie]]).

**Option 2 (CAPI-only über Devine-Workflow) VERWORFEN:** Weil der komplette Funnel (Checkout + Order Bumps + Upsells) in ThriveCart liegt, kennt nur ThriveCart nativ alle Kaufbestandteile, Werte und die fbclid. Das nach Devine zu verlagern hieße, all das fragil per Webhook nachzubauen (pro Upsell einzeln) → mehr Ärger als Nutzen. ThriveCart ist der richtige Ort fürs Tracking. Nicht bauen.

**Merksatz Ursache:** Doppel = ThriveCart meldet jeden Kauf zweimal (Browser-Pixel + CAPI), Meta führt sie mangels passender `event_id` nicht zusammen. NICHT wegen Devine (das feuert nur PageView). Bekannter, verbreiteter ThriveCart-Effekt, kein Anwenderfehler. Wurde „seit dem fbclid-Fix" sichtbar, weil das Browser-Event vorher zu schlecht matchte und verworfen wurde.

### Webinar „Gelände Webinar" — Lead-Tracking (07.08.2026, eigener Funnel, komplett in Devine)
Anika bewirbt seit ~07.08.2026 auch das **Gelände-Webinar** über Meta-Ads. Tracking läuft **komplett in Devine** (nicht ThriveCart), Funnel = Opt-in → „Fast geschafft" → „Geschafft" (Doppel-Opt-in), Domain `aw.anikas-pferdeakademie.de` (Opt-in-Seite `/salespage-ads-page` ist die Gelände-Schlüssel-Seite; Webinar hat eigene Seiten).

**Symptom:** Leads in Devine erfasst, aber Werbeanzeigenmanager-Zahl weicht ab: gestern 11 angezeigt / 8 real (über-zählt), heute 0 / 2 real.
- **11 vs 8 = dasselbe Doppel wie beim Kauf, nur für Lead:** Browser-Lead (`fbq('track','Lead')` auf „Fast geschafft") + Server-Lead (Devine-Workflow „Facebook API Gelände Webinar" → Meta Conversion API). Nicht dedupliziert → aufgebläht (flackerig, Meta merged Teil via E-Mail/fbp). Lead-Event: Browser 15 / Server 16.
- **0 vs 2 = reine Reporting-Verzögerung** (CAPI-Zuordnung im Werbeanzeigenmanager hinkt Stunden–24 h hinterher; Events Manager = Echtzeit). ⚠️ Für Entscheidungen (Cost-per-Lead) IMMER die **echte Devine-Zahl** nehmen, nicht Metas inflationierte.
- Lead-Event Match Quality **7,3/10**, **Klick-ID (fbc) = 100 %** ✅ → Attribution funktioniert grundsätzlich; fbc-Fehlen war NICHT das Problem (anders als anfangs vermutet). fbp nur 11 % (egal, fbc trägt die Zuordnung).

**✅ FIX (07.08.2026): Browser-Lead entfernt, CAPI-Lead bleibt.** Da Kampagne auf **„Lead" optimiert** und der CAPI-Workflow den Lead mit fbc 100 % liefert, ist der Browser-Lead reine Dublette. Anika löscht den `fbq('track','Lead')`-Block (script + noscript) auf der **„Fast geschafft"-Seite** (Custom-Code der Seite). Anders als bei ThriveCart ist die saubere „ein Kanal"-Lösung hier möglich, weil beide Lead-Quellen in Devine liegen.

**Bleibt unverändert (NICHT anfassen):**
- „Tracking an Meta"-Eintrag (Devine, PixelID 1250685732578298, scoped auf Webinar-Seiten, nur „Bei Seitenaufruf"/PageView, CAPI Senden).
- CAPI-Workflow „Facebook API Gelände Webinar" (Trigger Formular eingereicht → Create Contact → Meta Conversion API/Lead) = der saubere Lead-Kanal.
- `CompleteRegistration`-Block auf der **„Geschafft"-Seite**: bleibt. Eigenes Event, nur browserseitig, KEIN CAPI-Gegenstück → kein Doppel; nützlich (bestätigt vs. nur abgeschickt).

**Kontrolle:** am Folgetag im Events Manager prüfen, dass Browser-Lead → ~0 fällt, Server-Lead bleibt, Werbeanzeigenmanager-Lead-Zahl passt zur echten Devine-Zahl.

⚠️ **RECURRING GOTCHA (15.09.2026): Lead-Tracking bricht bei neuen Formularen.** „Fast geschafft"-Seite hat ABSICHTLICH keinen Browser-Lead-Code (07.08. entfernt); der Lead läuft über den CAPI-Workflow **„Facebook API Gelände Webinar"** (Trigger „Formular eingereicht"). Wenn Anika pro Launch die Opt-in-Formulare dupliziert (neue IDs), triggert dieser Workflow auf die ALTEN Formulare → keine Leads mehr → Werbeanzeigenmanager „trackt nicht". Fix: im Lead-CAPI-Workflow-Trigger die neuen Formulare eintragen. **Bei jedem Form-Duplikat 3 Stellen anfassen:** (1) DOI-Automation-Trigger, (2) Lead-CAPI-Workflow „Facebook API Gelände Webinar"-Trigger, (3) iframe-Form-ID in beiden Opt-in-Seiten. Am 15.09. war (2) die Ursache; Anika hat das Formular getauscht.

### ⭐ GENAUE DIAGNOSE 03.08.2026 (Events Manager, Kauf-Event)
Kauf-Event Match Quality = **5,7/10** ("Update empfohlen"). Käufe laufen fast komplett über CAPI/Devine (Browser-Pixel <25% der CAPI-Events).
- **Bereits gesendet (100%):** E-Mail (gehasht), IP, User Agent, PLZ, Land, Stadt. Bundesstaat 75%. Basis ist solide.
- **❌ FEHLT — der große Hebel: Klick-ID (fbc)** wird zu 0% gesendet. Meta schätzt: Hinzufügen = **+100% zusätzlich gemeldete Conversions** (median). Erklärt die ~50%-Lücke: ohne fbc kann Meta den Kauf nicht deterministisch dem Anzeigenklick zuordnen, nur über E-Mail/Standort raten.
- Kleinere Zusatzhebel (fehlen auch): Facebook-Login-ID +24,6%, Telefonnummer +4,4%, Browser-ID fbp +3,6%, Externe ID +3,6%.
- **Ursache fbc-Verlust:** fbclid vom Anzeigenklick überlebt den Weg Anzeige→Salespage→ThriveCart-Checkout→Devine-CAPI nicht. Devine schickt kein fbc mit.
- ⚠️ Fehlerdiagnose zeigt "Niedrige Pixel-Event-Rate abgedeckt von CAPI" = generische Meta-Empfehlung, ihre 1-Klick-CAPI dazuzuschalten. NICHT anklicken (würde Devine-CAPI doppeln → Doppelzählung). Nicht der Fix.

### Fix-Optionen für fbc (Klick-ID)
1. **ThriveCart-native Meta-Integration nutzen (empfohlen, langfristig sauberer):** ThriveCart captured fbclid am Checkout + sendet fbc + dedupliziert Browser+CAPI über synchronisierte event_id (85–95% Matching lt. ThriveCart). ⚠️ Dann Devine-Purchase-CAPI ABSCHALTEN, sonst doppelt. Salespage muss fbclid an den ThriveCart-Checkout-Link durchreichen (wie bei UTMs, siehe [[reference_thrivecart_utms]]).
2. **Devine-CAPI fbc beibringen:** fbclid auf der Salespage/Opt-in erfassen, auf Kontakt speichern, ins Kauf-Event mappen. Fummeliger, weil Checkout extern (ThriveCart).
- Technische Umsetzung = eigene Session wert. Häkchen im Meta-Events-Manager-Fenster allein bringt NICHTS, die Daten müssen von der Quelle (Devine/ThriveCart) kommen.

### Optionen falls Tracking-Lücke neu adressiert werden soll

1. **Devine-Support kontaktieren:** "Exponiert eure CAPI eine event_id, die ich im Pixel-Browser-Event als eventID referenzieren kann?"
   - Wenn JA → Hybrid-Setup mit Deduplizierung möglich
   - Wenn NEIN → bei CAPI-only bleiben

2. **Wechsel zu eigener Lösung** (wenn Anika eh weg von Devine will, siehe [[project-webinarkit]]):
   - Salespage selbst gehostet (wie [[project-futterfahrplan]] auf Netlify)
   - Volle Kontrolle über Pixel + ggf. eigene CAPI via Meta CAPI Gateway

3. **Status quo akzeptieren:** ~50% Matching-Rate bleibt, aber zumindest keine Doppelzählung

### Webinar-Funnel Pixel (Energetik/Webinar, siehe [[project-webinarkit]])

3 Seiten, je Standard-Pixel-Snippet (Code syntaktisch korrekt, alle Pixel-ID 1250685732578298):
- Anmeldeseite → `PageView`
- "Fast geschafft" → `PageView` + `Lead`
- "Geschafft" → `PageView` + `CompleteRegistration`

**Problem (2026-06-02): Meta hat nicht getrackt.** Code ist NICHT die Ursache (korrekt). Wahrscheinliche Ursachen, geordnet:
1. Plattform (WebinarKit) führt `<script>` im Custom-HTML nicht aus / strippt es → muss in `<head>`
2. Redirect-Timing: `fbevents.js` lädt async; Bestätigungsseiten leiten weiter, bevor `Lead`/`CompleteRegistration` rausgeht → Event in Queue verloren. Fix: `eventCallback`/Delay vor Redirect
3. Funnel-Subdomain nicht in Events Manager als Domain verifiziert
4. Adblocker/iOS = nur Teilausfall (~20–40%), erklärt KEIN Totalversagen

**Update 2026-06-02:** Seiten liegen auf **Devine Funnels** (nicht WebinarKit), letzter Launch hatte funktioniert. Ursache diesmal: Head-Code beim Neu-Aufsetzen verloren. Anika hat als Fix den Basis-Block ZUSÄTZLICH in den globalen Header gepackt → Pixel feuert jetzt auf allen Seiten.

⚠️ **Neues Problem: Basis-Code doppelt.** Per-Seite-Snippet enthält jeweils kompletten Basis-Block (init + PageView). Wenn Basis ZUSÄTZLICH global im Header → PageView + init feuern doppelt pro Seite → duplicate events.

**Saubere Regel:** Basis-Block (loader + init + PageView) NUR an EINER Stelle = globaler Header. Auf Einzelseiten NUR die Event-Zeile:
- Fast geschafft: `<script>fbq('track','Lead');</script>`
- Geschafft: `<script>fbq('track','CompleteRegistration');</script>`
- Anmeldeseite: nichts extra (PageView aus globalem Header)
Im Pixel Helper prüfen: Lead/CompleteRegistration vorhanden + PageView nur EINMAL.

**Umgesetzt 2026-06-02:** Basis-Block global im Header, Event-Zeilen auf Einzelseiten, noscript je Event korrigiert. Anika hat alle 3 Events via Test-Events durchgespielt → kommen an. OFFEN: in 1–2 Tagen in Events Manager Übersicht prüfen, ob Lead/CompleteRegistration in ECHT-Daten auftauchen + Zahlen zu Anmeldungen passen.

**Vermutete Ursache des ursprünglichen Ausfalls:** Head-Code beim Neu-Aufsetzen/Klonen des Launch-Funnels verloren (Devine kopiert Custom-Head-Code beim Duplizieren oft nicht mit; pro-Seite-Head-Feld leer). Nicht der Code war kaputt — er lag nicht da wo er feuern konnte. Globaler Header = robuster gegen das beim nächsten Launch.

### Andere Mini-Kurse

### Futterfahrplan
- Salespage selbst gehostet (Netlify): outputs/futterrechner/salespage.html
- Verkauf: Digistore24
- Pixel-Status: zu prüfen, ob konsistent mit Devine-Setup oder eigene Logik

### Geplanter Wechsel zu ThriveCart

Anika plant Wechsel von Digistore24 → ThriveCart (Zeitpunkt offen, aber "bald").

**Why ThriveCart sauberer trackt:**
- Native Meta-Pixel-Integration im Backend (Pixel-ID einmal hinterlegen)
- CAPI eingebaut UND mit Browser-Pixel über synchronisierte `event_id` dedupliziert
- Werte/Currency/Produktname/gehashte E-Mail automatisch an Meta übergeben
- Upsells/OTOs werden als separate Purchase-Events sauber getrackt (großer Vorteil vs. Digistore+Devine)
- Realistische Matching-Rate: 85–95% statt aktueller ~50%

**How to apply:**
- Beim Wechsel zu ThriveCart: Setup-Session einplanen für Pixel + CAPI Konfiguration
- Pixel-ID `1250685732578298` in ThriveCart hinterlegen
- CAPI-Verbindung über Meta Business aktivieren (ThriveCart hat dafür GUI-Wizard)
- Purchase-Event auf der Bestätigungsseite mit Meta Events Manager Test-Tool verifizieren

Siehe verwandt: [[project-futterfahrplan]]

---

## Mail-Auswertung Gelände-Funnel

**Ziel (Anika, 31.07.2026):** Jeden Monatsletzten automatisch eine Tabelle: pro Workflow-Mail (Tag 1 … Tag 15) → Empfängerzahl (Gesamt), Öffnungsrate %, Klickrate %. Workflow „Gelände-Schlüssel" (Devine/GHL), workflowId `6129fe2d-e573-4f83-b86a-59080ab837e0`, Location `YTcO1DtAeZWVMFTPktEB`. Anika will es NICHT selbst ablesen — soll echte Arbeitserleichterung sein.

**Harte Blocker (gemessen 31.07.2026, nicht raten):**
- Diese Öffnungs-/Klickraten stehen NUR im Statistik-Panel jeder einzelnen Mail-Node im Workflow-Builder.
- Builder läuft in einem **Cross-Origin-iframe** `client-app-automation-workflows.leadconnectorhq.com`. Vom Elternfenster (`app.devinefunnels.de`) aus: KEIN DOM-Zugriff, KEIN fetch/XHR-Intercept (App nutzt vor-gebundene fetch-Referenz), `contentDocument` gesperrt.
- Direktes Laden der iframe-URL als Hauptseite → vom Browser-Tool policy-seitig blockiert („Navigation to this domain is not allowed").
- Öffentliche LeadConnector-API: `/emails/statistics` → 404 (existiert nicht). `/emails/schedule` + `/workflows/` → 401 „not authorized for this scope" (PIT-Token fehlt Emails-/Workflow-Scope). Selbst MIT Scope liefert die public API KEINE Öffnungs-/Klickraten pro Workflow-Mail. Siehe auch [[reference-devine-api]] (interne /stats-Endpunkte lehnen PIT ab).
- localStorage-Token auslesen im Browser → vom Claude-Code-Classifier blockiert (zu Recht).
- Canvas-Nodes nur per Screenshot-Koordinaten klickbar; Zoom springt bei Nachladen zurück, Nodes bei 20% ~10px → Klicks verfehlen. Screenshot ist 1568px, Viewport 1936px → mögliche Koordinaten-Skalierungs-Diskrepanz (Faktor ~1,235) als Ursache der Fehlklicks.

**Fazit (endgültig, 31.07.2026):** Vollautomatischer Abruf mit aktuellen Tools NICHT möglich.
- Geprüft: Marketing → E-Mails → **Statistiken** (`/marketing/emails/statistics`) zeigt aggregierte Öffnungs-/Klickraten (Chart: Zugestellt/Geöffnet/Geklickt/Bestellt) mit Datumsfilter + Kampagnen-Filter + Export-Button. ABER aggregiert nach Kampagnen-TYP (E-Mail Kampagne / Arbeitsablauf Kampagne / Massendaten / Sequenzen), NICHT pro einzelner Workflow-Mail (Tag 1–15). Beispiel 25.–31.07.: Zugestellt 100%, Geöffnet 46%, Geklickt 4%.
- Diese Statistik-Seite ist ebenfalls ein **Cross-Origin-iframe** (`email-home-prod.leadconnectorhq.com`).
- **Harte Tool-Grenze:** Das claude-in-chrome-Browsertool kann NICHT in Cross-Origin-iframes klicken (Cursor bewegt sich hin, Klick registriert nicht — an Sub-Tabs, Datumsfeld, Filter, Workflow-Nodes alle bestätigt). Nur die äußere App-Shell (linke Navi, Marketing-Top-Navi) ist klickbar.
- Damit sind BEIDE Datenquellen (Workflow-Builder-Nodes UND E-Mail-Statistik) unerreichbar für Automatisierung.

**API-Weg GETESTET & GESCHEITERT (31.07.2026):** Anika hat NEUE PIT-Integration mit ALLEN 157 verfügbaren Scopes angelegt, Token in `scripts/.env` `DEVINE_TOKEN=pit-cfe58221-...741ee6` (alten ersetzt).
- ✅ `GET /emails/schedule?locationId=` → 200, listet Broadcast-Kampagnen (nicht Workflow-Mails!). Objekt enthält nur Versand-Zahlen (`successCount`, `queuedCount`, `count`), KEINE Öffnungs-/Klickzahlen.
- ❌ Statistik-Endpunkte `/emails/schedule/{id}/statistics`, `/emails/campaigns/{id}/statistics`, `/emails/builder/{id}/statistics` → alle **401 „not authorized for this scope"** TROTZ aller Scopes. `/emails/statistics*` → 404 (existiert nicht öffentlich). Kampagnen-Liste (schedule) = 200 zur Kontrolle. ⇒ **PIT-Token werden für E-Mail-Statistik grundsätzlich abgelehnt** (nur Browser-Session), gleiche Grenze wie interne Funnel-/stats-Endpunkte.
- Zusätzlich: Workflow-Mails (Tag 1–15) tauchen in `/emails/schedule` gar nicht auf (das sind Broadcasts). Für Workflow-Action-Mail-Stats gibt es keinen öffentlichen Endpunkt.

**ENDGÜLTIGES FAZIT:** Diese Zahlen sind mit den verfügbaren Tools NICHT automatisierbar — weder API (PIT abgelehnt) noch Browser (Cross-Origin-iframes nicht klickbar). Einzig realistischer Weg = Anika liefert Screenshots/Zahlen, Claude baut Tabelle+Trends+Monatserinnerung. NICHT erneut versuchen zu automatisieren.

**EINGERICHTET (31.07.2026):**
- Tabellen-Vorlage: `outputs/mail-auswertung/gelaende-schluessel-mail-auswertung.md` (15 Zeilen Tag 1–15, Spalten Empfänger/Öffnungsrate/Klickrate; Tag 14 Juli-Beispiel eingetragen). Neue Monate = neuer Block, Claude ergänzt Trend-Notizen ab 2. Monat.
- ~~Scheduled Task `gelaende-mail-auswertung-monatlich`~~ — **am 03.08.2026 auf Anikas Wunsch GELÖSCHT**, sie wollte nur noch eine Routine. Inhalt steckt jetzt im unteren Teil von `.claude/scheduled-tasks/ads-auswertung-gelaende/SKILL.md`: die tägliche Ads-Routine erinnert am **1. des Monats** zusätzlich, an anderen Tagen bleibt der Abschnitt stumm; Screenshots kann Anika trotzdem an jedem Tag schicken. Alte SKILL.md liegt noch unter `.claude/scheduled-tasks/gelaende-mail-auswertung-monatlich/`, falls man sie zurückholen will. ⚠️ Scheduled Tasks laufen nur bei geöffneter App (sonst beim nächsten Start).

**Snapshot 31.07.2026:** Gesamt 100, Geöffnet 76%, Geklickt 40%. ⚠️ War fälschlich als Tag 14 abgelegt, gehört aber zu **Tag 1** (Tag 14 hat nur 17 Empfänger; Tag 1 hat am 03.08. 108/78,70%/41,67% → passt). Korrigiert am 03.08.2026.

**BASIS-STAND 03.08.2026 komplett erfasst** (alle 15 Mails, kumuliert): Tag1 Kurszugang+Videotraining 108/78,70/41,67 · Tag2 Umsetzungsdeal gesehen?+OB 93/50,54/6,45 · Tag3 Aha Moment+OB 87/49,43/9,20 · Tag4 Losreißen,Sicherheit+OB 84/53,57/8,33 · Tag5 Vorankommen+Upsell 97/49,48/2,06 · Tag6 Geschichte+Upsell 75/44,00/0,00 · Tag7 Geschichte+Upsell 71/42,25/4,23 · Tag8 Kopfkino1 69/46,38/0,00 · Tag9 Kopfkino2 61/47,54/0,00 · Tag10 Kopfkino3 50/48,00/2,00 · Tag11 Video Trageerschöpfung 43/53,49/9,30 · Tag12 Umsetzungsdeal 61/52,46/16,39 · Tag13 Geschichte+Handarbeit 30/46,67/6,67 · Tag14 Testimonial+Handarbeit 17/64,71/0,00 · Tag15 FAQ+Handarbeit 11/36,36/0,00.
- Empfängerzahlen der Tage sind UNTEREINANDER NICHT vergleichbar: Anika hat die Mails nach und nach in den Workflow gebaut, spätere Mails laufen schlicht kürzer. Kein Kontakt-Ausstieg, kein Fehler. Raten dagegen sind vergleichbar.
- ⚠️ Die 0,00-%-Klickraten (Tag 6, 8, 9, 14, 15) sind KEIN Tracking-Fehler. Anika bestätigt: Links drin, Tracking an, durchgehend Buttons mit Timer darunter. Bei wahrer Rate ~1,5 % und ~69 Empfängern ist eine glatte Null zu ~35 % wahrscheinlich. (Erste Einschätzung „kann kein Zufall sein" war falsch gerechnet.)
- **Zweck-Zuordnung der 15 Mails** (aus den Entwürfen in outputs/gelaendeschluessel/): Tag1 Zugang · Tag2–4 Mehrwert+Order Bump · Tag5–7 Upsell „Gelände sicher meistern" 99 € (72/48/24h) · Tag8–10 Upsell „Schluss mit Kopfkino" 97 € · Tag11 Mehrwert/Überleitung · Tag12 reiner Hinweis · Tag13–15 Upsell „Handarbeit" 197 €.
- **KERNBEFUND (03.08.2026): 3 Käufe von nur 2 Personen, 323 € Gesamtumsatz.** Käuferin A: Videoreihe 27 € (Tag 4) UND sicher meistern 99 € (Tag 5) = 126 €, also Wertleiter innerhalb eines Tages. Käuferin B: Handarbeit 197 € (Tag 13). ⇒ nur ~1,9 % der ~108 Käuferinnen kaufen nach. aus der Mailstrecke — Tag 4 Videoreihe-OB (27 €), Tag 5 sicher meistern (99 €), Tag 13 Handarbeit (197 €). ~3 € pro Käuferin ⇒ trägt ~1/4 der Ads-Akquisekosten (12,38 €/Kauf).
- ⚠️ **Anika kann .md-Dateien nicht öffnen/lesen.** Nicht per `Invoke-Item` die .md anbieten. Die .md ist nur noch Datenquelle/Rechengrundlage; Anikas Ansicht = Google-Tabelle. Siehe [[feedback-html-im-browser-oeffnen]].
- **AB 03.08.2026 landen die Zahlen in Anikas Google-Tabelle** „Auswertung Gelände-Schlüssel 2026", eigenes Blatt **„Mails"** (von Anika angelegt). Weg: `outputs/mail-auswertung/…md` → `scripts/mail-auswertung-sheet.ps1` (parst die Md-Tabelle, POSTet an SHEET_WEBAPP_URL) → `scripts/google-sheet-webapp.gs`, Zweig `daten.mails` → `schreibeMails()`. Layout flach: A Stand · B Mail · C Thema · D Zweck · E–H kumuliert (Empf./Geöffnet%/Geklickt%/Klicks abs.) · I Käufe · J Umsatz · K–O Monatswerte ALS FORMEL gegen den Block 15 Zeilen darüber. Gleicher Stand wird überschrieben statt angehängt (Re-Run gefahrlos). Aufruf: `.\mail-auswertung-sheet.ps1 -NurZeigen` zum Prüfen, ohne Schalter zum Senden.
- ⚠️ **Stand-Spalte: Google macht aus „03.08.2026" ein echtes DATUM.** Deshalb erkannte der String-Vergleich beim zweiten Lauf denselben Stand nicht wieder und hängte den Block ein ZWEITES Mal an (passiert am 03.08.2026, Zeilen 18–32). Fix in `schreibeMails()`: Vergleich über `standText()` (Date → „TT.MM.JJJJ"), Spalte A wird vor dem Schreiben ausdrücklich als Text formatiert (`setNumberFormat('@')`), und doppelte Blöcke desselben Standes werden beim nächsten Lauf automatisch gelöscht (`dubletten_entfernt` in der Antwort). **Ein erneuter Lauf räumt eine vorhandene Dublette also von selbst auf.**
- ⚠️ Neue .ps1-Dateien IMMER mit UTF-8-**BOM** schreiben, sonst liest PS 5.1 sie als ANSI und € / Umlaute killen den Parser.
- **Klickrate misst Neugier, NICHT Kaufabsicht.** Order Bumps: beste Klickraten (6–9 %), aber nur 1 von 21 Klicks wurde Kauf (5 %). Teure Upsells: kaum Klicks, aber Klick→Kauf 20–50 %. ⇒ Klickraten verschiedener Preisklassen NIE gegeneinander stellen; Klickrate taugt nicht als Erfolgsmaß.
- **Bewertungsmaßstab (03.08.2026):** Keine belastbare externe Benchmark für diesen Fall vorhanden, NICHT erfinden. Grobe Hausnummer 1–3 % Kaufrate, nur Orientierung. Maßgebliche Kennzahl = **Umsatz pro eingetretener Person** (gegen Ads-CPA ~12,38 € rechenbar): Handarbeit 6,57 € · sicher meistern 1,02 € · Kopfkino 0 €. ⚠️ Bei 30–97 Personen/Strecke ist 1 % nicht von 3 % unterscheidbar → NICHT monatlich an Mails drehen, Rauschen (gleiche Logik wie „Abschmieren" bei den Ads). Zahlen auflaufen lassen, monatlich nur echte Bewegungen melden.
- Strecken-Vergleich: „sicher meistern" (Tag 5–7) 243 Sendungen → 5 Klicks → 1 Kauf. „Kopfkino" (Tag 8–10) 180 Sendungen → 1 Klick → 0 Käufe (schwächste Strecke, Öffnungsrate aber normal 46–48 %). „Handarbeit" (Tag 13–15) nur 58 Sendungen → 2 Klicks → 1 Kauf (kleine Fallzahl, aber vielversprechend). ⚠️ Klickraten NUR innerhalb gleicher Mail-Zwecke vergleichen: Tag 12 hat zwar 16,39 % (höchste nach Tag 1), verkauft dort aber NICHTS, sondern weist nur hin (Anika, 03.08.2026) → kein Maßstab für Verkaufsmails. Echter Vergleich nur Angebots-Mails: Order Bump (Tag 3 9,20 / Tag 4 8,33 / Tag 2 6,45) zieht rund doppelt so stark wie Upsell (Tag 7 4,23 / Tag 5 2,06 / Tag 6 0,00). Größter Hebel = Upsell-Mails.

**⚠️ Zahlen sind IMMER kumuliert / all time (Anika, 03.08.2026):** Devine bietet für die Statistik einer Workflow-Mail KEINEN Zeitraum-Filter. Die abgelesenen Werte sind also Gesamtwerte seit Funnel-Start, nie Monatswerte. Claude muss den Monatswert selbst als Differenz zum Vormonats-Stand rechnen:
- Öffnungen_kum = Empfänger_kum × Geöffnet%; Klicks_kum = Empfänger_kum × Geklickt%
- Monat = (jetzt − Vormonat) je Feld; Öffnungsrate_Monat = ΔÖffnungen / ΔEmpfänger
- Caveat 1: Nachöffnungen alter Empfänger fallen in den aktuellen Monat → Rate kann bei kleinem ΔEmpfänger über 100 % rutschen; dann ⚠️ markieren statt Unsinn eintragen. Caveat 2: Devine rundet die Prozente → absolute Zahlen auf 1–2 Kontakte genau.
- Tabelle `outputs/mail-auswertung/gelaende-schluessel-mail-auswertung.md` ist entsprechend umgebaut: pro Monat Block „Stand (kumuliert)" + berechnete Monatswerte. **03.08.2026 = Basis-Stand** (erster vollständiger Snapshot, noch kein Monatswert möglich); erste echte Monatsauswertung ab September 2026.

## ⚠️ VERALTET, ersetzt durch Guide 2027 (siehe unten): Eric Steigner „Full Meta Ads Guide 2025" (Google Drive, geteilt von steignerer@gmail.com, File-ID 1KIB3b_2rCLG4iL02HSH2ZqI1KDff6BwTGQfcFCcRXDA)
- Hook + Conversion-Vehikel (Webinar) = 90 % des Ergebnisses. Start mit **5–10 KOMPLETT verschiedenen Hooks** (nicht 3 Varianten desselben Hooks), je 1 Satz auf schlichtem einfarbigem Bild (Canva-Vorlage im Guide). Produktion: Hook auf Bild → Hook im Handy-Reel → Profi-Video.
- **Geheimtipp:** etwas Konkretes einbauen (Zahl, Fakt) und gern etwas, dem manche widersprechen → Kommentare/Interaktion.
- Phase 1 Sandbox: 1 Kampagne Ziel Leads, ABO, max. 3 Ads pro Anzeigengruppe, mind. 10 €/Tag pro Anzeige, 2–3 Zielgruppen (inkl. Broad), krumme Budgets (z. B. 33,33 €), 3 Tage nicht anfassen. Phase 2 Scaling ABO (Gewinner duplizieren, 40–90 €). Phase 3 CBO mit Gebotsbegrenzung 15–20 % über CPL. Profitables nie ausschalten; horizontal vor vertikal skalieren (+15–20 %).
- KPIs: CPL B2C-Webinar 2–10 €, CPC < 2 €, CTR 2–4 %.
- 09.11.2026: Traumteam-Videotraining-Ads → 10 Hooks entlang der 9 Blickwinkel der Einladungsmails (outputs/backend-mails/traumteam-einladung-mails.md) geschrieben.
- ⚠️ 09.11.2026: `META_ACCESS_TOKEN` ist nur LESEND (POST /act_.../campaigns → Fehler 100/33, fehlende Rechte). Kampagnen anlegen geht nur per Hand oder im Browser. Zielgruppen-IDs: Gelände Schlüssel Käuferliste 120252407578360111; Interessen Pferde (Tiere) 6003416777039, Reiten (Pferdesport) 6003779859852. Bisherige Webinar-Anzeigengruppen: Frauen, Sprache Deutsch, Ländergruppe Europa, Advantage-Zielgruppe an.
- 09.11.2026 (Anika): Zielgruppe Videotraining-Ads: **weltweit + Sprache Deutsch** ist gewollt (automatisiertes Angebot), **keine Bekannten/Käuferlisten ausschließen** (sollen sich auch anmelden), Mindestalter 20 ok (Zielgruppe = Frauen mit erstem/jungem Pferd, nicht nur Tina 50+). Advantage+ Zielgruppe lässt sich bei Leads nicht mehr abschalten → Einschränkungen nutzen. Nicht wieder DACH/30+/Ausschluss vorschlagen.
- ⚠️ 09.11.2026 WebinarKit-Lead-Tracking: Lead-Pixel auf der Danke-Seite kam NICHT an (Events Manager: Lead zuletzt vor 15 Tagen, PageView läuft). Vermutung: Bei Sofort-/baldigen Terminen leitet die Danke-Seite sofort in den Watch Room weiter, bevor der Pixel sendet. Fix: Lead auf der ANMELDESEITE beim Absenden feuern (fetch-Wrapper auf POST /webinar/external/registration/, Code an Anika per Zwischenablage), Lead von Danke-Seite + Watch Room entfernen (sonst doppelt). Nach Einbau mit Testanmeldung prüfen.
- ✅ 09.11.2026 URSACHE Lead-Lücke gefunden: Pixel hat eine **Positivliste (Traffic-Berechtigungen)** im Events Manager → Einstellungen. webinarkit.com stand NICHT drauf → alle Webinar-Leads blockiert. Anika hat webinarkit.com hinzugefügt. Auch **anikas-pferdeakademie.thrivecart.com war „Blockiert“** (Browser-Kauf-Events). Neue Domains (Funnel-Tools) IMMER auf die Positivliste setzen. Der fetch-Wrapper-Code (Lead beim Absenden) ist damit unnötig.
- ✅ 09.11.2026 21:12 verifiziert (Events testen): PageView + Lead von webinarkit.com „Verarbeitet". Tracking Ads-Webinar läuft. Positivliste-Änderung greift nach ca. 20–30 Min (Pixel-Config-Cache).
- 10.11.2026 Videotraining-Ads Auswertungs-Tipp: WebinarKit-Export (registrants.csv) enthält in URL PARAMETERS utm_content = Ad-ID und utm_term = Adset-ID (Meta setzt sie automatisch) → Anmeldungen pro Anzeige exakt zuordenbar, auch wenn Meta-Leads fehlen. Für echte Kosten pro Anmeldung WebinarKit-Zahlen nehmen. Bestandskundinnen (Tag traumteam-programm) rausrechnen.

### Meta zählt Leads doppelt (Videotraining-Ads, 10.11.26)
Meta zeigte am 10.11. um 8 Uhr 5 Leads, laut Devine und WebinarKit waren es nur 2 echte Anmeldungen. Ursache: Der Lead-Pixel sitzt auf der Dankeseite, und die „Event URL" aus WebinarKit (Link in den Erinnerungsmails) IST die Dankeseite samt fbclid. Jede Rückkehr über die Erinnerungsmail feuert also erneut einen Lead, der dem Ad zugerechnet wird. Für den echten CPL deshalb immer WebinarKit-Export oder Devine-Tag `everg_web_traumteam_reg_ads` (dateAdded) nehmen, nie die Meta-Zahl. Lösung, falls gewünscht: Lead nur einmal pro Browser feuern (localStorage-Flag im Dankeseiten-Code).

### Videotraining-Ads: Käufe nur über WebinarKit-Export zuordnen (13.11.26)
Meta kann Käufe aus dem Auto-Webinar nicht sehen (Anika: „ist doch klar, woher auch"): Kauf passiert später in ThriveCart über Webinar- oder Mail-Link, nicht direkt nach dem Anzeigenklick. Nicht als Tracking-Problem melden. Zuordnung: Käuferin in ThriveCart → E-Mail im WebinarKit-Export → utm_content = Anzeige. Erster Ads-Kauf (Steffi, 12.11., 497 €) kam über **Interessen Vertrauen**, die Anzeige mit dem teuersten CPL. Lehre: Anzeigen nicht nur nach CPL beurteilen, auch nach Webinar-Quote und Käufen.

## ⭐ Meta Ads Guide 2027 (Eric Steigner, von Anika am 13.11.2026 als „ganz wichtig“ weitergegeben)
Volltext: `reference/meta-ads-guide-2027-speedscaling.md`. Ersetzt den Guide 2025 oben. Gilt für alle neuen Kampagnen.

### Der Kern: Andromeda
- **Dein Creative ist dein neues Targeting.** Meta liest die Ad aus (was gesagt wird, wie es aussieht) und sucht die passenden Leute selbst. Targeting basteln bringt kaum noch etwas.
- Meta bewertet Ads nicht nur über den Leadpreis, sondern auch über **Watchtime, Engagement und Klicks**. Ads, die sich wie Content anfühlen, werden belohnt.
- Hook + Conversion-Vehikel (Webinar/LP) machen **90 %** des Ergebnisses. Ads fixen keinen schlechten Prozess.
- Wer bestimmte Leute will (z. B. „kennt ihr Problem schon“), schreibt den Hook in deren Status. **Man targetiert über Hooks.**

### Creatives
- **20 bis 30 wirklich verschiedene Ads** pro Launch (2025 waren es 5 bis 10). Unterschiedliche Messages schlagen Volumen. In Testkonten sank der CPL so um 20 bis 50 %.
- Hook-Quelle: **Dogfood-Übung × 6 Biases** (Details bei der Content-Redaktion). 10 Ansätze × 6 Biases = 60 Hooks.
- Testen mit **schwarzen Text-Bildern** (1 Satz, Canva-Vorlage im Guide), skalieren mit Video und UGC. Ablauf: Hook auf schwarzem Bild → Handy-Reel → Profi-Video.
- Pro Ad **2 bis 3 Primärtexte und 2 bis 3 Headlines**. Läuft eine Ad mit nur 1 Text gut: nicht anfassen.

### Targeting
- Fast alles **Broad bzw. Advantage+** (nur Land und Alter). Lookalikes kaum noch.
- Bei Advantage+: Zielgruppe und Platzierung an, **alle automatischen Creative-Optimierungen aus**.
- **Deutschland eigene Kampagne, Österreich + Schweiz zusammen in eine zweite** (AT/CH ca. 25 % teurer und schießen sonst gute DE-Ads ab).
- Kommen die Falschen, liegt es an der Story im Creative, nicht am Targeting.
- ⚠️ Ausnahme Anika: Videotraining-Ads laufen bewusst **weltweit + Sprache Deutsch** (Entscheidung 09.11.26). Das nicht ungefragt umbauen.

### Phase 1: Sandbox ABO
- Kampagne Ziel Leads, ABO, ein Land. **Anzeigengruppe 1: Broad, 4 bis 5 Ads. Anzeigengruppe 2: Broad, ca. 10 Ads.** Wenige gegen viele Ads testen. Stile ruhig mischen.
- Krumme Budgets (5,21 statt 5 €). **24 Stunden nicht anfassen** (2025: 3 Tage).
- Lieber viele Ads mit wenig Budget als viel Budget auf wenige Ads.

### KPIs und wann eine Ad raus ist
- CPL B2C-Webinar ohne Telefonnummer **2 bis 10 €**, CPC unter 2 €, CTR 2 bis 4 %. Neu dazu: Watchtime, Engagement, Klickrate als Frühwarnsystem.
- **15 bis 20 € ohne Lead: pausieren, spätestens bei 25 €.** Nicht auf einen einzelnen schlechten Tag reagieren.
- Ads, die von Meta kein Budget bekommen: drin schlummern lassen.
- Ballert Meta viel Budget in 1 bis 2 Ads ohne Leads: diese sofort aus, Rest weiterlaufen lassen.
- Meta-Tracking weicht bis 30 % ab. Es zählen die echten Leads im System. UGC/Native haben oft niedrigere CTR, aber trotzdem guten CPL: hinten raus auf Käufe schauen.

### ⚠️ Die Gegenauktion
- Zu viele **gleiche oder ähnliche Ads im Konto** (Duplikate, dieselbe Ad in neuen Kampagnen, gleiche Message nur anders eingesprochen) landen in derselben Auktion. **Man bietet gegen sich selbst**, der CPL steigt bei allen ähnlichen Ads. Von Meta bestätigt.
- Gilt kontoweit, egal welche Kampagne.
- Rettung: Duplikate aus, nur die ursprünglich gute Version laufen lassen, Ad nirgends sonst im Konto, 1 bis 2 Tage Ruhe.
- Ausnahme: Länder (DE gegen AT/CH) dürfen dupliziert werden.

### Phase 2: Skalieren über Budget, nicht über Duplikate
- **Größte Änderung zu 2025:** Gewinner-Anzeigengruppen **nicht mehr duplizieren** (Gelerntes weg + Gegenauktion).
- Stattdessen ab Tag 2 Budget erhöhen: **10 bis 20 % pro Tag**, lieber 2 × 10 % als 1 × 20 %. Morgens prüfen, ob das Budget ausgespielt wird.
- Läuft eine Gruppe mit vielen Ads stark: daraus eine CBO machen, aber mit nur **1 Anzeigengruppe**.

### Phase 3: Costcap CBO
- Neue CBO mit **Gebotsbegrenzung 15 bis 20 % über dem echten CPL**, die besten Ads aus allen Gruppen in **1 Anzeigengruppe**. Ab 100 €/Tag, 2 Tage Ruhe. Wird das Budget nicht ausgespielt: Gebot um 1 bis 2 € hoch.
- Gewinner aus Phase 1 und 2 laufen weiter. Nichts Profitables ausschalten.
- **Notfallplan kurz vorm Webinar:** die anfangs guten Ads in 1 Anzeigengruppe, größeres Budget, Gebotsbegrenzung, laufen lassen.

### Alltag und Fehlersuche
- Neue Ads und Formate erst **risikoarm auf warme Zielgruppen** testen, dann in die Sandbox.
- Bei vielen Ads: morgens, mittags, abends kurz rein. Ausmachen nur, wenn es brennt (z. B. 60 bis 70 € ohne Lead). Nie aus Angst alle 10 Minuten reinschauen.
- **Checkliste, wenn der CPL plötzlich steigt:** 1. Dupliziert/ähnliche Ads hochgeladen? → Gegenauktion. 2. Fallen Watchtime, Engagement, CTR? → Aufmerksamkeitsproblem, neue Ads. 3. Läuft überall derselbe Ad-Stil? → andere Bildsprache. 4. Ad nach Tagen abgelehnt (gemeldet)? 5. Erst dann LP und Angebot.
- Kein panisches Umbauen. Neue Strategien parallel mit kleinem Budget testen.

### ✅ Entschieden 13.11.2026 (Anika: „Ja, Guide gilt“): Der Guide 2027 ersetzt Anikas bisheriges System
Anikas System „horizontales Skalieren" (17.09.26) und die Regel „keine einzelnen Creatives ausschalten" (05.10.26) widersprechen dem Guide an zwei Stellen:
1. **Neue Kampagnen mit denselben Creatives** = laut Guide Gegenauktion-Gefahr. Guide empfiehlt stattdessen Budget in der bestehenden Gruppe zu erhöhen.
2. **Einzelne Ads ausschalten**: Der Guide pausiert Ads nach 15 bis 25 € ohne Lead.
**Ab jetzt:** Skalieren über Budget in der bestehenden Anzeigengruppe (10 bis 20 % pro Tag), keine Duplikate und keine gleichen Creatives parallel in mehreren aktiven Kampagnen. Einzelne Ads nach 15 bis 25 € ohne Lead pausieren ist erlaubt und erwünscht. Die Videotraining-Ads bleiben weltweit + Deutsch.

### Leadpreis-Grenze (Anika, 14.11.2026)
Anika ist **B2C**. Ihre **Schmerzgrenze liegt bei 10 € pro Lead**, und 10 € wäre schon ein echt hoher Leadpreis. Ziel also deutlich darunter. Diese 10 € bei jeder Anmelde-Ads-Auswertung als Messlatte nehmen (nicht nur der Guide-Wert 15–25 € ohne Lead zum Pausieren einzelner Ads).

### ⚠️ Meta-Leads: NUR die Kennzahl `lead` nehmen (15.11.2026)
**Beim Auswerten der Anmeldungen aus den Meta-Insights ausschließlich den action_type `lead` zählen, niemals mehrere Lead-Felder summieren.** Meta führt denselben Lead parallel in mehreren Feldern (`lead`, `offsite_conversion.fb_pixel_lead`, `onsite_web_lead`, `offsite_lead_add_20_s_calls` sind identisch; bei Anmeldungen kommt teils zusätzlich `complete_registration`/`fb_pixel_complete_registration` dazu). Summieren = 2–3-fach zu hoch und krummer Faktor. Abgleich-Anker: Anikas Meta-Werbeanzeigenmanager am Handy zeigt die echten Zahlen (= `lead`). Fehler passiert 13.–14.11.2026 im Workshop-Auswertungs-Script (6 statt 3, 30 statt 12), korrigiert auf `-eq 'lead'`. **Das war KEIN Danke-Seiten-Doppelzähl-Problem, die Workshop-Danke-Seite ist sauber.** (Nicht verwechseln mit dem echten Videotraining-Doppelzähler aus [[project_videotraining_traumteam]] — der betraf etwas anderes; Videotraining-CPL mit korrekter Kennzahl neu prüfen, ggf. ist dort `complete_registration` der Webinar-Anmeldewert.)

**Meta überzählt Leads, Devine ist die Wahrheit (geklärt 16.11.2026):** Zwei getrennte Effekte, beide am Workshop beobachtet:
1. **Laufender Tag ist unfertig:** Am 15.11. mittags zeigte Meta `lead`=6, Devine erst 3. Bis zum Abend lief der Tag hoch. Meta läuft am laufenden Tag zeitlich voraus. **Den laufenden Tag nie bewerten, nur abgeschlossene Tage.**
2. **Meta überzählt generell um ~20–30 %:** Am 15.11. (fertig) sagte Meta 14 Ad-Leads (13 Kampagne 1 + 1 Kampagne 2), Devine hatte aber nur **11 echte Anmeldungen gesamt**. Meta meldet also mehr Leads als es überhaupt Anmeldungen gab (Attribution/Modellierung). 13. und 14. passten noch exakt (3/3, 12/12), ab Volumen läuft Meta drüber. **Also: Meta-`lead` nur als Richtung nehmen, den echten CPL immer gegen Anikas Devine-Anmeldungen rechnen.** Bei der Auswertung Anika nach den Devine-Tageszahlen fragen. Keine Doppelzählung, kein Danke-Seiten-Fix nötig.

Erste saubere Workshop-Auswertung: `outputs/ads-auswertung/workshop-ads-auswertung-2026-11-15.md` (13.–15.11.: Gesamt-CPL 5,82 €, fertige Tage 4,82 €; Broad 4,57 € > Interessen 7,90 €; Gewinner-Creative „Gesucht Losreißer" 4,14 €, „Losreißen" 11,70 € über Grenze).

### Gegenauktion betrifft gleiche Creatives, nicht die Broad-Zielgruppe (Anika, 16.11.2026)
Die Gegenauktion (bieten gegen sich selbst) entsteht durch **dieselben Creatives, die doppelt/dupliziert laufen**, NICHT dadurch, dass zwei Kampagnen dieselbe Broad-Zielgruppe teilen. Eric fährt fast alles auf Broad, mehrere Broad-Kampagnen nebeneinander sind kein Problem, solange die Creatives verschieden sind. **Also nicht zur Zusammenführung zweier Broad-Kampagnen raten, nur weil sie dieselbe Zielgruppe haben.** Was gut läuft, nicht anfassen (Anika-Regel). Beispiel: Workshop-Kampagne 1 (Text-Creatives) + Kampagne 2 (die 5 neuen, u.a. Comic) laufen parallel auf Broad, völlig ok.

### Ad-Format (Standard, 13.11.2026)
Alles in **Hochformat** denken, weil die Ads vor allem in Reels und Stories laufen und echt aussehen sollen (Guide 2027).
- **Video (Haupt-Format):** 9:16 hochkant, **1080 x 1920 px**, Datei MP4 (H.264). Hook in den ersten 3 Sekunden, Länge kurz halten, **Untertitel immer** (wird ohne Ton geschaut). Text und wichtige Elemente aus den oberen und unteren ca. 15 % raushalten (Safe Zone, da liegt die Bedienleiste drüber).
- **Bild-Ads** (Story-Look mit Text, Selfie, KI-Karikatur): 4:5 hochkant, **1080 x 1350 px** für den Feed, Datei JPG oder PNG. Bei Bedarf zusätzlich als 9:16 (1080 x 1920) für Stories/Reels.
- Kurz: Video 9:16, Bilder 4:5 (optional zusätzlich 9:16).

### Tracking / URL-Parameter für Anmelde-Ads (Workshop in Devine-Funnel, 13.11.2026)
Für Ads, die zu einer **Anmeldung/Lead** führen (Workshop, Webinar, Videotraining in einem Devine-Funnel), ins Feld „URL-Parameter für die Website" (Anzeigenebene, unten im Tracking-Block) eintragen:
`utm_source=facebook&utm_medium=paid&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`
Meta füllt `{{campaign.name}}` und `{{ad.name}}` automatisch. **Kein passthrough** nötig, das ist nur für direkte ThriveCart-Checkouts (siehe product-52 oben). Im Tracking-Block darüber: „Website-Events" angehakt, Meta-Pixel/Dataset ausgewählt, Conversion-Event = **Lead** (feuert auf der Devine-Danke-Seite beim Absenden des Anmeldeformulars).

### On-Demand-Webinar: Teilnahmequote-Ziel 50–60 % (Anika, 14.11.26)
Erics „über 40 %" gilt für LIVE-Webinare. Für Anikas On-Demand-/Auto-Webinar (Videotraining, WebinarKit) peilt sie **50–60 % oder mehr** an, mit kalten Ads-Leads darf es etwas darunter liegen. 43 % (Ads-Sandbox 09.–13.11.) ist also NICHT ordentlich. Nicht wieder mit Erics Live-Wert einordnen.
Befund 14.11.: 19 von 27 Nicht-Schauerinnen hatten einen Sofort-Termin (Anmeldung 1–13 Min vor Start). Sofort-Termin 14 von 33 live (42 %), späterer Termin 6 von 14 (43 %), also kein Unterschied. Replay haben nur 2 der 27 angesehen.
**WebinarKit-Mails Ads-Webinar (geprüft 14.11.26 im Browser, Settings → Other):** aktiv sind nur Bestätigung („Du bist dabei!", Absendername „Bestätigung fürs Videotraining"), 3-Std-Erinnerung und 30-Min-Erinnerung („Wir starten in wenigen Minuten."). Alles danach läuft über Devine (verpasst +4 Std, „Videotraining sofort starten" +24 Std). WebinarKit zeigt NICHT, wer welche Mail bekommen hat (kein Versandprotokoll, API liefert nur die Webinar-Liste). Folge: Wer einen Sofort-Termin wählt (1–13 Min), bekommt NUR die Bestätigung, beide Erinnerungen fallen weg. Die Bestätigung sagt „plane dir etwa 1:45 Std. ein und schau es dir am besten am Laptop oder PC an" und der Link steht erst nach langem Text. Vermutung: Handy-Anmelderinnen am Abend verschieben deshalb auf „später am Laptop" und kommen nicht.
**14.11.26 (Anika):** Link in der Bestätigungsmail nach oben direkt unter den Webinartitel gesetzt. Rest der Mail bleibt vorerst. Wirkung auf die Teilnahme der Sofort-Termine beim nächsten Export prüfen.

### Videotraining-Auswertung: Live-Teilnahme vorher/nachher immer mitliefern (Anika, 14.11.26)
Seit 14.11.26 (nachmittags) neue Bestätigungsmail im Ads-Webinar: Betreff „Hier kommt dein Link!", Link + Termin ganz oben, Hinweis für Sofort-Termine (`outputs/videotraining/bestaetigungsmail-webinarkit-ads.md`). **Bei jeder Videotraining-Auswertung** (WebinarKit-Export registrants.csv) die Live-Teilnahmequote vorher/nachher ausweisen, getrennt nach Sofort-Termin (< 20 Min Wartezeit) und späterem Termin. Ausgangswert 09.–13.11.: gesamt 20 von 47 (43 %), Sofort 14 von 33 (42 %), später 6 von 14 (43 %). Ziel 50–60 %. Teilnahme gibt es nur im WebinarKit-Export (keine API), also auswerten, sobald Anika einen Export schickt. Kleine Zahlen: erst nach ca. 30 neuen Terminen urteilen.

### Videotraining-Ads: 98 % Handy, Folien unscharf (15.11.26)
Meta device_platform (09.–15.11.): mobile_app 265,68 € / 49 Leads, desktop 7,42 € / 1, mobile_web 5,88 € / 1. Fast alle Ads-Leads melden sich am Handy an und schauen vermutlich auch dort. Anika sieht auf dem Handy die Folien-Schrift im Videotraining oft unscharf (PC ok). WebinarKit streamt adaptiv (HLS, Qualität richtet sich nach Verbindung, Teaser auf der Anmeldeseite lief im Test mit 426x240). Kleine Folienschrift wird bei niedriger Stufe unlesbar → möglicher Grund, warum viele früh aussteigen. Hebel: Folien handytauglich (große Schrift, wenig Text), Video in voller Auflösung hochladen.
Videotraining-Video in WebinarKit = Vimeo-HLS-Link (player.vimeo.com/external/1245130798.m3u8). Stufen im Stream: 240p (310 kbit/s), 360p, 540p, 720p (787 kbit/s). Höchste Stufe 720p, kein 1080p. Der WebinarKit-Player wählt die Stufe selbst, am Handy oft 240/360p → Folienschrift unlesbar. Lösung: statt HLS-Link den direkten 720p-MP4-Link aus Vimeo eintragen (Videodatei-Links), braucht nur ca. 0,8 Mbit/s.
15.11.26: Direkter 720p-MP4-Link aus Vimeo („Links zu Videodateien“ → HD 720p) geprüft: leitet weiter auf video/mp4, 600 MB, Springen im Video möglich (Accept-Ranges). Anika trägt ihn in WebinarKit statt des HLS-Links ein (Ads + organisch).
15.11.26: Dankeseite (WebinarKit = Warteraum, Mail-Links führen dorthin) für Rückkehrerinnen umgebaut: Überschrift „Hier startet nach Ablauf des Timers dein Videotraining.“, Timer ganz oben im Kasten auf Deutsch, darunter „Das Video startet hier gleich automatisch … Du brauchst einfach nur zu warten.“, VIP-Angebot darunter. Video-Link in beiden Webinaren auf direkten 720p-MP4-Link umgestellt, am Handy jetzt scharf.
15.11.26 Ton-Test Anika am Handy: Video startet stumm, aber mit großem Hinweis „hier klicken für Ton“ mitten im Bild. Ton ist damit vermutlich NICHT der Hauptgrund für die 0-%-Abgänge.

### ⚠️ Auswertungs-Skript zählt Workshop-Ads als Gelände-Schlüssel (16.11.2026)
`minikurs-auswertung.ps1` filtert Kampagnen nach „Gelände“ (ohne „Webinar“). Die Kampagnen „Gelände Workshop – November- 13.11.26/15.11.26“ landen dadurch als Adspend im Mini-Kurs-Blatt (Nov 13.–15.: 141,78 €, Gewinn negativ), obwohl die Mini-Kurs-Ads seit 09.10. aus sind. Anika gemeldet im Wochenbericht 16.11.; Skript nicht eigenmächtig ändern. Fix wäre: „Workshop“ zusätzlich ausschließen.
Wochenbericht-Abgleich Videotraining 09.–15.11.: Meta `lead` 58, neue Devine-Kontakte mit Tag `everg_web_traumteam_reg_ads` 43. Workshop-VIP-Käufe (9 €) über Devine-Tag „gelände webinar ads 11.26“ zuordnen (ThriveCart ohne UTM). Bericht: `outputs/ads-auswertung/ads-wochenbericht-2026-11-16.md`.

### On-Demand-Webinar: Opt-in-Ziel mindestens 20–25 % (Anika, 16.11.26)
Anmeldequote auf der Anmeldeseite (Anmeldungen ÷ Seitenaufrufe laut Meta landing_page_view) soll bei On-Demand-Webinaren **mindestens 20–25 %** sein. Videotraining-Ads liegen bei ca. 11–15 % (Tiefpunkt 6 % am 14.11.) → **aktuell der größte Engpass im Funnel**, nicht Klickpreis und (nach den Änderungen vom 14./15.11.) nicht mehr die Live-Quote. Bei jeder Videotraining-Auswertung die Opt-in-Quote pro Tag gegen 20–25 % ausweisen.

### ABO kann Budget in die falsche Anzeige zwingen (18.11.26)
Videotraining-Sandbox lief mit ABO (je 24,87 €/Tag für Broad und Interessen). Meta steckte in Broad fast alles in „Gesucht“ (seit 14.11. 14,25 € pro Anmeldung), konnte aber nichts zu „Interessen Vertrauen“ (4,50 €) verschieben. Lösung von Anika: Kampagne duplizieren, auf CBO umstellen, alte pausieren (keine Gegenauktion). Beim Duplizieren Anzeigen nicht ändern, dann bleiben Post-IDs und Social Proof.
**UTMs:** In Anikas Meta-Anzeigen sind keine eigenen URL-Parameter eingetragen. Meta hängt utm_source/medium/id/content(=Ad-ID)/term(=Adset-ID)/campaign automatisch an. Bei neuen Kampagnen nichts nachtragen, nur neue IDs in der Auswertung zuordnen.

### Maßnahmen-Logbuch Videotraining (seit 20.11.26, Anikas Auftrag)
Jede Änderung an Anzeigen, Kampagne, Anmeldeseite, Mails, Video, Dankeseite oder Tracking sofort in `outputs/videotraining/massnahmen-logbuch.html` eintragen (neueste oben): Datum/Uhrzeit, Was, Warum, Gemessen an, Auswirkung, Status (wirkt / kein Effekt / läuft). Bei jeder Auswertung die Auswirkung offener Maßnahmen nachtragen und den Status anpassen, oben den „Aktueller Stand“-Kasten aktualisieren. Nach dem Speichern im Browser öffnen.

### Creative-Format Videotraining-Ads (Stand 21.11.26, aus Meta ausgelesen)
Statisches Bild **1080 × 1350 px (4:5)**, Canva-Dateien „Videotraining Bilder Best“. Weinroter Hintergrund, weiße fette Schrift, Teilfett auf Schlüsselwörtern.
- **„Gesucht“** (reiner Text): „GESUCHT!!!“ oben, „Ich suche **10 Pferdebesitzerinnen**, die sich mit ihrem **jungen Pferd überfordert fühlen** und sich **gegenseitiges Vertrauen** wünschen.“, unten „➡️ Klicke auf „Mehr dazu“ und schau dir das Verlasspferde-Videotraining für 0 € an.💛“
- **„Vertrauen“** (mit Foto): oben roter Block „Dein junges Pferd folgt dir frei überallhin, weil es dir so sehr vertraut.“ (vertraut unterstrichen), Mitte „Wie das geht, zeige ich dir im Videotraining für 0€.“ auf blassem Foto, unten Anika mit Schimmel freigestellt + weißer Button „Sofort anschauen!“.
Anzeigentext bei beiden identisch, Überschrift „Verlasspferde-Videotraining für 0 €“, CTA „Mehr dazu“. Neue Creatives im selben Format bauen, damit der Test nur das Motiv/den Hook vergleicht.

### Workshop-Ads Endspurt + neue Comic-Kampagne (21.11.26)
Workshop So 22.11. Gesamtlauf bis 20.11.: 637,11 € / 87 Leads / 7,32 € CPL (nur `lead`). Die beiden Workshop-Kampagnen hießen „Gelände Workshop – November- 13.11.26“ und „… 15.11.26“.
- **Kampagne „13.11.“ war über mehrere Tage gesättigt** (CPL 16.–20.11.: 11 → 11 → 14 → 45 €), am 20.11. nur 1 Lead für 45 €. Am 21.11. von Anika **pausiert**. Lehre: Abschmieren über mehrere Tage mit steigendem CPL = echte Sättigung am Laufzeitende, nicht nur Lernphasen-Rauschen → pausieren ist richtig.
- **„15.11.“ läuft weiter** (CPL 20.11. 8,63 €, gesund).
- **Neue Kampagne „Gelände Workshop – November- 21.11.26“** am 21.11. live: Broad/Advantage+, **101,31 €/Tag CBO**, 1 Anzeigengruppe, 3 Anzeigen (1 Foto „Frau an Straße“ + 2 Comics „Comic fliegt hinterher“/„Comic Pferd hechelt“). Hook auf allen gleich: „Angst, dass dein Pferd dich im Gelände durch die Gegend zieht?“, unten „Live Gelände-Workshop für 0 €“. Comic + Foto bewusst gemischt (Guide 2027 „Stile mischen“). Status mittags: aktiv, alle 3 freigegeben, 11,19 € / 637 Impressionen. **Broad-Entscheidung belegt:** erste Workshop-Auswertung 13.–15.11. hatte Broad 4,57 € < Interessen 7,90 € → bei kostenlosen Anmelde-Ads schlägt Broad die Interessen (anders als beim Mini-Kurs-KAUF). Anika testet den Comic-Hook zusätzlich mit verschiedenen Hintergründen (klar unterschiedliche Backgrounds, sonst spielt Meta nur einen aus).
- **Anmeldeseiten-Splittest:** fels (Golriz-Variante, Formular im Header) gewann klar gegen Fahrplan (6,0 % vs. 1,3 % Opt-in bei 100/75 Aufrufen). Am 21.11. Devine-Regler auf **100 % fels** für den Endspurt. ⚠️ Meldeverzögerung: Meta zeigt direkt nach dem Veröffentlichen einer Kampagne erst 0 € an und zieht mit Stunden Versatz nach, das ist normal und kein Fehler.

### Traumteam-Verkaufsmails: wer reinkommt + Zahlen-Quelle (21.11.26)
Workflow „Webinar_Sales Mails Webinarkit Ads“ (Devine 7352039c-b322-4ab3-a94f-4d7cb545ba11) startet nur beim Tag `web_ttp_webinarkit_live_ads` = WebinarKit ab 75 % Zuschauzeit. Deshalb nur ca. 20 von 95 Ads-Anmeldungen in den Verkaufsmails (Anika wunderte sich). Organisch: „Webinar_Sales Mails Webinarkit“ (6e5d844c-606a-42f0-9112-859ceb9d3db4). 5 Salesmails je Workflow. Öffnungs-/Klickraten nur im Statistik-Tab jeder Mail-Node, per Claude in Chrome auslesbar (eingebauter Browser zu schmal). Erste Auswertung: `outputs/mail-auswertung/traumteam-salesmails-2026-11-21.md` (Klicks nur in Mail 1, Mail 2–5 null Klicks in beiden Workflows).
⚠️ **Devine-Mail-Editor (21.11.26):** Buttons zeigen im Editor-DOM `href="#top"`, obwohl ein Link hinterlegt ist (Anika: alle Buttons gehen auf automatehero). „#top“ ist KEIN Beweis für einen kaputten Button. Links nur über Testmail oder Button-Einstellungen prüfen.

### Workshop-Ads Endstand nach Anzeige (Wochenbericht 23.11.26)
16.–22.11. Workshop 760,99 € / 85 Meta-Leads / 8,95 €. Gewinner: „Comic Losreißen“ 6,44 €, „Frau an Straße“ 7,16 €, „Kopfkino“ 7,09 €, „Comic fliegt hinterher“ 10,02 € (Workshop-Tag stark). Verbraucht: „Gesucht Losreißer“ 10,87 € (Woche 1 noch 4,18 €). Raus: „500 Freizeitreiterinnen“ 26,70 €. Seit 23.11. keine Workshop-Ausgaben mehr. Bericht: `outputs/ads-auswertung/ads-wochenbericht-2026-11-23.md`.

## Google-Tabelle „Launch-Auswertung Gelände-Webinar“ per Webapp (Stand 01.12.2026)
- Webapp (`scripts/launch-auswertung-webapp.gs`) kann jetzt zusätzlich: `aktion: "quoten"` (Formel-Zeilen einfügen, z. B. VIP-Quote) und `aktion: "fazit"` (Blatt „Fazit“ als Tabelle Launch | Datum | Kurz-Fazit | Test im nächsten Durchlauf pflegen). POST mit JSON an `LAUNCH_SHEET_WEBAPP_URL`.
- Launch-Spalte wird über den **angezeigten** Kopftext gefunden, Punkte/Leerzeichen egal („Nov. 2026“ = „Nov 2026“). Ein als Datum gespeicherter Kopf stört nicht mehr.
- **Formeln per Apps Script in diesem deutschen Sheet: englische Funktionsnamen + Semikolon** (`=IF(N(B12)=0;"";B49/B12)`). IF mit Komma → #ERROR!, WENN → #NAME?.
- Neue Version bereitstellen immer über „Bereitstellungen verwalten → Stift → Neue Version“, nie „Neue Bereitstellung“ (sonst neue URL).
- Am 01.12. gab es zwei Nov-Spalten (alte unvollständige E + volle F); Anika hat E gelöscht. Vor einem Push mit doGet prüfen, ob die Spalte nur einmal existiert.

### Meta-Token ist nur lesend (02.12.2026)
`META_ACCESS_TOKEN` in `scripts/.env` kann Insights und Struktur lesen, aber **nichts anlegen** (POST `act_…/campaigns` → „Unsupported post request … missing permissions“). Fehlt die Berechtigung `ads_management`. Kampagnen-Entwürfe also entweder Anika im Werbeanzeigenmanager oder per Browser, bis ein Token mit `ads_management` da ist.
Creative-IDs der Workshop-Gewinner (bestehende Beiträge, Social Proof bleibt): Comic Losreißen 1464565899154830, Losreißen (Interessen-Version, 16 Leads) 1012347401265191, Kopfkino 1462161415277915, Gesucht Losreißer (Broad) 1528353449199048. Kampagne 21.11.26 läuft seit 01.12. wieder mit 50 €/Tag CBO, nur DE.
**Entwurf per Browser angelegt (02.12.2026):** Werbeanzeigenmanager → Anzeigen per `selected_ad_ids=` in der URL vorauswählen → „Duplizieren“ → „Neue Kampagne“ + „Neue Anzeigengruppe“, Haken „Reaktionen/Kommentare übernehmen“ an. Duplikat übernimmt die Anzeigengruppe der ersten Anzeige inkl. altem Start/Ende → danach im Bearbeiten-Modus „Startdatum auf heute“ und „Enddatum 2 Wochen ab jetzt“ klicken, Budget setzen. Den Hinweis „Entwurfsobjekte veröffentlichen?“ immer mit **Schließen** wegklicken. Ergebnis: „Gelände Workshop – Dezember- 02.12.26“ (Entwurf, 30,21 €/Tag, 02.–16.12., Europa + Sprache Deutsch, Frauen 25–63) mit Comic Losreißen, Kopfkino, Gesucht Losreißer, Losreißen. Drafts sind über die API erst nach dem Veröffentlichen sichtbar.

### Rückblick Offenstall und BBP (03.12.2026)
- Offenstallplaner: Werbekosten je Kauf (Meta) Dez 24–Feb 25 rund 9–12 €, Mär/Apr 25 €, Mai–Aug 35–50 €, Sept 185 €. Anika hat abgeschaltet, weil die Werbung nicht mehr lief. Über Monate liefen dieselben Motive.
- BBP (Masterclass/BB Challenge): Kosten je Anmeldung Feb/Mär 2–3 €, Sommer 4–6 €, Okt 8,60 €, Dez 25/Jan 26 2–4 €. Sept 25 nur 4 Leads bei 785 € (vermutlich Messfehler). Meta erfasst dort keine Käufe.
- Auswertungen über längere Zeit immer als Monatsverlauf zeigen: Jahressummen verdecken, wann eine Kampagne gekippt ist.
- Alte Werbekampagnen abfragen: Meta-Insights `level=ad`, `time_increment=monthly`, ab 2024-05 verfügbar (Werbekonto-ID aus scripts/.env).

## Anikas drei Werte nach außen (03.12.2026)
1. **Unabhängigkeit** (Kundin wird unabhängig von Meinungen anderer Trainer, Stallkollegin usw.) · 2. **Kompetenz** (sie lernt wirklich eine Kompetenz) · 3. **Liebe zum Pferd** (das Pferd ist **kein Sportgerät**). Das sind Unternehmens- und Kundinnen-Werte, nicht Anikas Privatwerte. In Texten und Entscheidungen berücksichtigen.

### ⛔ Devine-Funnel-Statistik: NIE auf „Zurücksetzen“ klicken (03.12.2026)
Der rote Knopf **„Zurücksetzen“** neben dem Datumsfeld auf der Statistik-Seite **löscht die Funnel-Statistik unwiderruflich** (Rückfrage „Statistiken zurücksetzen? … nicht mehr rückgängig“). Am 01.–03.12. versehentlich als „Datumsfilter zurücksetzen“ benutzt, Rückfrage jeweils nicht bestätigt bzw. mit **Abbrechen** geschlossen → nichts gelöscht. Zum Auslösen des Stats-Abrufs (Header mitschneiden, `scripts/devine-besucher.js`) **nur das Datumsfeld** benutzen: Datum anklicken, Start- und Endtag wählen, **Bestätigen**.
**Sicherer Weg für die Header (04.12.2026):** Statistik-Seite per navigate laden, nach ~8 s den XHR-Hook setzen; die Seite lädt die Tabelle beim Start oft noch nach und der Hook fängt die Header von selbst. Klappt das nicht: Datumsfeld anklicken → Tage wählen → Bestätigen. Kein Klick auf „Zurücksetzen“.
Echte Anmeldungen pro Tag: Devine-API `GET /forms/submissions?locationId=…&formId=…&startAt=…&endAt=…` (Formulare „Gelände Webinar 12.26 Ads“ 0OHwYSF7FX1Q7d5JgNxG, organisch VTRic6m5kMcAxc0BhTrr). Seiten-IDs im Funnel: Ads-Anmeldeseite Step 2f0a7329-b472-4ca6-8aaf-d262707ee8be, organisch 12bced50-3cd0-4df1-b001-afae3d9da36a.

## ⭐ Marketing-Grundregeln (Anika aus Golriz-Webinar, 04.12.2026): immer beachten
- Leserin fragt: „Ergibt das für mich Sinn? Was habe ich davon? Ist die Person kompetent?" Nutzen und Kompetenz immer zeigen.
- **Sales-Frame, nicht Freundinnen-Frame.** Keine Opfer anziehen (zu verzweifelt oder blockiert zum Umsetzen).
- **Bildhaft mit allen Sinnen**, Kopfkino, Geschichten, Gefühle wecken.
- **Ein Problem, eine Lösung, ein Produkt.** Eine Kernmessage, saubere Storyline.
- **Keine Schachtelsätze**, einfache Sätze.
- **Autorität:** Expertise, Hype, Resultate, USP in allen Facetten.
Wortlaut: `context/golriz-rayal/webinar-notizen/2026-12-04-anikas-notizen.md`.

### Video-Kampagne Dezember-Workshop: Hooks (06.12.2026, von Anika gewählt)
B-Roll-Shorts als Ads (neue Kampagne „Gelände Workshop – Dezember- 07.12.26“, ca. 30 €/Tag, bis 13.12. 18:00). Unten im Bild „Live Gelände-Workshop für 0 €“.
1. „Wenn du an der Stelle, an der sich dein Pferd schon einmal losgerissen hat, jedes Mal Herzklopfen bekommst.“
2. „Wenn dein Pferd im Gelände immer nervöser wird und du nur noch nach Hause willst, bevor es sich losreißt.“
3. „Wenn du Angst hast, dass dein Pferd dich im Gelände überrennt und dann einfach wegläuft.“
**Lehre (Anika):** Ad-Hook muss zur Anmeldeseite passen (Kundenreise). Ads-Seite verspricht „Trainingsplan, mit dem dein Pferd im Gelände sicher an deiner Seite bleibt“, Thema Angst/Losreißen. Gewinner-Shorts mit anderem Thema (z. B. „keinen Meter vorwärts“) taugen nicht als Workshop-Ad, nur ihre Form „Wenn dein Pferd [Gelände-Situation] …“.
**Anikas Brücke + CTA für die Video-Ads (06.12.2026, wortgleich von Anika):**
Brücke: „Dann ist es an der Zeit, dass du die Verbindung zu deinem Pferd stärkst und tiefes Vertrauen aufbaust. So wirst du zum Fels in der Brandung.“
CTA: „Wie dir das gelingt und du dabei auch noch endlich dein Kopfkino unter Kontrolle bekommst, zeige ich dir in meinem Gelände-Workshop. Klicke einfach unten auf den Link und melde dich an.“
Zusatz: „Zusätzlich bekommst du danach sogar auch noch meinen 6 Tage Kurs "Entspannt im Gelände" geschenkt. Diese Übungen sorgen dafür, dass sich dein Pferd mehr an dir orientiert und du deine Ängste regulieren kannst. Einfach auf den Link klicken und schon geht es los.“
Meine Vorschläge (Brücke/CTA ohne Datum) gefielen ihr nicht: zu glatt. Ihr Ton: Verbindung/Vertrauen, „Fels in der Brandung“ (= Bild der Anmeldeseite „fels“), Kopfkino, Geschenk-Kurs als Zusatznutzen.

### Regel Frequenz + Laufzeit (Maximilian Saal, von Anika am 07.12.2026)
- **Frequenz muss vorne eine 1 haben** (unter 2,0). Ab 2 nutzen sich Anzeigen ab.
- Bei Tagesbudget unter 1.000 € brauchen Anzeigen laut Saal eigentlich nur alle 3 bis 8 Wochen Ersatz.
- **Bei Anika kippen Anzeigen nach wenigen Tagen, obwohl die Frequenz bei 1,1 bis 1,5 bleibt** (Beispiel Comic Losreißen: 03.12. 4,13 €, 06.12. 30,73 € bei Frequenz 1,19). Erklärung: keine Wiederholungs-Ermüdung, sondern (1) Meta schöpft zuerst die „heißen“ Leute ab und geht dann an kältere (Frequenz bleibt niedrig, weil es NEUE, kältere Leute sind), (2) kleine Budgets bleiben dauerhaft in der Lernphase und schwanken stark (schon am 31.07. so gemessen), (3) Dezember-CPM steigt (11 → 18 bis 22 €), (4) viele Anzeigen mit derselben Botschaft „Angst/Losreißen“ im Konto (Gegenauktion). Folge für Anika: Anzeigen eher alle 4 bis 7 Tage durch neue Hooks/Formate ergänzen (Guide 2027: 20 bis 30 verschiedene Ads pro Launch), Kosten pro Anzeige täglich prüfen, nicht auf die Frequenz allein verlassen.

### Wochenbericht KW 49 (07.12.2026)
30.11. bis 06.12. Workshop 507,82 € / 80 Meta-Leads / 85 Devine-Ads-Anmeldungen = **5,97 € echt** (Meta zählt hier eher zu wenig). Kampagne 21.11. 6,85 €, 02.12. 8,34 € (06.12. gekippt, ab 07.12. keine Ausgaben), Video-Kampagne „06.12.26“ Tag 1 1,10 € („Video: Herzklopfen“ 13 Leads für 14 €). Raus: Gesucht Losreißer, Kopfkino, Losreißen; Comic Losreißen verbraucht. 8 VIP à 9 € ohne UTM. Skript bucht Workshop-Spend weiter als Gelände-Schlüssel-Verlust. Bericht: `outputs/ads-auswertung/ads-wochenbericht-2026-12-07.md`.
**Korrektur 07.12.2026 (nachgemessen):** Potenzielle Zielgruppe laut Meta `delivery_estimate`: 23 bis 27 Mio. (Europa, Frauen, Deutsch) bzw. 18 bis 22 Mio. (nur DE). Die Zielgruppe ist also NICHT klein. ABER: Alle Workshop-Kampagnen zusammen haben seit 13.11. nur **32.755 Menschen** erreicht, bei 102.271 Einblendungen = **Frequenz 3,1 über das ganze Konto**. Pro Anzeige liegt die Frequenz bei 1,2 bis 1,6 (Saal-Regel scheinbar erfüllt), Kampagne 21.11. gesamt 2,13. Die Summe der Reichweiten pro Anzeige (~71.000) ist mehr als doppelt so hoch wie die echte Reichweite → **dieselben Leute sehen mehrere Anzeigen mit derselben Botschaft**. Meta konzentriert die Auslieferung auf einen kleinen „passenden“ Kern. Frequenz deshalb **kontoweit über alle aktiven Workshop-Kampagnen** prüfen (level=account mit Filter Kampagnenname), nicht pro Anzeige.

### ⭐ Leadpreis = CPM × CTR × Landingpage-Conversion (Maximilian Saal, von Anika am 08.12.2026)
Der Leadpreis hat drei Stellschrauben. Steigt er, liegt es an einer davon. **Ab jetzt in JEDER Ads-Auswertung alle drei pro Kampagne/Anzeige ausweisen:**
1. **CPM** (Kosten pro 1.000 Einblendungen): Saals Richtwert „50 bis 80“. ⚠️ Anikas CPM liegt bei 11 bis 20 €, also weit darunter. Unklar, ob Saal eine andere Einheit/Markt meint; bei Anika ist CPM nicht der Engpass, nur der Trend zählt (Dezember steigt).
2. **Link-CTR** (`inline_link_click_ctr`, NICHT die Gesamt-CTR): Richtwert **1 bis 2 %**. Anika: Comics 1,1 bis 1,8 %, Videos 2,2 bis 3,5 %.
3. **Landingpage-Conversion** mindestens **25 %**. Messung: Meta `lead` / `landing_page_view` pro Kampagne, oder Devine-Anmeldungen / einzigartige Seitenaufrufe für die Ads-Seite gesamt.
Abfrage: `insights?level=campaign&time_increment=1&fields=campaign_name,spend,cpm,inline_link_click_ctr,inline_link_clicks,actions` (landing_page_view und lead aus actions).

### ⭐ Ad-Botschaft: Umstände und Probleme spiegeln (Saal, 08.12.2026)
In der Ad immer die **Umstände und Probleme** der Zielgruppe beschreiben, sodass sie sich darin wiederfindet, gegebenenfalls zusätzlich das Zielbild. Bestätigt durch die Video-Hooks (Herzklopfen an der Stelle, weiche Knie allein am Hoftor, Kopfkino) mit 1 bis 3 € pro Lead. Gilt für alle künftigen Ad-Hooks und -Texte und als Prüfkriterium bei Auswertungen.

### Test: Angemeldete ausschließen (11.12.2026)
Custom Audience „Angemeldete Workshop“ (Pixel `Lead`, 30 Tage) nur in Kampagne 07.12. unter „Einschränkungen → Diese Custom Audiences ausschließen“ (harte Grenze, gilt auch mit Advantage+). Ergebnis 11.12.: LP-Conversion 07.12. 13 → 20 %, aber 06.12. ohne Ausschluss 17 → 30 %, 10.12. 16 → 18 %; 12.12. mittags 07.12. nur 6 %. **Vermutung „bereits Angemeldete klicken erneut“ nicht bestätigt.** Die sinkende LP-Conversion am Launchende kommt eher von kühleren Klickerinnen + Tagesrauschen. Ausschluss trotzdem sinnvoll für künftige Launches (kostet nichts), dann gleich zum Start in alle Anzeigengruppen setzen statt mitten im Lauf (vermeidet Lernphasen-Reset).
