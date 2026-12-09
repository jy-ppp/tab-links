## Titel in de Chrome Web Store
Tabbladlinks – URL’s kopiëren en meerdere links openen

## Korte beschrijving
Eén opensource-extensie kopieert tabblad-URL’s en opent links tegelijk, zonder het klembord te lezen of het netwerk te gebruiken.

## Uitgebreide beschrijving

Deze Chrome-extensie kopieert de URL’s van geselecteerde tabbladen, het huidige venster of alle vensters en opent meerdere adressen tegelijk uit een geplakte lijst. De extensie verwerkt alles op je apparaat. Ze leest het klembord niet en doet geen netwerkverzoeken. De extensie gebruikt Manifest V3, heeft een MIT-licentie en is beschikbaar in meer dan tien talen.

### Hoe werkt het?

Klik op het pictogram in de werkbalk en kies welke tabbladen je wilt meenemen. Het resultaat heeft één adres per regel. Klik met de rechtermuisknop op een webpagina of op het extensiepictogram om alle drie de kopieeropties te zien. Als Chrome het ondersteunt, kun je je selectie ook rechtstreeks via het rechtermuisknopmenu op de tabbladbalk kopiëren. Plak een lijst in het venster en kies **Alles openen**. Je kunt het huidige venster gebruiken of een nieuw venster kiezen. Stel zelf sneltoetsen in via `chrome://extensions/shortcuts`. De adressen worden in de volgorde van de lijst geopend, ook als ze meer dan eens voorkomen.

### Waarvoor dienen de vier rechten?

`tabs` haalt adressen op, `contextMenus` voegt een menu toe, `clipboardWrite` schrijft het resultaat naar het klembord en `offscreen` maakt dat op de achtergrond mogelijk via het menu of een sneltoets. De extensie vraagt geen toegang tot websites en verzamelt geen gegevens.

### Kan ik alleen mijn selectie kopiëren?

Ja. Selecteer meerdere tabbladen in hetzelfde venster en kies **Geselecteerde tabbladen**. Het invoerveld herkent ook HTTP- en HTTPS-adressen in tekst.

[Rechten](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [Privacy](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [Tests voor kopiëren en openen](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

De broncode staat op GitHub, waar je de extensie een ster kunt geven als je die handig vindt. https://github.com/jy-ppp/tab-links-copy-open-urls
