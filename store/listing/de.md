## Titel im Store
Tab-Links – Tab-URLs kopieren und Links gesammelt öffnen

## Kurzbeschreibung
Eine Open-Source-Erweiterung kopiert Tab-URLs und öffnet Links gesammelt, ohne die Zwischenablage zu lesen oder online zu gehen.

## Ausführliche Beschreibung

Mit der Chrome-Erweiterung Tab-Links kopieren Sie die URLs ausgewählter Tabs, des aktuellen Fensters oder aller Fenster. Außerdem können Sie mehrere Adressen aus einer eingefügten Liste auf einmal öffnen. Die Erweiterung verarbeitet alles auf Ihrem Gerät, liest die Zwischenablage nicht und sendet keine Netzwerkanfragen. Sie verwendet Manifest V3, steht unter der MIT-Lizenz und ist in mehr als zehn Sprachen verfügbar.

### So funktioniert es

Klicken Sie auf das Symbol in der Symbolleiste und wählen Sie den gewünschten Bereich. Sie erhalten eine Adresse pro Zeile. Auf Webseiten und am Erweiterungssymbol stehen im Rechtsklickmenü alle drei Kopierbereiche zur Wahl. Unterstützt Chrome das Menü in der Tableiste, können Sie dort die markierten Tabs direkt kopieren. Fügen Sie zum Öffnen die Liste ins Eingabefeld ein und wählen Sie die Schaltfläche zum Öffnen aller Adressen. Optional können Sie dafür ein neues Fenster verwenden. Eigene Tastenkürzel lassen sich unter `chrome://extensions/shortcuts` festlegen. Die Liste wird in der eingegebenen Reihenfolge geöffnet. Doppelte Adressen bleiben erhalten.

### Wofür braucht die Erweiterung vier Berechtigungen?

`tabs` ruft die Tab-Adressen ab, `contextMenus` fügt das Menü hinzu, `clipboardWrite` schreibt das Ergebnis und `offscreen` ermöglicht das Schreiben über Menü und Tastenkürzel im Hintergrund. Die Erweiterung fordert keinen Zugriff auf Websites an und erhebt keine Daten.

### Kann ich nur die markierten Tabs kopieren?

Ja. Markieren Sie mehrere Tabs im selben Fenster und wählen Sie den entsprechenden Bereich. Im Eingabefeld werden auch HTTP- und HTTPS-Adressen in Text erkannt.

[Berechtigungen](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [Datenschutz](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [Tests zur Adressverarbeitung](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

Der Quellcode liegt auf GitHub, wo Sie der Erweiterung gern einen Stern geben können, wenn sie Ihnen hilft. https://github.com/jy-ppp/tab-links-copy-open-urls
