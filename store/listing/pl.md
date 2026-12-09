## Tytuł w sklepie
Linki kart – kopiowanie adresów kart i otwieranie wielu linków

## Krótki opis
Rozszerzenie open source kopiuje adresy kart i otwiera wiele linków naraz, bez odczytu schowka i bez połączeń sieciowych.

## Pełny opis

To rozszerzenie do Chrome kopiuje adresy zaznaczonych kart, bieżącego okna lub wszystkich okien, a także otwierają wiele adresów naraz z wklejonej listy. Dane są przetwarzane na Twoim urządzeniu. Rozszerzenie nie odczytuje schowka i nie wysyła żądań sieciowych. Używa Manifest V3, ma otwarty kod na licencji MIT i obsługuje ponad dziesięć języków.

### Jak korzystać z rozszerzenia?

Kliknij ikonę na pasku narzędzi i wybierz zakres. Każdy adres znajdzie się w osobnym wierszu. Kliknij prawym przyciskiem myszy na stronie lub na ikonie rozszerzenia, aby zobaczyć trzy opcje kopiowania. W obsługiwanych wersjach Chrome możesz skopiować zaznaczenie bezpośrednio z menu na pasku kart. Aby otworzyć listę, wklej ją do panelu i wybierz **Otwórz wszystkie**. Możesz użyć bieżącego lub nowego okna. Własne skróty ustawisz na stronie `chrome://extensions/shortcuts`. Adresy otwierają się w kolejności z listy, także gdy jakiś adres się powtarza.

### Do czego służą cztery uprawnienia?

`tabs` pobiera adresy, `contextMenus` dodaje menu, `clipboardWrite` zapisuje wynik w schowku, a `offscreen` umożliwia zapis w tle przy użyciu menu lub skrótu. Rozszerzenie nie prosi o dostęp do witryn i nie zbiera danych.

### Czy mogę skopiować tylko wybrane karty?

Tak. Zaznacz kilka kart w tym samym oknie i wybierz **Zaznaczone karty**. Panel rozpoznaje również adresy HTTP i HTTPS w tekście.

[Uprawnienia](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [Prywatność](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [Testy kopiowania i otwierania](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

Kod źródłowy znajdziesz na GitHubie, gdzie możesz dać rozszerzeniu gwiazdkę, jeśli Ci się przydaje. https://github.com/jy-ppp/tab-links-copy-open-urls
