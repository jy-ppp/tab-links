## Titolo nello store
Link delle schede – Copia gli URL e apri più link

## Descrizione breve
Un’estensione open source per copiare gli URL delle schede e aprire più link, senza leggere gli appunti né usare la rete.

## Descrizione dettagliata

Questa estensione per Chrome copia gli URL delle schede selezionate, della finestra corrente o di tutte le finestre, e apre più indirizzi insieme da un elenco che incolli. L’estensione elabora tutto sul tuo dispositivo, senza leggere gli appunti né inviare richieste di rete. Usa Manifest V3, è open source con licenza MIT e offre un’interfaccia in oltre dieci lingue.

### Come si usa?

Fai clic sull’icona nella barra degli strumenti e scegli l’ambito. Il risultato contiene un indirizzo per riga. Fai clic con il tasto destro su una pagina web o sull’icona dell’estensione per vedere le tre opzioni di copia. Se Chrome lo consente, puoi anche copiare la selezione direttamente dalla barra delle schede. Per aprire un elenco, incollalo nel pannello e scegli **Apri tutti**. Puoi usare la finestra corrente o aprirne una nuova. Configura le scorciatoie in `chrome://extensions/shortcuts`. Gli indirizzi si aprono nell’ordine dell’elenco, anche quando si ripetono.

### A cosa servono le quattro autorizzazioni?

`tabs` recupera gli indirizzi, `contextMenus` aggiunge il menu, `clipboardWrite` scrive il risultato e `offscreen` consente la scrittura in background quando usi il menu o una scorciatoia. L’estensione non richiede accesso ai siti web e non raccoglie dati.

### Posso incollare testo con indirizzi?

Sì. Il pannello riconosce gli indirizzi HTTP e HTTPS inclusi in un testo.

[Autorizzazioni](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [Privacy](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [Test di copia e apertura](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

Il codice sorgente è su GitHub, dove puoi dare una stella all’estensione se la trovi utile. https://github.com/jy-ppp/tab-links-copy-open-urls
