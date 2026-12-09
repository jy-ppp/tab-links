## Mağaza başlığı
Sekme Linki – Sekme URL’lerini kopyala ve bağlantıları topluca aç

## Kısa açıklama
Sekme URL’lerini kopyalayıp bağlantıları topluca açan bu açık kaynaklı uzantı panoyu okumaz, ağ isteği göndermez.

## Ayrıntılı açıklama

Bu Chrome uzantısı seçili sekmelerin, geçerli pencerenin veya tüm pencerelerin adreslerini kopyalar ve yapıştırdığınız listedeki birden fazla adresi tek seferde açar. İşlemler cihazınızda yapılır. Uzantı panoyu okumaz ve ağ isteği göndermez. Manifest V3 kullanır, MIT lisansıyla açık kaynak olarak sunulur ve arayüzü ondan fazla dilde kullanılabilir.

### Nasıl kullanılır?

Araç çubuğundaki simgeye tıklayıp kapsamı seçin. Sonuçta her satırda bir adres yer alır. Üç kopyalama seçeneğini görmek için web sayfasına veya uzantı simgesine sağ tıklayın. Chrome destekliyorsa sekme çubuğundaki sağ tıklama menüsünden seçiminizi doğrudan kopyalayabilirsiniz. Listeyi açmak için panele yapıştırıp **Tümünü aç** seçeneğine tıklayın. Geçerli pencereyi veya yeni bir pencereyi kullanabilirsiniz. Kısayolları `chrome://extensions/shortcuts` sayfasında ayarlayın. Adresler liste sırasıyla açılır. Tekrarlanan adresler de listedeki her sefer için ayrı ayrı açılır.

### Dört izin ne işe yarar?

`tabs` sekme adreslerini alır, `contextMenus` menüyü ekler, `clipboardWrite` sonucu panoya yazar ve `offscreen` menü veya kısayol kullanıldığında arka planda yazmayı sağlar. Uzantı web sitelerine erişim istemez ve veri toplamaz.

### Yalnızca seçtiğim sekmeleri kopyalayabilir miyim?

Evet. Aynı pencerede birden fazla sekme seçin ve **Seçili sekmeler** seçeneğini kullanın. Panel, metin içindeki HTTP ve HTTPS adreslerini de tanır.

[İzinler](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [Gizlilik](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [Kopyalama ve açma testleri](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

Kaynak kodu GitHub’da bulabilir ve uzantıyı yararlı bulduysanız yıldız verebilirsiniz. https://github.com/jy-ppp/tab-links-copy-open-urls
