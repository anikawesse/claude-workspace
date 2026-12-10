# Interview-Snippets (Erfolgsinterviews als Reels und Stories)

Schneidet aus einem Zoom-Interview hochkante Clips (1080x1920): quadratisches Fenster auf weichgezeichnetem Hintergrund, Hook-Box oben, Untertitel unten. Zuerst bei Susanne und Sabine eingesetzt (08.12.2026).

## Was man braucht

- Das Video als MP4 auf dem Desktop und das **Vimeo-Transkript** (`auto_generated_captions.vtt`). Das Zoom-.vtt passt zeitlich nicht.
- ffmpeg aus CapCut: `C:\Users\Olive\AppData\Local\CapCut\Apps\<version>\ffmpeg.exe` (ohne subtitles, drawtext und eq, deshalb Untertitel als PNG). Encoder `h264_qsv`.
- `Poppins-Medium.ttf` aus `scripts/reel-produktion/`.

## Ablauf

1. **Arbeitsordner** im Scratchpad anlegen. Hineinkopieren: diese Skripte, `Poppins-Medium.ttf`, das Vimeo-.vtt als `vimeo.vtt`.
2. **Pausen messen:** `ffmpeg -i <video> -vn -af silencedetect=noise=-38dB:d=0.25 -f null - 2>&1 | grep -oE "silence_(start|end): [0-9.]+" > silences.txt`
3. **Ausschnitt prüfen:** Standbilder ziehen und die Zoom-Kachel vermessen. Susanne: `crop=806:806:532:137`, Sabine: `crop=806:806:640:137`. Wert in `render.mjs` eintragen, dazu `IN`, `OUT` und das Namens-Präfix der Datei.
4. **Auswahl:** Stellen aus dem VTT suchen und als HTML zum Abhaken zeigen (Vorlage: `outputs/gelaende-calls/snippets-sabine-auswahl.html`).
5. **`clips.json`** mit `n`, `file`, `s`, `e` (Start und Ende als m:ss.s), `hook`. Optional `S2o`/`E2o` (feste Schnittpunkte in Sekunden), wenn die Pausensuche danebenliegt.
6. **`node plan.mjs`**: richtet Schnitte an Pausen aus, kürzt Pausen über 1 s, baut Untertitel-Häppchen. Hörfehler in `FIX` korrigieren. Ausgabe prüfen: kein „Und“ oder „Also“ vom nächsten Satz am Ende.
7. **`powershell -File overlays.ps1 -Dir <arbeitsordner>`**: erzeugt pro Häppchen ein PNG und `ov/<n>/list.txt`.
8. **`node render.mjs`** (alle) oder `node render.mjs 3,7` (einzelne). Läuft etwa 1 s pro Clip-Sekunde.
9. **Zusammenschnitte** aus mehreren Stellen: `montage-vorlage.mjs` kopieren, `parts` (Audio-Bereich + Wortfenster), `n`, `file` und `hook` anpassen. Das Skript schreibt `plan<n>.json` und `p<n>/plan.json`. Danach overlays.ps1 auf `p<n>` laufen lassen, `ov/<n>` kopieren und render.mjs mit `plan<n>.json` aufrufen.
10. **Stichprobe:** Länge, `volumedetect` (Ziel um −17 dB mittel, −1,5 dB Spitze), Standbilder mit Untertitel.

## Schnittdaten der bisherigen Interviews

`outputs/gelaende-calls/snippets-schnittdaten/<name>/` enthält clips.json, plan*.json, vimeo.vtt, silences.txt und die Montage-Skripte. Damit lässt sich jeder Clip später neu rendern. Kundendaten, nicht committen.
