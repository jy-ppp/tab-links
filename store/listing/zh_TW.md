## 商店標題
分頁連結 – 批次複製與開啟網址

## 簡短說明
一個開放原始碼的擴充功能就能批次複製分頁連結和開啟多個網址，不讀取剪貼簿，擴充功能本身不連線。

## 詳細介紹

分頁連結是採用 Manifest V3 的 Chrome 擴充功能。你可以批次複製所選分頁、目前視窗或所有視窗的網址，也可以貼上一份清單，一次開啟多個網址。擴充功能只在裝置上處理文字，不讀取剪貼簿，也不發出網路請求。原始碼以 MIT 授權公開，介面支援 10 多種語言。

### 如何使用？

按一下工具列圖示並選擇範圍，結果每行一個網址。網頁與工具列圖示的右鍵選單有三種範圍。Chrome 支援時，分頁列也會顯示「複製選取的分頁」。要開啟整份清單，請貼到面板，再按「全部開啟」。你可以使用目前的視窗或開一個新視窗，也可以在 `chrome://extensions/shortcuts` 設定快速鍵。依清單順序開啟，重複的項目也會保留。

### 四項權限有什麼用途？

`tabs` 取得要複製的網址，`contextMenus` 加入右鍵選單，`clipboardWrite` 將結果寫入剪貼簿，`offscreen` 讓右鍵選單及快速鍵能在背景完成寫入。擴充功能不要求網站存取權限，也不收集資料。

### 可以貼上含有連結的文字嗎？

可以。輸入欄可以辨識文字裡的 HTTP 和 HTTPS 連結。

[權限](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [隱私權政策](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [解析測試](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

原始碼在 GitHub，如果這個擴充功能對你有幫助，歡迎給它一顆星。 https://github.com/jy-ppp/tab-links-copy-open-urls
