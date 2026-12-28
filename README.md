# Die Dino-Kassette VI

3D-Action-Rollenspiel im Browser: Roggo findet auf dem Spielplatz eine alte Kassette, und das ganze Viertel wird zur Dino-Zeit.

## Starten

Das Spiel braucht einen kleinen Webserver, ein Doppelklick auf `index.html` reicht nicht:

```
python3 -m http.server 8000
```

Dann `http://localhost:8000` öffnen. three.js und die Schriften kommen aus dem Internet.

## Aufbau

- `index.html` und `*.js`: das fertige Spiel
- `bilder/`, `modelle/`, `musik/`, `stimmen/`, `geraeusche/`: Texturen, 3D-Modelle, Musik, KI-Stimmen und Geräusche
- `quellen/`: Bauskripte und Textbausteine, aus denen die Spieldateien entstehen. Die Pfade darin sind noch auf die ursprüngliche Arbeitsumgebung eingestellt.
