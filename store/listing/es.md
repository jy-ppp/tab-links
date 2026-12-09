## Título en la tienda
Enlaces de pestañas – Copiar URLs y abrir varios enlaces

## Descripción breve
Una extensión de código abierto para copiar URL de pestañas y abrir enlaces en lote, sin leer el portapapeles ni usar la red.

## Descripción detallada

Esta extensión de Chrome te permite copiar las URL de las pestañas seleccionadas, de la ventana actual o de todas las ventanas y abrir varias direcciones de una lista pegada. La extensión funciona en tu dispositivo, no lee el portapapeles y no realiza solicitudes de red. Usa Manifest V3, es de código abierto con licencia MIT y su interfaz está disponible en más de diez idiomas.

### ¿Cómo se usa?

Haz clic en el icono de la barra de herramientas y elige qué pestañas incluir. Obtendrás una dirección por línea. Haz clic con el botón derecho en una página o en el icono de la extensión para ver las tres opciones de copia. Si Chrome lo admite, desde la barra de pestañas puedes copiar directamente las que hayas seleccionado. Para abrir una lista, pégala en el panel y elige la opción para abrirla completa. Puedes usar la ventana actual o una nueva. Configura tus propios atajos en `chrome://extensions/shortcuts`. La lista se abre en el orden indicado y conserva las direcciones repetidas.

### ¿Para qué sirven los cuatro permisos?

`tabs` obtiene las direcciones, `contextMenus` añade el menú, `clipboardWrite` guarda el resultado en el portapapeles y `offscreen` permite escribirlo en segundo plano al usar el menú o un atajo. La extensión no solicita acceso a sitios web ni recopila datos.

### ¿Puedo pegar texto con direcciones?

Sí. El panel detecta direcciones HTTP y HTTPS dentro del texto.

[Permisos](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [Privacidad](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [Pruebas de copia y apertura](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

El código fuente está en GitHub, donde puedes darle una estrella si la extensión te resulta útil. https://github.com/jy-ppp/tab-links-copy-open-urls
