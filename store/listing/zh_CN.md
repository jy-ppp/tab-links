## 商店标题
标签链接 – 批量复制与打开网址

## 短描述
一个开源扩展即可批量复制标签页链接和打开多个网址，不读取剪贴板，扩展本身不联网。

## 详细介绍

标签链接是一款 Manifest V3 Chrome 扩展。你可以批量复制选中的标签页、当前窗口或所有窗口的网址，也可以粘贴一份列表，一次打开其中的链接。扩展只在本机处理文本，不读取剪贴板，网络请求为零。源码以 MIT 许可证开源，界面支持 10+ 种语言。

### 怎么用？

点工具栏图标选择复制范围，结果每行一个网址。网页和工具栏图标的右键菜单都提供三个范围。Chrome 支持时，标签栏右键菜单有一项「复制选中的标签页链接」。要打开列表，粘贴到弹窗后点「全部打开」，可选当前窗口或新窗口。快捷键可在 `chrome://extensions/shortcuts` 自行设置。按列表顺序打开，重复网址会原样保留。

### 四项权限分别做什么？

`tabs` 获取要复制的地址，`contextMenus` 添加右键菜单，`clipboardWrite` 写入复制结果，`offscreen` 让右键和快捷键能在后台完成写入。扩展不申请网站访问权限，也不收集数据。

### 一定要每行只放一个网址吗？

一行一个最容易整理。带 HTTP 或 HTTPS 链接的文字和 Markdown 也可以直接粘贴。

[权限](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/extension/manifest.json) · [隐私政策](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [网址测试](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/tests/urls.test.js)

源码在 GitHub。 https://github.com/jy-ppp/tab-links-copy-open-urls
