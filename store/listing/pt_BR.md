## Título na loja
Links das abas – Copiar URLs e abrir vários links

## Descrição curta
Uma extensão de código aberto para copiar URLs de abas e abrir links em lote, sem ler a área de transferência nem acessar a rede.

## Descrição detalhada

Esta extensão do Chrome copia as URLs das abas selecionadas, da janela atual ou de todas as janelas e abre vários endereços de uma lista que você cola. O processamento é feito no seu dispositivo. A extensão não lê a área de transferência nem faz solicitações de rede. Ela usa o Manifest V3, tem código aberto com licença MIT e está disponível em mais de dez idiomas.

### Como usar?

Clique no ícone da barra de ferramentas e escolha quais abas incluir. Você recebe um endereço por linha. Clique com o botão direito na página ou no ícone da extensão para ver as três opções de cópia. Se o Chrome oferecer suporte, você pode copiar a seleção diretamente pelo menu da barra de abas. Para abrir uma lista, cole o conteúdo no painel e escolha a opção para abrir tudo. Dá para usar a janela atual ou uma nova. Configure seus próprios atalhos em `chrome://extensions/shortcuts`. Os endereços são abertos na ordem da lista, inclusive quando aparecem mais de uma vez.

### Para que servem as quatro permissões?

`tabs` obtém os endereços, `contextMenus` adiciona o menu, `clipboardWrite` grava o resultado na área de transferência e `offscreen` permite a gravação em segundo plano pelo menu ou por um atalho. A extensão não pede acesso a sites nem coleta dados.

### Posso colar um texto com endereços?

Sim. O painel reconhece endereços HTTP e HTTPS em texto comum.

[Permissões](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [Privacidade](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [Testes de cópia e abertura](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

O código-fonte está no GitHub, onde você pode dar uma estrela à extensão se ela for útil para você. https://github.com/jy-ppp/tab-links-copy-open-urls
