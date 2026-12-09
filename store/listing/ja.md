## ストアのタイトル
タブのリンク – URL の一括コピーと一括オープン

## 短い説明
タブのURLをまとめてコピーし、複数のリンクを一括で開くオープンソースの拡張機能で、クリップボードの読み取りやネット通信は行いません。

## 詳細

「タブのリンク」は、選択したタブ、現在のウィンドウ、またはすべてのウィンドウから URL をまとめてコピーし、貼り付けた一覧の URL を一度に開ける Chrome 拡張機能です。処理は端末内で完結し、クリップボードの読み取りやネットワーク通信は行いません。Manifest V3 に対応した MIT ライセンスのオープンソース拡張機能で、表示は 10 以上の言語に対応しています。

### 使い方

ツールバーのアイコンを押して範囲を選ぶと、1 行に 1 件ずつアドレスがコピーされます。ウェブページ内やツールバーの拡張機能アイコンを右クリックすると、範囲を 3 つから選べます。対応する Chrome では、タブバーの右クリックメニューから選択中のタブのアドレスを直接コピーできます。一覧を開くには、ポップアップに貼り付けて「すべて開く」を選びます。新しいウィンドウで開くこともできます。ショートカットは `chrome://extensions/shortcuts` で設定できます。一覧の順に開きます。同じアドレスが複数あれば、その件数分だけ開きます。

### 4 つの権限は何に使いますか？

`tabs` はアドレスの取得、`contextMenus` はメニューの追加、`clipboardWrite` はコピー結果の書き込みに使います。`offscreen` はメニューやショートカットからバックグラウンドで書き込むために使います。サイトへのアクセス権限は要求せず、データを収集しません。

### 文章も貼り付けられますか？

はい。入力欄で HTTP と HTTPS のアドレスを認識します。

[権限](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/extension/manifest.json) · [プライバシー](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [コピーとオープンのテスト](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/tests/urls.test.js)

ソースコードは GitHub で公開しています。 https://github.com/jy-ppp/tab-links-copy-open-urls
