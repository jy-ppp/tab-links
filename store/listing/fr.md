## Titre dans le Chrome Web Store
Liens des onglets – Copier les URL et ouvrir des liens en lot

## Description courte
Une extension open source qui copie les URL d’onglets et ouvre des liens en lot, sans lire le presse-papiers ni se connecter.

## Description détaillée

Liens des onglets permet de copier les URL des onglets sélectionnés, de la fenêtre active ou de toutes les fenêtres, puis d’ouvrir plusieurs adresses à partir d’une liste collée. Le traitement se fait sur votre appareil, sans lire le presse-papiers ni envoyer de requêtes réseau. Cette extension Chrome utilise Manifest V3. Elle est open source sous licence MIT et son interface est disponible dans plus de dix langues.

### Comment l’utiliser ?

Cliquez sur l’icône dans la barre d’outils et choisissez la portée de la copie. Vous obtenez une adresse par ligne. Un clic droit sur une page web ou sur l’icône de l’extension donne accès aux trois options de copie. Si Chrome le permet, un clic droit dans la barre d’onglets permet de copier directement la sélection. Pour ouvrir une liste, collez-la dans le panneau et choisissez **Tout ouvrir**. Une nouvelle fenêtre est proposée en option. Configurez vos raccourcis dans `chrome://extensions/shortcuts`. Les adresses s’ouvrent dans l’ordre de la liste, doublons compris.

### À quoi servent les quatre autorisations ?

`tabs` récupère les adresses, `contextMenus` ajoute le menu, `clipboardWrite` écrit le résultat et `offscreen` permet l’écriture en arrière-plan depuis le menu ou un raccourci. L’extension ne demande pas l’accès aux sites web et ne collecte aucune donnée.

### Puis-je copier seulement les onglets que j’ai sélectionnés ?

Oui. Sélectionnez plusieurs onglets dans la même fenêtre, puis choisissez **Onglets sélectionnés**. Les adresses HTTP et HTTPS sont aussi repérées dans le texte que vous collez.

[Autorisations](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [Confidentialité](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [Tests de copie et d’ouverture](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

Le code source est sur GitHub, où vous pouvez donner une étoile à l’extension si elle vous est utile. https://github.com/jy-ppp/tab-links-copy-open-urls
